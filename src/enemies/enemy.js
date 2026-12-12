import * as THREE from 'three';
import { ENEMY_TYPES } from '../data.js';
import { buildCrawler, buildBeast, buildFallenKnight, buildGuardian, buildLord } from './models.js';
import { clamp, dampAngle, rand, flatDist, TAU } from '../core/utils.js';

const BUILDERS = { crawler: buildCrawler, beast: buildBeast, knight: buildFallenKnight, guardian: buildGuardian, lord: buildLord };

export class Enemy {
  constructor(typeId, world, x, z, opts = {}) {
    this.typeId = typeId;
    this.def = ENEMY_TYPES[typeId];
    this.world = world;
    this.game = world.game;
    const lvl = opts.level || 1;
    this.maxHp = Math.round(this.def.hp * (1 + (lvl - 1) * 0.14));
    this.hp = this.maxHp;
    this.damage = this.def.damage * (1 + (lvl - 1) * 0.1);
    this.speed = this.def.speed * (1 + (lvl - 1) * 0.03);
    this.radius = this.def.radius;
    this.name = this.def.name;
    this.isBoss = Boolean(this.def.boss);
    this.dead = false;
    this.deathTimer = 0;
    this.state = 'idle';
    this.stateTime = 0;
    this.phase = 0;
    this.cooldown = rand(0.4, 1.6);
    this.poise = 0;
    this.poiseMax = this.def.staggerHp;
    this.yaw = rand(0, TAU);
    this.attackKind = null;
    this.hitDealt = false;
    this.model = BUILDERS[typeId]();
    this.root = this.model.root;
    this.root.position.set(x, world.getHeight(x, z), z);
    this.root.rotation.y = this.yaw;
    this.root.userData.enemy = this;
    this.baseY = this.root.position.y;
    this.home = new THREE.Vector2(x, z);
    this.wanderAngle = rand(0, TAU);
    this.wanderTimer = rand(1, 4);
    this.phaseStage = 1;
    this.summoned = false;
    this.enraged = false;
    this.glow = 0;
    this.windupRing = this._makeRing(this.isBoss ? 3.2 : this.radius + 0.9);
    this.root.add(this.windupRing);
    this.healthReveal = 0;
    this.hitFlash = 0;
    this.orb = null;
    if (this.isBoss) this._addBossDetails();
    if (opts.patrol !== false) this.state = 'idle';
    world.scene.add(this.root);
  }

  _addBossDetails() {
    // ground corruption rune ring beneath boss
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.4, 48), new THREE.MeshBasicMaterial({ color: 0xc0446a, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.06;
    this.root.add(ring);
    this.bossRing = ring;
  }

  _makeRing(radius) {
    const g = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(radius * 0.82, radius, 40), new THREE.MeshBasicMaterial({ color: 0xff6a4a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.07;
    g.add(ring);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.82, 32), new THREE.MeshBasicMaterial({ color: 0x8a1f2a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    inner.rotation.x = -Math.PI / 2;
    inner.position.y = 0.065;
    g.add(inner);
    g.userData.outer = ring;
    g.userData.inner = inner;
    g.visible = false;
    return g;
  }

  get position() { return this.root.position; }
  get chest() { return new THREE.Vector3(this.root.position.x, this.root.position.y + this.model.chestY, this.root.position.z); }
  get alive() { return !this.dead; }

  startle() {
    if (this.dead) return;
    if (this.state === 'idle') {
      this.state = 'chase';
      this.stateTime = 0;
      this.cooldown = rand(0.2, 0.9);
      this.world.alertEnemies(this.position, this.isBoss ? 30 : 12);
    }
  }

  takeDamage(amount, { heavy = false, source = 'player', crit = false } = {}) {
    if (this.dead) return { killed: false };
    this.hp -= amount;
    this.healthReveal = 4;
    this.hitFlash = 0.12;
    this.state = this.state === 'idle' ? 'chase' : this.state;
    this.poise += amount * (heavy ? 1.6 : 1);
    const p = this.chest;
    const knock = heavy ? 0.5 : 0.22;
    if (!this.isBoss) {
      this.root.position.x += Math.sin(this.yaw + Math.PI) * knock * 4 * 0.1;
      this.root.position.z += Math.cos(this.yaw + Math.PI) * knock * 4 * 0.1;
    }
    this.game.fx.hit(p, crit ? 0xffd06a : 0xffb57a, heavy);
    this.game.audio.hit(heavy);
    this.game.ui.damageNumber(this.chest, amount, { crit, player: false });
    if (this.hp <= 0) {
      this.die();
      return { killed: true };
    }
    if (this.poise >= this.poiseMax && !this.isBoss) {
      this.poise = 0;
      this.setStagger(heavy ? 1.0 : 0.65);
      this.game.ui.hitmark();
    } else if (heavy && this.isBoss) {
      // bosses resist stagger but flinch subtly
      this.hitFlash = 0.1;
    }
    return { killed: false };
  }

  setStagger(duration) {
    if (this.dead) return;
    this.state = 'stagger';
    this.stateTime = 0;
    this.staggerDuration = duration;
    this.attackKind = null;
    this.windupRing.visible = false;
    this.game.audio.hit(true);
    this.world.spawnImpact?.(this.position);
  }

  die() {
    if (this.dead) return;
    this.dead = true;
    this.state = 'dead';
    this.stateTime = 0;
    this.deathTimer = 0;
    this.windupRing.visible = false;
    const p = this.position.clone();
    this.game.fx.death(p, this.isBoss ? 0xff6a9a : 0xb58cff, this.isBoss);
    this.game.audio.roar(this.isBoss);
    this.game.ui.enemySlain(this);
    this.world.onEnemyKilled(this);
    if (this.isBoss) this.game.onBossKilled(this);
  }

  update(dt) {
    this.stateTime += dt;
    const player = this.world.player;
    if (!player) return;
    if (this.dead) {
      this.deathTimer += dt;
      this.phase = clamp(this.deathTimer / 1.6, 0, 1);
      this.model.update(dt, { time: this.game.elapsed, mode: 'dead', phase: this.phase, speed: 0 });
      this.root.position.y = this.baseY;
      if (this.deathTimer > 2.2) {
        this.world.removeEnemy(this);
      }
      return;
    }
    const px = player.position.x, pz = player.position.z;
    const dx = px - this.root.position.x, dz = pz - this.root.position.z;
    const dist = Math.hypot(dx, dz);
    const targetYaw = Math.atan2(dx, dz);
    this.healthReveal = Math.max(0, this.healthReveal - dt);
    this.hitFlash = Math.max(0, this.hitFlash - dt);

    // boss phase transitions
    if (this.isBoss) {
      const ratio = this.hp / this.maxHp;
      if (this.phaseStage === 1 && ratio < 0.66) {
        this.phaseStage = 2;
        this.enraged = true;
        this.speed *= 1.18;
        this._roarAndSummon(2);
      } else if (this.phaseStage === 2 && ratio < 0.33) {
        this.phaseStage = 3;
        this.speed *= 1.2;
        this._roarAndSummon(3);
        this.game.audio.roar(true);
      }
      if (this.bossRing) this.bossRing.rotation.z += dt * 0.3;
    }

    // idle / aggro
    if (this.state === 'idle') {
      // slow wander
      this.wanderTimer -= dt;
      if (this.wanderTimer <= 0) { this.wanderTimer = rand(2, 6); this.wanderAngle = rand(0, TAU); }
      const move = Math.sin(this.game.elapsed * 0.3 + this.wanderAngle) * 0.25;
      const nx = this.root.position.x + Math.cos(this.wanderAngle) * dt * move;
      const nz = this.root.position.z + Math.sin(this.wanderAngle) * dt * move;
      if (this.world.inBounds(nx, nz)) { this.root.position.x = nx; this.root.position.z = nz; }
      this.yaw = dampAngle(this.yaw, this.wanderAngle, 1.2, dt);
      this.model.update(dt, { time: this.game.elapsed, mode: 'idle', phase: 0, speed: Math.abs(move) });
      if (dist < this.def.aggro && !player.dead) {
        this.startle();
        if (this.isBoss) this.game.audio.roar(true);
      }
      this._finish(dt);
      return;
    }

    if (this.state !== 'stagger' && !player.dead) {
      this.yaw = dampAngle(this.yaw, targetYaw, this.state === 'chase' ? 5 : 3.4, dt);
    }

    if (this.state === 'chase') {
      const desired = this.def.range * 0.72;
      let moving = 0;
      const canAttack = this.cooldown <= 0 && dist < Math.max(this.def.range + 1.4, 3.4);
      if (dist > desired && !canAttack) {
        const sp = this.speed;
        const nx = this.root.position.x + dx / (dist || 1) * sp * dt;
        const nz = this.root.position.z + dz / (dist || 1) * sp * dt;
        if (this.world.inBounds(nx, nz)) {
          this.root.position.x = nx;
          this.root.position.z = nz;
          moving = sp;
        }
      } else if (this.typeId === 'crawler' && dist < desired + 2) {
        // circle around player
        const side = Math.sin(this.game.elapsed * 0.5 + this.home.x) > 0 ? 1 : -1;
        const nx = this.root.position.x + (dz / (dist || 1)) * side * this.speed * 0.5 * dt;
        const nz = this.root.position.z - (dx / (dist || 1)) * side * this.speed * 0.5 * dt;
        if (this.world.inBounds(nx, nz)) { this.root.position.x = nx; this.root.position.z = nz; }
      }
      this.cooldown -= dt;
      if (canAttack) this.startAttack(dist);
      this.model.update(dt, { time: this.game.elapsed, mode: 'chase', phase: 0, speed: moving });
    } else if (this.state === 'windup') {
      this.phase = clamp(this.stateTime / this.attackWindup, 0, 1);
      this.windupRing.visible = true;
      const u = this.windupRing.userData;
      u.outer.material.opacity = 0.25 + this.phase * 0.55;
      u.inner.material.opacity = 0.05 + this.phase * 0.22;
      this.windupRing.scale.setScalar(0.8 + this.phase * 0.25);
      this.model.update(dt, { time: this.game.elapsed, mode: 'windup', phase: this.phase, speed: 0 });
      if (this.stateTime >= this.attackWindup) {
        this.state = 'strike';
        this.stateTime = 0;
        this.hitDealt = false;
        this.strikeDuration = this.attackStrike || 0.22;
        if (this.attackKind === 'cast' || this.attackKind === 'volley') this._fireProjectiles();
        if (this.attackKind === 'slam') this.world.telegraphSlam?.(this.position, this.slamRadius || 6);
      }
    } else if (this.state === 'strike') {
      this.phase = clamp(this.stateTime / this.strikeDuration, 0, 1);
      const lunge = this.attackKind === 'charge' ? 1 : this.attackKind === 'lunge' ? 0.55 : 0;
      if (lunge) {
        const sp = this.speed * (this.attackKind === 'charge' ? 4.4 : 3.2);
        const nx = this.root.position.x + Math.sin(this.yaw) * sp * dt;
        const nz = this.root.position.z + Math.cos(this.yaw) * sp * dt;
        if (this.world.inBounds(nx, nz)) { this.root.position.x = nx; this.root.position.z = nz; }
      }
      this.model.update(dt, { time: this.game.elapsed, mode: 'strike', phase: this.phase, speed: 0 });
      if (!this.hitDealt && this.phase >= (this.attackKind === 'charge' ? 0.05 : 0.3)) {
        this.hitDealt = true;
        this._tryHitPlayer();
      }
      if (this.phase >= 1) {
        this.state = 'recover';
        this.stateTime = 0;
        this.windupRing.visible = false;
      }
    } else if (this.state === 'recover') {
      this.model.update(dt, { time: this.game.elapsed, mode: 'recover', phase: clamp(this.stateTime / this.attackRecover, 0, 1), speed: 0 });
      if (this.stateTime >= this.attackRecover) {
        this.state = 'chase';
        this.stateTime = 0;
        this.cooldown = (this.def.attackCooldown || 1.6) * rand(0.85, 1.3) * (this.enraged ? 0.7 : 1);
        this.windupRing.visible = false;
      }
    } else if (this.state === 'stagger') {
      this.model.update(dt, { time: this.game.elapsed, mode: 'stagger', phase: clamp(this.stateTime / this.staggerDuration, 0, 1), speed: 0 });
      if (this.stateTime >= this.staggerDuration) {
        this.state = 'chase';
        this.stateTime = 0;
        this.cooldown = 0.35;
      }
    } else if (this.state === 'roar') {
      this.model.update(dt, { time: this.game.elapsed, mode: 'roar', phase: clamp(this.stateTime / 1.6, 0, 1), speed: 0 });
      if (this.stateTime >= 1.6) { this.state = 'chase'; this.stateTime = 0; this.cooldown = 0.4; }
    }
    this._finish(dt);
  }

  _finish(dt) {
    // separation and terrain
    const enemies = this.world.enemies;
    for (const other of enemies) {
      if (other === this || other.dead) continue;
      const dx = this.root.position.x - other.root.position.x;
      const dz = this.root.position.z - other.root.position.z;
      const d = Math.hypot(dx, dz);
      const min = this.radius + other.radius;
      if (d < min && d > 0.001) {
        const push = (min - d) * 0.4;
        this.root.position.x += dx / d * push;
        this.root.position.z += dz / d * push;
      }
    }
    this.world.resolveCircle(this.root.position, this.radius);
    this.root.position.y = this.world.getHeight(this.root.position.x, this.root.position.z);
    this.baseY = this.root.position.y;
    this.root.rotation.y = this.yaw;
    if (this.windupRing.visible && this.state !== 'windup') {
      this.windupRing.visible = false;
    }
    // cause nearby enemies to aggro once player is close
    if (this.state === 'chase' || (this.state === 'idle' && flatDist(this.root.position.x, this.root.position.z, this.world.player.position.x, this.world.player.position.z) < this.def.aggro * 0.6)) {
      this.world.alertEnemies(this.position, 8, this);
    }
  }

  startAttack(dist) {
    this.attackKind = this.chooseAttack(dist);
    const kinds = {
      lunge: { windup: 0.42, strike: 0.26, recover: 0.55 },
      swipe: { windup: 0.6, strike: 0.24, recover: 0.85 },
      charge: { windup: 0.75, strike: 0.42, recover: 1.0 },
      cleave: { windup: 0.66, strike: 0.24, recover: 0.95 },
      cast: { windup: 0.95, strike: 0.32, recover: 1.2 },
      slam: { windup: 1.05, strike: 0.3, recover: 1.25 },
      volley: { windup: 0.8, strike: 0.3, recover: 1.0 },
      sweep: { windup: 0.85, strike: 0.28, recover: 1.15 },
      summon: { windup: 1.2, strike: 0.2, recover: 1.0 },
    };
    const k = kinds[this.attackKind] || kinds.swipe;
    this.attackWindup = k.windup * (this.enraged ? 0.82 : 1);
    this.attackStrike = k.strike;
    this.attackRecover = k.recover;
    this.state = 'windup';
    this.stateTime = 0;
    this.phase = 0;
    this.cooldown = 999;
    this.game.audio.noiseHit({ dur: 0.4, freq: this.isBoss ? 180 : 300, q: 1, gain: this.isBoss ? 0.18 : 0.08, type: 'lowpass' });
    if (this.isBoss) this.game.audio.roar(false);
  }

  chooseAttack(dist) {
    if (this.typeId === 'crawler') return 'lunge';
    if (this.typeId === 'beast') return dist > 5.5 ? 'charge' : (Math.random() < 0.4 ? 'charge' : 'swipe');
    if (this.typeId === 'knight') return 'cleave';
    if (this.typeId === 'guardian') return dist > 6 ? 'cast' : 'slam';
    if (this.typeId === 'lord') {
      const r = this.phaseStage >= 2 ? Math.random() : Math.random();
      if (dist > 7) return r < 0.6 ? 'volley' : 'slam';
      return r < 0.42 ? 'sweep' : r < 0.78 ? 'slam' : 'volley';
    }
    return 'swipe';
  }

  _tryHitPlayer() {
    const player = this.world.player;
    if (!player || player.dead) return;
    const dist = flatDist(this.root.position.x, this.root.position.z, player.position.x, player.position.z);
    const range = this.attackKind === 'sweep' || this.attackKind === 'slam' ? this.def.range + 1.4 : this.def.range + 0.4;
    if (dist > range) return;
    const ang = Math.atan2(player.position.x - this.root.position.x, player.position.z - this.root.position.z);
    let diff = Math.abs(((ang - this.yaw + Math.PI) % TAU) - Math.PI);
    if (diff > 1.5) return;
    if (this.attackKind === 'slam') {
      this.world.spawnShockwave(this.position, this.slamRadius || 5.8, this.damage * 0.9, this);
      if (this.isBoss) this.game.fx.shockwave(this.position, 0xff6a9a, (this.slamRadius || 6) * 1.2);
      else this.game.fx.shockwave(this.position, 0xc07aff, this.slamRadius || 5.8);
      this.game.audio.hit(true);
      // direct hit only if close
      if (dist < 3.2) player.takeDamage(this.damage, this);
      return;
    }
    player.takeDamage(this.damage, this);
  }

  _fireProjectiles() {
    const player = this.world.player;
    const from = this.chest;
    const count = this.typeId === 'lord' ? 5 : 3;
    const baseAng = Math.atan2(player.position.x - from.x, player.position.z - from.z);
    for (let i = 0; i < count; i++) {
      const a = baseAng + (i - (count - 1) / 2) * (this.typeId === 'lord' ? 0.18 : 0.22);
      const dir = new THREE.Vector3(Math.sin(a), 0.06, Math.cos(a)).normalize();
      this.world.spawnProjectile(from, dir, {
        color: this.typeId === 'lord' ? 0xff6a9a : 0xb98cff,
        speed: this.typeId === 'lord' ? 14 : 11,
        damage: this.damage * 0.72,
        owner: this,
        radius: 0.42,
      });
    }
    this.game.audio.special();
  }

  _roarAndSummon(count) {
    this.state = 'roar';
    this.stateTime = 0;
    this.windupRing.visible = false;
    this.game.audio.roar(true);
    this.game.ui.toast(this.phaseStage === 2 ? 'The Hollow Crown stirs…' : 'Vharn calls the deep.', '✦');
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU), r = rand(4, 8);
      this.world.spawnEnemy('crawler', this.position.x + Math.cos(a) * r, this.position.z + Math.sin(a) * r);
    }
    this.game.fx.shockwave(this.position, 0xb14bff, 12);
  }
}

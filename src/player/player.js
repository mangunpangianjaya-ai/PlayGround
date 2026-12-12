import * as THREE from 'three';
import { KnightModel } from './knight.js';
import { WEAPONS, ARMOR_TIERS } from '../data.js';
import { clamp, damp, dampAngle, lerp, flatDist, rand, TAU } from '../core/utils.js';

export class Player {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.model = new KnightModel();
    this.scene = game.scene;
    this.scene.add(this.model.root);
    this.position = this.model.root.position;
    this.velocity = new THREE.Vector3();
    this.yaw = 0;
    this.targetYaw = 0;
    this.startYaw = 0;
    this.radius = 0.42;
    this.maxStamina = 100;
    this.stamina = 100;
    this.focus = 0;
    this.flasks = 3;
    this.maxFlasks = 3;
    this.dead = false;
    this.deathTimer = 0;
    this.state = 'idle';
    this.stateTime = 0;
    this.attack = null;
    this.attackCooldown = 0;
    this.comboStep = 0;
    this.comboTimer = 0;
    this.blocking = false;
    this.blockStart = 0;
    this.guardBroken = false;
    this.dodgeTimer = 0;
    this.dodgeDir = new THREE.Vector3();
    this.invuln = 0;
    this.hurtTimer = 0;
    this.drinkTimer = 0;
    this.drinkApplied = false;
    this.special = null;
    this.specialCooldown = 0;
    this.sprinting = false;
    this.lockTarget = null;
    this.staminaRegenDelay = 0;
    this.footTimer = 0;
    this.lastInput = 0;
    this.stepCount = 0;
    this.hitStop = 0;
    this.shieldHidden = false;
    this.maxHealth = 100;
    this.health = 100;
    this.setWeapon(game.state.weapon, { silent: true });
    this.refreshStats(true);
    this.spawn(0, 8.5);
  }

  refreshStats(full = false) {
    const armor = ARMOR_TIERS[this.game.state.upgrades.armor] || ARMOR_TIERS[0];
    const oldMax = this.maxHealth;
    this.maxHealth = 100 + armor.hp + this.game.state.bonusHealth;
    if (full || this.health <= 0) this.health = this.maxHealth;
    else this.health = Math.min(this.maxHealth, this.health + Math.max(0, this.maxHealth - oldMax));
    this.maxFlasks = this.game.state.maxFlasks;
    this.flasks = Math.min(this.flasks, this.maxFlasks);
  }

  get armor() { return ARMOR_TIERS[this.game.state.upgrades.armor] || ARMOR_TIERS[0]; }
  get weapon() { return WEAPONS[this.game.state.weapon] || WEAPONS.longsword; }
  get weaponTier() { return this.game.state.upgrades.weapon; }
  get dmgMult() { return 1 + this.weaponTier * 0.18; }

  spawn(x, z) {
    this.position.set(x, this.world?.getHeight ? this.world.getHeight(x, z) : 0, z);
    this.model.root.position.copy(this.position);
    this.velocity.set(0, 0, 0);
    this.health = this.maxHealth;
    this.stamina = this.maxStamina;
    this.focus = 0;
    this.dead = false;
    this.deathTimer = 0;
    this.state = 'idle';
    this.attack = null;
    this.special = null;
    this.hurtTimer = 0;
    this.dodgeTimer = 0;
    this.lockTarget = null;
    this.model.resetPose();
  }

  face(yaw) {
    this.yaw = yaw;
    this.targetYaw = yaw;
    this.startYaw = yaw;
    this.model.root.rotation.y = yaw;
  }

  setWeapon(id, { silent = false } = {}) {
    const w = WEAPONS[id];
    if (!w) return;
    this.game.state.weapon = id;
    this.model.setWeapon(id, this.weaponTier);
    if (this.model.shield) this.model.shield.visible = id === 'longsword';
    if (!silent) this.game.ui.weaponCard();
  }

  lockOn() {
    if (this.lockTarget && this.lockTarget.alive) {
      // pick another if available, else unlock
      const next = this.findTarget(this.lockTarget);
      if (next) { this.lockTarget = next; return; }
      this.lockTarget = null;
      this.game.ui.toast('Lock released.', '◌');
      return;
    }
    const t = this.findTarget();
    if (t) { this.lockTarget = t; this.game.audio.ui(); this.game.ui.toast(`Locked: ${t.name}`, '◎'); }
    else this.game.ui.toast('No quarry in sight.', '◌');
  }

  findTarget(exclude = null) {
    const camYaw = this.game.camera.yaw;
    let best = null, bestScore = Infinity;
    for (const e of this.world.enemies) {
      if (e.dead || e === exclude) continue;
      const d = flatDist(this.position.x, this.position.z, e.position.x, e.position.z);
      if (d > 28) continue;
      const ang = Math.atan2(e.position.x - this.position.x, e.position.z - this.position.z);
      const diff = Math.abs(((ang - camYaw + Math.PI) % TAU) - Math.PI);
      const score = d + diff * 9;
      if (score < bestScore) { bestScore = score; best = e; }
    }
    return best;
  }

  update(dt) {
    const game = this.game;
    const ui = game.ui;
    const input = game.input;
    this.game.elapsed = game.elapsed;
    this.stateTime += dt;
    this.attackCooldown = Math.max(0, this.attackCooldown - dt);
    this.comboTimer = Math.max(0, this.comboTimer - dt);
    this.invuln = Math.max(0, this.invuln - dt);
    this.hurtTimer = Math.max(0, this.hurtTimer - dt);
    this.specialCooldown = Math.max(0, this.specialCooldown - dt);
    this.staminaRegenDelay = Math.max(0, this.staminaRegenDelay - dt);
    if (this.hitStop > 0) { this.hitStop -= dt; return; }
    if (this.dead) {
      this.deathTimer += dt;
      this.updateModel(dt, 'death', clamp(this.deathTimer / 2, 0, 1));
      this.position.y = this.world.getHeight(this.position.x, this.position.z);
      if (this.deathTimer > 1.7 && !this.game.deathScreenShown) {
        this.game.deathScreenShown = true;
        this.game.onPlayerDeath();
      }
      return;
    }
    if (game.controlsBlocked()) {
      this.blocking = false;
      this.updateModel(dt, 'idle', 0);
      this.regen(dt, true);
      return;
    }

    // lock target validity
    if (this.lockTarget && (!this.lockTarget.alive || this.lockTarget.dead || flatDist(this.position.x, this.position.z, this.lockTarget.position.x, this.lockTarget.position.z) > 36)) {
      this.lockTarget = null;
    }
    this.game.camera.lockTarget = this.lockTarget;
    ui.setLockReticle(Boolean(this.lockTarget));

    // global combat actions
    if (input.consume('lock')) this.lockOn();
    if (input.consume('special')) this.trySpecial();
    if (input.consume('flask')) this.drinkFlask();
    if (input.consume('weapon1')) this.trySwitch('longsword');
    if (input.consume('weapon2')) this.trySwitch('greatsword');
    if (input.consume('weapon3')) this.trySwitch('spear');

    const move = game.controlsBlocked() ? { x: 0, z: 0 } : input.getMove();
    const camYaw = game.camera.yaw;
    const fwd = new THREE.Vector3(Math.sin(camYaw), 0, Math.cos(camYaw));
    const right = new THREE.Vector3(-Math.cos(camYaw), 0, Math.sin(camYaw));
    const moveDir = new THREE.Vector3().addScaledVector(fwd, move.z).addScaledVector(right, move.x);
    const moveLen = moveDir.length();
    if (moveLen > 0.001) moveDir.normalize();

    const canAct = !['attack', 'dodge', 'special', 'hurt', 'drink'].includes(this.state);

    // guard
    const wantsBlock = input.isHeld('block') && canAct;
    if (wantsBlock && !this.blocking) {
      this.blocking = true;
      this.blockStart = 0;
      this.state = 'block';
      this.attack = null;
    } else if (this.blocking) {
      this.blockStart += dt;
      if (!wantsBlock) { this.blocking = false; if (this.state === 'block') this.state = 'idle'; }
      else this.state = 'block';
    }
    if (this.blocking) this.staminaRegenDelay = Math.max(this.staminaRegenDelay, 0.25);

    // dodge
    if (input.consume('dodge') && canAct && this.stamina > 18) {
      this.startDodge(moveDir, moveLen);
    }

    // attacks
    if (input.consume('light')) {
      if (canAct && this.stamina > 8 && !this.blocking) this.startAttack(false);
      else if (this.state === 'attack' && this.attack.progress > 0.34) this.attack.buffered = 'light';
    }
    if (input.consume('heavy')) {
      if (canAct && this.stamina > 20) this.startAttack(true);
      else if (this.state === 'attack' && this.attack.progress > 0.4) this.attack.buffered = 'heavy';
    }

    // timers
    if (this.dodgeTimer > 0) this.updateDodge(dt);
    else if (this.state === 'attack') this.updateAttack(dt, moveDir, moveLen);
    else if (this.state === 'special') this.updateSpecial(dt);
    else if (this.drinkTimer > 0) this.updateDrink(dt);
    else if (this.hurtTimer > 0) {
      this.state = 'hurt';
    } else if (this.state === 'block') {
      // stand ground
    } else {
      this.state = moveLen > 0.08 ? 'move' : 'idle';
    }

    // movement
    let speed = 0;
    this.sprinting = false;
    const attacking = this.state === 'attack';
    const busy = ['dodge', 'hurt', 'drink', 'special', 'dead'].includes(this.state);
    if (!busy) {
      if (attacking) {
        speed = 0.6;
      } else if (this.blocking) {
        speed = moveLen > 0.05 ? 1.6 : 0;
      } else if (input.isHeld('sprint') && moveLen > 0.1 && this.stamina > 1) {
        speed = 6.4;
        this.sprinting = true;
        this.stamina = Math.max(0, this.stamina - 10 * dt);
        this.staminaRegenDelay = 0.35;
      } else {
        speed = moveLen > 0.05 ? 4.2 : 0;
      }
      if (moveLen > 0.05) {
        const targetSpeed = speed;
        this.velocity.x = damp(this.velocity.x, moveDir.x * targetSpeed, 11, dt);
        this.velocity.z = damp(this.velocity.z, moveDir.z * targetSpeed, 11, dt);
      } else {
        this.velocity.x = damp(this.velocity.x, 0, 14, dt);
        this.velocity.z = damp(this.velocity.z, 0, 14, dt);
      }
      this.position.x += this.velocity.x * dt;
      this.position.z += this.velocity.z * dt;
      // facing
      if (this.lockTarget && this.lockTarget.alive) {
        this.targetYaw = Math.atan2(this.lockTarget.position.x - this.position.x, this.lockTarget.position.z - this.position.z);
      } else if (moveLen > 0.08) {
        this.targetYaw = Math.atan2(moveDir.x, moveDir.z);
      }
      if (!attacking) {
        this.yaw = dampAngle(this.yaw, this.targetYaw, this.blocking ? 8 : 12, dt);
      }
    } else if (this.state === 'attack' || this.state === 'special') {
      // handled in their update
    }

    this.updateFootsteps(dt);
    this.regen(dt, false);
    this.world.resolveCircle(this.position, this.radius);
    this.position.y = this.world.getHeight(this.position.x, this.position.z);
    this.model.root.position.copy(this.position);
    this.model.root.rotation.y = this.yaw;
    this.updateModelFromState(dt);

    // UI prompts handled by game
  }

  updateFootsteps(dt) {
    const moving = Math.hypot(this.velocity.x, this.velocity.z);
    if (moving > 1.2 && !this.dead) {
      this.footTimer -= dt;
      if (this.footTimer <= 0) {
        this.footTimer = this.sprinting ? 0.27 : 0.38;
        this.game.audio.step(true);
      }
    }
  }

  updateModelFromState(dt) {
    const p = this.state === 'attack' && this.attack ? this.attack.progress : 0;
    if (this.state === 'attack' && this.attack) {
      this.updateModel(dt, 'attack', p, this.attack.heavy, this.attack.combo);
    } else if (this.state === 'special' && this.special) {
      this.updateModel(dt, 'special', this.special.progress, false, 0, this.state);
    } else if (this.state === 'dodge') {
      this.updateModel(dt, 'dodge', this.dodgeProgress || 0);
    } else if (this.state === 'hurt') {
      this.updateModel(dt, 'hurt', clamp(1 - this.hurtTimer / 0.4, 0, 1));
    } else if (this.state === 'drink') {
      this.updateModel(dt, 'drink', 0);
    } else if (this.state === 'block') {
      this.updateModel(dt, 'block', 0);
    } else {
      const speed = Math.hypot(this.velocity.x, this.velocity.z);
      this.updateModel(dt, speed > 0.25 ? 'move' : 'idle', 0, false, 0, null, speed);
    }
    this.model.setFocusReady(this.focus >= 100);
  }

  updateModel(dt, type, progress, heavy = false, combo = 0, weapon = null, speed = 0) {
    this.model.update(dt, { type, progress, heavy, combo, weaponId: this.game.state.weapon }, speed);
  }

  startAttack(heavy) {
    if (this.dead) return;
    const w = this.weapon;
    const isHeavy = heavy;
    this.comboStep = (!heavy && this.comboTimer > 0 && this.state !== 'attack') ? (this.comboStep + 1) % 3 : (!heavy ? this.comboStep : this.comboStep);
    if (this.state !== 'attack') this.comboStep = (!heavy && this.comboTimer > 0) ? (this.comboStep + 1) % 3 : 0;
    const dur = (isHeavy ? 1.08 : 0.66) / w.speed;
    this.stamina = Math.max(0, this.stamina - (isHeavy ? 27 : 13));
    this.staminaRegenDelay = 0.65;
    this.attack = {
      heavy: isHeavy, combo: this.comboStep, time: 0, duration: dur,
      progress: 0, hitDone: false, buffered: null, hitAt: isHeavy ? 0.56 : 0.4,
    };
    this.state = 'attack';
    this.stateTime = 0;
    this.blocking = false;
    // aim
    let aim = this.yaw;
    if (this.lockTarget && this.lockTarget.alive) aim = Math.atan2(this.lockTarget.position.x - this.position.x, this.lockTarget.position.z - this.position.z);
    else {
      // soft aim at nearest in front
      let best = null, bestD = 4.2;
      for (const e of this.world.enemies) {
        if (e.dead) continue;
        const d = flatDist(this.position.x, this.position.z, e.position.x, e.position.z);
        if (d > bestD + e.radius) continue;
        const ang = Math.atan2(e.position.x - this.position.x, e.position.z - this.position.z);
        const diff = Math.abs(((ang - this.yaw + Math.PI) % TAU) - Math.PI);
        if (diff < 0.9 && d < bestD) { bestD = d; best = e; }
      }
      if (best) aim = Math.atan2(best.position.x - this.position.x, best.position.z - this.position.z);
    }
    this.yaw = aim;
    this.game.audio.slash(isHeavy);
    if (isHeavy) this.game.camera.shake(0.02);
  }

  updateAttack(dt, moveDir, moveLen) {
    const a = this.attack;
    a.time += dt;
    a.progress = clamp(a.time / a.duration, 0, 1);
    this.stateTime = a.time;
    // lunge
    if (a.progress > 0.28 && a.progress < 0.72) {
      const power = a.heavy ? 2.3 : 2.8;
      const step = Math.sin(clamp((a.progress - 0.28) / 0.44, 0, 1) * Math.PI) * power * dt;
      this.position.x += Math.sin(this.yaw) * step;
      this.position.z += Math.cos(this.yaw) * step;
    }
    if (!a.hitDone && a.progress >= a.hitAt) {
      a.hitDone = true;
      this.resolveHit(a);
    }
    // chain window
    if (a.buffered && a.progress > 0.58) {
      const buf = a.buffered;
      a.buffered = null;
      this.comboTimer = 0.9;
      this.startAttack(buf === 'heavy');
      return;
    }
    if (a.progress >= 1) {
      this.comboTimer = 0.9;
      this.state = 'idle';
      this.attack = null;
      this.stateTime = 0;
      this.model.resetPose?.();
    }
    this.yaw = dampAngle(this.yaw, this.lockTarget && this.lockTarget.alive
      ? Math.atan2(this.lockTarget.position.x - this.position.x, this.lockTarget.position.z - this.position.z)
      : this.yaw, 18, dt);
    this.model.root.rotation.y = this.yaw;
  }

  resolveHit(a) {
    const w = this.weapon;
    const heavy = a.heavy;
    const base = (heavy ? w.heavy : w.damage) * this.dmgMult;
    const range = w.range * (heavy ? 1.08 : 1);
    const arc = w.arc * (heavy ? 1.05 : 1);
    const crit = Math.random() < 0.14 + this.weaponTier * 0.01;
    let hits = 0;
    for (const e of this.world.enemies) {
      if (e.dead) continue;
      const d = flatDist(this.position.x, this.position.z, e.position.x, e.position.z);
      if (d > range + e.radius) continue;
      const ang = Math.atan2(e.position.x - this.position.x, e.position.z - this.position.z);
      const diff = Math.abs(((ang - this.yaw + Math.PI) % TAU) - Math.PI);
      if (diff > arc / 2 + (e.radius * 0.25)) continue;
      if (Math.abs(e.position.y - this.position.y) > 2.8) continue;
      const dmg = base * rand(0.92, 1.08) * (crit ? 1.65 : 1);
      const res = e.takeDamage(dmg, { heavy, crit });
      hits++;
      this.focus = Math.min(100, this.focus + (e.def.focusHit || 8) * (crit ? 1.3 : 1) * (heavy ? 1.25 : 1));
      this.game.camera.shake(heavy ? 0.09 : 0.035);
      if (heavy || res.killed) this.hitStop = 0.035;
    }
    if (hits > 0) {
      this.game.ui.hitmark();
      this.game.fx.slash(this.position.clone(), this.yaw, range, heavy ? 0xff9a5a : 0xffe0a0, arc, heavy, heavy ? 0.45 : 0.05);
      if (heavy) this.game.fx.ring(this.position, 0xffb57a, 1.6, 0.3, 0.1, 0.4);
    } else {
      this.game.fx.slash(this.position.clone(), this.yaw, range, 0xd9cfb8, arc, heavy, 0.2);
    }
    // attack also breaks enemy projectiles
    for (let i = this.world.projectiles.length - 1; i >= 0; i--) {
      const p = this.world.projectiles[i];
      const d = p.obj.position.distanceTo(this.position.clone().add(new THREE.Vector3(0, 1.2, 0)));
      if (d < range + 0.6) {
        this.game.fx.burst(p.obj.position, p.color, 10, 3, 0.25);
        this.world.scene.remove(p.obj);
        this.world.projectiles.splice(i, 1);
      }
    }
  }

  startDodge(moveDir, moveLen) {
    const dir = new THREE.Vector3(moveDir.x, 0, moveDir.z);
    if (moveLen < 0.05) {
      dir.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    }
    this.dodgeDir.copy(dir).normalize();
    this.dodgeTimer = 0.62;
    this.dodgeProgress = 0;
    this.iframes = 0.38;
    this.invuln = Math.max(this.invuln, 0.38);
    this.stamina = Math.max(0, this.stamina - 21);
    this.staminaRegenDelay = 0.55;
    this.state = 'dodge';
    this.stateTime = 0;
    this.blocking = false;
    this.attack = null;
    this.yaw = Math.atan2(dir.x, dir.z);
    this.game.audio.dodge();
  }

  updateDodge(dt) {
    this.dodgeTimer -= dt;
    this.dodgeProgress = clamp(1 - this.dodgeTimer / 0.62, 0, 1);
    const p = this.dodgeProgress;
    const speed = 9 * (1 - p * 0.55);
    this.position.x += this.dodgeDir.x * speed * dt;
    this.position.z += this.dodgeDir.z * speed * dt;
    this.velocity.set(this.dodgeDir.x * 2, 0, this.dodgeDir.z * 2);
    this.state = 'dodge';
    if (this.dodgeTimer <= 0) {
      this.state = 'idle';
      this.dodgeProgress = 0;
      this.velocity.set(0, 0, 0);
      this.model.rollPivot.rotation.x = 0;
      this.model.visual.position.y = -0.95;
    }
  }

  trySpecial() {
    if (this.dead || this.focus < 100 || this.specialCooldown > 0) {
      if (this.focus < 100) this.game.ui.toast('Focus is not yet full.', '◈');
      return;
    }
    if (['dodge', 'hurt', 'special'].includes(this.state)) return;
    const w = this.weapon;
    this.focus = 0;
    this.blocking = false;
    this.state = 'special';
    this.stateTime = 0;
    this.specialCooldown = 0.6;
    this.special = { time: 0, duration: 1.15, progress: 0, hit: false, weaponId: w.id };
    this.game.audio.special();
    this.game.camera.shake(0.08);
    this.game.ui.objectiveToast(`${w.specialName}`);
    this.game.fx.ring(this.position, w.specialColor, 3, 0.5, 0.1, 0.6);
    if (this.lockTarget && this.lockTarget.alive) {
      this.yaw = Math.atan2(this.lockTarget.position.x - this.position.x, this.lockTarget.position.z - this.position.z);
    }
    if (w.id === 'greatsword') this.model.weaponMount.rotation.x = Math.PI * 0.1;
    if (w.id === 'longsword') this.game.fx.slash(this.position.clone(), this.yaw, 4, 0xffd28a, 5.8, true, 0);
  }

  updateSpecial(dt) {
    const s = this.special;
    s.time += dt;
    s.progress = clamp(s.time / s.duration, 0, 1);
    const w = this.weapon;
    this.stateTime = s.time;
    if (w.id === 'spear' && s.progress > 0.2 && s.progress < 0.6) {
      this.position.x += Math.sin(this.yaw) * 15 * dt;
      this.position.z += Math.cos(this.yaw) * 15 * dt;
      this.invuln = Math.max(this.invuln, 0.1);
      if (Math.random() < 0.5) this.game.fx.hit(this.position.clone().add(new THREE.Vector3(0, 1.1, 0)), 0xa8e0ff, false);
    }
    if (!s.hit && s.progress >= (w.id === 'longsword' ? 0.34 : w.id === 'greatsword' ? 0.58 : 0.36)) {
      s.hit = true;
      this.doSpecialHit();
    }
    if (s.progress >= 1) {
      this.state = 'idle';
      this.special = null;
      this.specialCooldown = 0.4;
    }
    this.model.root.rotation.y = this.yaw;
  }

  doSpecialHit() {
    const w = this.weapon;
    const dmg = w.specialDamage * this.dmgMult;
    if (w.id === 'longsword') {
      let hits = 0;
      for (const e of this.world.enemies) {
        if (e.dead) continue;
        const d = flatDist(this.position.x, this.position.z, e.position.x, e.position.z);
        if (d <= w.specialRadius + e.radius) {
          e.takeDamage(dmg, { heavy: true, crit: false });
          hits++;
        }
      }
      this.game.fx.ring(this.position, 0xffd28a, w.specialRadius, 0.6, 0.08, 0.9);
      for (let i = 0; i < 3; i++) this.game.fx.slash(this.position.clone(), this.yaw + i * TAU / 3, 4.2, 0xffd28a, 5.9, true, 0);
      this.game.camera.shake(0.12);
    } else if (w.id === 'greatsword') {
      for (const e of this.world.enemies) {
        if (e.dead) continue;
        const d = flatDist(this.position.x, this.position.z, e.position.x, e.position.z);
        if (d <= w.specialRadius + e.radius) {
          e.takeDamage(dmg, { heavy: true, crit: false });
        }
      }
      this.game.fx.shockwave(this.position, 0xff9a5a, w.specialRadius);
      this.game.fx.dustRing(this.position, w.specialRadius);
      this.game.camera.shake(0.22);
    } else {
      // spear impale - line damage
      let hits = 0;
      for (const e of this.world.enemies) {
        if (e.dead) continue;
        const d = flatDist(this.position.x, this.position.z, e.position.x, e.position.z);
        const ang = Math.atan2(e.position.x - this.position.x, e.position.z - this.position.z);
        const diff = Math.abs(((ang - this.yaw + Math.PI) % TAU) - Math.PI);
        if (d <= 6 && diff < 0.55) {
          e.takeDamage(dmg, { heavy: true, crit: false });
          hits++;
          this.game.fx.hit(e.chest, 0xa8e0ff, true);
        }
      }
      this.game.fx.beam(this.position.clone().add(new THREE.Vector3(0, 1.1, 0)), this.position.clone().add(new THREE.Vector3(Math.sin(this.yaw) * 6, 1.1, Math.cos(this.yaw) * 6)), 0xa8e0ff);
      this.game.camera.shake(0.1);
    }
    this.game.audio.hit(true);
    this.game.ui.hitmark();
  }

  drinkFlask() {
    if (this.dead || this.flaskAnimating) return;
    if (this.flasks <= 0) { this.game.ui.toast('No flask charges remain.', '✹'); return; }
    if (this.health >= this.maxHealth) { this.game.ui.toast('You are already whole.', '✹'); return; }
    if (!['idle', 'move', 'block'].includes(this.state)) return;
    this.flasks--;
    this.state = 'drink';
    this.drinkTimer = 0.9;
    this.drinkApplied = false;
    this.attack = null;
    this.blocking = false;
    this.game.audio.heal();
    this.game.ui.toast('Ember draught', '✹');
  }

  updateDrink(dt) {
    this.drinkTimer -= dt;
    const p = 1 - this.drinkTimer / 0.9;
    if (!this.drinkApplied && p > 0.45) {
      this.drinkApplied = true;
      const heal = Math.min(60, this.maxHealth - this.health);
      this.health = Math.min(this.maxHealth, this.health + 60);
      this.game.ui.damageNumber(this.position.clone().add(new THREE.Vector3(0, 1.9, 0)), heal, { heal: true });
      this.game.fx.heal(this.position);
    }
    if (this.drinkTimer <= 0) { this.state = 'idle'; this.drinkTimer = 0; }
  }

  regen(dt, paused) {
    if (this.staminaRegenDelay <= 0 || paused) {
      this.stamina = Math.min(this.maxStamina, this.stamina + 24 * dt);
    }
    // slow focus decay when out of combat? keep focus
  }

  takeDamage(amount, source = null) {
    if (this.dead || this.invuln > 0) {
      if (this.invuln > 0) {
        this.game.ui.damageNumber(this.position.clone().add(new THREE.Vector3(0, 1.8, 0)), 0, {});
        this.game.ui.toast('Dodged', '➤');
      }
      return 'dodged';
    }
    // parry / block check
    if (this.blocking) {
      let facing = true;
      if (source && source.position) {
        const ang = Math.atan2(source.position.x - this.position.x, source.position.z - this.position.z);
        const diff = Math.abs(((ang - this.yaw + Math.PI) % TAU) - Math.PI);
        if (diff > 1.25) facing = false;
      }
      if (facing) {
        if (this.blockStart < 0.26 && this.stamina > 12) {
          // perfect parry
          this.focus = Math.min(100, this.focus + 24);
          this.stamina = Math.max(0, this.stamina - 6);
          this.game.audio.parry();
          this.game.fx.hit(this.position.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xfff4c8, true);
          this.game.ui.parryText();
          this.game.camera.shake(0.1);
          if (source?.setStagger) source.setStagger(source.isBoss ? 0.7 : 1.4);
          return 'parried';
        }
        const staminaCost = amount * 1.1;
        if (this.stamina >= staminaCost) {
          this.stamina -= staminaCost;
          const dmg = amount * (this.game.state.weapon === 'longsword' ? 0.16 : 0.38) * (1 - this.armor.defense);
          this.health -= dmg;
          this.game.audio.block();
          this.game.fx.hit(this.position.clone().add(new THREE.Vector3(0, 1.35, 0)), 0xc9c0a8, false);
          this.game.ui.damageNumber(this.position.clone().add(new THREE.Vector3(0, 1.9, 0)), dmg, { player: true });
          this.game.camera.shake(0.07);
          this.staminaRegenDelay = 0.7;
          this.focus = Math.min(100, this.focus + 5);
          if (this.health <= 0) this.die();
          return 'blocked';
        } else {
          // guard break
          this.stamina = 0;
          this.blocking = false;
          this.state = 'hurt';
          this.hurtTimer = 0.6;
          this.staminaRegenDelay = 1.2;
          this.game.audio.block();
          this.game.ui.toast('Guard broken!', '!');
          amount *= 0.7;
        }
      }
    }
    this.invuln = 0.6;
    const dmg = amount * (1 - this.armor.defense);
    this.health -= dmg;
    this.focus = Math.min(100, this.focus + 9);
    this.staminaRegenDelay = 0.8;
    this.hurtTimer = 0.42;
    this.state = 'hurt';
    this.blocking = false;
    this.attack = null;
    this.game.audio.hurt();
    this.game.camera.shake(0.16);
    this.game.ui.damageNumber(this.position.clone().add(new THREE.Vector3(0, 1.9, 0)), dmg, { player: true });
    this.game.fx.hit(this.position.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xff6a5a, false);
    this.game.onPlayerHurt?.(dmg);
    if (this.health <= 0) this.die();
    return 'hit';
  }

  die() {
    if (this.dead) return;
    this.dead = true;
    this.health = 0;
    this.state = 'dead';
    this.deathTimer = 0;
    this.lockTarget = null;
    this.game.camera.lockTarget = null;
    this.game.audio.hurt();
    this.game.fx.death(this.position, 0xff6a5a, false);
  }

  trySwitch(id) {
    if (!this.game.state.weapons.includes(id)) {
      this.game.ui.toast('You have not forged this weapon.', '⚒');
      return;
    }
    if (id === this.game.state.weapon) return;
    if (!['idle', 'move', 'block'].includes(this.state)) return;
    this.setWeapon(id);
    this.attack = null;
    this.blocking = false;
  }

  addFocus(n) { this.focus = clamp(this.focus + n, 0, 100); }
}

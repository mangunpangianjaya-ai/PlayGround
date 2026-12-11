import * as THREE from 'three'
import { createCrawler, createBeast, createFallenKnightModel, createGuardian, createAbyssLord } from './creatures.js'
import { clamp, dampAngle, rand, glowSprite } from './utils.js'

export const ENEMY_DEFS = {
  crawler: {
    name: 'Abyss Crawler', hp: 42, speed: 4.4, radius: 0.55, aggro: 16, poise: 10,
    attack: { range: 2.0, windup: 0.38, active: 0.12, recovery: 0.5, cd: 1.1, dmg: 9, arc: 0.5 },
    essence: 16, gold: 4, mats: { chitin: 1 }, matChance: 0.55, height: 0.95, barY: 1.4
  },
  beast: {
    name: 'Corrupted Beast', hp: 240, speed: 3.7, radius: 1.35, aggro: 22, poise: 46,
    attack: { range: 3.5, windup: 0.66, active: 0.22, recovery: 0.85, cd: 1.9, dmg: 24, arc: 0.45 },
    essence: 95, gold: 38, mats: { hide: 2 }, matChance: 1, height: 2.9, barY: 3.4
  },
  knight: {
    name: 'Fallen Knight', hp: 150, speed: 3.2, radius: 0.75, aggro: 19, poise: 34,
    attack: { range: 3.1, windup: 0.72, active: 0.2, recovery: 0.95, cd: 1.5, dmg: 19, arc: 0.4 },
    essence: 60, gold: 22, mats: { steel: 1 }, matChance: 1, height: 2.0, barY: 2.4
  },
  guardian: {
    name: 'Abyss Guardian', hp: 430, speed: 2.3, radius: 1.5, aggro: 19, poise: 82,
    attack: { range: 4.2, windup: 0.95, active: 0.24, recovery: 1.15, cd: 2.0, dmg: 31, arc: 0.45 },
    essence: 170, gold: 85, mats: { core: 1 }, matChance: 1, height: 4.0, barY: 4.7
  },
  lord: {
    name: 'Vharach, the Abyss Lord', hp: 1250, speed: 3.0, radius: 1.9, aggro: 45, poise: 240,
    attack: { range: 5.3, windup: 0.82, active: 0.24, recovery: 0.95, cd: 1.0, dmg: 34, arc: 0.45 },
    essence: 600, gold: 400, mats: { core: 3 }, matChance: 1, height: 5.2, barY: 6.2, boss: true
  }
}

export class Enemy {
  constructor(game, type, x, z, opts = {}) {
    this.game = game
    this.type = type
    this.def = ENEMY_DEFS[type]
    this.spawn = new THREE.Vector3(x, 0, z)
    this.wanderTarget = new THREE.Vector3(x, 0, z)
    this.wanderT = rand(0, 4)
    this.pos = new THREE.Vector3(x, 0, z)
    this.yaw = rand(0, Math.PI * 2)
    this.hp = this.def.hp * (opts.hpScale || 1)
    this.maxHp = this.hp
    this.poise = this.def.poise
    this.maxPoise = this.poise
    this.state = 'idle'
    this.stateT = 0
    this.cooldown = rand(0.3, 1.2)
    this.specialCd = 3
    this.hitApplied = false
    this.provoked = false
    this.dead = false
    this.removeTimer = 0
    this.flashT = 0
    this.knock = new THREE.Vector3()
    this.dormant = !!opts.dormant
    this.phase = 1
    this.summonStep = 0
    this.dashHits = false
    this.attackAnim = { duration: 0, windup: 0, active: 0, recovery: 0, heavy: true, combo: 0 }

    const model = this.buildModel()
    this.model = model
    this.group = model.group
    this.group.position.set(x, game.world.heightAt(x, z), z)
    this.group.rotation.y = this.yaw
    this.group.userData.enemy = this
    game.enemyGroup.add(this.group)
    if (this.dormant) this.group.visible = true
    this.flashMats = []
    this.collectMats()
    this.aura = null
    this.elite = opts.elite
  }

  buildModel() {
    switch (this.type) {
      case 'crawler': return createCrawler()
      case 'beast': return createBeast()
      case 'knight': return createFallenKnightModel()
      case 'guardian': return createGuardian()
      case 'lord': return createAbyssLord()
    }
  }

  collectMats() {
    const seen = new Map()
    this.group.traverse(o => {
      if (!o.material) return
      if (!seen.has(o.material)) {
        const c = o.material.clone()
        o.material = c
        seen.set(o.material, true)
        const rec = { mat: c, emissive: c.emissive ? c.emissive.clone() : null, intensity: c.emissiveIntensity ?? 1, color: c.color ? c.color.clone() : null }
        this.flashMats.push(rec)
      }
    })
  }

  setAggro() { this.provoked = true }

  update(dt, t) {
    if (this.dead) {
      this.removeTimer += dt
      const k = clamp(this.removeTimer / 1.2, 0, 1)
      this.group.rotation.z = k * (this.type === 'crawler' ? 2.4 : 1.3)
      this.group.position.y = this.game.world.heightAt(this.pos.x, this.pos.z) - Math.max(0, (this.removeTimer - 1.4) * 0.6)
      if (this.removeTimer > 3.0) { this.dispose() }
      return
    }
    if (this.flashT > 0) {
      this.flashT -= dt
      if (this.flashT <= 0) this.restoreMats()
    }
    const player = this.game.player
    const p = player.pos
    const dx = p.x - this.pos.x, dz = p.z - this.pos.z
    const dist = Math.hypot(dx, dz)
    const playerAlive = player.hp > 0
    const def = this.def
    this.stateT += dt
    if (this.cooldown > 0) this.cooldown -= dt
    if (this.specialCd > 0) this.specialCd -= dt
    if (this.knock.lengthSq() > 0.01) {
      const nx = this.pos.x + this.knock.x * dt
      const nz = this.pos.z + this.knock.z * dt
      if (!this.game.world.collides(nx, this.pos.z, def.radius)) this.pos.x = nx
      if (!this.game.world.collides(this.pos.x, nz, def.radius)) this.pos.z = nz
      this.knock.multiplyScalar(Math.exp(-8 * dt))
    }

    if (this.dormant && this.state === 'idle') {
      // dormant boss: unmoving, faint breathing
      this.group.position.y = this.game.world.heightAt(this.pos.x, this.pos.z)
      this.group.rotation.y = this.yaw
      this.model.group.userData.animate?.(dt, t, 0, 0)
      if (this.model.knight) this.model.knight.animate(dt, { speed: 0, state: 'idle', t })
      this.sync()
      return
    }

    let moveSpeed = 0
    let attackP = 0
    if (this.state === 'idle' || this.state === 'patrol') {
      this.wanderT -= dt
      if (this.wanderT <= 0) {
        this.wanderT = rand(3, 6)
        const a = rand(0, Math.PI * 2), r = rand(2, 9)
        this.wanderTarget.set(this.spawn.x + Math.cos(a) * r, 0, this.spawn.z + Math.sin(a) * r)
      }
      const wd = Math.hypot(this.wanderTarget.x - this.pos.x, this.wanderTarget.z - this.pos.z)
      if (wd > 0.6) {
        this.yaw = dampAngle(this.yaw, Math.atan2(this.wanderTarget.x - this.pos.x, this.wanderTarget.z - this.pos.z), 3, dt)
        moveSpeed = def.speed * 0.22
        this.moveForward(moveSpeed, dt)
      }
      if ((playerAlive && dist < def.aggro && !this.dormant) || this.provoked) this.state = 'chase'
    } else if (this.state === 'chase') {
      if (!playerAlive) { this.state = 'idle'; this.provoked = false }
      const hitDist = def.attack.range + def.radius
      if (this.provoked && dist > def.aggro * 2.2) { this.provoked = false; this.state = 'idle' }
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 5.5, dt)
      if (this.type === 'lord' && this.specialCd <= 0 && dist > 6) {
        this.startSpecial(dist, t)
      } else if (dist < hitDist && this.cooldown <= 0) {
        this.startAttack(dist)
      } else if (dist > hitDist * 0.82) {
        moveSpeed = def.speed
        // slight strafe so packs do not fully stack
        this.moveForward(moveSpeed, dt, Math.sin(t * 0.7 + this.spawn.x) * 0.35)
      }
    } else if (this.state === 'windup') {
      attackP = 0.55
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 2.2, dt)
      if (this.stateT >= this.currentWindup) {
        this.state = 'attack'; this.stateT = 0
        this.hitApplied = false
        this.onAttackStart(dist)
      }
    } else if (this.state === 'attack' || this.state === 'dash') {
      attackP = 1
      if (this.state === 'dash') {
        moveSpeed = 24
        this.moveForward(moveSpeed, dt)
        if (!this.dashHits && dist < def.radius + 2.2) {
          this.dashHits = true
          this.game.damagePlayer(30, this)
          this.game.fx.burst(new THREE.Vector3(this.pos.x, this.pos.y + 1.5, this.pos.z), 18, 0xff2a18, 6)
        }
        if (this.stateT > 0.5) { this.state = 'recover'; this.stateT = 0; this.cooldown = 1.4 }
      } else {
        if (!this.hitApplied && this.stateT >= this.currentActive * 0.4) {
          this.hitApplied = true
          this.tryMeleeHit(dist)
        }
        if (this.stateT > this.currentActive) { this.state = 'recover'; this.stateT = 0 }
      }
    } else if (this.state === 'recover') {
      if (this.stateT > this.currentRecovery) {
        this.state = 'chase'; this.stateT = 0
        this.cooldown = this.currentCd
      }
    } else if (this.state === 'stagger') {
      attackP = 0
      if (this.stateT > this.staggerTime) { this.state = 'chase'; this.stateT = 0 }
    } else if (this.state === 'roar') {
      attackP = 0.3
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 2, dt)
      if (this.stateT > 1.3) {
        this.state = 'chase'; this.stateT = 0
        if (this.summonStep === 1) { this.game.summonCrawlers(3, this.pos); this.summonStep = 2 }
        else if (this.summonStep === 3) { this.game.summonCrawlers(4, this.pos); this.summonStep = 4 }
      }
    }

    // boss phase / summons
    if (this.type === 'lord' && !this.dormant) {
      const frac = this.hp / this.maxHp
      if (frac < 0.66 && this.summonStep === 0) { this.summonStep = 1; this.enterRoar() }
      else if (frac < 0.3 && this.summonStep === 2) { this.summonStep = 3; this.enterRoar() }
      if (frac < 0.5 && this.phase === 1) {
        this.phase = 2
        this.game.ui.bossPhase('THE LORD UNBOUND')
        this.game.shake(0.5)
        this.game.audio.roar(0.8)
      }
    }

    // integrate movement
    if (moveSpeed > 0) {
      this.moveForward(moveSpeed, dt)
    }
    // keep out of other enemies
    if (this.type !== 'lord' && !this.dead) {
      for (const other of this.game.enemies) {
        if (other === this || other.dead) continue
        const ddx = this.pos.x - other.pos.x, ddz = this.pos.z - other.pos.z
        const dd = Math.hypot(ddx, ddz)
        if (dd > 0.001 && dd < this.def.radius + other.def.radius) {
          const push = (this.def.radius + other.def.radius - dd) * 0.5
          const nx = this.pos.x + (ddx / dd) * push, nz = this.pos.z + (ddz / dd) * push
          if (!this.game.world.collides(nx, nz, this.def.radius * 0.8)) { this.pos.x = nx; this.pos.z = nz }
        }
      }
    }
    // clamp to bounds
    const b = this.game.world.bounds
    this.pos.x = clamp(this.pos.x, b.minX, b.maxX)
    this.pos.z = clamp(this.pos.z, b.minZ, b.maxZ)
    // animate
    const moveNorm = clamp(moveSpeed / Math.max(1, def.speed), 0, 1.6)
    this.pos.y = this.game.world.heightAt(this.pos.x, this.pos.z)
    this.group.position.set(this.pos.x, this.pos.y, this.pos.z)
    this.group.rotation.y = this.yaw
    if (this.model.knight) {
      const attackState = this.state === 'windup' || this.state === 'attack'
      this.attackAnim.duration = this.currentWindup + this.currentActive + this.currentRecovery || 1.7
      this.attackAnim.windup = this.currentWindup || 0.7
      this.attackAnim.active = this.currentActive || 0.2
      this.attackAnim.recovery = this.currentRecovery || 0.8
      this.model.knight.animate(dt, {
        speed: moveSpeed, state: attackState ? 'attack' : this.state === 'stagger' ? 'hurt' : 'move',
        attack: this.attackAnim, t: this.stateT, blocking: false
      })
    } else {
      this.model.group.userData.animate?.(dt, t, moveNorm, attackP)
    }
    // telegraph eyes
    if (this.aura) this.aura.material.opacity = (this.state === 'windup' ? 0.35 : 0.12) + Math.sin(t * 3) * 0.03
    this.sync()
  }

  enterRoar() {
    this.state = 'roar'; this.stateT = 0
    this.game.audio.roar(0.65)
    this.game.shake(0.25)
    this.game.fx.burst(this.auraPos(2.5), 20, 0xff3a18, 5)
  }

  startSpecial(dist, t) {
    this.specialCd = rand(3.6, 6)
    const roll = Math.random()
    this.specialType = dist > 11 || roll < 0.34 ? 'wave' : roll < 0.72 ? 'dash' : 'slam'
    if (this.specialType === 'wave') {
      this.currentWindup = 1.15; this.currentActive = 0.35; this.currentRecovery = 0.7; this.currentCd = 1.6
      this.state = 'windup'; this.stateT = 0
      this.game.audio.roar(0.35)
      this.game.ui.enemyCry('The Lord gathers the Abyss...')
    } else if (this.specialType === 'dash') {
      this.currentWindup = 0.55; this.currentActive = 0.5; this.currentRecovery = 0.9; this.currentCd = 1.2
      this.state = 'windup'; this.stateT = 0
      this.game.ui.enemyCry('He lunges!')
    } else {
      this.currentWindup = 0.95; this.currentActive = 0.4; this.currentRecovery = 1.0; this.currentCd = 1.6
      this.state = 'windup'; this.stateT = 0
      this.game.ui.enemyCry('The ground trembles...')
    }
  }

  startAttack(dist) {
    const a = this.def.attack
    this.currentWindup = a.windup; this.currentActive = a.active; this.currentRecovery = a.recovery; this.currentCd = a.cd
    if (this.type === 'lord' && this.specialCd <= 0) {
      this.specialCd = 1.5
    }
    this.state = 'windup'; this.stateT = 0
    this.game.audio.enemyWindup(this.type)
    if (this.type === 'lord') this.game.audio.roar(0.25)
  }

  onAttackStart(dist) {
    const a = this.def.attack
    if (this.type === 'lord') {
      if (this.specialType === 'wave' && this.state === 'windup') {
        this.game.fx.wave(new THREE.Vector3(this.pos.x, this.pos.y + 0.5, this.pos.z), 0.45, 24, 27)
        this.game.audio.roar(0.7)
        this.game.shake(0.35)
        this.state = 'recover'; this.stateT = 0
        return
      }
      if (this.specialType === 'slam') {
        this.game.aoeDamage(this.pos, 7.5, 40, this)
        this.game.fx.ring(new THREE.Vector3(this.pos.x, this.pos.y + 0.15, this.pos.z), 7.5, 0xff2a18, 0.7)
        this.game.fx.burst(new THREE.Vector3(this.pos.x, this.pos.y + 0.4, this.pos.z), 40, 0xff6a3a, 9)
        this.game.audio.slam()
        this.game.shake(0.7)
        this.state = 'recover'; this.stateT = 0
        this.game.ui.enemyCry('')
        return
      }
      if (this.specialType === 'dash') {
        this.state = 'dash'; this.stateT = 0; this.dashHits = false
        this.yaw = Math.atan2(this.game.player.pos.x - this.pos.x, this.game.player.pos.z - this.pos.z)
        this.game.audio.dash()
        return
      }
    }
    if (!this.hitApplied) {
      this.tryMeleeHit(dist)
      this.hitApplied = true
    }
  }

  tryMeleeHit(dist) {
    const a = this.def.attack
    const p = this.game.player.pos
    const dx = p.x - this.pos.x, dz = p.z - this.pos.z
    const d = Math.hypot(dx, dz)
    if (d > a.range + this.def.radius) return
    const ang = Math.atan2(dx, dz)
    let diff = Math.abs(((ang - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI)
    if (diff < a.arc * Math.PI) {
      this.game.damagePlayer(a.dmg, this)
    }
  }

  moveForward(speed, dt, strafe = 0) {
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
    const rx = Math.cos(this.yaw), rz = -Math.sin(this.yaw)
    const nx = this.pos.x + (fx + rx * strafe) * speed * dt
    const nz = this.pos.z + (fz + rz * strafe) * speed * dt
    if (!this.game.world.collides(nx, this.pos.z, this.def.radius)) this.pos.x = nx
    if (!this.game.world.collides(this.pos.x, nz, this.def.radius)) this.pos.z = nz
  }

  auraPos(h = 1) { return new THREE.Vector3(this.pos.x, this.pos.y + h, this.pos.z) }

  takeDamage(amount, opts = {}) {
    if (this.dead || this.dormant) return 0
    this.hp -= amount
    this.provoked = true
    this.flashT = 0.11
    this.flashMats.forEach(r => {
      if (r.emissive) { r.mat.emissive.setRGB(1, 0.25, 0.15); r.mat.emissiveIntensity = 2.4 }
      else if (r.mat.color) r.mat.color.setRGB(1, 0.4, 0.3)
    })
    if (this.state === 'idle' || this.state === 'patrol') this.state = 'chase'
    // poise
    this.poise -= (opts.poise || amount * 0.8)
    if (this.poise <= 0 && this.type !== 'lord') {
      this.poise = this.maxPoise
      this.state = 'stagger'; this.stateT = 0
      this.staggerTime = 0.55
      this.game.ui.enemyCry(`${this.def.name} staggers`)
    } else if (this.poise <= 0) {
      this.poise = this.maxPoise
    }
    if (opts.knock) {
      this.knock.set(Math.sin(opts.knockAngle) * opts.knock, 0, Math.cos(opts.knockAngle) * opts.knock)
    }
    this.game.fx.burst(new THREE.Vector3(this.pos.x, this.pos.y + this.def.barY * 0.6, this.pos.z), opts.heavy ? 16 : 9, opts.heavy ? 0xffd28a : 0xff8a4a, 4)
    this.game.audio.hit(opts.heavy ? 1 : 0.6)
    if (this.hp <= 0) {
      this.hp = 0
      this.die()
    }
    return amount
  }

  die() {
    this.dead = true
    this.state = 'dead'
    this.removeTimer = 0
    this.game.audio.enemyDeath(this.type)
    this.game.fx.burst(this.auraPos(1.5), this.def.boss ? 80 : 30, 0xff5a3a, 7)
    this.game.onEnemyKilled(this)
  }

  restoreMats() {
    this.flashMats.forEach(r => {
      if (r.emissive) { r.mat.emissive.copy(r.emissive); r.mat.emissiveIntensity = r.intensity }
      else if (r.color) r.mat.color.copy(r.color)
    })
  }

  sync() {
    this.group.position.set(this.pos.x, this.game.world.heightAt(this.pos.x, this.pos.z), this.pos.z)
    this.group.rotation.y = this.yaw
  }

  dispose() {
    if (this.disposed) return
    this.disposed = true
    this.group.traverse(o => {
      if (o.isMesh) { o.geometry.dispose(); if (o.material) o.material.dispose?.() }
    })
    this.group.removeFromParent()
    const i = this.game.enemies.indexOf(this)
    if (i >= 0) this.game.enemies.splice(i, 1)
  }
}

export function spawnEnemyForType(game, type, x, z, opts = {}) {
  return new Enemy(game, type, x, z, opts)
}

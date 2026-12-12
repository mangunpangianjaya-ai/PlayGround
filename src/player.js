import * as THREE from 'three'
import { Knight } from './knight.js'
import { clamp, dampAngle, lerp } from './utils.js'

export const WEAPONS = {
  sword: {
    name: 'Ashen Longsword', label: 'LONGSWORD & SHIELD', dmg: 26, heavy: 50, cost: 14, heavyCost: 30,
    range: 2.95, arc: 1.15, windup: 0.2, active: 0.1, recovery: 0.3, combo: 3, heavyWindup: 0.52, heavyActive: 0.12, heavyRecovery: 0.45,
    desc: 'Balanced and true. A knight\'s answer to the dark.'
  },
  greatsword: {
    name: 'Gravewarden Greatsword', label: 'GREATSWORD', dmg: 44, heavy: 86, cost: 23, heavyCost: 38,
    range: 3.35, arc: 1.35, windup: 0.36, active: 0.13, recovery: 0.42, combo: 2, heavyWindup: 0.68, heavyActive: 0.16, heavyRecovery: 0.55,
    desc: 'Slow, ruinous, and hungry for poise.'
  },
  spear: {
    name: 'Warden\'s Spear', label: 'SPEAR', dmg: 21, heavy: 42, cost: 11, heavyCost: 23,
    range: 4.15, arc: 0.62, windup: 0.16, active: 0.1, recovery: 0.24, combo: 3, heavyWindup: 0.42, heavyActive: 0.12, heavyRecovery: 0.36,
    desc: 'Keep the Abyss at arm\'s length, and then some.'
  }
}

export class Player {
  constructor(game, skills) {
    this.game = game
    this.knight = new Knight({ weapon: 'sword', eye: 0x9bc4ff })
    this.root = this.knight.root
    game.scene.add(this.root)
    this.pos = new THREE.Vector3(0, 0, 20)
    this.yaw = Math.PI
    this.hp = 152
    this.maxHp = 152
    this.stam = 110
    this.maxStam = 110
    this.hpLag = 1
    this.stamDelay = 0
    this.state = 'idle'
    this.stateT = 0
    this.iframes = 0
    this.hurtT = 0
    this.attack = null
    this.queued = false
    this.comboIndex = 0
    this.comboWindow = 0
    this.blocking = false
    this.weapon = 'sword'
    this.weaponLevel = 1
    this.armorLevel = 1
    this.flasks = 4
    this.maxFlasks = 4
    this.bonusHp = 0
    this.flaskAnim = 0
    this.sprinting = false
    this.stats = { level: 1, vigor: 2, endurance: 2, strength: 2 }
    this.essence = 0
    this.gold = 0
    this.materials = { chitin: 0, hide: 0, steel: 0, core: 0 }
    this.kills = { crawler: 0, beast: 0, knight: 0, guardian: 0, lord: 0 }
    this.playTime = 0
    this.lamp = new THREE.PointLight(0xffc48a, 6.2, 12, 2)
    // Sit above and slightly behind the knight so the cape, pauldrons and
    // helmet stay readable from the third-person camera without a hotspot.
    this.lamp.position.set(0, 3.0, -0.95)
    this.root.add(this.lamp)
    // Cool, shadowless fill in front of the hero for orbiting the camera.
    this.fill = new THREE.PointLight(0x9fc0e8, 2.1, 7, 2)
    this.fill.position.set(0, 1.55, 1.05)
    this.root.add(this.fill)
    this.recompute(true)
    this.hp = this.maxHp
    this.stam = this.maxStam
    this.pos.y = game.world.heightAt(this.pos.x, this.pos.z)
  }

  recompute(full = false) {
    const s = this.stats
    this.maxHp = 120 + s.vigor * 16 + (this.bonusHp || 0)
    this.maxStam = 88 + s.endurance * 11
    this.dmgMult = (1 + (s.strength - 2) * 0.055) * (1 + 0.13 * (this.weaponLevel - 1))
    this.armorRed = Math.min(0.46, 0.05 * this.armorLevel + (this.armorLevel - 1) * 0.02)
    if (full) { this.hp = this.maxHp; this.stam = this.maxStam }
    else { this.hp = Math.min(this.maxHp, this.hp); this.stam = Math.min(this.maxStam, this.stam) }
    this.hpLag = Math.min(1, this.hp / this.maxHp + 0.15)
  }

  get weaponDef() { return WEAPONS[this.weapon] }
  get forward() { return new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw)) }

  setWeapon(kind) {
    if (!WEAPONS[kind]) return
    this.weapon = kind
    this.knight.setWeapon(kind)
  }

  update(dt, game) {
    if (this.hp <= 0) return
    this.playTime += dt
    const input = game.input
    const world = game.world
    if (this.iframes > 0) this.iframes -= dt
    if (this.hurtT > 0) this.hurtT -= dt
    if (this.flaskAnim > 0) this.flaskAnim -= dt
    if (this.comboWindow > 0) this.comboWindow -= dt
    this.stamDelay = Math.max(0, this.stamDelay - dt)

    const locked = game.lockTarget

    // ---------------------------------------------------------------- dodge
    if (input.dodge && this.iframes <= 0 && this.state !== 'dodge' && this.stam >= 22 && this.state !== 'attack') {
      this.state = 'dodge'; this.stateT = 0; this.iframes = 0.34; this.stam -= 22; this.stamDelay = 0.5
      const ax = input.axis.x, ay = input.axis.y
      let dx, dz
      if (Math.abs(ax) + Math.abs(ay) > 0.1) {
        const f = game.camForward(), r = game.camRight()
        dx = f.x * ay + r.x * ax; dz = f.z * ay + r.z * ax
      } else {
        dx = Math.sin(this.yaw); dz = Math.cos(this.yaw)
      }
      const len = Math.hypot(dx, dz) || 1
      this.dodgeDir = new THREE.Vector3(dx / len, 0, dz / len)
      this.yaw = Math.atan2(this.dodgeDir.x, this.dodgeDir.z)
      this.audio?.dodge?.()
      game.audio.dodge()
      input.dodge = false
    }
    if (this.state === 'dodge') {
      this.stateT += dt
      const p = clamp(this.stateT / 0.55, 0, 1)
      const speed = 12.5 * (1 - p * 0.75)
      this.move(this.dodgeDir.x * speed * dt, this.dodgeDir.z * speed * dt, 0.35)
      if (this.stateT >= 0.55) { this.state = 'idle'; this.stateT = 0 }
      this.applyTransform(dt, true)
      return
    }

    // ---------------------------------------------------------------- attacks
    if (input.attack && this.state !== 'attack' && this.state !== 'hurt') {
      if (this.stam >= this.weaponDef.cost) this.startAttack(false)
      else game.ui.flashStamina()
      input.attack = false
    }
    if (input.heavy && this.state !== 'attack' && this.state !== 'hurt') {
      if (this.stam >= this.weaponDef.heavyCost) this.startAttack(true)
      else game.ui.flashStamina()
      input.heavy = false
    }
    if (this.state === 'attack' && input.attack) {
      this.queued = true
      input.attack = false
    }

    if (this.state === 'attack') {
      this.stateT += dt
      const a = this.attack
      const total = a.windup + a.active + a.recovery
      // step into the swing
      if (this.stateT < a.windup) {
        const step = 1.1 * dt
        const f = this.attackDir
        this.move(f.x * step, f.z * step, 0.3)
      }
      // damage frame
      if (!a.hitDone && this.stateT >= a.windup) {
        a.hitDone = true
        this.doHit(a)
      }
      if (this.stateT >= total) {
        this.state = 'idle'; this.stateT = 0
        this.attack = null
        if (this.queued) {
          this.queued = false
          const next = this.comboIndex + 1
          const cost = a.heavy ? this.weaponDef.heavyCost : this.weaponDef.cost
          if (next < this.weaponDef.combo && this.stam >= cost && this.weapon !== 'greatsword') {
            this.comboIndex = next
            this.startAttack(false, next)
          } else {
            this.comboIndex = 0
          }
        } else {
          this.comboIndex = 0
        }
      }
      this.stamDelay = Math.max(this.stamDelay, 0.25)
      this.applyTransform(dt)
      return
    }

    // ---------------------------------------------------------------- block
    this.blocking = input.block && this.state !== 'dodge' && input.axis && this.stam > 4 && !locked ? true : input.block && this.stam > 4
    if (this.blocking) {
      this.state = 'block'
      this.stamDelay = 0.5
    } else if (this.state === 'block') {
      this.state = 'idle'
    }

    // ---------------------------------------------------------------- move
    let ax = input.axis.x, ay = input.axis.y
    const mag = Math.min(1, Math.hypot(ax, ay))
    const moving = mag > 0.08
    const f = game.camForward(), r = game.camRight()
    let dirX = f.x * ay + r.x * ax
    let dirZ = f.z * ay + r.z * ax
    const dlen = Math.hypot(dirX, dirZ)
    if (dlen > 0.001) { dirX /= dlen; dirZ /= dlen }

    this.sprinting = input.sprint && moving && this.stam > 2 && !this.blocking
    let speed = this.blocking ? 2.5 : this.sprinting ? 8.4 : 5.4
    if (this.sprinting) { this.stam = Math.max(0, this.stam - 13 * dt); this.stamDelay = 0.4 }
    if (moving) {
      this.move(dirX * speed * mag * dt, dirZ * speed * mag * dt)
      if (locked) {
        const t = game.lockTarget
        this.yaw = dampAngle(this.yaw, Math.atan2(t.pos.x - this.pos.x, t.pos.z - this.pos.z), 12, dt)
      } else {
        this.yaw = dampAngle(this.yaw, Math.atan2(dirX, dirZ), 12, dt)
      }
      if (this.state !== 'block') this.state = 'move'
    } else if (this.state === 'move') {
      this.state = 'idle'
    }

    // ---------------------------------------------------------------- heal
    if (input.heal) {
      if (this.flasks > 0 && this.hp < this.maxHp && this.flaskAnim <= 0) {
        this.flasks--
        this.hp = Math.min(this.maxHp, this.hp + 62)
        this.flaskAnim = 0.9
        game.audio.heal()
        game.fx.burst(new THREE.Vector3(this.pos.x, this.pos.y + 1.4, this.pos.z), 22, 0xffd27a, 2.4)
        game.ui.toast(`Flask used — ${this.flasks} remain`)
      } else if (this.flasks <= 0) {
        game.ui.toast('Your flask is empty. Rest at the shrine.')
      }
      input.heal = false
    }
    if (input.lock) {
      game.toggleLock()
      input.lock = false
    }

    // ---------------------------------------------------------------- stamina
    if (this.stamDelay <= 0 && !this.sprinting) {
      this.stam = Math.min(this.maxStam, this.stam + (this.blocking ? 10 : 24) * dt)
    }
    this.hpLag = lerp(this.hpLag, this.hp / this.maxHp, 1 - Math.exp(-3 * dt))

    this.applyTransform(dt)
  }

  startAttack(heavy, combo = 0) {
    const w = this.weaponDef
    this.comboIndex = combo
    const windup = heavy ? w.heavyWindup : w.windup
    const active = heavy ? w.heavyActive : w.active
    const recovery = heavy ? w.heavyRecovery : w.recovery
    this.attack = {
      heavy, combo, windup, active, recovery, hitDone: false,
      dmg: (heavy ? w.heavy : w.dmg) * this.dmgMult,
      range: w.range + (heavy ? 0.3 : 0),
      arc: w.arc + (heavy ? 0.12 : 0),
      duration: windup + active + recovery
    }
    this.state = 'attack'; this.stateT = 0
    this.stam = Math.max(0, this.stam - (heavy ? w.heavyCost : w.cost))
    this.stamDelay = 0.55
    // face lock target
    if (this.game.lockTarget) {
      const t = this.game.lockTarget
      this.yaw = Math.atan2(t.pos.x - this.pos.x, t.pos.z - this.pos.z)
    }
    this.attackDir = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw))
    this.game.audio.swing(heavy)
  }

  doHit(a) {
    const g = this.game
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw)
    let hitAny = false
    const origin = new THREE.Vector3(this.pos.x, this.pos.y + 1.2, this.pos.z)
    for (const e of g.enemies) {
      if (e.dead || e.dormant) continue
      const dx = e.pos.x - this.pos.x, dz = e.pos.z - this.pos.z
      const d = Math.hypot(dx, dz)
      if (d > a.range + e.def.radius) continue
      const ang = Math.atan2(dx, dz)
      let diff = Math.abs(((ang - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI)
      if (diff > a.arc) continue
      const dmg = a.dmg * (Math.random() < 0.12 ? 1.6 : 1)
      const crit = dmg > a.dmg
      e.takeDamage(dmg, {
        poise: (a.heavy ? 45 : 18) * (1 + this.weaponLevel * 0.1),
        knock: e.type === 'lord' ? 0 : a.heavy ? 2.6 : 1.2,
        knockAngle: this.yaw, heavy: a.heavy,
        crit
      })
      g.spawnDamageNumber(e.auraPos(e.def.barY * 0.8), dmg, crit)
      hitAny = true
      if (e.type === 'lord' && e.state === 'windup' && a.heavy) {
        // heavy attacks can break the Lord's lesser wind-ups
        e.poise -= 20
      }
    }
    const tp = new THREE.Vector3(origin.x + fx * a.range * 0.55, origin.y + 0.5, origin.z + fz * a.range * 0.55)
    if (hitAny) {
      g.fx.burst(tp, a.heavy ? 26 : 14, 0xffca7a, a.heavy ? 7 : 4.5)
      g.hitStop = a.heavy ? 0.075 : 0.04
      g.shake(a.heavy ? 0.42 : 0.2)
      g.audio.hit(a.heavy ? 1 : 0.6)
    } else {
      g.fx.burst(tp, 4, 0x9fb0c0, 1.5)
    }
  }

  move(dx, dz, radius = 0.4) {
    const w = this.game.world
    const nx = this.pos.x + dx
    if (!w.collides(nx, this.pos.z, radius)) this.pos.x = nx
    const nz = this.pos.z + dz
    if (!w.collides(this.pos.x, nz, radius)) this.pos.z = nz
    const b = w.bounds
    this.pos.x = clamp(this.pos.x, b.minX + 1, b.maxX - 1)
    this.pos.z = clamp(this.pos.z, b.minZ + 1, b.maxZ - 1)
  }

  applyTransform(dt, dodge = false) {
    const w = this.game.world
    this.pos.y = w.heightAt(this.pos.x, this.pos.z)
    this.root.position.copy(this.pos)
    if (this.state === 'dodge') {
      const p = clamp(this.stateT / 0.55, 0, 1)
      this.root.rotation.y = this.yaw + Math.sin(p * Math.PI) * 0.4
    } else {
      this.root.rotation.y = this.yaw
    }
    const speed = this.state === 'move' ? (this.sprinting ? 8.4 : 5.4) : 0
    const blocking = this.state === 'block'
    let attack = null
    let state = this.state
    let t = this.stateT
    if (this.state === 'attack') { attack = this.attack; state = 'attack' }
    else if (this.state === 'dodge') state = 'dodge'
    else if (this.state === 'block') state = 'idle'
    else if (this.hurtT > 0) state = 'hurt'
    this.knight.animate(dt, { speed: this.state === 'move' ? (this.sprinting ? 6 : 4.5) : 0, state, attack, t, blocking })
    if (this.knight.glow) this.knight.glow.material.opacity = 0.06
    this.lamp.intensity = 6.2 + Math.sin(this.playTime * 5) * 0.6
    // hurt flash on hero
    const flash = this.hurtT > 0
    this.knight.root.traverse(o => {
      if (!o.isMesh || !o.material || !o.material.emissive || o.material === this.knight.eyeMat) return
      const base = o.material.userData.baseEmissive
      if (!base) return
      if (flash) o.material.emissive.setRGB(base.r + 0.2, base.g + 0.008, base.b + 0.004)
      else o.material.emissive.copy(base)
    })
  }

  damage(amount, source) {
    if (this.hp <= 0) return
    if (this.iframes > 0) return
    const g = this.game
    let dmg = amount * (1 - this.armorRed)
    let blocked = false
    if (this.state === 'block') {
      const cost = amount * 0.9
      if (this.stam >= cost) {
        this.stam -= cost
        dmg *= 0.16
        blocked = true
        g.audio.block()
        g.fx.burst(new THREE.Vector3(this.pos.x + Math.sin(this.yaw) * 1.1, this.pos.y + 1.2, this.pos.z + Math.cos(this.yaw) * 1.1), 14, 0xbfe0ff, 4)
      } else {
        this.stam = 0
        dmg *= 0.7
        this.state = 'hurt'; this.hurtT = 0.4
        g.ui.toast('Guard broken!')
      }
      this.stamDelay = 0.8
    }
    this.hp = Math.max(0, this.hp - dmg)
    this.iframes = 0.32
    if (!blocked) {
      this.hurtT = 0.28
      this.state = this.state === 'attack' ? 'idle' : this.state
      this.attack = null
      g.audio.playerHurt()
      g.shake(0.38)
    }
    if (source) {
      const dx = this.pos.x - source.pos.x, dz = this.pos.z - source.pos.z
      const d = Math.hypot(dx, dz) || 1
      this.move(dx / d * 0.55, dz / d * 0.55)
    }
    g.ui.damageFlash(blocked ? 0.15 : 0.45)
    if (this.hp <= 0) {
      this.hp = 0
      this.state = 'dead'
      g.onPlayerDeath()
    }
  }

  useFlask() { this.game.input.heal = true }

  reset() {
    this.hp = this.maxHp
    this.stam = this.maxStam
    this.flasks = this.maxFlasks
    this.state = 'idle'
    this.attack = null
    this.iframes = 0
    this.hurtT = 0
    this.queued = false
  }

  dispose() {
    this.root.removeFromParent()
    this.knight.dispose()
  }
}

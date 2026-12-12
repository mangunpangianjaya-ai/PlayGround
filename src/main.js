import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { World } from './world.js'
import { Player, WEAPONS } from './player.js'
import { spawnEnemyForType } from './enemies.js'
import { InputManager } from './input.js'
import { UI } from './ui.js'
import { AudioManager } from './audio.js'
import { QUESTS, SMITH_LINES, MERCHANT_LINES, CAPTAIN_LINES } from './game-data.js'
import { clamp, damp, dampAngle, rand, glowTexture } from './utils.js'

const SAVE_KEY = 'abyssbound_save_v2'

class Game {
  constructor() {
    this.state = 'title'
    this.paused = false
    this.menuOpen = false
    this.transitioning = false
    this.time = 0
    this.titleT = 0
    this.camYaw = 0
    this.camPitch = 0.16
    this.camDist = 5.7
    this.camPos = new THREE.Vector3()
    this.camTarget = new THREE.Vector3()
    this.shakeAmt = 0
    this.hitStop = 0
    this.enemies = []
    this.lockTarget = null
    this.rings = []
    this.waves = []
    this.quests = QUESTS
    this.questIndex = 0
    this.questBase = { crawler: 0, beast: 0, knight: 0, guardian: 0, lord: 0 }
    this.questReady = false
    this.questSig = ''
    this.bossDefeated = false
    this.victoryShown = false
    this.openedChests = new Set()
    this.currentInteract = null
    this.weapons = WEAPONS
    this.lastKilled = 0
    this.saveData = null

    this.initThree()
    this.world = new World(this.scene, this.renderer)
    this.world.load('fortress')
    this.enemyGroup = new THREE.Group()
    this.enemyGroup.name = 'enemies'
    this.scene.add(this.enemyGroup)
    this.player = new Player(this)
    this.player.pos.copy(this.world.spawn)
    this.player.pos.y = this.world.heightAt(this.player.pos.x, this.player.pos.z)
    this.player.yaw = this.world.spawnYaw
    this.player.root.position.copy(this.player.pos)
    this.player.root.rotation.y = this.player.yaw

    this.ui = new UI(this)
    this.audio = new AudioManager()
    this.input = new InputManager(this)
    this.fx = {
      burst: (pos, count, color, speed) => this.world.burst(pos, count, color, speed),
      ring: (pos, radius, color, duration) => this.spawnRing(pos, radius, color, duration),
      wave: (pos, delay, maxR, dmg) => this.spawnWave(pos, delay, maxR, dmg)
    }

    this.loadMeta()
    this.bindTitle()
    this.setupTitle()
    this.ui.showLoading(true)
    this.snapCamera()
    requestAnimationFrame(() => {
      this.ui.showLoading(false)
      this.clock = new THREE.Clock()
      this.loop()
    })
    window.__game = this
  }

  // ------------------------------------------------------------ three
  initThree() {
    const canvas = document.getElementById('game')
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6))
    this.renderer.setSize(window.innerWidth, window.innerHeight)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.32
    this.renderer.outputColorSpace = THREE.SRGBColorSpace
    this.scene = new THREE.Scene()
    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 900)
    this.composer = new EffectComposer(this.renderer)
    this.composer.addPass(new RenderPass(this.scene, this.camera))
    this.bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.5, 0.72, 0.9)
    this.composer.addPass(this.bloom)
    this.composer.addPass(new OutputPass())
    window.addEventListener('resize', () => this.onResize())
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.state === 'playing' && !this.menuOpen) this.openPause()
    })
  }

  onResize() {
    const w = window.innerWidth, h = window.innerHeight
    this.camera.aspect = w / h
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w, h)
    this.composer.setSize(w, h)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.input?.isTouch ? 1.3 : 1.6))
  }

  setupTitle() {
    this.state = 'title'
    this.ui.hideAllHUD()
    this.ui.setTitleVisible(true)
    this.ui.hideInteract()
    this.ui.updateQuest(QUESTS[0], 0, false, 0)
    this.titleT = 0
    this.world.fogGate && (this.world.fogGate.open = false)
    this.updateTitleCamera(0)
  }

  updateTitleCamera(dt) {
    this.titleT += dt
    const a = 0.55 + Math.sin(this.titleT * 0.05) * 0.5 + this.titleT * 0.012
    const r = 32 + Math.sin(this.titleT * 0.07) * 3
    this.camera.position.set(Math.sin(a) * r, 12.5 + Math.sin(this.titleT * 0.1) * 1.8, Math.cos(a) * r)
    this.camera.lookAt(0, 6.5, -3)
  }

  // ------------------------------------------------------------ title / start
  bindTitle() {
    document.getElementById('btn-start').addEventListener('click', () => this.startGame(false))
    document.getElementById('btn-continue').addEventListener('click', () => this.startGame(true))
    document.getElementById('btn-how').addEventListener('click', () => {
      this.audio.init()
      this.ui.dialogue({
        title: 'How to Play',
        text: 'Explore the Abysslands, fulfil hunting contracts, and return to the Bastion to claim your rewards. WASD to move. Mouse to look. LMB light attack, Q heavy attack, RMB block, Space dodge. F locks onto a target. H drinks a flask. E interacts. TAB opens your character sheet. Stamina governs every strike and roll — manage it. Death scatters 25% of your essence.',
        options: [{ label: 'Understood', primary: true }]
      })
    })
    document.getElementById('btn-intro-skip').addEventListener('click', () => {
      document.getElementById('intro-screen').classList.add('hidden')
      this.refreshMenuState()
    })
  }

  startGame(continueSave) {
    this.audio.init()
    this.audio.ui()
    if (continueSave && this.saveData) {
      this.applySave(this.saveData)
    } else {
      this.resetProgress()
    }
    this.ui.setTitleVisible(false)
    document.getElementById('intro-screen').classList.add('hidden')
    this.ui.showHUD()
    this.ui.hideDeath()
    this.ui.hideVictory()
    this.ui.hidePause()
    this.ui.closeAllPanels(true)
    this.state = 'playing'
    this.paused = false
    this.menuOpen = false
    this.questReady = false
    this.transitioning = false

    const zone = continueSave && this.saveData ? this.saveData.zone : 'fortress'
    const pos = continueSave && this.saveData ? this.saveData.pos : null
    this.loadZone(zone, { spawn: pos ? new THREE.Vector3(pos.x, 0, pos.z) : null, silent: false })
    if (continueSave && this.saveData) this.applySaveLate(this.saveData)

    this.audio.setZone(zone)
    if (this.input.isTouch) this.input.showMobileControls(true)
    this.updateQuestUI()
    this.ui.showLoading(false)
    this.snapCamera()
    this.refreshMenuState()
    this.input.requestLock()
    this.save()
    if (!continueSave) {
      setTimeout(() => {
        if (this.state !== 'playing') return
        this.ui.toast('Contract accepted — ' + QUESTS[this.questIndex].title, 'gold')
        this.ui.subtitle('"Beyond the wall, the Abyss is waiting. It has been waiting for you."', 6)
      }, 1800)
    } else {
      this.ui.toast('The hunt continues.', 'gold')
    }
  }

  resetProgress() {
    const p = this.player
    p.stats = { level: 1, vigor: 2, endurance: 2, strength: 2 }
    p.weapon = 'sword'
    p.weaponLevel = 1
    p.armorLevel = 1
    p.flasks = 4
    p.maxFlasks = 4
    p.bonusHp = 0
    p.essence = 0
    p.gold = 0
    p.materials = { chitin: 0, hide: 0, steel: 0, core: 0 }
    p.kills = { crawler: 0, beast: 0, knight: 0, guardian: 0, lord: 0 }
    p.knight.setWeapon('sword')
    p.recompute(true)
    p.reset()
    this.questIndex = 0
    this.questBase = { crawler: 0, beast: 0, knight: 0, guardian: 0, lord: 0 }
    this.questReady = false
    this.questSig = ''
    this.bossDefeated = false
    this.victoryShown = false
    this.openedChests.clear()
    this.lockTarget = null
    this.enemies.forEach(e => e.dispose())
    this.enemies = []
  }

  // ------------------------------------------------------------ zones
  loadZone(zone, opts = {}) {
    this.enemies.forEach(e => e.dispose())
    this.enemies = []
    this.lockTarget = null
    this.currentInteract = null
    this.ui.hideInteract()
    this.ui.hideBoss()
    this.world.load(zone)
    this.enemyGroup.clear()
    this.applyChestState()
    if (zone === 'abyss') this.spawnAbyssEnemies()
    const spawn = opts.spawn || this.world.spawn
    const p = this.player
    p.pos.set(spawn.x, 0, spawn.z)
    p.pos.y = this.world.heightAt(p.pos.x, p.pos.z)
    p.yaw = opts.yaw ?? this.world.spawnYaw
    p.state = 'idle'
    p.attack = null
    p.hurtT = 0
    p.iframes = 0
    p.root.position.copy(p.pos)
    p.root.rotation.y = p.yaw
    this.camYaw = p.yaw + Math.PI
    const portrait = window.innerWidth / window.innerHeight < 0.85
    this.camPitch = portrait ? 0.2 : 0.16
    this.camDist = portrait ? 6.4 : 5.7
    this.shakeAmt = 0
    this.hitStop = 0
    this.snapCamera()
    this.audio.setZone(zone)
    this.world.fogGate && (this.world.fogGate.open = this.bossDefeated)
    if (this.world.fogBarrier) this.world.fogBarrier.open = this.bossDefeated
    if (!opts.silent) {
      this.ui.zoneBanner(this.world.areaName, this.world.areaSub, zone === 'fortress' ? 'THE LAST LIGHT' : 'BEYOND THE WALL')
      this.ui.hideInteract()
    }
    this.questSig = ''
    this.updateQuestUI()
    document.body.classList.toggle('in-abyss', zone === 'abyss')
  }

  spawnAbyssEnemies() {
    const groups = [
      [-30, 112, 'crawler', 4], [-54, 88, 'crawler', 3], [-10, 126, 'crawler', 4],
      [-72, 58, 'crawler', 3], [-42, 142, 'crawler', 2], [-86, 30, 'crawler', 2],
      [-58, 27, 'knight', 2], [64, 52, 'crawler', 2]
    ]
    for (const [x, z, type, n] of groups) {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(0, 1)
        const r = n > 1 ? 2.2 + rand(0, 3.2) : 0
        this.spawnEnemy(type, x + Math.cos(a) * r, z + Math.sin(a) * r)
      }
    }
    this.spawnEnemy('beast', 62, 36)
    this.spawnEnemy('beast', -96, 128)
    this.spawnEnemy('guardian', 16, -52)
    if (!this.bossDefeated) {
      const boss = this.spawnEnemy('lord', this.world.bossSpawn.x, this.world.bossSpawn.z, { dormant: true })
      this.boss = boss
    }
  }

  spawnEnemy(type, x, z, opts = {}) {
    const e = spawnEnemyForType(this, type, x, z, opts)
    this.enemies.push(e)
    return e
  }

  summonCrawlers(n, pos) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), r = rand(2.5, 6)
      let x = pos.x + Math.cos(a) * r, z = pos.z + Math.sin(a) * r
      if (this.world.collides(x, z, 0.6)) { x = pos.x + Math.cos(a + 1.5) * r; z = pos.z + Math.sin(a + 1.5) * r }
      this.spawnEnemy('crawler', x, z, { hpScale: 0.7 })
    }
    this.world.burst(new THREE.Vector3(pos.x, pos.y + 2, pos.z), 40, 0xff3a18, 6)
  }

  applyChestState() {
    for (const c of this.world.chests) {
      const key = this.chestKey(c)
      if (this.openedChests.has(key)) {
        c.opened = true
        if (c.mesh.userData.lid) c.mesh.userData.lid.rotation.x = -1.9
        if (c.mesh.userData.glow) c.mesh.userData.glow.visible = false
      }
    }
    this.world.interactables = this.world.interactables.filter(it => {
      if (it.type !== 'chest') return true
      return !this.openedChests.has(this.chestKey({ x: it.x, z: it.z }))
    })
  }

  chestKey(c) { return `${Math.round(c.x)},${Math.round(c.z)}` }

  travel(zone, spawn = null) {
    if (this.transitioning || this.state !== 'playing') return
    this.transitioning = true
    this.menuOpen = true
    this.input.block = false
    this.audio.ui()
    this.ui.fadeOut(() => {
      this.loadZone(zone, { spawn, silent: false })
      this.state = 'playing'
      this.paused = false
      this.save()
      setTimeout(() => this.ui.fadeIn(), 120)
      setTimeout(() => { this.transitioning = false; this.refreshMenuState() }, 800)
    })
  }

  // ------------------------------------------------------------ camera
  camForward() {
    return { x: -Math.sin(this.camYaw), z: -Math.cos(this.camYaw) }
  }
  camRight() {
    return { x: Math.cos(this.camYaw), z: -Math.sin(this.camYaw) }
  }

  snapCamera() {
    const t = new THREE.Vector3(this.player.pos.x, this.player.pos.y + 1.55, this.player.pos.z)
    const cp = Math.cos(this.camPitch)
    const sideX = Math.cos(this.camYaw) * 0.82, sideZ = -Math.sin(this.camYaw) * 0.82
    this.camPos.set(
      this.player.pos.x + Math.sin(this.camYaw) * cp * this.camDist + sideX,
      t.y + Math.sin(this.camPitch) * this.camDist + 0.35,
      this.player.pos.z + Math.cos(this.camYaw) * cp * this.camDist + sideZ
    )
    const ground = this.world.heightAt(this.camPos.x, this.camPos.z) + 0.6
    if (this.camPos.y < ground) this.camPos.y = ground
    this.camTarget.set(t.x + sideX * 0.28, t.y, t.z + sideZ * 0.28)
    this.camera.position.copy(this.camPos)
    this.camera.lookAt(this.camTarget)
  }

  updateCamera(dt) {
    const p = this.player
    if (this.lockTarget) {
      const t = this.lockTarget
      if (t.dead || t.dormant || Math.hypot(t.pos.x - p.pos.x, t.pos.z - p.pos.z) > 34) this.lockTarget = null
      else {
        const bearing = Math.atan2(t.pos.x - p.pos.x, t.pos.z - p.pos.z)
        this.camYaw = dampAngle(this.camYaw, bearing + Math.PI, 2.4, dt)
        if (p.state !== 'attack' && p.state !== 'dodge') p.yaw = dampAngle(p.yaw, bearing, 10, dt)
      }
    }
    const tx = p.pos.x, ty = p.pos.y + 1.55, tz = p.pos.z
    const cp = Math.cos(this.camPitch), sp = Math.sin(this.camPitch)
    const sideX = Math.cos(this.camYaw) * 0.82, sideZ = -Math.sin(this.camYaw) * 0.82
    const dx = Math.sin(this.camYaw) * cp * this.camDist
    const dz = Math.cos(this.camYaw) * cp * this.camDist
    const desired = new THREE.Vector3(tx + dx + sideX, ty + sp * this.camDist + 0.32, tz + dz + sideZ)
    // shorten the boom if the ground intrudes
    let minY = -Infinity
    for (let s = 0.35; s <= 1.001; s += 0.16) {
      const gx = tx + dx * s, gz = tz + dz * s
      const gh = this.world.heightAt(gx, gz) + 0.45
      const lineY = ty + (desired.y - ty) * s
      if (lineY < gh) { desired.set(tx + dx * (s - 0.1), Math.max(gh, ty + 0.5), tz + dz * (s - 0.1)); break }
    }
    // Don't let a brazier, chest or NPC sit between the camera and the hero.
    this.clearCameraBoom(tx, ty, tz, desired)
    this.camPos.lerp(desired, 1 - Math.exp(-11 * dt))
    this.camTarget.lerp(new THREE.Vector3(tx + sideX * 0.28, ty, tz + sideZ * 0.28), 1 - Math.exp(-15 * dt))
    const sh = this.shakeAmt
    this.camera.position.copy(this.camPos)
    if (sh > 0.001) {
      this.camera.position.x += rand(-sh, sh) * 0.5
      this.camera.position.y += rand(-sh, sh) * 0.35
      this.camera.position.z += rand(-sh, sh) * 0.5
    }
    this.camera.lookAt(this.camTarget.x, this.camTarget.y, this.camTarget.z)
    this.shakeAmt *= Math.exp(-6 * dt)
  }

  shake(amount) { this.shakeAmt = Math.max(this.shakeAmt, amount * 0.55) }

  // Pull the camera in when a prop would sit between it and the knight.
  clearCameraBoom(tx, ty, tz, desired) {
    const dx = desired.x - tx, dy = desired.y - ty, dz = desired.z - tz
    const len2 = dx * dx + dz * dz
    if (len2 < 0.01) return
    let cut = 1
    const test = (wx, wz, r, top) => {
      const px = wx - tx, pz = wz - tz
      const t = (px * dx + pz * dz) / len2
      if (t <= 0.14 || t >= cut) return
      const cx = tx + dx * t, cz = tz + dz * t
      if (Math.hypot(wx - cx, wz - cz) > r) return
      if (ty + dy * t > top + 0.3) return
      cut = Math.max(0.18, t - 0.05)
    }
    const v = this._boomVec || (this._boomVec = new THREE.Vector3())
    for (const c of this.world.chests) {
      if (!c.mesh) continue
      c.mesh.getWorldPosition(v)
      test(v.x, v.z, 0.95, 1.15)
    }
    for (const f of this.world.flames) {
      if (!f.getWorldPosition) continue
      f.getWorldPosition(v)
      if (Math.hypot(v.x - tx, v.z - tz) > 14) continue
      const s = Math.min(f.scale?.x || 1, 1.3)
      test(v.x, v.z, 0.85 * s, 2.8 * Math.min(s, 1.15))
    }
    for (const n of this.world.npcs) {
      const g = n.group
      if (!g) continue
      g.getWorldPosition(v)
      test(v.x, v.z, 0.8, 2.1)
    }
    // Walls, houses and thick trees: clip the boom at the first entry point.
    const a2 = dx * dx + dz * dz
    for (const c of this.world.colliders) {
      const reach = (c.type === 'box' ? Math.max(c.hx, c.hz) : c.r) + 18
      if (Math.hypot(c.x - tx, c.z - tz) > reach) continue
      if (c.type === 'circle') {
        const fx = tx - c.x, fz = tz - c.z, r = c.r + 0.28
        const b = 2 * (fx * dx + fz * dz)
        const cc = fx * fx + fz * fz - r * r
        const disc = b * b - 4 * a2 * cc
        if (disc < 0) continue
        const te = (-b - Math.sqrt(disc)) / (2 * a2)
        if (te > 0.14 && te < cut) cut = Math.max(0.17, te - 0.03)
      } else {
        const pad = 0.25
        let tmin = 0, tmax = 1, miss = false
        for (const [p, d, min, max] of [
          [tx, dx, c.x - c.hx - pad, c.x + c.hx + pad],
          [tz, dz, c.z - c.hz - pad, c.z + c.hz + pad]
        ]) {
          if (Math.abs(d) < 1e-6) { if (p < min || p > max) { miss = true; break } }
          else {
            let t1 = (min - p) / d, t2 = (max - p) / d
            if (t1 > t2) { const s = t1; t1 = t2; t2 = s }
            tmin = Math.max(tmin, t1); tmax = Math.min(tmax, t2)
            if (tmin > tmax) { miss = true; break }
          }
        }
        if (!miss && tmin > 0.14 && tmin < cut) cut = Math.max(0.17, tmin - 0.03)
      }
    }
    if (cut < 1) {
      const target = this._boomTarget || (this._boomTarget = new THREE.Vector3())
      target.set(tx, ty, tz)
      desired.lerpVectors(target, desired, cut)
    }
  }

  // ------------------------------------------------------------ fx
  spawnRing(pos, radius, color, duration = 0.7) {
    const geo = new THREE.RingGeometry(0.86, 1, 56)
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.rotation.x = -Math.PI / 2
    mesh.position.set(pos.x, this.world.heightAt(pos.x, pos.z) + 0.22, pos.z)
    mesh.scale.setScalar(0.5)
    this.scene.add(mesh)
    this.rings.push({ mesh, t: 0, duration, radius })
  }

  spawnWave(pos, delay, maxR, dmg) {
    const geo = new THREE.RingGeometry(0.9, 1, 64)
    const mat = new THREE.MeshBasicMaterial({ color: 0xff2a18, transparent: true, opacity: 0, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
    const mesh = new THREE.Mesh(geo, mat)
    mesh.rotation.x = -Math.PI / 2
    mesh.position.set(pos.x, this.world.heightAt(pos.x, pos.z) + 0.3, pos.z)
    mesh.scale.setScalar(0.1)
    this.scene.add(mesh)
    this.waves.push({ mesh, t: 0, delay, maxR, dmg, hit: false, origin: pos.clone() })
  }

  updateFx(dt) {
    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i]
      r.t += dt
      const p = clamp(r.t / r.duration, 0, 1)
      r.mesh.scale.setScalar(0.5 + p * r.radius)
      r.mesh.material.opacity = (1 - p) * 0.85
      if (p >= 1) {
        r.mesh.geometry.dispose(); r.mesh.material.dispose(); r.mesh.removeFromParent()
        this.rings.splice(i, 1)
      }
    }
    for (let i = this.waves.length - 1; i >= 0; i--) {
      const w = this.waves[i]
      w.t += dt
      if (w.t < w.delay) continue
      const p = clamp((w.t - w.delay) / 0.75, 0, 1)
      const rad = 1 + p * w.maxR
      w.mesh.scale.setScalar(rad)
      w.mesh.material.opacity = (1 - p) * 0.8
      if (!w.hit) {
        const d = Math.hypot(this.player.pos.x - w.origin.x, this.player.pos.z - w.origin.z)
        if (Math.abs(d - rad) < 1.5 || (d < rad && p > 0.92)) {
          w.hit = true
          this.damagePlayer(w.dmg, null, true)
        }
      }
      if (p >= 1) {
        w.mesh.geometry.dispose(); w.mesh.material.dispose(); w.mesh.removeFromParent()
        this.waves.splice(i, 1)
      }
    }
  }

  // ------------------------------------------------------------ loop
  loop() {
    requestAnimationFrame(() => this.loop())
    const raw = this.clock.getDelta()
    const dt = Math.min(raw, 0.05)
    this.time += dt
    this.input.update()

    if (this.state === 'title') {
      this.updateTitleCamera(dt)
      this.player.knight.animate(dt, { speed: 0, state: 'idle', t: this.time })
      this.world.update(dt, this.time, this.player.pos)
      this.composer.render()
      return
    }

    let sim = dt
    if (this.paused || this.menuOpen || this.state === 'dead') sim = 0
    if (this.hitStop > 0) { this.hitStop -= dt; sim *= 0.1 }
    if (sim > 0) {
      this.player.update(sim, this)
      const snapshot = this.enemies.slice()
      for (const e of snapshot) e.update(sim, this.time)
      this.updateInteraction()
      this.updateQuestTracking()
      this.updateBossBar()
      if (this.quests[this.questIndex]) {
        const q = this.quests[this.questIndex]
        this.questMarker = this.questReady
          ? (this.world.zone === 'abyss' ? { x: 0, z: 158 } : { x: 7, z: 4 })
          : q.marker
      } else this.questMarker = null
    }
    if (this.state !== 'title') this.updateCamera(dt)
    this.updateFx(dt)
    this.world.update(dt, this.time, this.player.pos)
    this.ui.update(dt)
    this.ui.updateHUD(this.player)
    this.ui.updateMinimap(this)
    this.ui.updateReticle(this.lockTarget)
    this.input.endFrame()
    this.composer.render()
  }
}

// remaining systems live in systems.js to keep this file readable
import { installSystems } from './systems.js'
installSystems(Game)

new Game()

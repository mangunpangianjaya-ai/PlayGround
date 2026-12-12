import * as THREE from 'three'
import { clothTexture, glowSprite, clamp, lerp } from './utils.js'

const mat = (o) => new THREE.MeshStandardMaterial(o)
const steel = mat({ color: 0x929aa5, metalness: 0.58, roughness: 0.43 })
const steelDark = mat({ color: 0x4b525d, metalness: 0.52, roughness: 0.52 })
const gold = mat({ color: 0xc49a56, metalness: 0.7, roughness: 0.34 })
const leather = mat({ color: 0x4a3627, metalness: 0.08, roughness: 0.85 })
const cloth = mat({ color: 0x7a232b, metalness: 0.02, roughness: 0.92, emissive: 0x150407, emissiveIntensity: 0.5, map: clothTexture('#7a232b'), side: THREE.DoubleSide })
const voidBlack = mat({ color: 0x0b0b0e, metalness: 0.6, roughness: 0.6 })
const rust = mat({ color: 0x4a3328, metalness: 0.7, roughness: 0.72 })

function box(w, h, d, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
  mesh.position.set(x, y, z)
  mesh.castShadow = true; mesh.receiveShadow = true
  return mesh
}
function cyl(rt, rb, h, seg, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m)
  mesh.position.set(x, y, z)
  mesh.castShadow = true; mesh.receiveShadow = true
  return mesh
}
function sph(r, m, x = 0, y = 0, z = 0, ws = 12, hs = 10) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), m)
  mesh.position.set(x, y, z)
  mesh.castShadow = true; mesh.receiveShadow = true
  return mesh
}
function shieldMesh(m) {
  const s = new THREE.Shape()
  s.moveTo(-0.46, 0.58); s.lineTo(0.46, 0.58); s.lineTo(0.46, -0.12)
  s.quadraticCurveTo(0.44, -0.5, 0, -0.68)
  s.quadraticCurveTo(-0.44, -0.5, -0.46, -0.12); s.closePath()
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2 })
  const mesh = new THREE.Mesh(geo, m)
  mesh.castShadow = true; mesh.receiveShadow = true
  return mesh
}

function buildWeapon(kind = 'sword', palette = {}) {
  const g = new THREE.Group()
  const bladeMat = palette.blade || steel
  const trim = palette.trim || gold
  if (kind === 'greatsword') {
    const blade = box(0.15, 1.7, 0.035, bladeMat, 0, 1.05, 0)
    blade.geometry.translate(0, 0, 0)
    g.add(blade)
    const edge = box(0.035, 1.68, 0.042, palette.edge || gold, 0.077, 1.06, 0)
    g.add(edge)
    g.add(box(0.46, 0.07, 0.09, trim, 0, 0.2, 0))
    g.add(cyl(0.035, 0.035, 0.3, 6, leather, 0, 0.03, 0))
    g.add(sph(0.07, trim, 0, -0.14, 0))
    g.userData.tip = new THREE.Vector3(0, 1.9, 0)
  } else if (kind === 'spear') {
    g.add(cyl(0.028, 0.032, 2.1, 6, leather, 0, 0.85, 0))
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.44, 4), bladeMat)
    tip.position.y = 2.1; tip.castShadow = true
    g.add(tip)
    g.add(box(0.16, 0.05, 0.06, trim, 0, 1.88, 0))
    g.userData.tip = new THREE.Vector3(0, 2.3, 0)
  } else {
    const blade = box(0.075, 1.1, 0.028, bladeMat, 0, 0.72, 0)
    g.add(blade)
    g.add(box(0.03, 1.08, 0.032, palette.edge || gold, 0.04, 0.73, 0))
    g.add(box(0.34, 0.06, 0.075, trim, 0, 0.15, 0))
    g.add(cyl(0.03, 0.03, 0.24, 6, leather, 0, 0.03, 0))
    g.add(sph(0.055, trim, 0, -0.1, 0))
    g.userData.tip = new THREE.Vector3(0, 1.3, 0)
  }
  return g
}

export class Knight {
  constructor(palette = {}) {
    const p = {
      armor: palette.armor || steel,
      armorDark: palette.armorDark || steelDark,
      trim: palette.trim || gold,
      clothMat: palette.clothMat || cloth,
      capeMat: palette.capeMat || cloth,
      skin: palette.skin || leather,
      eye: palette.eye || 0x9bc4ff,
      ...palette
    }
    this.palette = p
    this.root = new THREE.Group()
    this.body = new THREE.Group()
    this.root.add(this.body)
    this.weaponKind = palette.weapon || 'sword'
    this.walkTime = 0
    this.capeMesh = null
    this.glow = null
    this.weapon = null

    // torso -------------------------------------------------------------
    const torso = new THREE.Group()
    torso.position.y = 1.18
    this.body.add(torso)
    this.torso = torso
    torso.add(box(0.46, 0.5, 0.29, p.armor, 0, 0, 0))
    // cuirass shaping
    const chest = sph(0.30, p.armor, 0, 0.08, 0, 14, 10)
    chest.scale.set(1.05, 0.95, 0.62)
    torso.add(chest)
    torso.add(box(0.5, 0.08, 0.32, p.trim, 0, -0.18, 0))
    torso.add(box(0.34, 0.09, 0.05, p.trim, 0, 0.12, 0.155))
    torso.add(box(0.46, 0.24, 0.26, p.armorDark, 0, -0.3, 0))
    // belt / tassets
    torso.add(box(0.44, 0.09, 0.3, leather, 0, -0.3, 0))
    torso.add(box(0.16, 0.09, 0.04, p.trim, 0, -0.3, 0.16))
    for (const sx of [-1, 1]) {
      const tasset = box(0.2, 0.28, 0.08, p.armorDark, sx * 0.14, -0.46, 0.06)
      tasset.rotation.z = sx * 0.07
      torso.add(tasset)
    }
    // shoulders
    for (const sx of [-1, 1]) {
      const pd = sph(0.19, p.armor, sx * 0.31, 0.2, 0, 12, 8)
      pd.scale.set(1.05, 0.75, 1.0)
      torso.add(pd)
      const trim = box(0.38, 0.05, 0.24, p.trim, sx * 0.32, 0.13, 0)
      trim.rotation.z = sx * 0.16
      torso.add(trim)
      // rivets
      for (let i = 0; i < 3; i++) torso.add(sph(0.018, p.trim, sx * (0.23 + i * 0.06), 0.27, 0.08, 5, 4))
    }

    // neck & head -------------------------------------------------------
    const head = new THREE.Group()
    head.position.y = 0.5
    torso.add(head)
    this.head = head
    head.add(cyl(0.09, 0.11, 0.14, 8, p.armorDark, 0, -0.03, 0))
    head.add(box(0.3, 0.3, 0.3, p.armor, 0, 0.15, 0))
    const dome = sph(0.18, p.armor, 0, 0.28, 0, 14, 10)
    dome.scale.set(0.95, 0.75, 1.0)
    head.add(dome)
    head.add(box(0.31, 0.045, 0.31, p.trim, 0, 0.26, 0))
    // visor
    head.add(box(0.28, 0.16, 0.06, p.armorDark, 0, 0.14, 0.16))
    const slit = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.025, 0.02), new THREE.MeshBasicMaterial({ color: p.eye }))
    slit.position.set(0, 0.15, 0.195)
    head.add(slit)
    // crest
    const crest = box(0.035, 0.16, 0.3, p.trim, 0, 0.42, -0.02)
    crest.rotation.x = -0.12
    head.add(crest)
    for (let i = 0; i < 3; i++) head.add(box(0.012, 0.2, 0.01, p.capeMat === cloth ? new THREE.MeshStandardMaterial({ color: 0x8a2424 }) : p.capeMat, 0, 0.44, -0.14 - i * 0.03))

    // arms --------------------------------------------------------------
    this.arms = {}
    for (const side of ['left', 'right']) {
      const sx = side === 'left' ? -1 : 1
      const shoulder = new THREE.Group()
      shoulder.position.set(sx * 0.33, 0.28, 0)
      torso.add(shoulder)
      shoulder.add(cyl(0.09, 0.075, 0.36, 8, p.armorDark, 0, -0.18, 0))
      const elbow = new THREE.Group()
      elbow.position.y = -0.36
      shoulder.add(elbow)
      elbow.add(cyl(0.075, 0.065, 0.3, 8, p.armor, 0, -0.15, 0))
      const cuff = box(0.15, 0.09, 0.15, p.armor, 0, -0.3, 0)
      elbow.add(cuff)
      const hand = sph(0.065, leather, 0, -0.36, 0, 8, 6)
      elbow.add(hand)
      this.arms[side] = { shoulder, elbow, hand }
    }

    // shield on left
    if (palette.shield !== false) {
      const shield = new THREE.Group()
      shield.position.set(-0.34, -0.38, 0.15)
      this.arms.left.elbow.add(shield)
      const sh = shieldMesh(p.armorDark)
      sh.position.set(-0.02, -0.02, -0.06)
      sh.scale.set(0.86, 0.86, 1)
      shield.add(sh)
      const shTrim = shieldMesh(p.trim)
      shTrim.scale.set(0.66, 0.66, 0.4); shTrim.position.set(0, 0.04, 0.015)
      shield.add(shTrim)
      const emblem = box(0.05, 0.3, 0.02, p.trim, 0, -0.03, 0.035)
      shield.add(emblem)
      // The third-person camera looks at the shield's back, so give that face
      // a gold rim, a darker inset panel and a small boss as well.
      const backRim = shieldMesh(p.trim)
      backRim.scale.set(0.92, 0.92, 0.3)
      backRim.rotation.y = Math.PI
      backRim.position.set(0, 0.0, -0.006)
      shield.add(backRim)
      const backPlate = shieldMesh(p.armorDark)
      backPlate.scale.set(0.78, 0.78, 0.32)
      backPlate.rotation.y = Math.PI
      backPlate.position.set(0, 0.01, -0.026)
      shield.add(backPlate)
      shield.add(box(0.05, 0.28, 0.02, p.trim, 0, -0.02, -0.05))
      shield.add(sph(0.065, p.trim, 0, 0.13, -0.055, 8, 6))
      // Turn the shield slightly outboard so the third-person camera sees the
      // knight's back and weapon instead of a wall of shield.
      shield.rotation.x = 0.12
      shield.rotation.y = -0.92
      this.shield = shield
    }

    // weapon on right hand
    const weapon = buildWeapon(this.weaponKind, { blade: palette.blade, edge: palette.edge, trim: p.trim })
    weapon.position.set(0, -0.4, 0.02)
    weapon.rotation.x = 0.1
    this.arms.right.elbow.add(weapon)
    this.weapon = weapon

    // legs --------------------------------------------------------------
    this.legs = {}
    for (const side of ['left', 'right']) {
      const sx = side === 'left' ? -1 : 1
      const hip = new THREE.Group()
      hip.position.set(sx * 0.13, 0.92, 0)
      this.body.add(hip)
      hip.add(cyl(0.105, 0.09, 0.44, 8, p.armorDark, 0, -0.22, 0))
      const knee = new THREE.Group()
      knee.position.y = -0.44
      hip.add(knee)
      knee.add(sph(0.085, p.armor, 0, 0, 0.03, 8, 6))
      knee.add(cyl(0.085, 0.07, 0.4, 8, p.armor, 0, -0.22, 0))
      const boot = box(0.15, 0.14, 0.28, p.armorDark, 0, -0.43, 0.05)
      knee.add(boot)
      this.legs[side] = { hip, knee }
    }
    // skirt chainmail
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.32, 10, 1, true), new THREE.MeshStandardMaterial({ color: 0x2a2c30, metalness: 0.8, roughness: 0.6, side: THREE.DoubleSide }))
    skirt.position.y = 0.78; skirt.castShadow = true
    this.body.add(skirt)

    // cape --------------------------------------------------------------
    if (palette.cape !== false) {
      // Tapered at the shoulders and pointed at the hem so the knight's back
      // reads as cloth instead of a flat rectangular slab.
      const capeGeo = new THREE.PlaneGeometry(0.6, 0.94, 8, 12)
      capeGeo.translate(0, -0.47, 0)
      const cp = capeGeo.attributes.position
      for (let i = 0; i < cp.count; i++) {
        const x = cp.getX(i), y = cp.getY(i)
        const d = clamp(-y / 0.94, 0, 1)
        cp.setX(i, x * (0.76 + 0.34 * d))
        if (d > 0.999) cp.setY(i, y + Math.abs(x) * 0.62)
      }
      capeGeo.computeVertexNormals()
      const cm = p.capeMat.clone(); cm.side = THREE.DoubleSide
      const cape = new THREE.Mesh(capeGeo, cm)
      cape.position.set(0, 1.43, -0.19)
      cape.castShadow = true
      this.body.add(cape)
      this.capeMesh = cape
      this.capeBase = capeGeo.attributes.position.array.slice()
      // clasp and top band at the shoulders
      const band = box(0.5, 0.045, 0.025, p.trim, 0, 1.405, -0.2)
      band.rotation.x = 0.06
      this.body.add(band)
      for (const sx of [-1, 1]) this.body.add(sph(0.045, p.trim, sx * 0.2, 1.4, -0.21, 8, 6))
    }

    // ambient gloom glow around hero (helps silhouette)
    if (palette.aura !== false) {
      const glow = glowSprite(palette.auraColor || 0x88aaff, 2.2, 0.10)
      glow.position.y = 1.0
      this.root.add(glow)
      this.glow = glow
    }
    this.root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true } })
    this.eyeMat = slit.material
    // Cache each material's original emissive so the hurt flash can be
    // removed cleanly (the cape intentionally has a faint warm glow).
    this.root.traverse(o => {
      if (o.isMesh && o.material && o.material.emissive && !o.material.userData.baseEmissive) {
        o.material.userData.baseEmissive = o.material.emissive.clone()
      }
    })
  }

  setWeapon(kind) {
    if (kind === this.weaponKind) return
    this.weaponKind = kind
    this.arms.right.elbow.remove(this.weapon)
    this.weapon.traverse(o => { if (o.isMesh) o.geometry.dispose() })
    this.weapon = buildWeapon(kind, { blade: this.palette.blade, edge: this.palette.edge, trim: this.palette.trim })
    this.weapon.position.set(0, -0.4, 0.02)
    this.weapon.rotation.x = 0.1
    this.arms.right.elbow.add(this.weapon)
    if (this.shield) this.shield.visible = kind === 'sword'
  }

  // state: idle | move | attack | dodge | block | hurt | dead
  animate(dt, { speed = 0, state = 'idle', attack = null, t = 0, blocking = false } = {}) {
    const moving = speed > 0.2
    if (state !== 'attack' && state !== 'dodge') {
      this.walkTime += dt * (moving ? 2.2 + speed * 0.72 : 1.4)
    }
    const wt = this.walkTime
    const swing = moving ? Math.sin(wt) : 0
    const swing2 = moving ? Math.cos(wt) : 0
    const amp = clamp(speed / 5, 0, 1.25)
    const breathe = Math.sin(t * 1.6) * 0.02

    // reset
    this.torso.rotation.set(0, 0, 0)
    this.head.rotation.set(0, 0, 0)
    this.body.position.y = moving ? Math.abs(Math.sin(wt)) * 0.045 * amp : breathe * 0.4
    for (const side of ['left', 'right']) {
      const sx = side === 'left' ? -1 : 1
      const L = this.legs[side]
      L.hip.rotation.x = swing * 0.55 * amp * sx
      L.knee.rotation.x = Math.max(0, -swing * sx) * 0.7 * amp
      const A = this.arms[side]
      A.shoulder.rotation.set(0, 0, sx * (0.06 + (blocking ? 0.16 : 0)))
      A.shoulder.rotation.x = -swing * 0.4 * amp * sx
      A.elbow.rotation.x = -0.18 - Math.max(0, swing) * 0.22 * amp
      A.elbow.rotation.z = 0
      A.shoulder.rotation.z += sx * 0.06
    }
    if (!moving) {
      this.arms.left.shoulder.rotation.x = -0.1 + breathe
      this.arms.right.shoulder.rotation.x = -0.05 + breathe
    }

    if (blocking) {
      this.arms.left.shoulder.rotation.x = -1.15
      this.arms.left.shoulder.rotation.z = -0.5
      this.arms.left.elbow.rotation.x = -1.25
      this.arms.right.shoulder.rotation.x = -0.4
      this.arms.right.elbow.rotation.x = -0.8
      this.torso.rotation.y = -0.18
      this.body.position.y -= 0.04
    }

    if (state === 'dodge') {
      const p = clamp(t / 0.55, 0, 1)
      this.body.rotation.x = Math.sin(p * Math.PI) * 1.35
      this.body.position.y = Math.sin(p * Math.PI) * 0.35
      this.arms.left.shoulder.rotation.x = -1.4
      this.arms.right.shoulder.rotation.x = -1.4
      this.legs.left.hip.rotation.x = -1.0 + p
      this.legs.right.hip.rotation.x = -0.6 + p
      this.legs.left.knee.rotation.x = 1.2
      this.legs.right.knee.rotation.x = 1.0
    } else {
      this.body.rotation.x = 0
    }

    if (state === 'attack' && attack) {
      const phase = clamp(t / attack.duration, 0, 1)
      const active = t > attack.windup && t < attack.windup + attack.active
      const combo = attack.combo || 0
      if (attack.heavy) {
        // overhead wind-up then slam
        const wind = clamp(t / attack.windup, 0, 1)
        const rec = clamp((t - attack.windup - attack.active) / attack.recovery, 0, 1)
        if (t < attack.windup) {
          this.arms.right.shoulder.rotation.x = -0.4 - wind * 2.5
          this.arms.right.elbow.rotation.x = -0.2 - wind * 0.9
          this.arms.left.shoulder.rotation.x = -0.3 - wind * 1.2
          this.torso.rotation.x = -0.1 - wind * 0.18
        } else if (active) {
          this.arms.right.shoulder.rotation.x = 1.55
          this.arms.right.elbow.rotation.x = -0.15
          this.arms.left.shoulder.rotation.x = 1.1
          this.torso.rotation.x = 0.3
        } else {
          this.arms.right.shoulder.rotation.x = lerp(1.5, -0.05, rec)
          this.arms.right.elbow.rotation.x = lerp(-0.15, -0.2, rec)
          this.torso.rotation.x = lerp(0.3, 0, rec)
        }
        this.body.position.y -= 0.06
      } else {
        const wind = clamp(t / attack.windup, 0, 1)
        const rec = clamp((t - attack.windup - attack.active) / attack.recovery, 0, 1)
        const dir = combo % 2 === 0 ? 1 : -1
        if (t < attack.windup) {
          this.arms.right.shoulder.rotation.x = -0.3 - wind * 1.1
          this.arms.right.shoulder.rotation.z = dir * wind * 0.9
          this.arms.right.elbow.rotation.x = -0.5 - wind * 0.4
          this.torso.rotation.y = dir * wind * 0.55
        } else if (active) {
          this.arms.right.shoulder.rotation.x = -0.9
          this.arms.right.shoulder.rotation.z = dir * -1.15
          this.arms.right.elbow.rotation.x = -0.15
          this.torso.rotation.y = dir * -0.5
          this.arms.left.shoulder.rotation.x = 0.2
        } else {
          this.arms.right.shoulder.rotation.x = lerp(-0.9, -0.05, rec)
          this.arms.right.shoulder.rotation.z = lerp(dir * -1.15, 0, rec)
          this.arms.right.elbow.rotation.x = lerp(-0.15, -0.2, rec)
          this.torso.rotation.y = lerp(dir * -0.5, 0, rec)
        }
        if (combo === 1) {
          // reverse sweep
          if (t < attack.windup) {
            this.arms.right.shoulder.rotation.z = dir * wind * 1.3
            this.arms.right.shoulder.rotation.x = -0.9
          } else if (active) {
            this.arms.right.shoulder.rotation.z = dir * -1.3
            this.arms.right.shoulder.rotation.x = -1.1
          }
        }
      }
      // spear thrust override
      if (this.weaponKind === 'spear') {
        const thrust = active ? 1 : t < attack.windup ? -0.6 * clamp(t / attack.windup, 0, 1) : 0
        this.arms.right.shoulder.rotation.set(-1.35 + thrust * 0.2, 0, 0.12)
        this.arms.right.elbow.rotation.x = -0.4 + thrust * 1.5
        this.arms.left.shoulder.rotation.x = -0.9 + thrust * 0.9
        this.torso.rotation.y = 0.28
      }
    }

    if (state === 'hurt') {
      this.torso.rotation.x = -0.3
      this.torso.rotation.y = 0.2
    }

    // cape wave
    if (this.capeMesh) {
      const pos = this.capeMesh.geometry.attributes.position
      const base = this.capeBase
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3], by = base[i * 3 + 1]
        const w = clamp(-by / 0.94, 0, 1)
        const fold = Math.cos(bx * 25) * 0.026 * (0.35 + w)
        const flutter = Math.sin(t * 4.2 + bx * 4 + by * 3) * 0.032 * (0.4 + w) + (moving ? w * 0.15 : 0)
        pos.setZ(i, fold + flutter + Math.sin(t * 2 + by) * 0.01)
      }
      pos.needsUpdate = true
      this.capeMesh.geometry.computeVertexNormals()
    }
    if (this.glow) this.glow.material.opacity = 0.06 + Math.sin(t * 2) * 0.015
  }

  setEyes(color) { this.eyeMat.color.set(color) }

  dispose() {
    this.root.traverse(o => {
      if (o.isMesh) { o.geometry.dispose() }
    })
    this.root.removeFromParent()
  }
}

export function makeFallenKnight() {
  const k = new Knight({
    armor: rust, armorDark: voidBlack, trim: new THREE.MeshStandardMaterial({ color: 0x5a2420, metalness: 0.8, roughness: 0.5 }),
    capeMat: new THREE.MeshStandardMaterial({ color: 0x191216, metalness: 0, roughness: 1, side: THREE.DoubleSide }),
    shield: false, weapon: 'greatsword', eye: 0xff3b2e, aura: true, auraColor: 0xff2a1a,
    blade: new THREE.MeshStandardMaterial({ color: 0x4e4549, metalness: 0.9, roughness: 0.5, emissive: 0x330805, emissiveIntensity: 0.8 }),
    edge: new THREE.MeshStandardMaterial({ color: 0x922b1f, metalness: 0.8, roughness: 0.4, emissive: 0x8a1a0a, emissiveIntensity: 1.2 })
  })
  k.root.scale.setScalar(1.08)
  return k
}

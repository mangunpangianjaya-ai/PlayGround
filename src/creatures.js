import * as THREE from 'three'
import { glowSprite, rand } from './utils.js'
import { makeFallenKnight } from './knight.js'

const std = (o) => new THREE.MeshStandardMaterial(o)
function part(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat)
  m.position.set(x, y, z)
  m.castShadow = true; m.receiveShadow = true
  return m
}
function shadowBlob(r = 1) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 16), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false }))
  m.rotation.x = -Math.PI / 2
  m.position.y = 0.03
  return m
}
function eyes(mat, positions, r = 0.055) {
  const g = new THREE.Group()
  for (const [x, y, z] of positions) {
    const e = new THREE.Mesh(new THREE.SphereGeometry(r, 6, 5), mat)
    e.position.set(x, y, z)
    g.add(e)
  }
  return g
}

// ------------------------------------------------------------------ crawler
export function createCrawler() {
  const g = new THREE.Group()
  const chitin = std({ color: 0x2b1d22, roughness: 0.55, metalness: 0.35 })
  const chitinLight = std({ color: 0x402a2c, roughness: 0.5, metalness: 0.3 })
  const flesh = std({ color: 0x3a1418, roughness: 0.7 })
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff4422 })
  g.add(shadowBlob(0.75))

  const body = part(new THREE.IcosahedronGeometry(0.62, 1), chitin, 0, 0.55, 0)
  body.scale.set(0.82, 0.62, 1.25)
  g.add(body)
  // carapace plates
  for (let i = 0; i < 4; i++) {
    const p = part(new THREE.ConeGeometry(0.2, 0.5, 4), chitinLight, 0, 0.95 - i * 0.06, 0.35 - i * 0.28)
    p.rotation.x = -0.4
    g.add(p)
  }
  // head
  const head = new THREE.Group()
  head.position.set(0, 0.5, 0.7)
  head.add(part(new THREE.IcosahedronGeometry(0.3, 1), chitinLight, 0, 0, 0))
  g.add(head)
  head.add(eyes(eyeMat, [[-0.12, 0.04, 0.27], [0.12, 0.04, 0.27], [-0.2, -0.04, 0.2], [0.2, -0.04, 0.2]], 0.05))
  for (const s of [-1, 1]) {
    const mand = part(new THREE.ConeGeometry(0.05, 0.36, 4), flesh, s * 0.15, -0.12, 0.3)
    mand.rotation.x = 1.2; mand.rotation.z = s * 0.3
    head.add(mand)
  }
  // legs
  const legs = []
  for (let i = 0; i < 3; i++) {
    for (const s of [-1, 1]) {
      const hip = new THREE.Group()
      hip.position.set(s * 0.42, 0.52, 0.4 - i * 0.36)
      g.add(hip)
      const upper = part(new THREE.CylinderGeometry(0.06, 0.055, 0.55, 5), chitin, s * 0.22, -0.06, 0)
      upper.rotation.z = s * 1.1
      hip.add(upper)
      const lower = part(new THREE.CylinderGeometry(0.035, 0.02, 0.55, 4), chitinLight, s * 0.48, -0.32, 0)
      lower.rotation.z = s * 0.2
      hip.add(lower)
      hip.userData.side = s; hip.userData.idx = i
      legs.push(hip)
    }
  }
  // tail stinger
  const tail = part(new THREE.ConeGeometry(0.12, 0.8, 5), chitin, 0, 0.6, -0.85)
  tail.rotation.x = -1.9
  g.add(tail)

  g.userData.animate = (dt, t, move, attackP = 0) => {
    body.position.y = 0.55 + Math.sin(t * 6 + 1) * 0.03
    head.rotation.x = Math.sin(t * 2) * 0.04 + attackP * 0.4
    tail.rotation.z = Math.sin(t * 3) * 0.16
    for (const hip of legs) {
      const s = hip.userData.side, i = hip.userData.idx
      hip.rotation.y = Math.sin(t * 11 + i * 2 + (s > 0 ? 0 : Math.PI)) * 0.45 * (0.4 + move)
    }
    g.position.y += 0 // handled outside
  }
  return { group: g, height: 0.95, radius: 0.55, shadow: g.children[0] }
}

// ------------------------------------------------------------------ corrupted beast
export function createBeast() {
  const g = new THREE.Group()
  const fur = std({ color: 0x241b17, roughness: 0.92, metalness: 0.02 })
  const furDark = std({ color: 0x161010, roughness: 0.95 })
  const bone = std({ color: 0xb4a88d, roughness: 0.8 })
  const glowMat = new THREE.MeshStandardMaterial({ color: 0x7d1018, emissive: 0xd81a1a, emissiveIntensity: 1.4, roughness: 0.5 })
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff5a1e })
  g.add(shadowBlob(1.9))

  const body = new THREE.Group()
  body.position.y = 1.75
  g.add(body)
  const torso = part(new THREE.IcosahedronGeometry(1.15, 1), fur, 0, 0, 0)
  torso.scale.set(1.05, 0.9, 1.65)
  body.add(torso)
  const shoulder = part(new THREE.IcosahedronGeometry(0.85, 1), fur, 0, 0.35, 1.1)
  shoulder.scale.set(1.15, 0.9, 0.85)
  body.add(shoulder)
  // exposed ribs
  for (let i = 0; i < 4; i++) {
    const rib = part(new THREE.TorusGeometry(0.62, 0.09, 4, 8, Math.PI), bone, 0, 0.1, 0.5 - i * 0.42)
    rib.rotation.y = Math.PI / 2
    rib.scale.set(1, 0.7, 1)
    body.add(rib)
  }
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), glowMat)
  core.position.set(0, 0.1, -0.2)
  body.add(core)
  // head
  const head = new THREE.Group()
  head.position.set(0, 0.55, 1.8)
  body.add(head)
  head.add(part(new THREE.IcosahedronGeometry(0.68, 1), furDark, 0, 0, 0))
  const snout = part(new THREE.ConeGeometry(0.42, 1.1, 6), furDark, 0, -0.12, 0.65)
  snout.rotation.x = Math.PI / 2
  head.add(snout)
  const jaw = part(new THREE.ConeGeometry(0.32, 0.9, 5), furDark, 0, -0.35, 0.6)
  jaw.rotation.x = Math.PI / 2
  head.add(jaw)
  head.add(eyes(eyeMat, [[-0.3, 0.18, 0.45], [0.3, 0.18, 0.45]], 0.09))
  for (const s of [-1, 1]) {
    const horn = part(new THREE.ConeGeometry(0.14, 1.5, 5), bone, s * 0.45, 0.5, 0.1)
    horn.rotation.z = -s * 0.7; horn.rotation.x = -0.3
    head.add(horn)
  }
  // legs
  const legs = []
  for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
    const hip = new THREE.Group()
    hip.position.set(sx * 0.75, 1.35, sz * 1.05)
    g.add(hip)
    const upper = part(new THREE.CylinderGeometry(0.28, 0.22, 1.0, 6), fur, 0, -0.55, 0)
    hip.add(upper)
    const knee = new THREE.Group()
    knee.position.y = -1.0
    hip.add(knee)
    const lower = part(new THREE.CylinderGeometry(0.16, 0.12, 0.85, 5), furDark, 0, -0.4, 0)
    knee.add(lower)
    const paw = part(new THREE.BoxGeometry(0.5, 0.22, 0.7), furDark, 0, -0.82, 0.14)
    knee.add(paw)
    for (let k = 0; k < 3; k++) knee.add(part(new THREE.ConeGeometry(0.05, 0.22, 4), bone, -0.16 + k * 0.16, -0.86, 0.5))
    hip.userData.phase = sz * 1.6 + (sx > 0 ? 0 : Math.PI) + (sz > 0 ? 0 : Math.PI)
    legs.push({ hip, knee })
  }
  const tail = new THREE.Group()
  tail.position.set(0, 0.3, -1.6)
  body.add(tail)
  let prev = tail
  for (let i = 0; i < 3; i++) {
    const seg = new THREE.Group()
    const m = part(new THREE.CylinderGeometry(0.1 - i * 0.02, 0.13 - i * 0.02, 0.7, 5), fur, 0, -0.35, 0)
    seg.add(m)
    seg.position.set(0, i === 0 ? 0 : -0.65, 0)
    prev.add(seg)
    prev = seg
  }
  const tailTip = part(new THREE.ConeGeometry(0.12, 0.5, 4), bone, 0, -0.75, 0)
  prev.add(tailTip)

  const aura = glowSprite(0xff2a18, 3, 0.12)
  aura.position.y = 1.6
  g.add(aura)

  g.userData.animate = (dt, t, move, attackP = 0) => {
    body.position.y = 1.75 + Math.sin(t * 6) * 0.045 * (0.4 + move)
    head.rotation.x = Math.sin(t * 1.5) * 0.05 + attackP * 0.5
    jaw.rotation.x = Math.PI / 2 + Math.sin(t * 2.4) * 0.08 + attackP * 0.5
    core.material.emissiveIntensity = 1.2 + Math.sin(t * 4) * 0.3
    for (const l of legs) {
      const sw = Math.sin(t * 7 + l.hip.userData.phase)
      l.hip.rotation.x = sw * 0.55 * (0.3 + move)
      l.knee.rotation.x = Math.max(0, -sw) * 0.7 * (0.3 + move)
    }
    for (let i = 0; i < tail.children.length; i++) {
      const seg = tail.children[i]
      if (seg.rotation) seg.rotation.y = Math.sin(t * 1.6 + i) * 0.15
    }
    aura.material.opacity = 0.08 + Math.sin(t * 3) * 0.03
  }
  return { group: g, height: 2.9, radius: 1.35, core }
}

// ------------------------------------------------------------------ fallen knight
export function createFallenKnightModel() {
  const k = makeFallenKnight()
  const g = k.root
  g.add(shadowBlob(0.8))
  const aura = glowSprite(0xff2a1a, 2.6, 0.14)
  aura.position.y = 1.1
  g.add(aura)
  return {
    group: g, knight: k, height: 2.0, radius: 0.75,
    animate: (dt, t, move, attackP = 0) => {
      k.animate(dt, { speed: move * 3.2, state: 'move', t })
      aura.material.opacity = 0.1 + Math.sin(t * 3) * 0.04
    }
  }
}

// ------------------------------------------------------------------ guardian
export function createGuardian() {
  const g = new THREE.Group()
  const stone = std({ color: 0x4b4a45, roughness: 0.92, metalness: 0.05 })
  const stoneDark = std({ color: 0x33332f, roughness: 0.95 })
  const moss = std({ color: 0x3d4735, roughness: 1 })
  const runeMat = new THREE.MeshStandardMaterial({ color: 0x8a5cff, emissive: 0x7a3cff, emissiveIntensity: 2.2, roughness: 0.4 })
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xc9a4ff })
  g.add(shadowBlob(2.0))

  const body = new THREE.Group()
  body.position.y = 2.2
  g.add(body)
  const torso = part(new THREE.IcosahedronGeometry(1.15, 0), stone, 0, 0, 0)
  torso.scale.set(1.25, 1.1, 0.9)
  body.add(torso)
  // chest core
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), runeMat)
  core.position.set(0, 0.15, 0.6)
  body.add(core)
  const coreGlow = glowSprite(0x9a66ff, 2.4, 0.6)
  coreGlow.position.copy(core.position)
  body.add(coreGlow)
  // head
  const head = new THREE.Group()
  head.position.set(0, 1.15, 0.1)
  body.add(head)
  head.add(part(new THREE.IcosahedronGeometry(0.5, 0), stoneDark, 0, 0, 0))
  head.add(eyes(eyeMat, [[-0.17, 0.06, 0.4], [0.17, 0.06, 0.4]], 0.06))
  // floating halo stones
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2
    const s = part(new THREE.OctahedronGeometry(0.18, 0), runeMat, Math.cos(a) * 0.9, 1.5, Math.sin(a) * 0.9)
    head.add(s)
  }
  // shoulders
  for (const s of [-1, 1]) {
    const sh = part(new THREE.IcosahedronGeometry(0.62, 0), stone, s * 1.25, 0.55, 0)
    sh.scale.set(1.1, 0.8, 1)
    body.add(sh)
    for (let k = 0; k < 3; k++) {
      const spike = part(new THREE.ConeGeometry(0.12, 0.55, 4), moss, s * 1.2 + rand(-0.2, 0.2), 0.95, rand(-0.25, 0.25))
      spike.rotation.z = s * rand(0.2, 0.6)
      body.add(spike)
    }
  }
  // arms
  const arms = []
  for (const s of [-1, 1]) {
    const sh = new THREE.Group()
    sh.position.set(s * 1.35, 0.5, 0)
    body.add(sh)
    const upper = part(new THREE.CylinderGeometry(0.27, 0.32, 1.2, 6), stoneDark, 0, -0.65, 0)
    sh.add(upper)
    const elbow = new THREE.Group()
    elbow.position.y = -1.2
    sh.add(elbow)
    const fore = part(new THREE.CylinderGeometry(0.3, 0.25, 1.1, 6), stone, 0, -0.55, 0)
    elbow.add(fore)
    const fist = part(new THREE.IcosahedronGeometry(0.45, 0), stoneDark, 0, -1.2, 0.05)
    fist.scale.set(1.1, 0.9, 1.2)
    elbow.add(fist)
    for (let k = 0; k < 3; k++) elbow.add(part(new THREE.OctahedronGeometry(0.07, 0), runeMat, rand(-0.15, 0.15), -1.0 - k * 0.15, 0.32))
    arms.push({ sh, elbow, side: s })
  }
  // legs
  const legs = []
  for (const s of [-1, 1]) {
    const hip = new THREE.Group()
    hip.position.set(s * 0.6, 1.1, 0)
    g.add(hip)
    hip.add(part(new THREE.CylinderGeometry(0.38, 0.32, 1.1, 6), stoneDark, 0, -0.55, 0))
    const foot = part(new THREE.BoxGeometry(0.9, 0.45, 1.3), stone, 0, -1.1, 0.15)
    hip.add(foot)
    legs.push(hip)
  }
  // back shards
  for (let i = 0; i < 5; i++) {
    const shard = part(new THREE.ConeGeometry(0.16, rand(0.8, 1.8), 4), stoneDark, rand(-0.6, 0.6), 0.3, -0.9)
    shard.rotation.x = -0.5; shard.rotation.z = rand(-0.4, 0.4)
    body.add(shard)
  }
  const aura = glowSprite(0x8a5cff, 4, 0.12)
  aura.position.y = 2.5
  g.add(aura)

  g.userData.animate = (dt, t, move, attackP = 0) => {
    body.position.y = 2.2 + Math.sin(t * 3.6) * 0.05
    core.rotation.y = t * 1.4
    core.scale.setScalar(1 + Math.sin(t * 3) * 0.08)
    coreGlow.material.opacity = 0.45 + Math.sin(t * 3) * 0.12
    head.children.forEach((c, i) => {
      if (i > 1 && c.geometry && c.geometry.type === 'OctahedronGeometry') {
        const a = t * 0.9 + i
        c.position.x = Math.cos(a) * 0.9
        c.position.z = Math.sin(a) * 0.9
      }
    })
    for (const a of arms) {
      const sway = Math.sin(t * 3.6 + (a.side > 0 ? Math.PI : 0)) * 0.12
      a.sh.rotation.x = sway + attackP * 0.4
      a.sh.rotation.z = a.side * (0.08 + attackP * 0.25)
      a.elbow.rotation.x = -0.2 - attackP * 0.6
    }
    for (let i = 0; i < legs.length; i++) {
      legs[i].rotation.x = Math.sin(t * 4.2 + i * Math.PI) * 0.3 * (0.3 + move)
    }
    aura.material.opacity = 0.1 + Math.sin(t * 2.2) * 0.04
  }
  return { group: g, height: 4.0, radius: 1.5, core, coreGlow }
}

// ------------------------------------------------------------------ abyss lord
export function createAbyssLord() {
  const g = new THREE.Group()
  const armor = std({ color: 0x27202a, roughness: 0.5, metalness: 0.72 })
  const armorLight = std({ color: 0x3a2f3a, roughness: 0.45, metalness: 0.66 })
  const trim = std({ color: 0x7c3226, roughness: 0.5, metalness: 0.6, emissive: 0x521006, emissiveIntensity: 1.3 })
  const bone = std({ color: 0x9a8d74, roughness: 0.8 })
  const crack = new THREE.MeshStandardMaterial({ color: 0xff2a12, emissive: 0xff1a08, emissiveIntensity: 3.0, roughness: 0.4 })
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0xff3a18 })
  g.add(shadowBlob(2.8))
  // A faint red halo makes the huge silhouette legible against the chapel.
  const bossAuraLight = new THREE.PointLight(0xff3a1c, 9, 12, 2)
  bossAuraLight.position.set(0, 3.4, 1.0)
  g.add(bossAuraLight)
  g.scale.setScalar(1.32)

  const hips = new THREE.Group()
  hips.position.y = 2.05
  g.add(hips)
  const torso = new THREE.Group()
  hips.add(torso)
  const chest = part(new THREE.BoxGeometry(1.5, 1.5, 0.9), armor, 0, 0.75, 0)
  torso.add(chest)
  const chestPlate = part(new THREE.OctahedronGeometry(0.75, 0), armorLight, 0, 0.85, 0.3)
  chestPlate.scale.set(1, 1.1, 0.6)
  torso.add(chestPlate)
  // glowing cracks
  for (let i = 0; i < 4; i++) {
    const c = part(new THREE.BoxGeometry(rand(0.05, 0.12), rand(0.3, 0.7), 0.04), crack, rand(-0.5, 0.5), 0.8 + rand(-0.3, 0.3), 0.55)
    c.rotation.z = rand(-0.5, 0.5)
    torso.add(c)
  }
  // abyss core
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.26, 12, 10), crack)
  core.position.set(0, 0.95, 0.62)
  torso.add(core)
  const coreGlow = glowSprite(0xff2a18, 3, 0.5)
  coreGlow.position.copy(core.position)
  torso.add(coreGlow)
  // shoulders spikes
  for (const s of [-1, 1]) {
    const pd = part(new THREE.IcosahedronGeometry(0.58, 0), armorLight, s * 1.0, 1.35, 0)
    pd.scale.set(1.2, 0.85, 1)
    torso.add(pd)
    for (let k = 0; k < 2; k++) {
      const sp = part(new THREE.ConeGeometry(0.14, 0.9, 4), trim, s * 1.1, 1.75, -0.15 + k * 0.4)
      sp.rotation.z = s * (0.5 + k * 0.15); sp.rotation.x = -0.2
      torso.add(sp)
    }
  }
  // head
  const head = new THREE.Group()
  head.position.set(0, 1.85, 0.05)
  torso.add(head)
  head.add(part(new THREE.BoxGeometry(0.62, 0.62, 0.6), armor, 0, 0, 0))
  head.add(part(new THREE.ConeGeometry(0.34, 0.7, 4), armorLight, 0, 0.5, 0))
  head.add(eyes(eyeMat, [[-0.14, 0.02, 0.32], [0.14, 0.02, 0.32]], 0.06))
  for (const s of [-1, 1]) {
    const horn = part(new THREE.ConeGeometry(0.16, 2.0, 5), bone, s * 0.45, 0.6, -0.05)
    horn.rotation.z = s * 0.85; horn.rotation.x = -0.4
    head.add(horn)
    const horn2 = part(new THREE.ConeGeometry(0.1, 1.1, 4), bone, s * 0.62, 0.2, -0.2)
    horn2.rotation.z = s * 1.25; horn2.rotation.x = 0.2
    head.add(horn2)
  }
  // arms
  const arms = []
  for (const s of [-1, 1]) {
    const sh = new THREE.Group()
    sh.position.set(s * 1.05, 1.25, 0)
    torso.add(sh)
    sh.add(part(new THREE.CylinderGeometry(0.22, 0.19, 1.1, 6), armor, 0, -0.6, 0))
    const elbow = new THREE.Group()
    elbow.position.y = -1.15
    sh.add(elbow)
    elbow.add(part(new THREE.CylinderGeometry(0.19, 0.16, 1.1, 6), armorLight, 0, -0.55, 0))
    elbow.add(part(new THREE.IcosahedronGeometry(0.24, 0), armor, 0, -1.1, 0))
    arms.push({ sh, elbow, side: s })
  }
  // great sword in right hand
  const sword = new THREE.Group()
  sword.position.set(0, -1.1, 0.1)
  arms[1].elbow.add(sword)
  const blade = part(new THREE.BoxGeometry(0.24, 3.4, 0.1), new THREE.MeshStandardMaterial({ color: 0x3a3036, metalness: 0.9, roughness: 0.35, emissive: 0x40100a, emissiveIntensity: 0.8 }), 0, 1.5, 0)
  sword.add(blade)
  sword.add(part(new THREE.BoxGeometry(0.08, 3.3, 0.12), crack, 0.14, 1.5, 0))
  sword.add(part(new THREE.BoxGeometry(0.9, 0.12, 0.2), trim, 0, -0.15, 0))
  sword.add(part(new THREE.CylinderGeometry(0.06, 0.06, 0.4, 6), armor, 0, -0.4, 0))
  sword.rotation.x = 0.2
  // legs
  const legs = []
  for (const s of [-1, 1]) {
    const hip = new THREE.Group()
    hip.position.set(s * 0.38, 2.0, 0)
    g.add(hip)
    const upper = part(new THREE.CylinderGeometry(0.25, 0.2, 1.0, 6), armor, 0, -0.5, 0)
    hip.add(upper)
    const knee = new THREE.Group()
    knee.position.y = -1.0
    hip.add(knee)
    knee.add(part(new THREE.CylinderGeometry(0.2, 0.16, 0.95, 6), armorLight, 0, -0.48, 0))
    knee.add(part(new THREE.BoxGeometry(0.5, 0.25, 0.7), armor, 0, -0.95, 0.12))
    legs.push({ hip, knee, side: s })
  }
  // tattered tendrils / cape
  const tendrils = []
  for (let i = 0; i < 5; i++) {
    const t = new THREE.Group()
    const s = i < 3 ? -1 : 1
    t.position.set(s * rand(0.3, 0.9), 3.0 + rand(-0.3, 0.4), -0.6)
    g.add(t)
    let prev = t
    for (let k = 0; k < 3; k++) {
      const seg = new THREE.Group()
      const m = part(new THREE.CylinderGeometry(0.06, 0.1, 0.8, 5), std({ color: 0x2a1118, roughness: 0.7, emissive: 0x220208, emissiveIntensity: 0.6 }), 0, -0.4, 0)
      seg.add(m)
      seg.position.y = k === 0 ? 0 : -0.75
      prev.add(seg)
      prev = seg
    }
    tendrils.push(t)
  }
  const aura = glowSprite(0xff2a18, 7, 0.2)
  aura.position.y = 3.4
  g.add(aura)
  const halo = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.045, 6, 28), new THREE.MeshBasicMaterial({ color: 0xff3a20, transparent: true, opacity: 0.65 }))
  halo.position.y = 5.2
  halo.rotation.x = Math.PI / 2.6
  g.add(halo)

  g.userData.animate = (dt, t, move, attackP = 0) => {
    const bob = Math.sin(t * 2.2) * 0.04
    g.position.y += 0
    torso.position.y = bob
    head.rotation.y = Math.sin(t * 0.8) * 0.08
    core.scale.setScalar(1 + Math.sin(t * 3.2) * 0.1)
    coreGlow.material.opacity = 0.4 + Math.sin(t * 3.2) * 0.12
    arms[0].sh.rotation.x = Math.sin(t * 1.2) * 0.06
    arms[1].sh.rotation.x = attackP > 0 ? -1.2 + attackP * 2.2 : 0.15 + Math.sin(t * 1.2) * 0.05
    arms[1].sh.rotation.z = -0.1 - attackP * 0.2
    arms[1].elbow.rotation.x = attackP > 0 ? -0.4 : -0.15
    arms[0].sh.rotation.z = 0.15
    for (let i = 0; i < legs.length; i++) {
      const sw = Math.sin(t * 3.2 + i * Math.PI)
      legs[i].hip.rotation.x = sw * 0.33 * (0.25 + move)
      legs[i].knee.rotation.x = Math.max(0, -sw) * 0.4 * (0.25 + move)
    }
    for (let i = 0; i < tendrils.length; i++) {
      const tn = tendrils[i]
      tn.rotation.z = Math.sin(t * 1.3 + i) * 0.18
      tn.rotation.x = Math.sin(t * 0.9 + i * 2) * 0.12
    }
    halo.rotation.z = t * 0.5
    aura.material.opacity = 0.14 + Math.sin(t * 2.4) * 0.05
  }
  return { group: g, height: 5.2, radius: 1.9, core, sword, arms }
}

import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import {
  mulberry32, rand, glowSprite, flameSprite, stoneTexture, groundTexture,
  groundDetailTexture, cobbleTexture, roofTexture, woodTexture, bannerTexture, runeAtlas
} from './utils.js'

const mat = (o) => new THREE.MeshStandardMaterial(o)

// ---------------------------------------------------------------- textures
export const T = {
  stone: stoneTexture('#56585c'),
  stoneDark: stoneTexture('#414348', 80, '#1d1e21'),
  stoneLight: stoneTexture('#6e6f71'),
  ground: groundTexture(),
  groundDetail: groundDetailTexture(),
  cobble: cobbleTexture(),
  roof: roofTexture('#2b2422'),
  roofSlate: roofTexture('#232830'),
  wood: woodTexture('#463528'),
  woodDark: woodTexture('#2e2118'),
  bannerRed: bannerTexture('#4a1418', '#c9a86a', 'sword'),
  bannerBlack: bannerTexture('#15161a', '#8e2f2a', 'flame'),
  bannerGold: bannerTexture('#2a2114', '#c9a86a', 'ring'),
  rune: runeAtlas()
}
T.stone.repeat.set(2, 2)
T.stoneDark.repeat.set(2, 2)
T.stoneLight.repeat.set(2, 2)
T.ground.repeat.set(46, 46)
T.wood.repeat.set(2, 2)

// ---------------------------------------------------------------- materials
export const M = {
  stone: mat({ map: T.stone, color: 0x9a9da2, roughness: 0.94, metalness: 0.04 }),
  stoneDark: mat({ map: T.stoneDark, color: 0x8f9297, roughness: 0.95, metalness: 0.04 }),
  stoneLight: mat({ map: T.stoneLight, color: 0xa6a6a1, roughness: 0.9 }),
  plaster: mat({ color: 0x6b6457, roughness: 0.98 }),
  plasterDark: mat({ color: 0x4c473d, roughness: 0.98 }),
  wood: mat({ map: T.wood, color: 0x8a7054, roughness: 0.9 }),
  woodDark: mat({ map: T.woodDark, color: 0x6e5944, roughness: 0.92 }),
  roof: mat({ map: T.roof, color: 0x998a80, roughness: 0.92 }),
  roofSlate: mat({ map: T.roofSlate, color: 0x9ba3b0, roughness: 0.88 }),
  iron: mat({ color: 0x24272b, metalness: 0.88, roughness: 0.42 }),
  gold: mat({ color: 0xb08d4f, metalness: 0.92, roughness: 0.34 }),
  ground: mat({ map: T.ground, color: 0x84856c, roughness: 1 }),
  cobble: mat({ map: T.stoneDark, color: 0x9a978e, roughness: 0.8, metalness: 0.08 }),
  glassWarm: new THREE.MeshStandardMaterial({ color: 0xffc06a, emissive: 0xff8a2a, emissiveIntensity: 2.2, roughness: 0.4 }),
  glassRed: new THREE.MeshStandardMaterial({ color: 0xff5a3a, emissive: 0xd62f1c, emissiveIntensity: 2.0, roughness: 0.4 }),
  glassCold: new THREE.MeshStandardMaterial({ color: 0x8fd4ff, emissive: 0x3f7fbf, emissiveIntensity: 1.6, roughness: 0.4 }),
  water: mat({ color: 0x1a2b30, roughness: 0.15, metalness: 0.7 }),
  clothRed: mat({ map: bannerTexture('#4d1518', '#b99054', 'none'), color: 0xffffff, roughness: 0.95, side: THREE.DoubleSide }),
  clothDark: mat({ color: 0x251d1e, roughness: 1, side: THREE.DoubleSide }),
  bone: mat({ color: 0xc9c0a8, roughness: 0.85 }),
  corruption: new THREE.MeshStandardMaterial({ color: 0x6b1730, emissive: 0x9a1030, emissiveIntensity: 1.4, roughness: 0.5 })
}

// ---------------------------------------------------------------- geometry helpers
export function box(w, h, d, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
  m.position.set(x, y, z)
  m.castShadow = cast; m.receiveShadow = true
  return m
}
export function cyl(rt, rb, h, seg, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material)
  m.position.set(x, y, z)
  m.castShadow = cast; m.receiveShadow = true
  return m
}
export function cone(r, h, seg, material, x = 0, y = 0, z = 0, cast = true) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), material)
  m.position.set(x, y, z)
  m.castShadow = cast; m.receiveShadow = true
  return m
}
export function sph(r, material, x = 0, y = 0, z = 0, ws = 12, hs = 10) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), material)
  m.position.set(x, y, z)
  m.castShadow = true; m.receiveShadow = true
  return m
}
export function plane(w, h, material, x = 0, y = 0, z = 0, rotX = 0, rotY = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material)
  m.position.set(x, y, z)
  m.rotation.set(rotX, rotY, 0)
  m.receiveShadow = true
  return m
}

// gabled roof: two slabs meeting at a ridge
export function gableRoof(w, d, h, material) {
  const g = new THREE.Group()
  const slope = Math.atan2(h, w / 2)
  const len = Math.hypot(w / 2, h)
  for (const s of [-1, 1]) {
    const slab = box(len, 0.16, d + 0.5, material, s * w / 4, h / 2, 0)
    slab.rotation.z = s * -slope
    g.add(slab)
  }
  // ridge
  g.add(box(0.16, 0.16, d + 0.6, material, 0, h, 0))
  return g
}

export function makeBanner(w = 1.4, h = 2.6, texture = T.bannerRed) {
  const g = new THREE.Group()
  const pole = cyl(0.035, 0.035, h + 0.3, 5, M.iron, 0, h / 2, 0)
  g.add(pole)
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 1, 4), new THREE.MeshStandardMaterial({ map: texture, roughness: 0.95, side: THREE.DoubleSide }))
  cloth.position.set(w / 2 + 0.03, h / 2 + 0.05, 0)
  cloth.castShadow = true
  g.add(cloth)
  g.add(cyl(0.02, 0.02, w, 5, M.gold, w / 2, h + 0.13, 0))
  g.userData.cloth = cloth
  return g
}

export function makeBrazier(intensity = 1) {
  const g = new THREE.Group()
  g.add(cyl(0.5, 0.34, 0.22, 8, M.iron, 0, 0.12, 0))
  g.add(cyl(0.06, 0.08, 1.2, 6, M.iron, 0, -0.4, 0))
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2
    const leg = cyl(0.035, 0.05, 1.1, 4, M.iron, Math.cos(a) * 0.25, -0.4, Math.sin(a) * 0.25)
    leg.rotation.z = Math.cos(a) * 0.18; leg.rotation.x = -Math.sin(a) * 0.18
    g.add(leg)
  }
  const flame = flameSprite('#ff7b2c', 1.7)
  flame.position.y = 0.62
  g.add(flame)
  const glow = glowSprite(0xff8a3a, 3.0, 0.5)
  glow.position.y = 0.7
  g.add(glow)
  const light = new THREE.PointLight(0xff8a3a, 12 * intensity, 16, 2)
  light.position.y = 0.9
  g.add(light)
  g.userData = { flame, glow, light, base: 12 * intensity, phase: Math.random() * 9 }
  return g
}

export function makeCrystal(color = 0xc01840, scale = 1) {
  const g = new THREE.Group()
  const m = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.4, roughness: 0.35, metalness: 0.2 })
  for (let i = 0; i < 5; i++) {
    const h = rand(0.8, 2.2) * scale
    const c = cone(rand(0.07, 0.16) * scale, h, 4, m, rand(-0.5, 0.5) * scale, h / 2, rand(-0.5, 0.5) * scale)
    c.rotation.z = rand(-0.5, 0.5); c.rotation.x = rand(-0.5, 0.5)
    g.add(c)
  }
  const glow = glowSprite(color, 4 * scale, 0.55)
  glow.position.y = 0.6 * scale
  g.add(glow)
  const light = new THREE.PointLight(color, 8 * scale, 12, 2)
  light.position.y = 1.0
  g.add(light)
  g.userData = { glow, light, base: 8 * scale, phase: Math.random() * 9 }
  return g
}

// ---------------------------------------------------------------- houses
export function makeHouse({ w = 6, d = 7, h = 4, roofH = 2.6, ruined = false, stoneBase = true, warmWindows = true, rng = Math.random } = {}) {
  const g = new THREE.Group()
  const bodyMat = stoneBase ? M.stoneDark : M.plaster
  const baseH = h * 0.42
  if (stoneBase) g.add(box(w, baseH, d, M.stoneDark, 0, baseH / 2, 0))
  g.add(box(w - 0.16, h - baseH, d - 0.16, ruined ? M.plasterDark : bodyMat, 0, baseH + (h - baseH) / 2, 0))
  // timber framing
  if (!stoneBase) {
    for (const sx of [-1, 1]) {
      g.add(box(0.14, h - baseH, 0.14, M.woodDark, sx * (w / 2 - 0.2), baseH + (h - baseH) / 2, d / 2 - 0.02))
      g.add(box(0.14, h - baseH, 0.14, M.woodDark, sx * (w / 2 - 0.2), baseH + (h - baseH) / 2, -d / 2 + 0.02))
    }
    g.add(box(w, 0.12, 0.1, M.woodDark, 0, h - 0.3, d / 2 - 0.04))
    g.add(box(w, 0.12, 0.1, M.woodDark, 0, baseH + 0.3, d / 2 - 0.04))
  }
  // roof
  if (!ruined) {
    const roof = gableRoof(w + 0.7, d + 0.6, roofH, rng() > 0.5 ? M.roof : M.roofSlate)
    roof.position.y = h
    g.add(roof)
  } else {
    const roof = gableRoof(w + 0.7, d + 0.6, roofH * 0.5, M.roofSlate)
    roof.position.y = h
    roof.rotation.z = 0.18
    g.add(roof)
    // broken hole
    g.add(box(1.8, 1.4, 0.1, M.stoneDark, -w * 0.2, h - 0.5, d / 2 + 0.02))
  }
  // door
  g.add(box(1.15, 2.1, 0.16, M.woodDark, 0, 1.05, d / 2 + 0.03))
  g.add(box(1.4, 0.18, 0.3, M.stoneLight, 0, 2.24, d / 2 + 0.05))
  // windows
  if (!ruined && warmWindows) {
    for (const sx of [-1, 1]) {
      const win = box(0.72, 0.95, 0.08, M.glassWarm, sx * w * 0.28, h * 0.62, d / 2 + 0.03)
      g.add(win)
      g.add(box(0.9, 0.1, 0.14, M.woodDark, sx * w * 0.28, h * 0.62 + 0.52, d / 2 + 0.05))
    }
    // upper floor window
    g.add(box(0.8, 1.0, 0.08, M.glassWarm, 0, h * 0.8, d / 2 + 0.02))
  } else if (ruined) {
    g.add(box(0.9, 1.3, 0.06, M.iron, w * 0.25, h * 0.6, d / 2 + 0.03))
  }
  // chimney
  if (!ruined) {
    const ch = box(0.7, 2.2, 0.7, M.stoneDark, w * 0.3, h + roofH * 0.55, -d * 0.2)
    g.add(ch)
    g.add(box(0.9, 0.16, 0.9, M.stoneLight, w * 0.3, h + roofH * 0.55 + 1.1, -d * 0.2))
  }
  return g
}

export function makeTower({ r = 3.2, h = 12, roof = true, banner = false } = {}) {
  const g = new THREE.Group()
  g.add(cyl(r, r * 1.1, h, 12, M.stoneDark, 0, h / 2, 0))
  for (const y of [h * 0.32, h * 0.66]) g.add(cyl(r * 1.02, r * 1.02, 0.24, 12, M.stoneLight, 0, y, 0))
  // crenellations
  const n = 10
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2
    g.add(box(0.9, 0.9, 0.5, M.stoneDark, Math.cos(a) * (r - 0.1), h, Math.sin(a) * (r - 0.1)))
  }
  if (roof) {
    const c = cone(r * 1.14, 4.2, 12, M.roofSlate, 0, h + 2.4, 0)
    g.add(c)
    g.add(cyl(0.04, 0.04, 1.6, 5, M.iron, 0, h + 4.9, 0))
  }
  // arrow slits
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4
    g.add(box(0.18, 0.9, 0.12, M.iron, Math.cos(a) * (r + 0.02), h * 0.55, Math.sin(a) * (r + 0.02)))
  }
  if (banner) {
    const b = makeBanner(1.5, 2.6, T.bannerRed)
    b.position.set(r + 0.1, h * 0.5, 0)
    b.rotation.y = Math.PI / 2
    g.add(b)
  }
  return g
}

export function makeWall(len, h = 8, thick = 1.8, dir = 'x') {
  const g = new THREE.Group()
  const wall = dir === 'x' ? box(len, h, thick, M.stoneDark, 0, h / 2, 0) : box(thick, h, len, M.stoneDark, 0, h / 2, 0)
  g.add(wall)
  // crenellations + walkway
  const count = Math.floor(len / 2.1)
  for (let i = 0; i < count; i++) {
    const off = -len / 2 + 1.05 + i * (len / count)
    const c = dir === 'x' ? box(1.05, 0.95, thick + 0.15, M.stone, off, h + 0.47, 0) : box(thick + 0.15, 0.95, 1.05, M.stone, 0, h + 0.47, off)
    g.add(c)
    if (i % 2 === 0) {
      const merlon = dir === 'x' ? box(0.7, 0.7, thick + 0.2, M.stoneDark, off + 0.55, h + 0.35, 0) : box(thick + 0.2, 0.7, 0.7, M.stoneDark, 0, h + 0.35, off + 0.55)
      g.add(merlon)
    }
  }
  g.add(dir === 'x' ? box(len, 0.16, thick + 0.35, M.stoneLight, 0, h - 0.06, 0) : box(thick + 0.35, 0.16, len, M.stoneLight, 0, h - 0.06, 0))
  return g
}

// ---------------------------------------------------------------- dead trees / rocks
export function deadTreeGeometry(seed = 1) {
  const r = mulberry32(seed * 1349 + 7)
  const parts = []
  const trunkH = 5 + r() * 3
  const trunk = new THREE.CylinderGeometry(0.13, 0.42, trunkH, 5)
  trunk.translate(0, trunkH / 2, 0)
  parts.push(trunk)
  const branches = 4 + Math.floor(r() * 4)
  for (let i = 0; i < branches; i++) {
    const bh = 1.6 + r() * 2.8
    const b = new THREE.CylinderGeometry(0.035, 0.14, bh, 4)
    b.translate(0, bh / 2, 0)
    const a = r() * Math.PI * 2
    const tilt = 0.5 + r() * 0.7
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.sin(a) * tilt, a, -Math.cos(a) * tilt))
    m.setPosition(Math.cos(a) * 0.12, trunkH * (0.45 + r() * 0.48), Math.sin(a) * 0.12)
    b.applyMatrix4(m)
    parts.push(b)
    if (r() > 0.4) {
      const tw = new THREE.CylinderGeometry(0.02, 0.06, bh * 0.65, 3)
      tw.translate(0, bh * 0.32, 0)
      const m2 = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(Math.sin(a + 1) * 1.1, a + 1, -Math.cos(a + 1) * 1.1))
      m2.setPosition(Math.cos(a) * bh * 0.45, trunkH * (0.55 + r() * 0.4) + bh * 0.5, Math.sin(a) * bh * 0.45)
      tw.applyMatrix4(m2)
      parts.push(tw)
    }
  }
  return mergeGeometries(parts)
}

export function rockGeometry(seed = 1) {
  const r = mulberry32(seed * 977 + 3)
  const parts = []
  for (let i = 0; i < 3; i++) {
    const g = new THREE.IcosahedronGeometry(0.6 + r() * 0.8, 0)
    const p = g.attributes.position
    for (let k = 0; k < p.count; k++) {
      p.setXYZ(k, p.getX(k) * (0.7 + r() * 0.6), p.getY(k) * (0.5 + r() * 0.5), p.getZ(k) * (0.7 + r() * 0.6))
    }
    g.computeVertexNormals()
    g.translate((r() - 0.5) * 1.4, r() * 0.5, (r() - 0.5) * 1.4)
    parts.push(g)
  }
  return mergeGeometries(parts)
}

// ---------------------------------------------------------------- NPC figures
export function makeNPC(kind = 'villager') {
  const g = new THREE.Group()
  const robeColor = kind === 'priest' ? 0x2a2420 : kind === 'smith' ? 0x3b2a20 : kind === 'captain' ? 0x2b2f38 : kind === 'merchant' ? 0x3a2c2c : 0x37322a
  const robe = mat({ color: robeColor, roughness: 0.96 })
  const skin = mat({ color: 0x8f7a63, roughness: 0.9 })
  const body = cyl(0.24, 0.38, 1.15, 8, robe, 0, 0.62, 0)
  g.add(body)
  g.add(sph(0.17, skin, 0, 1.31, 0, 10, 8))
  if (kind === 'priest') {
    const hood = sph(0.21, robe, 0, 1.33, -0.03, 10, 8)
    hood.scale.set(1.05, 1.05, 1.15)
    g.add(hood)
    g.add(box(0.06, 1.5, 0.06, M.gold, 0.28, 1.0, 0.1))
    g.add(box(0.22, 0.22, 0.05, M.gold, 0, 1.05, 0.34))
  } else if (kind === 'smith') {
    g.add(box(0.42, 0.42, 0.3, mat({ color: 0x4a3427, roughness: 0.9 }), 0, 0.72, 0))
    g.add(box(0.06, 0.06, 0.36, M.iron, 0, 1.24, 0.1))
  } else if (kind === 'captain') {
    g.add(box(0.5, 0.4, 0.32, M.iron, 0, 1.0, 0))
    const helm = sph(0.19, M.iron, 0, 1.34, 0, 10, 8)
    helm.scale.y = 1.1
    g.add(helm)
    g.add(box(0.34, 0.04, 0.22, M.gold, 0, 1.42, 0))
    const spear = cyl(0.022, 0.022, 2.1, 5, M.woodDark, 0.4, 1.0, 0)
    g.add(spear)
    g.add(cone(0.06, 0.3, 4, M.iron, 0.4, 2.1, 0))
  } else if (kind === 'merchant') {
    const hat = cone(0.3, 0.3, 8, robe, 0, 1.48, 0)
    g.add(hat)
  }
  // arms
  for (const s of [-1, 1]) {
    const arm = cyl(0.05, 0.06, 0.62, 5, robe, s * 0.25, 0.92, 0.02)
    arm.rotation.z = s * 0.18
    g.add(arm)
  }
  // marker
  const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.13), new THREE.MeshBasicMaterial({ color: 0xd9b56e }))
  marker.position.y = 1.95
  g.add(marker)
  const mg = glowSprite(0xd9b56e, 0.9, 0.4)
  mg.position.y = 1.95
  g.add(mg)
  g.userData = { marker, mg, baseY: 0 }
  g.traverse(o => { if (o.isMesh) o.castShadow = true })
  return g
}

export function makeChest() {
  const g = new THREE.Group()
  const body = box(1.0, 0.55, 0.62, M.woodDark, 0, 0.34, 0)
  g.add(body)
  for (const x of [-0.35, 0.35]) g.add(box(0.07, 0.58, 0.64, M.iron, x, 0.34, 0))
  const lid = new THREE.Group()
  lid.position.set(0, 0.62, -0.31)
  const lidBox = box(1.0, 0.16, 0.62, M.woodDark, 0, 0.0, 0.31)
  lid.add(lidBox)
  lid.add(box(1.02, 0.06, 0.1, M.iron, 0, 0.06, 0.31))
  g.add(lid)
  g.add(box(0.14, 0.18, 0.08, M.gold, 0, 0.42, 0.33))
  const glow = glowSprite(0xffc36a, 1.5, 0.55)
  glow.position.y = 0.7
  g.add(glow)
  g.userData = { lid, glow, opened: false }
  g.traverse(o => { if (o.isMesh) o.castShadow = true })
  return g
}

export function makeRuinColumn(r = 0.6, h = 6, broken = false) {
  const g = new THREE.Group()
  g.add(box(r * 2.4, 0.4, r * 2.4, M.stoneLight, 0, 0.2, 0))
  g.add(cyl(r, r * 1.12, h, 10, M.stoneDark, 0, h / 2 + 0.35, 0))
  g.add(box(r * 2.3, 0.35, r * 2.3, M.stoneLight, 0, h + 0.5, 0))
  if (broken) {
    g.children[1].scale.y = rand(0.35, 0.7)
    g.children[1].position.y = h * g.children[1].scale.y / 2 + 0.35
    g.children[2].position.y = h * g.children[1].scale.y + 0.55
    g.children[2].rotation.z = rand(-0.06, 0.06)
  }
  return g
}

export function makeGrave() {
  const g = new THREE.Group()
  const s = box(0.7, 1.0, 0.14, M.stoneDark, 0, 0.5, 0)
  s.rotation.z = rand(-0.08, 0.08)
  g.add(s)
  g.add(cyl(0.35, 0.35, 0.14, 10, M.stoneDark, 0, 1.0, 0)).rotation.x = Math.PI / 2
  return g
}

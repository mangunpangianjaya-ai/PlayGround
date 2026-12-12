import * as THREE from 'three'
import {
  T, M, box, cyl, cone, sph, plane, gableRoof, makeHouse, makeTower,
  makeBanner, makeBrazier, makeCrystal, makeChest, makeGrave,
  makeRuinColumn, deadTreeGeometry, rockGeometry
} from './build.js'
import { glowSprite, glowTexture, flameSprite, mulberry32, rand, clamp, fbm } from './utils.js'

export const LANDMARKS = {
  sigil: { x: 0, z: 158, name: 'SIGIL OF RETURN' },
  wood: { x: -42, z: 108, name: 'THE ASHEN WOOD' },
  hamlet: { x: -62, z: 20, name: 'HOLLOWMERE HAMLET' },
  hollow: { x: 62, z: 40, name: 'THE OSSUARY HOLLOW' },
  ruins: { x: 16, z: -60, name: 'SUNKEN WATCHTOWER' },
  chapel: { x: 0, z: -185, name: 'THE BLACK CHAPEL' }
}

const ROAD_PTS = [
  [0, 172], [2, 150], [0, 128], [-8, 108], [-22, 88], [-34, 66],
  [-46, 48], [-56, 34], [-58, 22], [-48, 8], [-32, -6], [-16, -22],
  [0, -38], [12, -52], [16, -68], [10, -88], [2, -110], [0, -132], [0, -152]
]

export function roadCurve() {
  return new THREE.CatmullRomCurve3(ROAD_PTS.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, 'catmullrom', 0.4)
}

export function buildAbyss(world) {
  const g = world.group
  g.name = 'abyss'
  world.spawn = new THREE.Vector3(0, 0, 164)
  world.spawnYaw = Math.PI
  world.bounds = { minX: -192, maxX: 192, minZ: -196, maxZ: 192 }
  world.areaName = 'THE ABYSSLANDS'
  world.areaSub = 'Beyond the Last Wall'
  world.landmarks = LANDMARKS

  const height = (x, z) => world.heightAt(x, z)
  const rng = mulberry32(20260611)

  // ------------------------------------------------------------ road ribbon
  const curve = roadCurve()
  const samples = 260
  const positions = [], uvs = [], indices = []
  const half = 3.0
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const p = curve.getPoint(t)
    const tan = curve.getTangent(t)
    const nx = -tan.z, nz = tan.x
    for (const s of [-1, 1]) {
      const x = p.x + nx * half * s, z = p.z + nz * half * s
      positions.push(x, height(x, z) + 0.05, z)
      uvs.push(s === -1 ? 0 : 1, t * 60)
    }
    if (i < samples) {
      const a = i * 2
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
    }
  }
  const roadGeo = new THREE.BufferGeometry()
  roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
  roadGeo.setIndex(indices)
  roadGeo.computeVertexNormals()
  const roadMat = new THREE.MeshStandardMaterial({ map: T.cobble, color: 0xb3ae9d, roughness: 0.9, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })
  const road = new THREE.Mesh(roadGeo, roadMat)
  road.receiveShadow = true
  g.add(road)

  // road-side waystones
  for (let i = 1; i < 12; i++) {
    const p = curve.getPoint(i / 12)
    const side = i % 2 ? 1 : -1
    const tan = curve.getTangent(i / 12)
    const x = p.x - tan.z * 4.2 * side, z = p.z + tan.x * 4.2 * side
    const stone = new THREE.Group()
    stone.position.set(x, height(x, z), z)
    stone.rotation.y = rand(-0.4, 0.4)
    stone.add(box(0.6, 1.5, 0.35, M.stoneDark, 0, 0.75, 0))
    stone.add(box(0.66, 0.2, 0.4, M.stoneLight, 0, 1.55, 0))
    const rune = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.6), new THREE.MeshBasicMaterial({ map: T.rune, transparent: true, color: 0xff5a3a, blending: THREE.AdditiveBlending, depthWrite: false }))
    rune.position.set(0, 0.9, 0.19)
    stone.add(rune)
    g.add(stone)
  }

  // ------------------------------------------------------------ vegetation
  const avoid = (x, z, pad = 0) => {
    if (Math.hypot(x - 0, z - 164) < 12 + pad) return true
    for (const k of Object.values(LANDMARKS)) {
      const r = k.name.includes('BLACK') ? 34 : k.name.includes('SIGIL') ? 12 : k.name.includes('WOOD') ? 0 : 22
      if (Math.hypot(x - k.x, z - k.z) < r + pad) return true
    }
    let best = 1e9
    for (let i = 0; i < 40; i++) {
      const p = curve.getPoint(i / 39)
      best = Math.min(best, Math.hypot(x - p.x, z - p.z))
    }
    return best < 6.5 + pad
  }

  // dead trees (`makeTreeField`)
  const treeGeos = [deadTreeGeometry(1), deadTreeGeometry(2), deadTreeGeometry(3), deadTreeGeometry(4)]
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x272220, roughness: 0.95, metalness: 0.02 })
  const treeCounts = [0, 0, 0, 0]
  const placements = [[], [], [], []]
  for (let i = 0; i < 1500 && placements.flat().length < 470; i++) {
    const x = rand(-188, 188), z = rand(-190, 188)
    if (avoid(x, z)) continue
    const woodDist = Math.hypot(x - LANDMARKS.wood.x, z - LANDMARKS.wood.z)
    const forest = fbm(x * 0.02 + 4, z * 0.02 + 9, 3)
    const chance = woodDist < 62 ? 0.92 : 0.16 + forest * 0.32
    if (rng() > chance) continue
    const v = Math.floor(rng() * 4)
    placements[v].push([x, z, rand(0.75, 1.5), rand(0, Math.PI * 2)])
    treeCounts[v]++
  }
  const treeMeshes = []
  for (let v = 0; v < 4; v++) {
    const geo = treeGeos[v]
    const inst = new THREE.InstancedMesh(geo, treeMat, Math.max(1, placements[v].length))
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), pos = new THREE.Vector3()
    placements[v].forEach(([x, z, s, r], i) => {
      pos.set(x, height(x, z) - 0.15, z)
      q.setFromEuler(new THREE.Euler(rand(-0.06, 0.06), r, rand(-0.05, 0.05)))
      sc.set(s, s * rand(0.9, 1.3), s)
      m4.compose(pos, q, sc)
      inst.setMatrixAt(i, m4)
      const tint = 0.55 + rng() * 0.35
      inst.setColorAt(i, new THREE.Color(tint, tint * 0.96, tint * 0.9))
      if (i % 3 === 0) world.addColliderCircle(x, z, 0.5 * s)
    })
    inst.instanceMatrix.needsUpdate = true
    inst.castShadow = true
    inst.receiveShadow = true
    inst.frustumCulled = false
    inst.count = placements[v].length
    g.add(inst)
    treeMeshes.push(inst)
  }
  world.treeMeshes = treeMeshes

  // rocks
  const rockGeo = rockGeometry(5)
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x3a3b3a, roughness: 0.95, metalness: 0.03 })
  const rockInst = new THREE.InstancedMesh(rockGeo, rockMat, 200)
  const rm4 = new THREE.Matrix4(), rq = new THREE.Quaternion(), rs = new THREE.Vector3(), rp = new THREE.Vector3()
  let rockN = 0
  for (let i = 0; i < 700 && rockN < 200; i++) {
    const x = rand(-186, 186), z = rand(-188, 186)
    if (avoid(x, z, -2)) continue
    const s = rand(0.5, 2.6)
    rp.set(x, height(x, z) - 0.25, z)
    rq.setFromEuler(new THREE.Euler(rand(0, 3), rand(0, 6), rand(0, 3)))
    rs.set(s * rand(0.8, 1.5), s * rand(0.6, 1.2), s * rand(0.8, 1.5))
    rm4.compose(rp, rq, rs)
    rockInst.setMatrixAt(rockN++, rm4)
    if (s > 1.3) world.addColliderCircle(x, z, s * 0.8)
  }
  rockInst.count = rockN
  rockInst.castShadow = true
  rockInst.receiveShadow = true
  rockInst.frustumCulled = false
  g.add(rockInst)

  // corrupted shrubs / grass tufts
  const shrubGeo = new THREE.ConeGeometry(0.45, 1.1, 5)
  shrubGeo.translate(0, 0.5, 0)
  const shrubMat = new THREE.MeshStandardMaterial({ color: 0x2c3024, roughness: 1 })
  const shrubInst = new THREE.InstancedMesh(shrubGeo, shrubMat, 420)
  {
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3()
    let n = 0
    for (let i = 0; i < 1000 && n < 420; i++) {
      const x = rand(-185, 185), z = rand(-188, 185)
      if (avoid(x, z, 2)) continue
      p.set(x, height(x, z) - 0.1, z)
      q.setFromEuler(new THREE.Euler(rand(-0.1, 0.1), rand(0, 6), rand(-0.1, 0.1)))
      s.set(rand(0.5, 1.4), rand(0.4, 1.1), rand(0.5, 1.4))
      m4.compose(p, q, s)
      shrubInst.setMatrixAt(n++, m4)
    }
    shrubInst.count = n
    shrubInst.receiveShadow = true
    shrubInst.frustumCulled = false
    g.add(shrubInst)
  }

  // ------------------------------------------------------------ sigil of return
  const sigil = new THREE.Group()
  sigil.position.set(LANDMARKS.sigil.x, height(LANDMARKS.sigil.x, LANDMARKS.sigil.z), LANDMARKS.sigil.z)
  const sigilY = sigil.position.y
  sigil.add(cyl(4.2, 4.6, 0.4, 24, M.stoneDark, 0, 0.2, 0))
  const sigilRing = new THREE.Mesh(new THREE.RingGeometry(2.0, 3.5, 32), new THREE.MeshBasicMaterial({ map: T.rune, color: 0x6fe0d0, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false }))
  sigilRing.rotation.x = -Math.PI / 2; sigilRing.position.y = 0.45
  sigil.add(sigilRing)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2
    sigil.add(box(0.35, 1.4, 0.35, M.stoneDark, Math.cos(a) * 4.6, 0.9, Math.sin(a) * 4.6))
    const cg = glowSprite(0x6fe0d0, 0.46, 0.26)
    cg.position.set(Math.cos(a) * 4.6, 1.7, Math.sin(a) * 4.6)
    sigil.add(cg)
  }
  const sigilGlow = glowSprite(0x6fe0d0, 3.4, 0.1); sigilGlow.position.y = 1.0; sigil.add(sigilGlow)
  const sigilLight = new THREE.PointLight(0x5fe0cf, 5.0, 16, 2); sigilLight.position.y = 2; sigil.add(sigilLight)
  world.lights.push({ object: sigilLight, base: 5.0, phase: 1.1, kind: 'sigil' })
  g.add(sigil)
  world.sigil = { group: sigil, ring: sigilRing }
  world.addColliderCircle(0, 158, 3.6)
  world.interactables.push({
    id: 'return', type: 'return', x: 0, z: 152.8, radius: 4.0,
    label: 'Return to the Fortress', hint: 'Safety behind the walls'
  })

  // ------------------------------------------------------------ ashen wood dressing
  // twisted totems and hanging charms
  for (let i = 0; i < 7; i++) {
    const x = LANDMARKS.wood.x + rand(-40, 40), z = LANDMARKS.wood.z + rand(-38, 38)
    if (Math.hypot(x, z - 158) < 20) continue
    const totem = new THREE.Group()
    totem.position.set(x, height(x, z), z)
    totem.rotation.y = rand(0, 6)
    totem.add(cyl(0.2, 0.35, rand(2, 4), 6, M.woodDark, 0, 1.5, 0))
    const skull = sph(0.28, M.bone, 0, 2.6, 0, 8, 6); skull.scale.set(1, 1.2, 0.9)
    totem.add(skull)
    for (const s of [-1, 1]) totem.add(cyl(0.02, 0.02, 0.9, 4, M.iron, s * 0.3, 2.2, 0))
    const charm = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.5), new THREE.MeshStandardMaterial({ map: T.bannerBlack, side: THREE.DoubleSide, roughness: 1 }))
    charm.position.set(0.4, 2.0, 0); totem.add(charm)
    g.add(totem)
    world.addColliderCircle(x, z, 0.4)
  }
  // fog pockets (soft ground sprites)
  const fogTex = glowTexture('rgba(180,200,210,0.5)', 'rgba(180,200,210,0)')
  for (let i = 0; i < 26; i++) {
    const x = rand(-120, 80), z = rand(-30, 160)
    const fog = new THREE.Sprite(new THREE.SpriteMaterial({ map: fogTex, color: 0x8ea4b0, transparent: true, opacity: 0.05 + rng() * 0.06, depthWrite: false }))
    fog.position.set(x, height(x, z) + 0.8, z)
    fog.scale.set(rand(12, 28), rand(6, 12), 1)
    g.add(fog)
  }

  // ------------------------------------------------------------ ruined hamlet
  const hamlet = LANDMARKS.hamlet
  const hGround = height(hamlet.x, hamlet.z)
  const village = new THREE.Group()
  village.position.set(hamlet.x, hGround, hamlet.z)
  // flagstone plaza
  village.add(cyl(14, 14.5, 0.18, 24, M.stoneDark, 0, 0.09, 0))
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3
    const hx = Math.cos(a) * 11, hz = Math.sin(a) * 11
    const house = makeHouse({ w: 5.5 + rng() * 2, d: 6 + rng() * 2, h: 4.2, roofH: 2.4, ruined: i !== 2, stoneBase: i % 2 === 0, rng })
    house.position.set(hx, 0, hz)
    house.rotation.y = -a + Math.PI / 2 + rand(-0.2, 0.2)
    village.add(house)
    world.addColliderBox(hamlet.x + hx, hamlet.z + hz, 4.2, 4.2)
  }
  // well
  const well = new THREE.Group()
  well.position.set(0, 0, 0)
  well.add(cyl(1.7, 1.9, 1.0, 14, M.stoneDark, 0, 0.5, 0))
  well.add(cyl(1.3, 1.3, 0.85, 14, M.iron, 0, 0.55, 0))
  for (const s of [-1, 1]) well.add(box(0.2, 2.6, 0.2, M.woodDark, s * 1.4, 2.2, 0))
  well.add(box(3.0, 0.2, 0.2, M.woodDark, 0, 3.4, 0))
  const bucket = cyl(0.3, 0.22, 0.35, 8, M.wood, 0, 2.4, 0)
  well.add(bucket)
  village.add(well)
  world.addColliderCircle(hamlet.x, hamlet.z, 1.9)
  // dead banner + cart + graves
  const hBanner = makeBanner(1.5, 3.2, T.bannerBlack)
  hBanner.position.set(4, 0, -3)
  village.add(hBanner)
  const hCart = new THREE.Group()
  hCart.position.set(-6, 0, 5); hCart.rotation.z = 0.25; hCart.rotation.y = 1.1
  hCart.add(box(2.2, 0.6, 1.4, M.woodDark, 0, 0.8, 0))
  hCart.add(cyl(0.55, 0.55, 0.14, 10, M.woodDark, -1.1, 0.45, 0.75)).rotation.x = Math.PI / 2
  village.add(hCart)
  for (let i = 0; i < 5; i++) {
    const gr = makeGrave()
    gr.position.set(-9 + i * 1.3, 0, 8 + (i % 2) * 1.5)
    gr.rotation.y = rand(-0.3, 0.3)
    village.add(gr)
  }
  g.add(village)
  const hamletFire = makeBrazier(0.5)
  hamletFire.position.set(hamlet.x + 2, hGround, hamlet.z + 6)
  g.add(hamletFire)
  world.flames.push(hamletFire)

  // lore stele
  const stele = new THREE.Group()
  stele.position.set(hamlet.x + 7, height(hamlet.x + 7, hamlet.z - 7), hamlet.z - 7)
  stele.add(box(1.1, 2.4, 0.4, M.stoneDark, 0, 1.2, 0))
  stele.add(box(1.3, 0.2, 0.5, M.stoneLight, 0, 2.5, 0))
  const steleGlow = glowSprite(0xffb46a, 1.2, 0.3); steleGlow.position.y = 1.4; stele.add(steleGlow)
  g.add(stele)
  world.interactables.push({
    id: 'lore-hamlet', type: 'lore', x: hamlet.x + 7, z: hamlet.z - 7, radius: 2.6,
    label: 'Read the Weathered Stone', hint: 'A memory of Hollowmere',
    text: 'The stone remembers: "We rang the bell at dusk. By dawn the bell rang alone. The mist took the children first, then the cattle, then the men who went to look. Do not follow the bells into the wood."'
  })

  // chest
  const chest1 = makeChest()
  chest1.position.set(hamlet.x - 9, height(hamlet.x - 9, hamlet.z + 9), hamlet.z + 9)
  chest1.rotation.y = 0.8
  g.add(chest1)
  world.chests.push({ mesh: chest1, x: hamlet.x - 9, z: hamlet.z + 9, opened: false, loot: { gold: 55, mats: { steel: 2 } } })
  world.interactables.push({
    id: 'chest-hamlet', type: 'chest', x: hamlet.x - 9, z: hamlet.z + 9, radius: 2.4,
    label: 'Open the Iron Chest', hint: 'Salvage from the ruins', chest: 'chest-hamlet'
  })

  // ------------------------------------------------------------ ancient ruins
  const R = LANDMARKS.ruins
  const ruins = new THREE.Group()
  ruins.position.set(R.x, 0, R.z)
  ruins.add(cyl(20, 21, 1.0, 28, M.stoneDark, 0, 0.0, 0))
  ruins.add(cyl(19, 19, 0.2, 28, M.stoneLight, 0, 0.55, 0))
  // stair approach from south
  for (let i = 0; i < 5; i++) {
    ruins.add(box(8 - i * 0.6, 0.3, 1.1, M.stoneLight, 0, 0.15 + i * 0.18, 21 - i * 1.0, false))
  }
  // rune circle
  const runeMat = new THREE.MeshBasicMaterial({ map: T.rune, color: 0xb07cff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
  const runeRing = new THREE.Mesh(new THREE.RingGeometry(6, 11, 48), runeMat)
  runeRing.rotation.x = -Math.PI / 2; runeRing.position.y = 0.68
  ruins.add(runeRing)
  // columns
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.15
    const x = Math.cos(a) * 14.5, z = Math.sin(a) * 14.5
    const col = makeRuinColumn(0.62, 8.2, i % 3 === 1 || i === 7)
    col.position.set(x, 0.4, z)
    col.rotation.y = -a
    ruins.add(col)
    world.addColliderCircle(R.x + x, R.z + z, 0.75)
  }
  // lintels on two pairs
  for (let i = 0; i < 12; i += 4) {
    const a = (i / 12) * Math.PI * 2 + 0.15
    const a2 = ((i + 1) / 12) * Math.PI * 2 + 0.15
    const mid = (a + a2) / 2
    const lintel = box(7.6, 0.7, 1.5, M.stoneLight, Math.cos(mid) * 14.5, 9.1, Math.sin(mid) * 14.5)
    lintel.rotation.y = -mid + Math.PI / 2
    ruins.add(lintel)
  }
  // obelisk
  const obelisk = new THREE.Group()
  obelisk.position.y = 0.65
  obelisk.add(cyl(2.2, 2.6, 0.8, 8, M.stoneLight, 0, 0.4, 0))
  obelisk.add(box(1.8, 8.5, 1.8, M.stoneDark, 0, 5.0, 0))
  obelisk.add(cone(1.28, 2.5, 4, M.stoneDark, 0, 10.5, 0)).rotation.y = Math.PI / 4
  for (const [a, y] of [[0, 4.2], [Math.PI / 2, 5.5], [Math.PI, 3.4], [-Math.PI / 2, 6.4]]) {
    const rune = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.8), new THREE.MeshBasicMaterial({ map: T.rune, transparent: true, color: 0xc490ff, blending: THREE.AdditiveBlending, depthWrite: false }))
    rune.position.set(Math.sin(a) * 0.93, y, Math.cos(a) * 0.93)
    rune.rotation.y = a
    obelisk.add(rune)
  }
  const obGlow = glowSprite(0xa87cff, 6, 0.5); obGlow.position.y = 9; obelisk.add(obGlow)
  const obLight = new THREE.PointLight(0x9a66ff, 16, 26, 2); obLight.position.y = 8; obelisk.add(obLight)
  world.lights.push({ object: obLight, base: 16, phase: 2.8, kind: 'rune' })
  ruins.add(obelisk)
  world.addColliderCircle(R.x, R.z, 2.2)
  // floating shards
  const shardMat = new THREE.MeshStandardMaterial({ color: 0x50485f, roughness: 0.6, metalness: 0.4, emissive: 0x2a1040, emissiveIntensity: 0.5 })
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2
    const shard = new THREE.Group()
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(rand(0.3, 0.7), 0), shardMat)
    m.castShadow = true
    shard.add(m)
    shard.position.set(Math.cos(a) * rand(5, 9), rand(2.5, 8), Math.sin(a) * rand(5, 9))
    shard.userData.phase = rand(0, 6)
    shard.userData.baseY = shard.position.y
    ruins.add(shard)
    world.animated.push({
      update: (t) => {
        shard.position.y = shard.userData.baseY + Math.sin(t * 0.8 + shard.userData.phase) * 0.6
        shard.rotation.y = t * 0.4 + shard.userData.phase
        shard.rotation.x = t * 0.2
      }
    })
  }
  // guardian plinth + braziers
  for (const s of [-1, 1]) {
    const b = makeBrazier(0.7)
    b.position.set(s * 8, 0.6, -8)
    b.traverse(o => { if (o.isLight) { o.color.set(0xb07cff); o.intensity = 8 } })
    ruins.add(b)
    world.flames.push(b)
  }
  g.add(ruins)

  const ruinChest = makeChest()
  ruinChest.position.set(R.x - 15, 0.62, R.z + 6)
  ruinChest.rotation.y = -0.6
  g.add(ruinChest)
  world.chests.push({ mesh: ruinChest, x: R.x - 15, z: R.z + 6, opened: false, loot: { gold: 80, mats: { core: 1 } } })
  world.interactables.push({
    id: 'chest-ruins', type: 'chest', x: R.x - 15, z: R.z + 6, radius: 2.4,
    label: 'Open the Reliquary', hint: 'Sealed by the old watch', chest: 'chest-ruins'
  })
  world.interactables.push({
    id: 'lore-ruins', type: 'lore', x: R.x + 3.2, z: R.z + 16.5, radius: 2.8,
    label: 'Study the Broken Tablet', hint: 'The first binding',
    text: 'The tablet is scorched, yet the Old Tongue remains: "We did not dig into the earth. We dug into the world. The thing beneath wore our hunger like a crown. We bound it with nine names and a wall of salt. The salt is gone."'
  })
  // tablet
  const tablet = new THREE.Group()
  tablet.position.set(R.x + 3.2, 0.6, R.z + 16.5)
  tablet.add(box(1.6, 1.5, 0.3, M.stoneDark, 0, 0.75, 0))
  tablet.rotation.z = 0.18
  g.add(tablet)

  // return beacon markers for navigation
  const beacons = [
    [LANDMARKS.chapel.x, LANDMARKS.chapel.z, 0xff3524, 46],
    [LANDMARKS.ruins.x, LANDMARKS.ruins.z, 0x9a66ff, 34],
    [LANDMARKS.hollow.x, LANDMARKS.hollow.z, 0x6affb0, 24],
    [LANDMARKS.hamlet.x, LANDMARKS.hamlet.z, 0xffb060, 24]
  ]
  for (const [x, z, color, h] of beacons) {
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 2.4, h, 10, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.045, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false, fog: true }))
    beam.position.set(x, h / 2, z)
    g.add(beam)
  }

  // ------------------------------------------------------------ the ossuary hollow
  const H = LANDMARKS.hollow
  const hollow = new THREE.Group()
  hollow.position.set(H.x, 0, H.z)
  // blood pool
  const pool = new THREE.Mesh(new THREE.CircleGeometry(7, 24), new THREE.MeshStandardMaterial({ color: 0x30070a, roughness: 0.25, metalness: 0.4 }))
  pool.rotation.x = -Math.PI / 2; pool.position.y = 0.04; pool.receiveShadow = true
  hollow.add(pool)
  // ribcage
  const ribGeo = new THREE.TorusGeometry(5.4, 0.26, 5, 14, Math.PI)
  for (let i = 0; i < 7; i++) {
    const rib = new THREE.Mesh(ribGeo, M.bone)
    rib.position.set(0, 0.3, -9 + i * 3.0)
    rib.scale.set(1 - i * 0.03, 1.2 + i * 0.08, 1)
    rib.rotation.z = 0.06 * (i % 2 ? 1 : -1)
    rib.castShadow = true; rib.receiveShadow = true
    hollow.add(rib)
  }
  for (let i = 0; i < 3; i++) {
    const spine = cyl(0.28, 0.32, 9, 6, M.bone, 0, 6.6, -8 + i * 8)
    spine.rotation.x = Math.PI / 2
    hollow.add(spine)
  }
  // skull
  const skull = new THREE.Group()
  skull.position.set(0, 1.6, 12)
  const cranium = sph(2.2, M.bone, 0, 1.4, 0, 14, 10); cranium.scale.set(1.1, 0.95, 1.25)
  skull.add(cranium)
  const snout = box(1.7, 1.0, 1.8, M.bone, 0, 0.4, 1.6)
  skull.add(snout)
  for (const s of [-1, 1]) {
    skull.add(sph(0.52, new THREE.MeshStandardMaterial({ color: 0x1a0305, emissive: 0x830012, emissiveIntensity: 1.3 }), s * 0.85, 1.8, 1.55, 8, 6))
    const horn = cone(0.42, 3.4, 6, M.bone, s * 1.6, 3.1, -0.3)
    horn.rotation.z = s * 0.75
    skull.add(horn)
  }
  for (let i = 0; i < 6; i++) {
    skull.add(cone(0.12, 0.7, 4, M.bone, -0.6 + i * 0.24, -0.05, 2.5)).rotation.x = -0.4
  }
  hollow.add(skull)
  world.addColliderCircle(H.x, H.z + 12, 2.2)
  // bone piles
  for (let i = 0; i < 16; i++) {
    const a = rand(0, Math.PI * 2), r = rand(5, 12)
    const pile = new THREE.Group()
    const b1 = sph(rand(0.2, 0.45), M.bone, 0, 0.2, 0, 6, 4); b1.scale.set(2, 0.6, 0.6); b1.rotation.y = rand(0, 3)
    pile.add(b1)
    pile.position.set(Math.cos(a) * r, 0.1, Math.sin(a) * r)
    hollow.add(pile)
  }
  // corruption crystals around hollow
  for (let i = 0; i < 5; i++) {
    const a = rand(0, Math.PI * 2), r = rand(10, 16)
    const c = makeCrystal(i % 2 ? 0x8a1a4a : 0xb01830, rand(0.7, 1.3))
    c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r)
    hollow.add(c)
    world.lights.push({ object: c.userData.light, base: c.userData.light.intensity, phase: rand(0, 6), kind: 'crystal' })
    world.flames.push(c)
  }
  // strung bones and tattered hides
  for (let i = 0; i < 4; i++) {
    const pole = new THREE.Group()
    pole.position.set(rand(-14, 14), 0, rand(-14, 8))
    pole.add(cyl(0.07, 0.1, rand(2.5, 4), 5, M.woodDark, 0, 1.5, 0))
    for (let k = 0; k < 3; k++) {
      const bone = cyl(0.04, 0.04, 0.7, 4, M.bone, 0.25, rand(1.2, 2.6), 0)
      bone.rotation.z = rand(0, 2)
      pole.add(bone)
    }
    hollow.add(pole)
  }
  g.add(hollow)
  const hollowChest = makeChest()
  hollowChest.position.set(H.x + 14, 0, H.z - 5)
  hollowChest.rotation.y = 2.2
  g.add(hollowChest)
  world.chests.push({ mesh: hollowChest, x: H.x + 14, z: H.z - 5, opened: false, loot: { gold: 95, mats: { hide: 4 } } })
  world.interactables.push({
    id: 'chest-hollow', type: 'chest', x: H.x + 14, z: H.z - 5, radius: 2.4,
    label: 'Open the Bone Chest', hint: 'The beast keeps its trophies', chest: 'chest-hollow'
  })

  // ------------------------------------------------------------ black chapel
  const C = LANDMARKS.chapel
  const chapel = new THREE.Group()
  chapel.position.set(C.x, 0, -164)
  // facade
  const facade = new THREE.Group()
  chapel.add(facade)
  facade.add(box(20, 24, 3.2, M.stoneDark, 0, 12, 0))
  facade.add(box(21.5, 1.2, 4.2, M.stoneLight, 0, 24.2, 0))
  for (let i = 0; i < 9; i++) facade.add(box(1.5, 1.4, 0.8, M.stone, -8.5 + i * 2.1, 25.2, 1.9))
  // doorway opening (visual arch built around)
  facade.add(box(4.2, 0.9, 0.7, M.stoneLight, 0, 9.2, 2.1))
  facade.add(box(7.0, 0.6, 0.8, M.stoneLight, 0, 9.9, 2.1))
  for (const s of [-1, 1]) {
    facade.add(box(1.2, 10, 1.0, M.stoneLight, s * 3.8, 5, 2.1))
    const arch = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.55, 6, 16, Math.PI), M.stoneLight)
    arch.position.set(0, 9.9, 2.15); facade.add(arch)
  }
  // rose window
  const bRose = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 0.3, 20), M.glassRed)
  bRose.rotation.x = Math.PI / 2; bRose.position.set(0, 16.5, 1.7)
  facade.add(bRose)
  const bRoseRing = new THREE.Mesh(new THREE.TorusGeometry(4.3, 0.32, 6, 24), M.stoneLight)
  bRoseRing.position.set(0, 16.5, 1.85); facade.add(bRoseRing)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const spoke = box(0.16, 3.8, 0.12, M.iron, Math.sin(a) * 1.9, 16.5 + Math.cos(a) * 1.9, 1.9)
    spoke.rotation.z = -a
    facade.add(spoke)
  }
  // broken spires
  for (const s of [-1, 1]) {
    facade.add(box(4.2, 32, 4.2, M.stoneDark, s * 8.6, 16, 0.4))
    facade.add(cone(2.8, 9, 4, M.roofSlate, s * 8.6, 35.5, 0.4)).rotation.y = Math.PI / 4
    facade.add(cyl(0.08, 0.08, 3.5, 4, M.iron, s * 8.6, 41, 0.4))
    // windows on facade
    for (let k = 0; k < 2; k++) facade.add(box(1.0, 2.1, 0.2, M.glassRed, s * 6.4, 12 + k * 5, 1.7))
  }
  // shattered roof behind facade
  for (let i = 0; i < 4; i++) {
    const roofChunk = box(4, 0.4, 10, M.roofSlate, rand(-7, 7), 20 + rand(0, 2), -6 - i * 5)
    roofChunk.rotation.z = rand(-0.5, 0.5)
    chapel.add(roofChunk)
  }
  g.add(chapel)
  world.addColliderBox(C.x - 8, -164, 6, 1.8)
  world.addColliderBox(C.x + 8, -164, 6, 1.8)

  const chapelGlow = glowSprite(0xd81524, 16, 0.5); chapelGlow.position.set(0, 18, -161.5); g.add(chapelGlow)
  const chapelLight = new THREE.PointLight(0xd81a24, 26, 42, 2); chapelLight.position.set(0, 12, -158); g.add(chapelLight)
  world.lights.push({ object: chapelLight, base: 26, phase: 1.9, kind: 'chapel' })

  // fog gate
  const fogGate = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 9.4), new THREE.MeshBasicMaterial({ color: 0x9e1c2c, transparent: true, opacity: 0.42, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, map: glowTexture('rgba(255,255,255,0.85)', 'rgba(255,255,255,0)') }))
  fogGate.position.set(0, 4.8, -161.4)
  g.add(fogGate)
  const fogGlow = glowSprite(0xd81a24, 10, 0.4); fogGlow.position.set(0, 5, -161); g.add(fogGlow)
  world.fogGate = { mesh: fogGate, glow: fogGlow, x: 0, z: -156, radius: 3.6 }
  world.interactables.push({
    id: 'bossgate', type: 'bossgate', x: 0, z: -156.5, radius: 3.4,
    label: 'Enter the Black Chapel', hint: 'The Abyss Lord awaits'
  })
  world.bossSpawn = new THREE.Vector3(0, 0, -188)

  // arena
  const arena = new THREE.Group()
  arena.position.set(0, 0, -186)
  const arenaFloorMat = M.stoneDark.clone()
  arenaFloorMat.color.set(0xb3ada0)
  arena.add(cyl(27, 28, 0.5, 40, arenaFloorMat, 0, 0.0, 0))
  const arenaFill = new THREE.PointLight(0x9a7a68, 34, 54, 2)
  arenaFill.position.set(0, 12, 0)
  arena.add(arenaFill)
  const arenaCool = new THREE.PointLight(0x607c9c, 16, 42, 2)
  arenaCool.position.set(0, 18, 7)
  arena.add(arenaCool)
  const arenaRing = new THREE.Mesh(new THREE.RingGeometry(20, 26, 48), new THREE.MeshStandardMaterial({ color: 0x2c0c12, roughness: 0.7, emissive: 0x3d0810, emissiveIntensity: 0.4, side: THREE.DoubleSide }))
  arenaRing.rotation.x = -Math.PI / 2; arenaRing.position.y = 0.27; arena.add(arenaRing)
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2
    const col = makeRuinColumn(0.8, rand(7, 13), i % 2 === 0)
    col.position.set(Math.cos(a) * 23, 0.3, Math.sin(a) * 23)
    col.rotation.y = -a
    arena.add(col)
    world.addColliderCircle(Math.cos(a) * 23, -186 + Math.sin(a) * 23, 0.9)
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.7
    const b = makeBrazier(1.4)
    b.position.set(Math.cos(a) * 17, 0.3, Math.sin(a) * 17)
    b.traverse(o => {
      if (o.isLight) { o.color.set(0xff2a18); o.intensity = 16 }
      if (o.material && o.material.color) o.material.color.set(0xff3a20)
    })
    arena.add(b)
    world.flames.push(b)
  }
  // altar
  const altar = new THREE.Group()
  altar.position.set(0, 0, -16)
  altar.add(box(7, 1.4, 3, M.stoneDark, 0, 0.7, 0))
  altar.add(box(5.4, 1.0, 2.2, M.stone, 0, 1.8, 0))
  altar.add(box(0.8, 3.2, 0.8, M.stoneLight, -2.4, 3.2, 0))
  altar.add(box(0.8, 3.2, 0.8, M.stoneLight, 2.4, 3.2, 0))
  const altarGlow = glowSprite(0xff2a18, 8, 0.5); altarGlow.position.y = 2.4; altar.add(altarGlow)
  arena.add(altar)
  g.add(arena)
  world.addColliderCircle(0, -202, 4.0)

  // the abyss rift in the sky
  const riftTex = glowTexture('rgba(255,80,50,0.9)', 'rgba(120,0,10,0)')
  const rift = new THREE.Mesh(new THREE.PlaneGeometry(38, 110), new THREE.MeshBasicMaterial({ map: riftTex, color: 0xff2412, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }))
  rift.position.set(0, 64, -252)
  g.add(rift)
  const riftCore = new THREE.Mesh(new THREE.PlaneGeometry(7, 85), new THREE.MeshBasicMaterial({ map: glowTexture('rgba(255,200,170,1)', 'rgba(255,40,20,0)'), color: 0xffb090, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }))
  riftCore.position.set(0, 68, -251)
  g.add(riftCore)
  world.rift = { rift, riftCore }
  world.animated.push({
    update: (t) => {
      rift.material.opacity = 0.32 + Math.sin(t * 0.7) * 0.08
      riftCore.material.opacity = 0.45 + Math.sin(t * 1.3 + 1) * 0.12
      riftCore.scale.x = 1 + Math.sin(t * 0.5) * 0.12
    }
  })

  // corrupted tendrils near chapel approach
  const tendrilMat = new THREE.MeshStandardMaterial({ color: 0x2a0810, roughness: 0.7, metalness: 0.2, emissive: 0x3a0510, emissiveIntensity: 0.5 })
  for (let i = 0; i < 8; i++) {
    const s = i % 2 ? 1 : -1
    const tx = s * rand(9, 20), tz = -150 - i * 3
    const tendril = new THREE.Group()
    tendril.position.set(tx, 0, tz)
    for (let k = 0; k < 3; k++) {
      const c = cyl(0.06, 0.25, rand(2, 4.5), 5, tendrilMat, rand(-0.6, 0.6), 1.2, rand(-0.6, 0.6))
      c.rotation.z = rand(-0.6, 0.6); c.rotation.x = rand(-0.6, 0.6)
      tendril.add(c)
    }
    g.add(tendril)
  }

  // scattered battle debris along the road
  for (let i = 0; i < 10; i++) {
    const p = curve.getPoint(0.18 + rng() * 0.7)
    const side = rng() > 0.5 ? 1 : -1
    const x = p.x + rand(5, 9) * side, z = p.z + rand(-3, 3)
    if (avoid(x, z, -4)) continue
    const debris = new THREE.Group()
    debris.position.set(x, height(x, z), z)
    debris.rotation.y = rand(0, 6)
    if (i % 2) {
      debris.add(box(rand(1, 2), 0.2, rand(1, 2), M.woodDark, 0, 0.1, 0))
      debris.add(box(0.3, 0.3, 1.5, M.woodDark, 0.4, 0.2, 0))
    } else {
      debris.add(sph(0.3, M.bone, 0, 0.2, 0, 6, 4)).scale.set(1.8, 0.8, 0.8)
      debris.add(cyl(0.05, 0.05, 1.2, 4, M.iron, 0.4, 0.3, 0)).rotation.z = 1.4
    }
    g.add(debris)
  }
}

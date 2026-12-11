import * as THREE from 'three'
import {
  T, M, box, cyl, cone, sph, plane, gableRoof, makeHouse, makeTower, makeWall,
  makeBanner, makeBrazier, makeNPC, makeGrave
} from './build.js'
import { glowSprite, flameSprite, rand, mulberry32 } from './utils.js'

export function buildFortress(world) {
  const g = world.group
  g.name = 'fortress'
  world.spawn = new THREE.Vector3(0, 0, 20)
  world.spawnYaw = Math.PI
  world.bounds = { minX: -46, maxX: 46, minZ: -46, maxZ: 46 }
  world.areaName = 'THE LAST BASTION'
  world.areaSub = 'Fortress of the Ashen Order'

  // ------------------------------------------------------------ ground
  const ground = plane(112, 112, M.cobble, 0, 0, 0, -Math.PI / 2)
  ground.material = M.cobble.clone()
  ground.material.map = T.stoneDark.clone()
  ground.material.map.repeat.set(16, 16)
  ground.material.map.needsUpdate = true
  ground.material.color.set(0x86827a)
  g.add(ground)
  world.groundMesh = ground

  // central plaza ring
  const ringMat = new THREE.MeshStandardMaterial({ map: T.stoneLight, color: 0x9a978e, roughness: 0.75, metalness: 0.06 })
  const ring = new THREE.Mesh(new THREE.RingGeometry(9.4, 10.6, 48), ringMat)
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.02; ring.receiveShadow = true
  g.add(ring)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2
    const ray = box(0.5, 0.02, 8.5, M.stoneLight, Math.cos(a) * 12.5, 0.018, Math.sin(a) * 12.5)
    ray.rotation.y = -a + Math.PI / 2
    ray.castShadow = false
    g.add(ray)
  }

  // ------------------------------------------------------------ outer walls
  const wallH = 11
  const southL = makeWall(40, wallH, 2.2, 'x'); southL.position.set(-28, 0, 47); g.add(southL)
  const southR = makeWall(40, wallH, 2.2, 'x'); southR.position.set(28, 0, 47); g.add(southR)
  const northW = makeWall(96, wallH, 2.2, 'x'); northW.position.set(0, 0, -47); g.add(northW)
  const westW = makeWall(94, wallH, 2.2, 'z'); westW.position.set(-47, 0, 0); g.add(westW)
  const eastW = makeWall(94, wallH, 2.2, 'z'); eastW.position.set(47, 0, 0); g.add(eastW)
  world.addColliderBox(-28, 47, 21, 1.6)
  world.addColliderBox(28, 47, 21, 1.6)
  world.addColliderBox(0, -47, 48, 1.6)
  world.addColliderBox(-47, 0, 1.6, 48)
  world.addColliderBox(47, 0, 1.6, 48)

  // corner towers
  for (const [x, z] of [[-47, -47], [47, -47], [-47, 47], [47, 47]]) {
    const t = makeTower({ r: 5, h: 16, banner: x < 0 })
    t.position.set(x, 0, z)
    g.add(t)
    world.addColliderCircle(x, z, 4.4)
  }

  // wall towers along north
  for (const x of [-26, 0, 26]) {
    const t = makeTower({ r: 3.2, h: 13, roof: true })
    t.position.set(x, 0, -47)
    g.add(t)
    world.addColliderCircle(x, -47, 3.0)
  }

  // ------------------------------------------------------------ gatehouse
  for (const s of [-1, 1]) {
    const t = makeTower({ r: 5.2, h: 17, banner: true })
    t.position.set(s * 9, 0, 47)
    g.add(t)
    world.addColliderCircle(s * 9, 47, 4.6)
    // banner hanging front
    const b = makeBanner(2.0, 4.6, T.bannerBlack)
    b.position.set(s * 9, 5.6, 52.1)
    b.rotation.y = 0
    g.add(b)
  }
  const lintel = box(13, 2.6, 4.4, M.stoneDark, 0, 9.4, 47)
  g.add(lintel)
  g.add(box(14.5, 0.7, 5.2, M.stoneLight, 0, 10.9, 47))
  for (let i = 0; i < 7; i++) g.add(box(1.1, 0.8, 0.5, M.stoneDark, -6 + i * 2, 11.4, 47))
  // open portcullis
  const port = new THREE.Group()
  for (let i = 0; i < 7; i++) port.add(box(0.16, 6.4, 0.16, M.iron, -3.6 + i * 1.2, 5.0, 0))
  for (let i = 0; i < 4; i++) port.add(box(8.6, 0.14, 0.14, M.iron, 0, 2.6 + i * 1.6, 0))
  port.position.z = 47
  g.add(port)
  // wooden doors swung open
  for (const s of [-1, 1]) {
    const door = new THREE.Group()
    door.position.set(s * 4.5, 0, 47.5)
    const panel = box(4.4, 7.2, 0.35, M.woodDark, -s * 2.2, 3.6, 0)
    door.add(panel)
    for (let i = 0; i < 3; i++) door.add(box(4.4, 0.22, 0.4, M.iron, -s * 2.2, 1.4 + i * 2.2, 0))
    for (let i = 0; i < 8; i++) door.add(box(0.12, 0.12, 0.14, M.iron, -s * (0.5 + i * 0.5), 3.8, 0.2))
    door.rotation.y = s * 1.15
    g.add(door)
  }
  // road out of gate
  const road = plane(8, 20, M.cobble, 0, 0.03, 55, -Math.PI / 2)
  g.add(road)

  // gate interactable
  world.interactables.push({
    id: 'gate', type: 'gate', x: 0, z: 43.5, radius: 3.6,
    label: 'Leave the Fortress', hint: 'Enter the Abysslands'
  })

  // ------------------------------------------------------------ central fountain
  const f = new THREE.Group()
  f.add(cyl(3.4, 3.7, 1.0, 24, M.stoneDark, 0, 0.5, 0))
  f.add(cyl(3.1, 3.1, 0.2, 24, M.water, 0, 0.98, 0))
  f.add(cyl(0.55, 0.85, 2.4, 10, M.stoneLight, 0, 1.9, 0))
  f.add(cyl(1.5, 0.6, 0.35, 12, M.stoneLight, 0, 3.1, 0))
  const statue = new THREE.Group()
  statue.position.y = 3.4
  statue.add(cyl(0.26, 0.4, 1.6, 8, M.stoneLight, 0, 0.8, 0))
  statue.add(sph(0.24, M.stoneLight, 0, 1.75, 0, 10, 8))
  const sword = box(0.12, 1.7, 0.12, M.stoneLight, 0, 1.2, 0.3)
  statue.add(sword)
  statue.add(box(0.5, 0.12, 0.14, M.stoneLight, 0, 1.9, 0.3))
  f.add(statue)
  f.position.set(0, 0, 0)
  g.add(f)
  world.addColliderCircle(0, 0, 3.4)
  const fountainGlow = glowSprite(0x6fb4ff, 4, 0.25); fountainGlow.position.set(0, 1.2, 0); g.add(fountainGlow)
  world.fountainGlow = fountainGlow

  // ------------------------------------------------------------ keep
  const keep = new THREE.Group()
  keep.position.set(0, 0, -30)
  keep.add(box(20, 21, 16, M.stoneDark, 0, 10.5, 0))
  keep.add(box(21, 1.2, 17, M.stoneLight, 0, 20.5, 0))
  // battlements
  for (let i = 0; i < 10; i++) {
    keep.add(box(1.4, 1.3, 0.7, M.stone, -9.5 + i * 2.1, 21.7, 8.2))
    keep.add(box(1.4, 1.3, 0.7, M.stone, -9.5 + i * 2.1, 21.7, -8.2))
  }
  // towers
  for (const [x, z] of [[-10.6, -8.6], [10.6, -8.6], [-10.6, 8.6], [10.6, 8.6]]) {
    const tw = makeTower({ r: 3.4, h: 26, roof: false })
    tw.position.set(x, 0, z)
    keep.add(tw)
    const c = cone(3.9, 6, 12, M.roofSlate, x, 29, z)
    keep.add(c)
    const flag = makeBanner(1.0, 2.4, T.bannerRed)
    flag.position.set(x, 33.2, z)
    keep.add(flag)
  }
  // central roof
  const spire = cone(7.5, 10, 4, M.roofSlate, 0, 26, 0)
  spire.rotation.y = Math.PI / 4
  keep.add(spire)
  keep.add(cyl(0.06, 0.06, 3, 5, M.iron, 0, 32, 0))
  // windows
  for (let i = 0; i < 4; i++) {
    for (let y = 0; y < 3; y++) {
      keep.add(box(0.9, 1.5, 0.14, y === 1 ? M.glassWarm : M.iron, -6 + i * 4, 5 + y * 5.4, 8.05))
    }
  }
  // grand door
  keep.add(box(4.4, 6.2, 0.3, M.woodDark, 0, 3.1, 8.15))
  keep.add(box(5.6, 0.5, 0.6, M.stoneLight, 0, 6.5, 8.2))
  keep.add(box(0.5, 6.2, 0.5, M.stoneLight, -2.4, 3.1, 8.2))
  keep.add(box(0.5, 6.2, 0.5, M.stoneLight, 2.4, 3.1, 8.2))
  // banners on keep
  for (const s of [-1, 1]) {
    const b = makeBanner(2.2, 5.4, T.bannerRed)
    b.position.set(s * 6.2, 10, 8.3)
    keep.add(b)
  }
  g.add(keep)
  world.addColliderBox(0, -30, 11.5, 9.2)
  const keepWindow = new THREE.PointLight(0xff9a4a, 10, 24, 2)
  keepWindow.position.set(0, 10, -20)
  g.add(keepWindow)
  world.lights.push({ object: keepWindow, base: 10, phase: 1.4, kind: 'window' })

  // stairs to keep
  for (let i = 0; i < 4; i++) {
    g.add(box(10 - i * 1.5, 0.35, 1.0, M.stoneLight, 0, 0.17 + i * 0.32, -18.6 - i * 0.9, false))
  }
  world.addColliderBox(0, -17.5, 5, 1.4)

  // ------------------------------------------------------------ chapel (west)
  const chapel = new THREE.Group()
  chapel.position.set(-29, 0, -16)
  chapel.rotation.y = Math.PI / 2
  chapel.add(box(11, 9, 18, M.stoneDark, 0, 4.5, 0))
  chapel.add(box(12, 0.8, 19, M.stoneLight, 0, 9.2, 0))
  const cRoof = gableRoof(12.5, 19.5, 4.6, M.roofSlate)
  cRoof.position.y = 9
  chapel.add(cRoof)
  // facade (south)
  chapel.add(box(12.4, 12, 1.2, M.stone, 0, 6, 9.2))
  // pointed arch door
  chapel.add(box(3.4, 4.6, 0.3, M.woodDark, 0, 2.3, 9.85))
  chapel.add(box(0.7, 5.2, 0.5, M.stoneLight, -1.9, 2.6, 9.9))
  chapel.add(box(0.7, 5.2, 0.5, M.stoneLight, 1.9, 2.6, 9.9))
  const arch = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.35, 6, 16, Math.PI), M.stoneLight)
  arch.position.set(0, 5.2, 9.88); chapel.add(arch)
  // rose window
  const rose = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.18, 16), M.glassRed)
  rose.rotation.x = Math.PI / 2; rose.position.set(0, 8.3, 9.9)
  chapel.add(rose)
  const roseRing = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.22, 6, 20), M.gold)
  roseRing.position.set(0, 8.3, 9.95); chapel.add(roseRing)
  // spires
  for (const s of [-1, 1]) {
    chapel.add(box(1.8, 15, 1.8, M.stoneDark, s * 5.6, 7.5, 8.6))
    chapel.add(cone(1.5, 5, 4, M.roofSlate, s * 5.6, 17.5, 8.6))
    chapel.add(cyl(0.04, 0.04, 2, 5, M.gold, s * 5.6, 20.4, 8.6))
  }
  // cross
  chapel.add(box(0.14, 2.2, 0.14, M.gold, 0, 15.4, -5))
  chapel.add(box(1.2, 0.14, 0.14, M.gold, 0, 15.8, -5))
  g.add(chapel)
  world.addColliderBox(-29, -16, 9.6, 6.0)
  const chapelLight = new THREE.PointLight(0xd83a2a, 8, 18, 2)
  chapelLight.position.set(-38.5, 7, -16)
  g.add(chapelLight)
  world.lights.push({ object: chapelLight, base: 8, phase: 4.2, kind: 'window' })

  // shrine interactable at chapel side
  world.interactables.push({
    id: 'shrine', type: 'shrine', x: -21.5, z: -16, radius: 3.4,
    label: 'Pray at the Shrine', hint: 'Level up and restore your flasks'
  })
  const shrine = new THREE.Group()
  shrine.position.set(-21.5, 0, -16)
  shrine.add(box(1.5, 0.9, 1.1, M.stoneDark, 0, 0.45, 0))
  shrine.add(box(0.28, 2.2, 0.28, M.stoneLight, 0, 1.8, 0))
  shrine.add(box(1.3, 0.18, 0.3, M.gold, 0, 2.5, 0))
  shrine.add(cyl(0.05, 0.05, 1.8, 6, M.gold, 0, 3.2, 0))
  shrine.add(box(0.9, 0.08, 0.08, M.gold, 0, 3.4, 0))
  const shGlow = glowSprite(0xffd27a, 2.4, 0.5); shGlow.position.y = 2.6; shrine.add(shGlow)
  const shLight = new THREE.PointLight(0xffc46a, 10, 12, 2); shLight.position.y = 2.6; shrine.add(shLight)
  world.lights.push({ object: shLight, base: 10, phase: 0.2, kind: 'shrine' })
  g.add(shrine)
  world.addColliderCircle(-21.5, -16, 0.9)
  world.shrineGlow = shGlow

  // ------------------------------------------------------------ blacksmith (east)
  const smith = new THREE.Group()
  smith.position.set(26, 0, -10)
  smith.rotation.y = -Math.PI / 2
  smith.add(box(11, 0.3, 9, M.stoneDark, 0, 0.15, 0, false))
  // posts + roof
  for (const [x, z] of [[-5, -4], [5, -4], [-5, 4], [5, 4]]) {
    smith.add(box(0.4, 4.4, 0.4, M.woodDark, x, 2.2, z))
  }
  const smithRoof = gableRoof(12.5, 10, 2.6, M.roof)
  smithRoof.position.y = 4.4
  smith.add(smithRoof)
  // forge
  smith.add(box(3.2, 1.8, 2.4, M.stoneDark, -3, 0.9, 0))
  const coals = box(2.4, 0.3, 1.6, new THREE.MeshStandardMaterial({ color: 0xff5a1a, emissive: 0xff4a0a, emissiveIntensity: 3 }), -3, 1.85, 0)
  smith.add(coals)
  const forgeFlame = flameSprite('#ff6a20', 2.2); forgeFlame.position.set(-3, 2.6, 0); smith.add(forgeFlame)
  const forgeLight = new THREE.PointLight(0xff6a20, 22, 20, 2); forgeLight.position.set(-3, 3, 0); smith.add(forgeLight)
  world.lights.push({ object: forgeLight, base: 22, phase: 2.1, kind: 'forge' })
  // anvil
  smith.add(box(0.9, 0.5, 0.5, M.iron, 2, 0.25, 0))
  smith.add(box(1.5, 0.35, 0.6, M.iron, 2, 0.66, 0))
  smith.add(cone(0.2, 0.6, 4, M.iron, 2.7, 0.66, 0)).rotation.z = -Math.PI / 2
  // weapon rack
  smith.add(box(3.2, 0.12, 0.5, M.woodDark, 2, 2.2, -3))
  for (let i = 0; i < 5; i++) {
    const blade = box(0.07, 1.4, 0.02, M.iron, 0.9 + i * 0.5, 1.6, -3)
    blade.rotation.z = 0.1 * (i % 2 ? 1 : -1)
    smith.add(blade)
  }
  g.add(smith)
  world.addColliderBox(26, -10, 5.6, 4.6)
  const smithNPC = makeNPC('smith')
  smithNPC.position.set(20.5, 0, -6.5)
  smithNPC.rotation.y = -2.2
  g.add(smithNPC)
  world.npcs.push({ group: smithNPC, id: 'smith', name: 'Harlan the Smith' })
  world.addColliderCircle(20.5, -6.5, 0.6)
  world.interactables.push({
    id: 'smith', type: 'smith', x: 20.5, z: -6.5, radius: 3.4,
    label: 'Speak with Harlan', hint: 'Forge and upgrade equipment'
  })

  // ------------------------------------------------------------ market (east-south)
  const market = new THREE.Group()
  market.position.set(28, 0, 12)
  const stallColors = [0x5a1d1d, 0x1e2a3a, 0x3a2a18, 0x2a1e2a]
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Group()
    s.position.set((i - 1) * 5, 0, 0)
    s.add(box(4, 0.9, 2.4, M.wood, 0, 0.45, 0))
    for (const [x, z] of [[-1.8, -1], [1.8, -1], [-1.8, 1], [1.8, 1]]) s.add(box(0.14, 2.6, 0.14, M.woodDark, x, 1.8, z))
    const awnMat = new THREE.MeshStandardMaterial({ color: stallColors[i], roughness: 0.95, side: THREE.DoubleSide })
    const awn = box(4.6, 0.08, 3.0, awnMat, 0, 3.1, 0)
    awn.rotation.x = 0.12
    s.add(awn)
    // goods
    for (let k = 0; k < 5; k++) s.add(sph(rand(0.08, 0.14), k % 2 ? M.gold : M.corruption, rand(-1.4, 1.4), 0.98, rand(-0.7, 0.7), 6, 5))
    market.add(s)
  }
  g.add(market)
  world.addColliderBox(28, 12, 7.5, 1.6)
  const merchantNPC = makeNPC('merchant')
  merchantNPC.position.set(23.5, 0, 13.5)
  merchantNPC.rotation.y = 1.8
  g.add(merchantNPC)
  world.npcs.push({ group: merchantNPC, id: 'merchant', name: 'Ysolde the Merchant' })
  world.addColliderCircle(23.5, 13.5, 0.6)
  world.interactables.push({
    id: 'merchant', type: 'merchant', x: 23.5, z: 13.5, radius: 3.4,
    label: 'Trade with Ysolde', hint: 'Flasks, gold and supplies'
  })

  // ------------------------------------------------------------ barracks (north-east)
  const barracks = new THREE.Group()
  barracks.position.set(30, 0, -30)
  const bHouse = makeHouse({ w: 7, d: 10, h: 4.4, roofH: 2.4, stoneBase: false })
  barracks.add(bHouse)
  barracks.rotation.y = -Math.PI / 2
  g.add(barracks)
  world.addColliderBox(30, -30, 5.6, 4.4)
  // training dummies
  const dummySpots = [[16, -26], [20, -23]]
  for (const [x, z] of dummySpots) {
    const d = new THREE.Group()
    d.position.set(x, 0, z)
    d.add(cyl(0.08, 0.08, 2.2, 5, M.woodDark, 0, 1.1, 0))
    d.add(box(0.7, 0.7, 0.5, M.wood, 0, 1.4, 0))
    d.add(sph(0.2, M.wood, 0, 1.95, 0))
    d.add(cyl(0.6, 0.6, 0.1, 8, M.iron, 0, 2.1, 0))
    g.add(d)
    world.addColliderCircle(x, z, 0.5)
  }
  const captain = makeNPC('captain')
  captain.position.set(12, 0, -18)
  captain.rotation.y = 2.4
  g.add(captain)
  world.npcs.push({ group: captain, id: 'captain', name: 'Captain Orin' })
  world.addColliderCircle(12, -18, 0.6)
  world.interactables.push({
    id: 'captain', type: 'captain', x: 12, z: -18, radius: 3.4,
    label: 'Speak with Captain Orin', hint: 'Hear of the Abyss'
  })

  // ------------------------------------------------------------ houses
  const houseData = [
    [-34, 4, 0.4], [-35, 16, 0.2], [-30, 28, -0.3], [-16, 33, 0.1],
    [34, 26, -0.4], [30, 36, 0.2], [17, 31, 0.5], [-18, -30, 0.2],
    [-38, -34, 0.1], [38, -38, -0.2]
  ]
  const rng = mulberry32(777)
  for (let i = 0; i < houseData.length; i++) {
    const [x, z, rot] = houseData[i]
    const w = 5 + rng() * 3, d = 6 + rng() * 3, h = 3.8 + rng() * 1.6
    const house = makeHouse({ w, d, h, roofH: 2 + rng() * 1.4, stoneBase: i % 2 === 0, warmWindows: true, rng })
    house.position.set(x, 0, z)
    house.rotation.y = rot
    g.add(house)
    const c = Math.abs(Math.cos(rot)), s = Math.abs(Math.sin(rot))
    world.addColliderBox(x, z, (w * c + d * s) / 2 + 0.2, (d * c + w * s) / 2 + 0.2)
    // lantern by door
    const l = new THREE.PointLight(0xffa04a, 4, 8, 2)
    l.position.set(x, 3, z + 3)
    g.add(l)
    world.lights.push({ object: l, base: 4, phase: Math.random() * 6, kind: 'lamp' })
  }

  // ------------------------------------------------------------ braziers
  const brazierSpots = [[-14, 8], [14, 8], [-14, -12], [14, -12], [-8, 41], [8, 41], [-21.5, -11.5]]
  for (const [x, z] of brazierSpots) {
    const b = makeBrazier(0.9)
    b.position.set(x, 0, z)
    g.add(b)
    world.flames.push(b)
    world.addColliderCircle(x, z, 0.55)
  }

  // plaza lanterns on posts
  for (const [x, z] of [[-10, 22], [10, 22], [-10, -6], [10, -6]]) {
    const post = new THREE.Group()
    post.add(cyl(0.09, 0.13, 3.6, 6, M.woodDark, 0, 1.8, 0))
    post.add(box(0.5, 0.06, 0.06, M.iron, 0.22, 3.5, 0))
    post.add(box(0.4, 0.55, 0.4, M.iron, 0.42, 3.15, 0))
    post.add(box(0.28, 0.4, 0.28, M.glassWarm, 0.42, 3.15, 0))
    const l = new THREE.PointLight(0xffb060, 7, 12, 2)
    l.position.set(0.42, 3.1, 0)
    post.add(l)
    post.position.set(x, 0, z)
    g.add(post)
    world.lights.push({ object: l, base: 7, phase: Math.random() * 6, kind: 'lamp' })
    world.addColliderCircle(x, z, 0.3)
  }

  // ------------------------------------------------------------ contract board
  const board = new THREE.Group()
  board.position.set(7, 0, 4)
  board.rotation.y = -0.5
  board.add(box(0.2, 2.5, 0.2, M.woodDark, -1.2, 1.2, 0))
  board.add(box(0.2, 2.5, 0.2, M.woodDark, 1.2, 1.2, 0))
  board.add(box(2.8, 1.8, 0.16, M.wood, 0, 1.9, 0))
  for (let i = 0; i < 3; i++) {
    const paper = box(0.62, 0.82, 0.02, new THREE.MeshStandardMaterial({ color: 0xbfb192, roughness: 1 }), -0.85 + i * 0.85, 1.92, 0.1)
    paper.rotation.z = rand(-0.1, 0.1)
    board.add(paper)
  }
  const boardGlow = glowSprite(0xd9b56e, 2.2, 0.35); boardGlow.position.y = 2.2; board.add(boardGlow)
  g.add(board)
  world.addColliderCircle(7, 4, 1.4)
  world.interactables.push({
    id: 'board', type: 'board', x: 7, z: 4, radius: 3.2,
    label: 'Read the Contract Board', hint: 'Take a hunting contract'
  })

  // ------------------------------------------------------------ props & graves
  for (const [x, z, r] of [[-40, 22, 0.4], [42, 6, -0.3], [-40, -5, 0.8], [40, 38, 0.3]]) {
    const cart = new THREE.Group()
    cart.position.set(x, 0, z); cart.rotation.y = r
    cart.add(box(2.4, 0.8, 1.4, M.wood, 0, 0.8, 0))
    for (const s of [-1, 1]) {
      const wheel = cyl(0.55, 0.55, 0.16, 10, M.woodDark, s * 1.3, 0.5, 0.7)
      wheel.rotation.x = Math.PI / 2
      cart.add(wheel)
      cart.add(cyl(0.55, 0.55, 0.16, 10, M.woodDark, s * 1.3, 0.5, -0.7)).rotation.x = Math.PI / 2
    }
    cart.add(cyl(0.06, 0.06, 2.4, 5, M.woodDark, 1.4, 0.9, 0)).rotation.z = 1.0
    g.add(cart)
    world.addColliderCircle(x, z, 1.7)
  }
  // barrels and crates
  for (const [x, z] of [[-12, 30], [16, 25], [-30, 21], [33, -20], [-21, 32], [19, -5], [-17, 1]]) {
    const barrel = cyl(0.45, 0.4, 1.0, 10, M.wood, x, 0.5, z)
    g.add(barrel)
    g.add(cyl(0.47, 0.47, 0.08, 10, M.iron, x, 0.3, z))
    g.add(cyl(0.47, 0.47, 0.08, 10, M.iron, x, 0.75, z))
    world.addColliderCircle(x, z, 0.5)
  }
  // banners along walls
  for (const [x, z, ry] of [[-30, 20, Math.PI / 2], [30, -2, -Math.PI / 2], [-12, -18, 0], [16, -14, 0]]) {
    const b = makeBanner(1.8, 4.2, T.bannerRed)
    b.position.set(x, 4.2, z)
    b.rotation.y = ry
    g.add(b)
  }
  // graves behind chapel
  for (let i = 0; i < 6; i++) {
    const gr = makeGrave()
    gr.position.set(-40 + i * 1.4, 0, -30 - (i % 2) * 2)
    g.add(gr)
  }

  // flags / pennants on gate lintel
  for (let i = 0; i < 5; i++) {
    const p = new THREE.Group()
    p.position.set(-4 + i * 2, 12.8, 49)
    const pole = cyl(0.02, 0.02, 1.6, 4, M.iron, 0, 0.8, 0)
    p.add(pole)
    const pennant = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.2), new THREE.MeshStandardMaterial({ map: T.bannerRed, side: THREE.DoubleSide, roughness: 1 }))
    pennant.position.set(0.35, 1.0, 0)
    p.add(pennant)
    g.add(p)
  }

  // ------------------------------------------------------------ title camera hint
  world.cinematic = { pos: new THREE.Vector3(30, 15, 34), look: new THREE.Vector3(0, 9, -8), radius: 46, speed: 0.02 }
}

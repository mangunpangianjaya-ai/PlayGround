import * as THREE from 'three'
import { buildFortress } from './fortress.js'
import { buildAbyss, roadCurve, LANDMARKS } from './abyss.js'
import { Motes, Sparks, fbm, clamp, lerp, glowSprite, glowTexture, rand, makeEnvironment, mulberry32 } from './utils.js'
import { M } from './build.js'

const FLAT_ZONES = [
  { x: 0, z: 158, r: 14 },
  { x: -62, z: 20, r: 24 },
  { x: 62, z: 40, r: 22 },
  { x: 16, z: -60, r: 26 },
  { x: 0, z: -185, r: 40 },
  { x: 0, z: -164, r: 22 }
]

export class World {
  constructor(scene, renderer) {
    this.scene = scene
    this.renderer = renderer
    this.group = new THREE.Group()
    scene.add(this.group)
    this.zone = null
    this.colliders = []
    this.interactables = []; this.flames = []; this.lights = []; this.npcs = []; this.chests = []; this.animated = []
    this.chestMap = new Map()
    this.sparks = new Sparks(scene, 240)
    this.motes = []
    this.env = makeEnvironment(renderer)
    scene.environment = this.env
    this.buildSky()
    this.buildLights()
    this._tmp = new THREE.Vector3()
  }

  // ------------------------------------------------------------ sky & lights
  buildSky() {
    const skyGeo = new THREE.SphereGeometry(520, 32, 18)
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x04060a) },
        mid: { value: new THREE.Color(0x0e1723) },
        horizon: { value: new THREE.Color(0x2a2b2e) },
        glow: { value: new THREE.Color(0x532028) }
      },
      vertexShader: `
        varying vec3 vPos;
        void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
      `,
      fragmentShader: `
        uniform vec3 top; uniform vec3 mid; uniform vec3 horizon; uniform vec3 glow;
        varying vec3 vPos;
        void main(){
          float h = normalize(vPos).y;
          vec3 col = mix(horizon, mid, smoothstep(-0.02, 0.32, h));
          col = mix(col, top, smoothstep(0.25, 0.9, h));
          float north = smoothstep(0.1, 1.0, -normalize(vPos).z);
          col += glow * north * smoothstep(-0.15, 0.4, h) * 0.55;
          gl_FragColor = vec4(col, 1.0);
        }
      `
    })
    this.sky = new THREE.Mesh(skyGeo, skyMat)
    this.sky.frustumCulled = false
    this.scene.add(this.sky)

    // stars
    const starGeo = new THREE.BufferGeometry()
    const n = 1100, pos = new Float32Array(n * 3)
    const r = mulberry32(1234)
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, u = 0.08 + r() * 0.92
      const rad = 460
      const sr = Math.sqrt(1 - u * u)
      pos[i * 3] = Math.cos(a) * sr * rad
      pos[i * 3 + 1] = u * rad
      pos[i * 3 + 2] = Math.sin(a) * sr * rad
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xbfd2ee, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.75, depthWrite: false, fog: false }))
    this.scene.add(this.stars)

    // moon
    this.moon = new THREE.Group()
    const disc = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(240,246,255,1)', 'rgba(200,215,255,0)'), color: 0xf0f4ff, transparent: true, opacity: 0.95, depthWrite: false, fog: false }))
    disc.scale.setScalar(46)
    this.moon.add(disc)
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture('rgba(180,205,255,0.5)', 'rgba(120,150,220,0)'), color: 0xa8c2ff, transparent: true, opacity: 0.5, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }))
    halo.scale.setScalar(150)
    this.moon.add(halo)
    this.moon.position.set(170, 160, -260)
    this.scene.add(this.moon)

    // distant mountains
    const mtMat = new THREE.MeshBasicMaterial({ color: 0x080b10, fog: false, side: THREE.DoubleSide })
    const rr = mulberry32(55)
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2 + rr() * 0.1
      const d = 330 + rr() * 90
      const h = 40 + rr() * 90
      const m = new THREE.Mesh(new THREE.ConeGeometry(30 + rr() * 50, h, 5), mtMat)
      m.position.set(Math.cos(a) * d, h / 2 - 12, Math.sin(a) * d)
      m.rotation.y = rr() * 3
      this.scene.add(m)
    }
  }

  buildLights() {
    this.hemi = new THREE.HemisphereLight(0x2a3b55, 0x0c0b09, 0.55)
    this.scene.add(this.hemi)
    this.moonLight = new THREE.DirectionalLight(0xa8bede, 1.1)
    this.moonLight.castShadow = true
    this.moonLight.shadow.mapSize.set(2048, 2048)
    this.moonLight.shadow.camera.near = 1
    this.moonLight.shadow.camera.far = 160
    this.moonLight.shadow.camera.left = -32
    this.moonLight.shadow.camera.right = 32
    this.moonLight.shadow.camera.top = 32
    this.moonLight.shadow.camera.bottom = -32
    this.moonLight.shadow.bias = -0.0008
    this.moonLight.shadow.normalBias = 0.03
    this.scene.add(this.moonLight)
    this.scene.add(this.moonLight.target)
    this.ambient = new THREE.AmbientLight(0x141a24, 0.5)
    this.scene.add(this.ambient)
    // warm fill for the fortress
    this.warmFill = new THREE.PointLight(0xff9c4a, 0, 70, 2)
    this.warmFill.position.set(0, 14, 4)
    this.scene.add(this.warmFill)
  }

  // ------------------------------------------------------------ terrain
  terrainHeight(x, z) {
    const n = fbm(x * 0.013 + 11, z * 0.013 + 7, 4)
    const n2 = fbm(x * 0.05 + 3, z * 0.05 + 2, 2)
    let h = (n - 0.5) * 7.0 + (n2 - 0.5) * 1.0
    for (const f of FLAT_ZONES) {
      const d = Math.hypot(x - f.x, z - f.z)
      if (d < f.r * 1.9) {
        const t = 1 - clamp((d - f.r * 0.55) / (f.r * 1.35), 0, 1)
        const s = t * t * (3 - 2 * t)
        h = lerp(h, 0, s)
      }
    }
    return h
  }

  heightAt(x, z) {
    if (this.zone === 'fortress') return 0
    if (!this.zone) return 0
    return this.terrainHeight(x, z)
  }

  buildAbyssTerrain() {
    // sample road points first (used for ground tinting)
    this.roadPoints = []
    for (let i = 0; i < 120; i++) {
      const p = this._roadCurve.getPoint(i / 119)
      this.roadPoints.push(p.x, 0, p.z)
    }
    const size = 404, seg = 168
    const geo = new THREE.PlaneGeometry(size, size, seg, seg)
    geo.rotateX(-Math.PI / 2)
    const pos = geo.attributes.position
    const colors = new Float32Array(pos.count * 3)
    const cMoss = new THREE.Color(0x626a50)
    const cDirt = new THREE.Color(0x665c49)
    const cDark = new THREE.Color(0x40453a)
    const cCorrupt = new THREE.Color(0x4d333b)
    const cPath = new THREE.Color(0x807b6f)
    const tmp = new THREE.Color()
    const rng = mulberry32(88)
    const curvePts = this.roadPoints || []
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i)
      const y = this.terrainHeight(x, z)
      pos.setY(i, y)
      const n = fbm(x * 0.04 + 4, z * 0.04 + 9, 3)
      const n2 = fbm(x * 0.25 + 1, z * 0.25 + 5, 2)
      tmp.copy(cMoss).lerp(cDirt, clamp(n * 1.4, 0, 1)).lerp(cDark, clamp((n2 - 0.4) * 0.7, 0, 0.55))
      // corruption tint
      const hd = Math.hypot(x - LANDMARKS.hollow.x, z - LANDMARKS.hollow.z)
      const cd = Math.hypot(x - LANDMARKS.chapel.x, z - LANDMARKS.chapel.z - 20)
      const ud = Math.hypot(x - LANDMARKS.ruins.x, z - LANDMARKS.ruins.z)
      let corr = 0
      if (hd < 34) corr = Math.max(corr, (1 - hd / 34) * 0.65)
      if (cd < 55) corr = Math.max(corr, (1 - cd / 55) * 0.75)
      if (ud < 30) corr = Math.max(corr, (1 - ud / 30) * 0.3)
      tmp.lerp(cCorrupt, corr)
      // path tint
      let pd = 1e9
      for (let k = 0; k < curvePts.length; k += 3) pd = Math.min(pd, Math.hypot(x - curvePts[k], z - curvePts[k + 2]))
      if (pd < 7) tmp.lerp(cPath, clamp((1 - pd / 7) * 0.5, 0, 0.5))
      const shade = 0.82 + n2 * 0.3
      colors[i * 3] = tmp.r * shade
      colors[i * 3 + 1] = tmp.g * shade
      colors[i * 3 + 2] = tmp.b * shade
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    geo.computeVertexNormals()
    const map = M.ground.map.clone()
    map.repeat.set(46, 46)
    map.needsUpdate = true
    const material = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.98, metalness: 0.02, color: 0xffffff })
    const mesh = new THREE.Mesh(geo, material)
    mesh.receiveShadow = true
    mesh.castShadow = false
    this.group.add(mesh)
    this.groundMesh = mesh
  }

  // ------------------------------------------------------------ zone loading
  load(zone) {
    this.zone = zone
    // clear previous
    this.scene.remove(this.group)
    this.group.traverse(o => {
      if (o.isMesh && o.geometry) o.geometry.dispose()
    })
    this.group = new THREE.Group()
    this.scene.add(this.group)
    this.interactables = []; this.flames = []; this.lights = []; this.npcs = []; this.chests = []; this.animated = []; this.colliders = []
    for (const m of this.motes) m.dispose()
    this.motes = []
    this.roadPoints = []

    if (zone === 'fortress') {
      buildFortress(this)
      this.scene.fog = new THREE.FogExp2(0x0a0d12, 0.0072)
      this.sky.material.uniforms.horizon.value.set(0x2f2c29)
      this.sky.material.uniforms.mid.value.set(0x121a26)
      this.sky.material.uniforms.glow.value.set(0x351a16)
      this.hemi.intensity = 0.72
      this.hemi.color.set(0x3b4d69)
      this.hemi.groundColor.set(0x16130f)
      this.moonLight.intensity = 1.05
      this.moonLight.color.set(0xa9c0e4)
      this.ambient.intensity = 0.72
      this.warmFill.intensity = 55
      this.motes.push(new Motes(this.scene, { count: 160, area: 96, height: 18, color: 0xffb066, size: 0.055, opacity: 0.35, rise: 0.12, center: new THREE.Vector3(0, 0, 6) }))
    } else {
      // road curve needed for tint before build
      this._roadCurve = roadCurve()
      this.buildAbyssTerrain()
      buildAbyss(this)
      this.scene.fog = new THREE.FogExp2(0x0a1014, 0.0115)
      this.sky.material.uniforms.horizon.value.set(0x252a2d)
      this.sky.material.uniforms.mid.value.set(0x0c1620)
      this.sky.material.uniforms.glow.value.set(0x5c1c1c)
      this.hemi.intensity = 0.78
      this.hemi.color.set(0x344d66)
      this.hemi.groundColor.set(0x12130f)
      this.moonLight.intensity = 1.45
      this.moonLight.color.set(0xa8bedf)
      this.ambient.intensity = 0.66
      this.warmFill.intensity = 0
      this.motes.push(new Motes(this.scene, { count: 620, area: 330, height: 26, color: 0x93a8bc, size: 0.10, opacity: 0.42, rise: 0.18, center: new THREE.Vector3(0, 0, 0) }))
      this.motes.push(new Motes(this.scene, { count: 140, area: 60, height: 18, color: 0xff5a3a, size: 0.09, opacity: 0.5, rise: 0.5, center: new THREE.Vector3(0, 0, -175) }))
    }
    this.scene.background = new THREE.Color(0x05070a)
    this.scene.environmentIntensity = zone === 'fortress' ? 0.7 : 0.62
    // map chests
    this.chestMap.clear()
    for (const c of this.chests) this.chestMap.set(`${Math.round(c.x * 10)},${Math.round(c.z * 10)}`, c)
  }

  // ------------------------------------------------------------ queries
  collides(x, z, radius = 0.4) {
    for (const c of this.colliders) {
      if (c.type === 'box') {
        if (Math.abs(x - c.x) < c.hx + radius && Math.abs(z - c.z) < c.hz + radius) return true
      } else {
        const dx = x - c.x, dz = z - c.z
        if (dx * dx + dz * dz < (c.r + radius) * (c.r + radius)) return true
      }
    }
    return false
  }

  addColliderBox(x, z, hx, hz) { this.colliders.push({ type: 'box', x, z, hx, hz }) }
  addColliderCircle(x, z, r) { this.colliders.push({ type: 'circle', x, z, r }) }

  nearestInteractable(pos, maxDist = 3.4) {
    let best = null, bd = maxDist
    for (const it of this.interactables) {
      if (it.disabled) continue
      const d = Math.hypot(pos.x - it.x, pos.z - it.z)
      if (d < bd) { bd = d; best = it }
    }
    return best
  }

  chestAt(x, z) {
    for (const c of this.chests) if (Math.hypot(c.x - x, c.z - z) < 1.5) return c
    return null
  }

  // ------------------------------------------------------------ update
  update(dt, t, playerPos) {
    for (const f of this.flames) {
      const u = f.userData
      if (!u) continue
      if (u.light) {
        const flick = 0.82 + Math.sin(t * 9 + (u.phase || 0)) * 0.1 + Math.sin(t * 23 + (u.phase || 0) * 2) * 0.06
        u.light.intensity = (u.base ?? u.light.intensity) * flick
      }
      if (u.flame) {
        u.flame.scale.x = (u.flame.scale.x || 1) * 0.9 + Math.sin(t * 12 + (u.phase || 0)) * 0.04 + 0.06
        u.flame.scale.y = 1.7 + Math.sin(t * 8.6 + (u.phase || 0)) * 0.22
      }
      if (u.glow) u.glow.material.opacity = 0.35 + Math.sin(t * 5 + (u.phase || 0)) * 0.1
    }
    for (const l of this.lights) {
      if (!l.object) continue
      const flick = l.kind === 'lamp' || l.kind === 'forge' ? 0.85 + Math.sin(t * 7.3 + l.phase) * 0.12 + Math.sin(t * 19 + l.phase) * 0.05 : 0.9 + Math.sin(t * 1.7 + l.phase) * 0.1
      l.object.intensity = l.base * flick
    }
    for (const a of this.animated) if (a.update) a.update(t)
    for (const n of this.npcs) {
      const g = n.group
      if (!g) continue
      const u = g.userData
      g.position.y = Math.sin(t * 1.4 + (n.phase || (n.phase = Math.random() * 6))) * 0.02
      if (u && u.marker) {
        u.marker.position.y = 1.95 + Math.sin(t * 2.2) * 0.08
        u.marker.rotation.y = t * 1.2
      }
    }
    for (const c of this.chests) {
      if (!c.opened && c.mesh.userData.glow) c.mesh.userData.glow.material.opacity = 0.4 + Math.sin(t * 3) * 0.18
    }
    if (this.sigil) {
      this.sigil.ring.rotation.z = t * 0.12
      this.sigil.beam.material.opacity = 0.1 + Math.sin(t * 1.4) * 0.035
    }
    if (this.fountainGlow) this.fountainGlow.material.opacity = 0.2 + Math.sin(t * 1.2) * 0.06
    if (this.fogGate) {
      const questReady = this.fogGate.open
      this.fogGate.mesh.material.opacity = (questReady ? 0.22 : 0.42) + Math.sin(t * 2) * 0.08
      this.fogGate.mesh.scale.x = 1 + Math.sin(t * 1.7) * 0.04
      this.fogGate.glow.material.opacity = 0.28 + Math.sin(t * 2.6) * 0.1
    }
    if (this.shrineGlow) this.shrineGlow.material.opacity = 0.42 + Math.sin(t * 1.8) * 0.1
    for (const m of this.motes) m.update(dt)
    this.sparks.update(dt)
    // shadow follow
    if (playerPos) {
      this.moonLight.position.set(playerPos.x + 28, playerPos.y + 46, playerPos.z + 22)
      this.moonLight.target.position.set(playerPos.x, playerPos.y, playerPos.z)
      this.moonLight.target.updateMatrixWorld()
      this.sky.position.set(playerPos.x, 0, playerPos.z)
      this.stars.position.set(playerPos.x, 0, playerPos.z)
      if (this.warmFill) this.warmFill.position.set(playerPos.x, playerPos.y + 10, playerPos.z + 4)
    }
  }

  burst(pos, count, color, speed) { this.sparks.burst(pos, count, color, speed) }

  openChest(interactable) {
    const c = this.chests.find(c => Math.hypot(c.x - interactable.x, c.z - interactable.z) < 2)
    if (!c || c.opened) return null
    c.opened = true
    const lid = c.mesh.userData.lid
    if (lid) lid.rotation.x = -1.9
    if (c.mesh.userData.glow) c.mesh.userData.glow.visible = false
    const p = new THREE.Vector3(c.x, this.heightAt(c.x, c.z) + 0.8, c.z)
    this.burst(p, 26, 0xffc46a, 3.2)
    return c.loot
  }
}

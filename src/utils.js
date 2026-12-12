import * as THREE from 'three'

// ---------------------------------------------------------------- randomness
export function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v))
export const lerp = (a, b, t) => a + (b - a) * t
export const damp = (a, b, l, dt) => lerp(a, b, 1 - Math.exp(-l * dt))
export const rand = (a, b) => a + Math.random() * (b - a)
export const randi = (a, b) => Math.floor(rand(a, b + 1))
export function angleDelta(a, b) {
  let d = (b - a) % (Math.PI * 2)
  if (d > Math.PI) d -= Math.PI * 2
  if (d < -Math.PI) d += Math.PI * 2
  return d
}
export const dampAngle = (a, b, l, dt) => a + angleDelta(a, b) * (1 - Math.exp(-l * dt))

// ---------------------------------------------------------------- value noise
const rng = mulberry32(90210)
const PERM = new Uint8Array(512)
{
  const p = Array.from({ length: 256 }, (_, i) => i)
  for (let i = 255; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [p[i], p[j]] = [p[j], p[i]] }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255]
}
function hash2(ix, iy) { return PERM[(PERM[ix & 255] + (iy & 255)) & 255] / 255 }
function smooth(t) { return t * t * (3 - 2 * t) }
export function noise2(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y)
  const xf = x - xi, yf = y - yi
  const u = smooth(xf), v = smooth(yf)
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1)
  return lerp(lerp(a, b, u), lerp(c, d, u), v)
}
export function fbm(x, y, oct = 4, lac = 2, gain = 0.5) {
  let amp = 0.5, freq = 1, sum = 0, norm = 0
  for (let i = 0; i < oct; i++) { sum += amp * noise2(x * freq, y * freq); norm += amp; amp *= gain; freq *= lac }
  return sum / norm
}

// ---------------------------------------------------------------- textures
function canvas2d(size = 256) {
  const c = document.createElement('canvas')
  c.width = c.height = size
  return [c, c.getContext('2d')]
}
function finish(c, repeat = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(repeat, repeat)
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 4
  return t
}

export function stoneTexture(base = '#3a3a3c', count = 90, mortar = '#17181a') {
  const [c, g] = canvas2d(256)
  g.fillStyle = mortar; g.fillRect(0, 0, 256, 256)
  const r = mulberry32(17)
  for (let i = 0; i < count; i++) {
    const w = 22 + r() * 44, h = 14 + r() * 22
    const x = r() * 256, y = r() * 256
    const v = 0.62 + r() * 0.55
    const col = new THREE.Color(base).multiplyScalar(v)
    g.fillStyle = `#${col.getHexString()}`
    g.fillRect(x + 1.5, y + 1.5, w - 3, h - 3)
    g.fillStyle = 'rgba(255,255,255,0.045)'
    g.fillRect(x + 1.5, y + 1.5, w - 3, 2)
  }
  for (let i = 0; i < 2600; i++) {
    const a = r() * 0.11
    g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * 1.4})`
    g.fillRect(r() * 256, r() * 256, 1 + r() * 2, 1 + r() * 2)
  }
  return finish(c, 1)
}

export function groundTexture() {
  const [c, g] = canvas2d(256)
  const r = mulberry32(53)
  g.fillStyle = '#2b2a25'; g.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 900; i++) {
    const v = r()
    g.fillStyle = v > 0.72 ? 'rgba(76,78,60,0.55)' : v > 0.4 ? 'rgba(52,50,42,0.6)' : 'rgba(24,23,20,0.6)'
    const s = 2 + r() * 12
    g.beginPath(); g.ellipse(r() * 256, r() * 256, s, s * 0.6, r() * 6, 0, 7); g.fill()
  }
  for (let i = 0; i < 160; i++) {
    g.strokeStyle = `rgba(60,58,46,${0.15 + r() * 0.3})`
    g.lineWidth = 1
    const x = r() * 256, y = r() * 256
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 18 - 9, y + r() * 18 - 9); g.stroke()
  }
  return finish(c, 1)
}

// A light neutral detail map used together with vertex colours.  A dark map
// multiplied by dark vertex colours turns the whole world black, so terrain
// colour comes from the vertex colours and this map only adds grain.
export function groundDetailTexture() {
  const [c, g] = canvas2d(256)
  const r = mulberry32(53)
  g.fillStyle = '#c6c1ad'; g.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 1050; i++) {
    const v = r()
    g.fillStyle = v > 0.74 ? 'rgba(174,176,146,0.5)' : v > 0.42 ? 'rgba(140,133,112,0.42)' : 'rgba(104,99,86,0.42)'
    const s = 2 + r() * 12
    g.beginPath(); g.ellipse(r() * 256, r() * 256, s, s * 0.6, r() * 6, 0, 7); g.fill()
  }
  for (let i = 0; i < 240; i++) {
    g.strokeStyle = `rgba(120,122,92,${0.14 + r() * 0.26})`
    g.lineWidth = 1
    const x = r() * 256, y = r() * 256
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + r() * 14 - 7, y + r() * 16 - 8); g.stroke()
  }
  return finish(c, 1)
}

export function cobbleTexture() {
  const [c, g] = canvas2d(256)
  const r = mulberry32(29)
  g.fillStyle = '#37352f'; g.fillRect(0, 0, 256, 256)
  for (let y = 0; y < 256; y += 22) {
    for (let x = 0; x < 256; x += 26) {
      const off = (Math.floor(y / 22) % 2) * 13
      const w = 20 + r() * 6, h = 15 + r() * 5
      const v = 0.62 + r() * 0.46
      const col = new THREE.Color('#7b786c').multiplyScalar(v)
      g.fillStyle = `#${col.getHexString()}`
      g.beginPath()
      g.roundRect(x + off + 2, y + 2, w, h, 4)
      g.fill()
      g.fillStyle = 'rgba(255,255,255,0.06)'
      g.fillRect(x + off + 3, y + 3, w - 4, 2)
    }
  }
  for (let i = 0; i < 1800; i++) {
    const a = r() * 0.1
    g.fillStyle = r() > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`
    g.fillRect(r() * 256, r() * 256, 1 + r() * 2, 1 + r() * 2)
  }
  return finish(c, 1)
}

export function roofTexture(base = '#2a2422') {
  const [c, g] = canvas2d(256)
  const r = mulberry32(71)
  g.fillStyle = '#141110'; g.fillRect(0, 0, 256, 256)
  const baseCol = new THREE.Color(base)
  for (let y = 0; y < 256; y += 16) {
    for (let x = 0; x < 256; x += 24) {
      const off = (y / 16) % 2 ? 12 : 0
      const v = 0.7 + r() * 0.5
      g.fillStyle = `#${baseCol.clone().multiplyScalar(v).getHexString()}`
      g.fillRect(x + off + 1, y + 1, 22, 14)
    }
  }
  return finish(c, 1)
}

export function woodTexture(base = '#3a2c20') {
  const [c, g] = canvas2d(256)
  const r = mulberry32(93)
  g.fillStyle = base; g.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 120; i++) {
    g.strokeStyle = `rgba(${r() > 0.5 ? '255,240,220' : '0,0,0'},${0.03 + r() * 0.09})`
    g.lineWidth = 0.5 + r() * 1.5
    const y = r() * 256
    g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(80, y + r() * 8 - 4, 170, y + r() * 8 - 4, 256, y); g.stroke()
  }
  for (let i = 0; i < 14; i++) {
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 2
    g.beginPath(); g.moveTo(0, i * 19); g.lineTo(256, i * 19); g.stroke()
  }
  return finish(c, 1)
}

export function clothTexture(color = '#5b1d1d') {
  const [c, g] = canvas2d(128)
  const r = mulberry32(31)
  g.fillStyle = color; g.fillRect(0, 0, 128, 128)
  for (let i = 0; i < 500; i++) {
    g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)'
    g.fillRect(r() * 128, r() * 128, 1, 1 + r() * 3)
  }
  return finish(c, 1)
}

export function glowTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const [c, g] = canvas2d(128)
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grd.addColorStop(0, inner)
  grd.addColorStop(0.28, inner)
  grd.addColorStop(1, outer)
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

let _glow = null
export function glowSprite(color, size, opacity = 0.8) {
  if (!_glow) _glow = glowTexture()
  const m = new THREE.SpriteMaterial({ map: _glow, color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false })
  const s = new THREE.Sprite(m)
  s.scale.setScalar(size)
  return s
}

export function flameSprite(color = '#ff8a3d', size = 1.2) {
  const [c, g] = canvas2d(128)
  const grd = g.createRadialGradient(64, 78, 2, 64, 62, 52)
  grd.addColorStop(0, 'rgba(255,255,230,1)')
  grd.addColorStop(0.3, color)
  grd.addColorStop(0.75, 'rgba(120,30,5,0.35)')
  grd.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = grd
  g.beginPath(); g.ellipse(64, 54, 30, 50, 0, 0, 7); g.fill()
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }))
  s.scale.set(size * 0.7, size, 1)
  return s
}

export function bannerTexture(bg = '#4a1618', fg = '#c9a86a', emblem = 'sword') {
  const [c, g] = canvas2d(128)
  g.fillStyle = bg; g.fillRect(0, 0, 128, 256)
  g.strokeStyle = fg; g.lineWidth = 3; g.strokeRect(7, 7, 114, 242)
  g.fillStyle = fg
  g.translate(64, 104)
  if (emblem === 'sword') {
    g.fillRect(-3, -52, 6, 88)
    g.fillRect(-22, 28, 44, 6)
    g.beginPath(); g.arc(0, -60, 9, 0, 7); g.fill()
    g.beginPath(); g.moveTo(-5, 46); g.lineTo(5, 46); g.lineTo(0, 58); g.fill()
  } else if (emblem === 'flame') {
    g.beginPath(); g.moveTo(0, -52); g.bezierCurveTo(30, -10, 18, 18, 0, 46); g.bezierCurveTo(-18, 18, -28, -10, 0, -52); g.fill()
    g.fillStyle = bg; g.beginPath(); g.ellipse(0, 20, 9, 17, 0, 0, 7); g.fill()
  } else {
    g.beginPath(); g.arc(0, -8, 34, 0, 7); g.fill()
    g.fillStyle = bg; g.beginPath(); g.arc(0, -8, 24, 0, 7); g.fill()
    g.fillStyle = fg; g.beginPath(); g.arc(0, -8, 9, 0, 7); g.fill()
  }
  c.getContext('2d').setTransform(1, 0, 0, 1, 0, 0)
  // torn lower edge
  g.setTransform(1, 0, 0, 1, 0, 0)
  g.globalCompositeOperation = 'destination-out'
  const r = mulberry32(11)
  for (let x = 0; x < 128; x += 6) {
    const h = 6 + r() * 16
    g.beginPath(); g.moveTo(x, 256); g.lineTo(x + 3, 256 - h); g.lineTo(x + 6, 256); g.fill()
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function runeAtlas() {
  const [c, g] = canvas2d(256)
  g.clearRect(0, 0, 256, 256)
  const r = mulberry32(404)
  g.strokeStyle = '#ff4d3a'; g.lineWidth = 5
  for (let i = 0; i < 6; i++) {
    const cx = 42 + (i % 3) * 85, cy = 70 + Math.floor(i / 3) * 110
    g.beginPath()
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + r()
      const rad = 24
      if (k === 0) g.moveTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad)
      else g.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad)
    }
    g.stroke()
    g.beginPath(); g.arc(cx, cy, 6, 0, 7); g.stroke()
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace
  return t
}

// environment map from a painted gradient sky so metals read well
export function makeEnvironment(renderer) {
  const [c, g] = canvas2d(512)
  c.height = 256
  const grd = g.createLinearGradient(0, 0, 0, 256)
  grd.addColorStop(0, '#0a1220')
  grd.addColorStop(0.45, '#1b2534')
  grd.addColorStop(0.55, '#4a3a2c')
  grd.addColorStop(0.62, '#181512')
  grd.addColorStop(1, '#050607')
  g.fillStyle = grd; g.fillRect(0, 0, 512, 256)
  const moon = g.createRadialGradient(360, 58, 2, 360, 58, 70)
  moon.addColorStop(0, 'rgba(220,230,255,0.95)')
  moon.addColorStop(0.2, 'rgba(150,170,210,0.25)')
  moon.addColorStop(1, 'rgba(0,0,0,0)')
  g.fillStyle = moon; g.fillRect(0, 0, 512, 256)
  const tex = new THREE.CanvasTexture(c)
  tex.mapping = THREE.EquirectangularReflectionMapping
  tex.colorSpace = THREE.SRGBColorSpace
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromEquirectangular(tex).texture
  tex.dispose(); pmrem.dispose()
  return env
}

// ---------------------------------------------------------------- particles
export class Motes {
  constructor(scene, { count = 260, area = 60, height = 14, color = 0x88aaff, size = 0.09, opacity = 0.55, rise = 0.25, center = new THREE.Vector3() } = {}) {
    this.count = count; this.area = area; this.height = height
    this.center = center; this.rise = rise
    const geo = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3)
    this.seed = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = center.x + rand(-area / 2, area / 2)
      pos[i * 3 + 1] = center.y + rand(0, height)
      pos[i * 3 + 2] = center.z + rand(-area / 2, area / 2)
      this.seed[i] = Math.random() * 100
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const mat = new THREE.PointsMaterial({ color, size, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, map: glowTexture() })
    this.points = new THREE.Points(geo, mat)
    this.points.frustumCulled = false
    scene.add(this.points)
    this.t = 0
  }
  update(dt) {
    this.t += dt
    const p = this.points.geometry.attributes.position
    for (let i = 0; i < this.count; i++) {
      let y = p.getY(i) + dt * this.rise * (0.6 + (this.seed[i] % 1))
      if (y > this.center.y + this.height) y = this.center.y
      p.setY(i, y)
      p.setX(i, p.getX(i) + Math.sin(this.t * 0.4 + this.seed[i]) * dt * 0.12)
    }
    p.needsUpdate = true
  }
  dispose() {
    this.points.geometry.dispose(); this.points.material.dispose()
    this.points.removeFromParent()
  }
}

export class Sparks {
  constructor(scene, max = 220) {
    this.scene = scene; this.max = max
    const geo = new THREE.BufferGeometry()
    this.pos = new Float32Array(max * 3)
    this.vel = new Float32Array(max * 3)
    this.life = new Float32Array(max)
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3))
    this.mat = new THREE.PointsMaterial({ color: 0xffb066, size: 0.14, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, map: glowTexture() })
    this.points = new THREE.Points(geo, this.mat)
    this.points.frustumCulled = false
    scene.add(this.points)
    this.cursor = 0
    this.active = false
  }
  burst(pos, count = 14, color = 0xffa050, speed = 5, spread = 1) {
    this.mat.color.set(color)
    for (let i = 0; i < count; i++) {
      const j = this.cursor = (this.cursor + 1) % this.max
      this.pos[j * 3] = pos.x; this.pos[j * 3 + 1] = pos.y; this.pos[j * 3 + 2] = pos.z
      const a = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1
      const s = speed * (0.35 + Math.random() * 0.9)
      this.vel[j * 3] = Math.cos(a) * Math.sqrt(1 - u * u) * s * spread
      this.vel[j * 3 + 1] = (0.4 + Math.random() * 0.9) * s * 0.6
      this.vel[j * 3 + 2] = Math.sin(a) * Math.sqrt(1 - u * u) * s * spread
      this.life[j] = 0.35 + Math.random() * 0.45
    }
    this.active = true
  }
  update(dt) {
    if (!this.active) return
    let any = false
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue
      any = true
      this.life[i] -= dt
      this.vel[i * 3 + 1] -= 9 * dt
      this.pos[i * 3] += this.vel[i * 3] * dt
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt
      if (this.life[i] <= 0) { this.pos[i * 3 + 1] = -999 }
    }
    this.points.geometry.attributes.position.needsUpdate = true
    this.active = any
  }
  dispose() { this.points.geometry.dispose(); this.mat.dispose(); this.points.removeFromParent() }
}

// floating vertical quad used for sword trails / fog gates
export function makeFogPlane(color = 0x7a1e2a, w = 6, h = 5) {
  const [c, g] = canvas2d(128)
  const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64)
  grd.addColorStop(0, 'rgba(255,255,255,0.22)')
  grd.addColorStop(0.55, 'rgba(255,255,255,0.1)')
  grd.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128)
  const t = new THREE.CanvasTexture(c)
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h, 1, 1),
    new THREE.MeshBasicMaterial({ map: t, color, transparent: true, opacity: 0.9, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
  )
  return m
}

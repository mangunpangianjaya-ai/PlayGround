import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mat, box, cyl, sphere, plane, emissiveMat } from './materials.js';
import { radialTexture, smokeTexture, dotTexture } from '../core/textures.js';
import { rand, TAU } from '../core/utils.js';

const flicker = [];
const motes = [];
const drifting = [];

export function updateProps(dt, t, playerPos) {
  for (const f of flicker) {
    const n = Math.sin(t * f.speed + f.phase) * 0.5 + Math.sin(t * f.speed * 2.7 + f.phase * 1.7) * 0.3 + Math.sin(t * f.speed * 7.3 + f.phase) * 0.2;
    f.light.intensity = f.base * (0.82 + n * 0.18);
    if (f.flame) f.flame.scale.setScalar(f.scale * (0.9 + n * 0.12));
    if (f.flame2) f.flame2.scale.setScalar(f.scale2 * (0.9 + n * 0.16));
  }
  for (const m of motes) {
    m.points.rotation.y = t * m.spin;
    const pos = m.points.geometry.attributes.position;
    if (!m.base) m.base = pos.array.slice();
    for (let i = 0; i < pos.count; i++) {
      const i3 = i * 3;
      pos.array[i3 + 1] = m.base[i3 + 1] + Math.sin(t * m.speed + i * 1.3) * 0.7;
      pos.array[i3] = m.base[i3] + Math.sin(t * m.speed * 0.7 + i) * 0.5;
    }
    pos.needsUpdate = true;
  }
  for (const d of drifting) {
    d.obj.position.x = d.x + Math.sin(t * d.speed + d.phase) * d.amp;
    d.obj.position.z = d.z + Math.cos(t * d.speed * 0.7 + d.phase) * d.amp * 0.6;
  }
}

export function addTorch(parent, x, y, z, { intensity = 22, distance = 15, color = 0xff9a4a, scale = 1, light = true, bracket = true } = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  if (bracket) {
    const arm = box(0.08, 0.08, 0.7, mat('iron'), 0, 0, 0.32);
    arm.rotation.x = -0.35;
    g.add(arm);
    const plate = box(0.18, 0.3, 0.06, mat('iron'), 0, -0.12, 0);
    g.add(plate);
  }
  const stick = cyl(0.045, 0.06, 0.8, 6, mat('woodDark'), 0, -0.18, 0.6);
  stick.rotation.x = 0.18;
  g.add(stick);
  const bowl = cyl(0.16, 0.08, 0.16, 8, mat('iron'), 0, 0.2, 0.72);
  g.add(bowl);
  const flameMat = new THREE.SpriteMaterial({ map: radialTexture('rgba(255,170,70,1)'), color: 0xffb055, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const flame = new THREE.Sprite(flameMat);
  flame.position.set(0, 0.38, 0.72);
  flame.scale.setScalar(0.8 * scale);
  g.add(flame);
  const flame2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture('rgba(255,240,190,1)'), color: 0xfff0c0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame2.position.set(0, 0.34, 0.74);
  flame2.scale.setScalar(0.34 * scale);
  g.add(flame2);
  let pl = null;
  if (light) {
    pl = new THREE.PointLight(color, intensity, distance, 2);
    pl.position.set(0, 0.4, 0.7);
    g.add(pl);
    flicker.push({ light: pl, base: intensity, flame, flame2, scale: 0.8 * scale, scale2: 0.34 * scale, speed: rand(4, 7), phase: rand(0, TAU) });
  }
  parent.add(g);
  return g;
}

export function addBrazier(parent, x, y, z, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.add(cyl(0.5, 0.62, 0.24, 10, mat('iron'), 0, 0.2, 0));
  g.add(cyl(0.12, 0.2, 0.7, 6, mat('iron'), 0, -0.15, 0));
  g.add(cyl(0.3, 0.5, 0.16, 8, mat('iron'), 0, -0.48, 0));
  const coals = new THREE.Mesh(new THREE.CircleGeometry(0.4, 12), emissiveMat(0xff5a1e, 2.2));
  coals.rotation.x = -Math.PI / 2; coals.position.y = 0.33; g.add(coals);
  const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture('rgba(255,150,60,1)'), color: 0xffa04a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame.position.y = 0.75; flame.scale.set(1.6, 2.2, 1); g.add(flame);
  const flame2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture('rgba(255,240,190,1)'), color: 0xfff0c0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame2.position.y = 0.65; flame2.scale.setScalar(0.7); g.add(flame2);
  const light = opts.light === false ? null : new THREE.PointLight(0xff8a3a, opts.intensity || 32, opts.distance || 18, 2);
  if (light) { light.position.y = 1.0; g.add(light); }
  if (light) flicker.push({ light, base: opts.intensity || 32, flame, flame2, scale: 1.6, scale2: 0.7, speed: rand(5, 8), phase: rand(0, TAU) });
  parent.add(g);
  return g;
}

export function addBanner(parent, x, y, z, { w = 1.2, h = 3.2, rotation = 0, blue = false } = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = rotation;
  const bar = cyl(0.04, 0.04, w + 0.4, 5, mat('iron'), 0, 0, 0);
  bar.rotation.z = Math.PI / 2; g.add(bar);
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 4, 8), mat(blue ? 'bannerBlue' : 'banner'));
  cloth.position.y = -h / 2 - 0.05;
  cloth.castShadow = true;
  g.add(cloth);
  g.userData.cloth = cloth;
  drifting.push({ obj: g, x, z, speed: 0.4, phase: rand(0, TAU), amp: 0.01 });
  parent.add(g);
  return g;
}

export function addWindowGlow(parent, x, y, z, rotation = 0, color = 0xffb46a) {
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = rotation;
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.1), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.5 }));
  g.add(pane);
  const light = new THREE.PointLight(color, 4, 5, 2);
  light.position.z = 0.5;
  g.add(light);
  parent.add(g);
  return g;
}

export function addMotes(parent, { count = 220, area = 40, height = 14, color = 0xbfc6d8, size = 0.09, speed = 0.5, spin = 0.02, y = 4 } = {}) {
  const geo = new THREE.BufferGeometry();
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    arr[i * 3] = (Math.random() - 0.5) * area;
    arr[i * 3 + 1] = Math.random() * height + y;
    arr[i * 3 + 2] = (Math.random() - 0.5) * area;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
  const m = new THREE.PointsMaterial({
    size, map: radialTexture('rgba(255,255,255,0.9)'), color, transparent: true, opacity: 0.55,
    depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
  });
  const pts = new THREE.Points(geo, m);
  parent.add(pts);
  motes.push({ points: pts, speed, spin });
  return pts;
}

export function addFogPatches(parent, rng, count = 12, area = 70, color = 0x9aa7ad) {
  const group = new THREE.Group();
  const tex = smokeTexture('180,190,200');
  for (let i = 0; i < count; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity: 0.12 + rng() * 0.12, depthWrite: false }));
    s.position.set((rng() - 0.5) * area, 0.7 + rng() * 2.5, (rng() - 0.5) * area);
    s.scale.set(12 + rng() * 18, 5 + rng() * 7, 1);
    group.add(s);
    drifting.push({ obj: s, x: s.position.x, z: s.position.z, speed: 0.05 + rng() * 0.05, phase: rng() * TAU, amp: 2 + rng() * 2 });
  }
  parent.add(group);
  return group;
}

export function corruptionCluster(x, y, z, rng, scale = 1, withLight = true) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const n = 3 + Math.floor(rng() * 5);
  for (let i = 0; i < n; i++) {
    const h = (0.5 + rng() * 1.8) * scale;
    const crystal = new THREE.Mesh(new THREE.ConeGeometry((0.08 + rng() * 0.22) * scale, h, 5), mat(rng() > 0.5 ? 'crystal' : 'crystalRed'));
    crystal.position.set((rng() - 0.5) * 1.4 * scale, h / 2 - 0.1, (rng() - 0.5) * 1.4 * scale);
    crystal.rotation.set((rng() - 0.5) * 0.5, rng() * TAU, (rng() - 0.5) * 0.5);
    crystal.castShadow = true;
    g.add(crystal);
  }
  if (withLight) {
    const light = new THREE.PointLight(0x9a6bff, 4 * scale, 7 * scale, 2);
    light.position.y = 0.8; g.add(light);
  }
  return g;
}

export function runeCircle(radius = 3, color = 0xc9a6ff, opacity = 0.8) {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(new THREE.CircleGeometry(radius, 48), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.06, blending: THREE.AdditiveBlending, depthWrite: false }));
  disc.rotation.x = -Math.PI / 2; disc.position.y = 0.03; g.add(disc);
  for (let i = 0; i < 2; i++) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(radius * (0.7 + i * 0.28), radius * (0.72 + i * 0.28), 64), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: opacity * (0.7 - i * 0.3), blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04 + i * 0.005; g.add(ring);
  }
  const runePlane = new THREE.Mesh(new THREE.PlaneGeometry(radius * 1.4, radius * 1.4), new THREE.MeshBasicMaterial({ map: (mat('rune')).map, color, transparent: true, opacity: opacity * 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
  runePlane.rotation.x = -Math.PI / 2; runePlane.position.y = 0.05; g.add(runePlane);
  g.userData.runePlane = runePlane;
  return g;
}

export function addSmokeColumn(parent, x, y, z, color = 0x777a82, height = 8, scale = 1) {
  const tex = smokeTexture('140,140,150');
  const sprites = [];
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity: 0.18, depthWrite: false }));
    s.position.set(x + rand(-1, 1), y + i * height / 6, z + rand(-1, 1));
    s.scale.setScalar((1.4 + i * 0.8) * scale);
    parent.add(s); sprites.push(s);
    drifting.push({ obj: s, x: s.position.x, z: s.position.z, speed: 0.15 + i * 0.02, phase: rand(0, TAU), amp: 0.8 });
  }
  return sprites;
}

// ---------- geometry kits ----------
export function makeDeadTreeGeo(rng, height = 6) {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.12, 0.42, height, 7, 3);
  trunk.translate(0, height / 2, 0);
  parts.push(trunk);
  const branches = 4 + Math.floor(rng() * 4);
  for (let i = 0; i < branches; i++) {
    const len = height * (0.25 + rng() * 0.35);
    const b = new THREE.CylinderGeometry(0.03, 0.13, len, 5);
    b.translate(0, len / 2, 0);
    const m = new THREE.Matrix4();
    const rot = new THREE.Euler((rng() < 0.5 ? 0.4 : -0.4) + rng() * 0.3, rng() * TAU, 0.7 + rng() * 0.7, 'YXZ');
    m.makeRotationFromEuler(rot);
    m.setPosition((rng() - 0.5) * 0.3, height * (0.45 + rng() * 0.45), (rng() - 0.5) * 0.3);
    b.applyMatrix4(m);
    parts.push(b);
    if (rng() < 0.6) {
      const twig = new THREE.CylinderGeometry(0.015, 0.05, len * 0.6, 4);
      twig.translate(0, len * 0.3, 0);
      const m2 = new THREE.Matrix4();
      m2.makeRotationFromEuler(new THREE.Euler(rot.x + (rng() - .5), rot.y + (rng() - .5), rot.z + 0.5, 'YXZ'));
      m2.setPosition(Math.sin(rot.y) * len * 0.5, height * (0.6 + rng() * 0.3), Math.cos(rot.y) * len * 0.5);
      twig.applyMatrix4(m2);
      parts.push(twig);
    }
  }
  return mergeGeometries(parts);
}

export function makePineGeo(rng, height = 9) {
  const trunk = new THREE.CylinderGeometry(0.14, 0.34, height * 0.9, 6);
  trunk.translate(0, height * 0.45, 0);
  const foliageParts = [];
  const layers = 4 + Math.floor(rng() * 2);
  for (let i = 0; i < layers; i++) {
    const y = height * (0.2 + i * 0.16);
    const r = height * (0.28 - i * 0.045);
    const cone = new THREE.ConeGeometry(Math.max(0.35, r), height * 0.28, 8, 1);
    cone.translate(0, y, 0);
    foliageParts.push(cone);
  }
  return { trunk, foliage: mergeGeometries(foliageParts) };
}

export function makeRockGeo(rng) {
  const geo = new THREE.DodecahedronGeometry(1, 0);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i, pos.getX(i) * (0.7 + rng() * 0.6), pos.getY(i) * (0.5 + rng() * 0.5), pos.getZ(i) * (0.7 + rng() * 0.6));
  }
  geo.computeVertexNormals();
  return geo;
}

export function makeGrave(material, x, y, z, rotation = 0, rng = Math.random) {
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = rotation;
  const head = box(0.5, 0.8 + rng() * 0.3, 0.16, material, 0, 0.4, 0);
  head.rotation.z = (rng() - 0.5) * 0.2;
  g.add(head);
  const cross = box(0.36, 0.07, 0.18, material, 0, 0.72, 0);
  g.add(cross);
  g.rotation.z = (rng() - 0.5) * 0.06;
  return g;
}

export function makeFence(length, material, rng) {
  const g = new THREE.Group();
  for (let x = -length / 2; x <= length / 2; x += 1.1) {
    const p = box(0.09, 1.1 + rng() * 0.2, 0.09, material, x, 0.5, 0);
    p.rotation.z = (rng() - 0.5) * 0.18;
    g.add(p);
  }
  for (let k = 0; k < 2; k++) {
    const rail = box(length, 0.08, 0.06, material, 0, 0.35 + k * 0.45, 0);
    rail.rotation.z = (rng() - 0.5) * 0.03;
    g.add(rail);
  }
  return g;
}

export function makeBarrel(material, x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const body = cyl(0.28, 0.32, 0.8, 10, material, 0, 0.4, 0);
  g.add(body);
  for (const yy of [0.16, 0.64]) g.add(cyl(0.33, 0.33, 0.06, 10, mat('iron'), 0, yy, 0));
  return g;
}

export function makeCrate(material, size, x, y, z, rotation = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z); g.rotation.y = rotation;
  g.add(box(size, size, size, material, 0, size / 2, 0));
  const t = mat('woodBeam');
  g.add(box(size + 0.03, 0.06, 0.06, t, 0, size * 0.9, size / 2));
  g.add(box(size + 0.03, 0.06, 0.06, t, 0, size * 0.9, -size / 2));
  g.add(box(0.06, 0.06, size + 0.03, t, size / 2, size * 0.9, 0));
  return g;
}

export function makeBrokenWall(material, w, h, d, rng) {
  const g = new THREE.Group();
  const blocks = 5 + Math.floor(rng() * 5);
  for (let i = 0; i < blocks; i++) {
    const bw = w * (0.2 + rng() * 0.25);
    const bh = h * (0.1 + rng() * 0.2);
    const b = box(bw, bh, d * (0.7 + rng() * 0.5), material, (rng() - 0.5) * w, bh / 2 + rng() * h * 0.6, (rng() - 0.5) * d * 0.4);
    b.rotation.y = (rng() - 0.5) * 0.12;
    g.add(b);
  }
  return g;
}

export function makeArch(material, w = 5, h = 7, depth = 1.2) {
  const g = new THREE.Group();
  const pierL = box(1.1, h, depth, material, -w / 2, h / 2, 0);
  const pierR = box(1.1, h, depth, material, w / 2, h / 2, 0);
  g.add(pierL, pierR);
  const segs = 9;
  for (let i = 0; i < segs; i++) {
    const a = Math.PI * (i / (segs - 1));
    const x = Math.cos(a) * (w / 2);
    const y = h + Math.sin(a) * (w * 0.42);
    const b = box(0.75, 0.9, depth, material, x, y, 0);
    b.rotation.z = a - Math.PI / 2;
    g.add(b);
  }
  return g;
}

export function makeColumn(material, h = 7) {
  const g = new THREE.Group();
  g.add(box(1.5, 0.4, 1.5, material, 0, 0.2, 0));
  g.add(cyl(0.45, 0.55, h, 10, material, 0, h / 2 + 0.3, 0));
  g.add(box(1.3, 0.35, 1.3, material, 0, h + 0.45, 0));
  return g;
}

export function makeStatue(material, h = 4) {
  const g = new THREE.Group();
  g.add(cyl(0.9, 1.1, 0.6, 8, material, 0, 0.3, 0));
  g.add(cyl(0.42, 0.62, h, 7, material, 0, h / 2 + 0.5, 0));
  g.add(sphere(0.32, material, 0, h + 0.55, 0, 8));
  const arm = box(0.18, 0.7, 0.18, material, 0.38, h * 0.72, 0.1);
  arm.rotation.z = -0.5; g.add(arm);
  return g;
}

export function makeRift(color = 0xb58cff, scale = 1) {
  const g = new THREE.Group();
  const rune = runeCircle(2.4 * scale, color, 0.9);
  g.add(rune);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.7 * scale, 7 * scale, 12, 1, true), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.25, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.y = 3.5 * scale;
  g.add(beam);
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5 * scale, 1), emissiveMat(color, 2.5, { transparent: true, opacity: 0.8 }));
  core.position.y = 1.4 * scale;
  g.add(core);
  const light = new THREE.PointLight(color, 18, 14, 2);
  light.position.y = 2; g.add(light);
  g.userData.core = core;
  g.userData.rune = rune;
  g.userData.beam = beam;
  return g;
}

export function addCandles(parent, x, y, z, count = 5, color = 0xffb46a) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  for (let i = 0; i < count; i++) {
    const h = 0.16 + Math.random() * 0.3;
    const c = cyl(0.035, 0.04, h, 5, mat('bone'), (Math.random() - .5) * 0.7, h / 2, (Math.random() - .5) * 0.7);
    g.add(c);
    const flame = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture('rgba(255,200,120,1)'), color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    flame.position.set(c.position.x, h + 0.08, c.position.z);
    flame.scale.setScalar(0.12);
    g.add(flame);
  }
  parent.add(g);
  return g;
}

export function makeLantern(color = 0xffb46a) {
  const g = new THREE.Group();
  g.add(cyl(0.02, 0.02, 0.4, 4, mat('iron'), 0, 0.55, 0));
  const cage = box(0.2, 0.28, 0.2, mat('iron'), 0, 0.3, 0);
  g.add(cage);
  const glow = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.2, 0.14), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 }));
  g.add(glow);
  const light = new THREE.PointLight(color, 5, 7, 2);
  light.position.y = 0.3;
  g.add(light);
  flicker.push({ light, base: 5, speed: 3, phase: rand(0, TAU) });
  return g;
}

export function makeCrow(x, y, z) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const body = sphere(0.12, mat('obsidian'), 0, 0, 0, 6);
  body.scale.set(1, 0.8, 1.7); g.add(body);
  const head = sphere(0.08, mat('obsidian'), 0, 0.08, 0.18, 6); g.add(head);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 4), mat('bone'));
  beak.rotation.x = Math.PI / 2; beak.position.set(0, 0.08, 0.3); g.add(beak);
  return g;
}

export function resetProps() {
  flicker.length = 0;
  motes.length = 0;
  drifting.length = 0;
}

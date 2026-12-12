import * as THREE from 'three';
import {
  stoneTexture, cobbleTexture, woodTexture, slateTexture, groundTexture,
  metalTexture, bannerTexture, runeTexture,
} from '../core/textures.js';

const texCache = new Map();
const matCache = new Map();

function tex(name, rx = 1, ry = rx) {
  const key = `${name}-${rx}-${ry}`;
  if (texCache.has(key)) return texCache.get(key);
  let base;
  switch (name) {
    case 'stone': base = stoneTexture(1, '#7b786f'); break;
    case 'stoneDark': base = stoneTexture(1, '#5a5853'); break;
    case 'stoneWarm': base = stoneTexture(1, '#8a8173'); break;
    case 'cobble': base = cobbleTexture(1); break;
    case 'wood': base = woodTexture(1, true, '#5b4630'); break;
    case 'woodHoriz': base = woodTexture(1, false, '#4a3826'); break;
    case 'woodDark': base = woodTexture(1, true, '#392b1e'); break;
    case 'roof': base = slateTexture(1); break;
    case 'groundForest': base = groundTexture(1, 'forest'); break;
    case 'groundMud': base = groundTexture(1, 'mud'); break;
    case 'groundRuin': base = groundTexture(1, 'ruin'); break;
    case 'groundHub': base = groundTexture(1, 'hub'); break;
    case 'metal': base = metalTexture(1, '#85878c'); break;
    case 'metalDark': base = metalTexture(1, '#4b4d52'); break;
    case 'banner': base = bannerTexture('#5a1717', '#c9a35c', '✠'); break;
    case 'bannerBlue': base = bannerTexture('#1d2b3a', '#c9a35c', '✦'); break;
    case 'rune': base = runeTexture(0); break;
    default: base = stoneTexture(1);
  }
  let t;
  if (rx === 1 && ry === 1) t = base;
  else {
    t = base.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx, ry);
  }
  texCache.set(key, t);
  return t;
}

export function map(name, rx, ry) { return tex(name, rx, ry); }

const DEFS = {
  stone: { map: ['stone', 2, 2], color: 0xb8b4aa, roughness: 0.92, bump: 0.12 },
  stoneDark: { map: ['stoneDark', 2, 2], color: 0x8a877f, roughness: 0.95, bump: 0.14 },
  stoneWarm: { map: ['stoneWarm', 2, 2], color: 0xb3a998, roughness: 0.9, bump: 0.1 },
  stoneBig: { map: ['stone', 5, 3], color: 0xa9a59a, roughness: 0.93, bump: 0.16 },
  cobble: { map: ['cobble', 6, 6], color: 0x9c9990, roughness: 0.94, bump: 0.18 },
  cobbleSmall: { map: ['cobble', 2, 2], color: 0xa8a49a, roughness: 0.93, bump: 0.14 },
  wood: { map: ['wood', 1, 2], color: 0xa08a6c, roughness: 0.9, bump: 0.08 },
  woodBeam: { map: ['woodDark', 1, 3], color: 0x8a7056, roughness: 0.92, bump: 0.06 },
  woodDark: { map: ['woodDark', 1, 2], color: 0x6a543d, roughness: 0.94, bump: 0.06 },
  woodHoriz: { map: ['woodHoriz', 2, 1], color: 0x9a8163, roughness: 0.9 },
  roof: { map: ['roof', 4, 2], color: 0x7c8088, roughness: 0.82, metalness: 0.15 },
  metal: { map: ['metal', 1, 1], color: 0xb9bbc0, metalness: 0.92, roughness: 0.34 },
  metalDark: { map: ['metalDark', 1, 1], color: 0x5b5d63, metalness: 0.88, roughness: 0.48 },
  iron: { color: 0x3c3d40, metalness: 0.85, roughness: 0.55 },
  steel: { color: 0xb6b9be, metalness: 0.95, roughness: 0.26 },
  steelDark: { color: 0x74777e, metalness: 0.9, roughness: 0.36 },
  gold: { color: 0xc7a35e, metalness: 0.95, roughness: 0.28 },
  brass: { color: 0x9b7a3f, metalness: 0.9, roughness: 0.4 },
  leather: { color: 0x4a3525, roughness: 0.88 },
  leatherDark: { color: 0x2c2018, roughness: 0.9 },
  clothRed: { color: 0x5c1c18, roughness: 0.95 },
  clothBlue: { color: 0x1c2a3d, roughness: 0.95 },
  clothCream: { color: 0xb6a582, roughness: 0.95 },
  bone: { color: 0xc4b9a0, roughness: 0.75 },
  boneDark: { color: 0x7d735e, roughness: 0.85 },
  bark: { map: ['woodDark', 2, 4], color: 0x6f5a44, roughness: 0.98 },
  barkDark: { color: 0x3a322a, roughness: 0.98 },
  foliage: { color: 0x2b3a2a, roughness: 0.95 },
  foliageDark: { color: 0x1a241c, roughness: 0.96 },
  pine: { color: 0x1d2c26, roughness: 0.95 },
  crystal: { color: 0x8f6fbd, emissive: 0x5b2d86, emissiveIntensity: 1.5, roughness: 0.25, metalness: 0.3, transparent: true, opacity: 0.9 },
  crystalRed: { color: 0xc06a72, emissive: 0x8f1d2b, emissiveIntensity: 1.7, roughness: 0.3, metalness: 0.2 },
  obsidian: { color: 0x1b1720, roughness: 0.35, metalness: 0.4 },
  water: { color: 0x16242a, roughness: 0.12, metalness: 0.65, transparent: true, opacity: 0.88 },
  groundHub: { map: ['groundHub', 16, 16], color: 0xa39b8a, roughness: 1 },
  groundForest: { map: ['groundForest', 18, 18], color: 0x8f9584, roughness: 1 },
  groundMud: { map: ['groundMud', 18, 18], color: 0x968c7a, roughness: 1 },
  groundRuin: { map: ['groundRuin', 18, 18], color: 0x9a968f, roughness: 1 },
  banner: { map: ['banner', 1, 1], color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide },
  bannerBlue: { map: ['bannerBlue', 1, 1], color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide },
  rune: { map: ['rune', 1, 1], color: 0xc9a6ff, emissive: 0xc9a6ff, emissiveIntensity: 2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide },
};

export function mat(name, overrides = {}) {
  const key = name + JSON.stringify(overrides);
  if (matCache.has(key)) return matCache.get(key);
  const d = DEFS[name];
  if (!d) throw new Error('Unknown material ' + name);
  const m = new THREE.MeshStandardMaterial({ color: d.color, roughness: d.roughness ?? 0.9, metalness: d.metalness ?? 0 });
  if (d.map) {
    const [n, rx, ry] = d.map;
    m.map = tex(n, rx, ry);
  }
  if (d.emissive !== undefined) m.emissive = new THREE.Color(d.emissive);
  if (d.emissiveIntensity !== undefined) m.emissiveIntensity = d.emissiveIntensity;
  if (d.transparent) m.transparent = true;
  if (d.opacity !== undefined) m.opacity = d.opacity;
  if (d.side !== undefined) m.side = d.side;
  if (d.blending !== undefined) m.blending = d.blending;
  if (d.depthWrite !== undefined) m.depthWrite = d.depthWrite;
  m.envMapIntensity = 0.6;
  Object.assign(m, overrides);
  matCache.set(key, m);
  return m;
}

export function emissiveMat(color, intensity = 2, { transparent = false, opacity = 1, blending } = {}) {
  const key = `em-${color}-${intensity}-${opacity}-${blending}`;
  if (matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: color, emissiveIntensity: intensity, roughness: 0.4, metalness: 0, transparent, opacity });
  if (blending) m.blending = blending;
  matCache.set(key, m);
  return m;
}

export function decalMaterial(texture, color = 0xffffff, opacity = 1) {
  return new THREE.MeshBasicMaterial({ map: texture, color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
}

// simple geometry helpers
export function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
export function cyl(rt, rb, h, seg, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
export function sphere(r, material, x = 0, y = 0, z = 0, seg = 12) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(6, seg * 0.6)), material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
export function plane(w, h, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
  m.position.set(x, y, z);
  return m;
}

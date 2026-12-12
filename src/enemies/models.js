import * as THREE from 'three';
import { mat, emissiveMat } from '../world/materials.js';
import { radialTexture, runeTexture, smokeTexture } from '../core/textures.js';
import { clamp, lerp, TAU, rand } from '../core/utils.js';

const chitin = new THREE.MeshStandardMaterial({ color: 0x211a26, metalness: 0.35, roughness: 0.55 });
const chitinGlow = emissiveMat(0x8637b8, 2.2);
const beastFur = new THREE.MeshStandardMaterial({ color: 0x241c22, roughness: 0.92 });
const beastFur2 = new THREE.MeshStandardMaterial({ color: 0x36242c, roughness: 0.92 });
const boneMat = mat('bone');
const darkPlate = new THREE.MeshStandardMaterial({ color: 0x2a272e, metalness: 0.7, roughness: 0.5 });
const darkSteel = new THREE.MeshStandardMaterial({ color: 0x3a353d, metalness: 0.85, roughness: 0.42 });
const purpleEyes = emissiveMat(0xd07aff, 3.2);
const redEyes = emissiveMat(0xff5a4a, 3.2);
const cloth = new THREE.MeshStandardMaterial({ color: 0x3a1618, roughness: 0.98, side: THREE.DoubleSide });
const runeMat = new THREE.MeshBasicMaterial({ map: runeTexture(1, '#c9a6ff'), color: 0xc9a6ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
const stoneMat = new THREE.MeshStandardMaterial({ color: 0x49454c, roughness: 0.85, metalness: 0.1 });

function mesh(parent, geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  parent.add(m);
  return m;
}
function glowSprite(parent, color, scale, y = 0, opacity = 0.6) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture(`rgba(${color},1)`), color: 0xffffff, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false }));
  s.position.y = y; s.scale.set(scale, scale, 1);
  parent.add(s);
  return s;
}

// ---------------- CRAWLER ----------------
export function buildCrawler() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = 0.48;
  root.add(body);
  const carapace = mesh(body, new THREE.SphereGeometry(0.48, 10, 8), chitin, 0, 0.08, 0);
  carapace.scale.set(1.0, 0.58, 1.5);
  for (let i = 0; i < 4; i++) {
    const seg = mesh(body, new THREE.BoxGeometry(0.5 - i * 0.06, 0.12, 0.18), chitin, 0, 0.28 - i * 0.03, -0.4 + i * 0.22);
    seg.rotation.x = -0.1;
  }
  for (let i = 0; i < 7; i++) {
    const spike = mesh(body, new THREE.ConeGeometry(0.055, 0.3 + Math.random() * 0.2, 4), chitinGlow, (Math.random() - .5) * 0.3, 0.38, -0.45 + i * 0.14);
    spike.rotation.z = (Math.random() - .5) * 0.4;
  }
  const head = new THREE.Group();
  head.position.set(0, 0.03, 0.62);
  body.add(head);
  const skull = mesh(head, new THREE.SphereGeometry(0.24, 9, 7), chitin, 0, 0, 0);
  skull.scale.set(1, 0.8, 1.2);
  mesh(head, new THREE.BoxGeometry(0.08, 0.05, 0.02), purpleEyes, -0.09, 0.05, 0.25);
  mesh(head, new THREE.BoxGeometry(0.08, 0.05, 0.02), purpleEyes, 0.09, 0.05, 0.25);
  for (const s of [-1, 1]) {
    const mand = mesh(head, new THREE.ConeGeometry(0.045, 0.34, 4), boneMat, s * 0.13, -0.06, 0.24);
    mand.rotation.x = Math.PI * 0.58; mand.rotation.z = s * 0.35;
  }
  const jaw = mesh(head, new THREE.ConeGeometry(0.1, 0.26, 5), boneMat, 0, -0.1, 0.24);
  jaw.rotation.x = Math.PI * 0.62;
  // legs
  const legs = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const hip = new THREE.Group();
      hip.position.set(side * 0.32, 0.02, 0.32 - i * 0.34);
      body.add(hip);
      hip.rotation.z = side * -0.85;
      hip.rotation.y = side * (0.4 + i * 0.2);
      const upper = mesh(hip, new THREE.CylinderGeometry(0.035, 0.05, 0.46, 5), chitin, side * 0.23, 0, 0);
      upper.rotation.z = Math.PI / 2;
      const knee = new THREE.Group();
      knee.position.set(side * 0.46, 0, 0);
      hip.add(knee);
      knee.rotation.z = side * 1.3;
      mesh(knee, new THREE.CylinderGeometry(0.02, 0.034, 0.55, 5), chitin, 0, -0.26, 0);
      mesh(knee, new THREE.ConeGeometry(0.03, 0.12, 4), boneMat, 0, -0.53, 0);
      legs.push({ hip, knee, side, phase: i * 1.7 + (side > 0 ? Math.PI : 0) });
    }
  }
  glowSprite(root, '150,80,255', 2.4, 0.6, 0.22);
  function update(dt, state) {
    const t = state.time;
    const speed = state.speed || 0;
    const ch = clamp(speed / 3.4, 0, 1.2);
    for (const l of legs) {
      const sw = Math.sin(t * 11 + l.phase) * 0.35 * (0.3 + ch);
      l.hip.rotation.y = l.side * (0.4 + Math.abs(Math.sin(t * 11 + l.phase)) * 0.4);
      l.hip.rotation.x = sw;
      l.knee.rotation.z = l.side * (1.3 + Math.max(0, Math.sin(t * 11 + l.phase)) * 0.5);
    }
    body.position.y = 0.48 + Math.sin(t * 9) * 0.025 * (0.3 + ch);
    head.rotation.x = Math.sin(t * 3.1) * 0.08 + (state.mode === 'windup' ? -0.5 : 0);
    if (state.mode === 'windup') { body.position.z = -0.12 * state.phase; body.rotation.x = -0.18 * state.phase; }
    else if (state.mode === 'strike') { body.position.z = 0.35 * Math.sin(state.phase * Math.PI); body.rotation.x = 0.25 * Math.sin(state.phase * Math.PI); }
    else { body.position.z = 0; body.rotation.x = lerp(body.rotation.x, 0, dt * 8); }
    if (state.mode === 'stagger') { body.rotation.z = Math.sin(state.phase * 20) * 0.2; body.position.x = (Math.random() - .5) * 0.08; }
    else { body.rotation.z = lerp(body.rotation.z, 0, dt * 8); body.position.x = 0; }
    if (state.mode === 'dead') {
      root.rotation.z = -Math.min(1, state.phase * 1.4) * Math.PI * 0.5;
      root.position.y = -state.phase * 0.5;
      root.scale.setScalar(Math.max(0.001, 1 - state.phase * 0.9));
    }
  }
  return { root, update, chestY: 0.7 };
}

// ---------------- BEAST ----------------
export function buildBeast() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = 1.15;
  root.add(body);
  const torso = mesh(body, new THREE.SphereGeometry(0.85, 12, 10), beastFur, 0, 0, 0);
  torso.scale.set(0.9, 0.82, 1.6);
  const hump = mesh(body, new THREE.SphereGeometry(0.6, 10, 8), beastFur2, 0, 0.32, -0.55);
  hump.scale.set(1.05, 0.7, 0.9);
  // spine spikes
  for (let i = 0; i < 9; i++) {
    const h = 0.18 + Math.random() * 0.32;
    const sp = mesh(body, new THREE.ConeGeometry(0.07, h, 4), boneMat, 0, 0.55 - Math.abs(i - 4) * 0.03, -1.0 + i * 0.26);
    sp.rotation.x = -0.12;
  }
  // chest corruption
  const chestCore = mesh(body, new THREE.IcosahedronGeometry(0.24, 1), emissiveMat(0xb14bff, 2.4), 0, -0.22, 0.85);
  glowSprite(root, '150,70,255', 2.0, 1.15, 0.25);
  // neck + head
  const neck = new THREE.Group();
  neck.position.set(0, 0.32, 1.0);
  body.add(neck);
  const neckMesh = mesh(neck, new THREE.CylinderGeometry(0.3, 0.42, 0.75, 7), beastFur2, 0, 0.08, 0.2);
  neckMesh.rotation.x = Math.PI * 0.36;
  const head = new THREE.Group();
  head.position.set(0, 0.35, 0.55);
  neck.add(head);
  const skull = mesh(head, new THREE.BoxGeometry(0.5, 0.4, 0.65), beastFur2, 0, 0, 0.1);
  skull.rotation.x = 0.1;
  const snout = mesh(head, new THREE.BoxGeometry(0.28, 0.24, 0.48), beastFur, 0, -0.08, 0.46);
  mesh(head, new THREE.BoxGeometry(0.06, 0.04, 0.06), redEyes, -0.12, 0.09, 0.4);
  mesh(head, new THREE.BoxGeometry(0.06, 0.04, 0.06), redEyes, 0.12, 0.09, 0.4);
  // teeth
  for (let i = 0; i < 4; i++) {
    const th = mesh(head, new THREE.ConeGeometry(0.025, 0.11, 4), boneMat, -0.1 + i * 0.068, -0.16, 0.6);
    th.rotation.x = Math.PI;
  }
  // horns
  for (const s of [-1, 1]) {
    const horn = mesh(head, new THREE.ConeGeometry(0.07, 0.75, 5), boneMat, s * 0.22, 0.24, -0.02);
    horn.rotation.set(-0.9, 0, s * 0.55);
    const horn2 = mesh(head, new THREE.ConeGeometry(0.045, 0.4, 4), boneMat, s * 0.1, 0.34, 0.12);
    horn2.rotation.set(-0.5, 0, s * 0.2);
  }
  const jaw = mesh(head, new THREE.BoxGeometry(0.26, 0.1, 0.42), beastFur, 0, -0.2, 0.38);
  jaw.rotation.x = 0.12;
  // legs
  const legs = [];
  for (const side of [-1, 1]) for (const front of [1, -1]) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.55, -0.35, front * 0.7);
    body.add(hip);
    mesh(hip, new THREE.CylinderGeometry(0.13, 0.1, 0.7, 6), beastFur2, 0, -0.32, 0);
    const knee = new THREE.Group();
    knee.position.y = -0.66;
    hip.add(knee);
    mesh(knee, new THREE.CylinderGeometry(0.09, 0.06, 0.55, 6), beastFur, 0, -0.25, 0);
    const paw = mesh(knee, new THREE.BoxGeometry(0.22, 0.14, 0.32), beastFur2, 0, -0.5, 0.07);
    for (let c = 0; c < 3; c++) {
      const claw = mesh(knee, new THREE.ConeGeometry(0.028, 0.16, 4), boneMat, -0.07 + c * 0.07, -0.56, 0.22);
      claw.rotation.x = Math.PI / 2;
    }
    legs.push({ hip, knee, front, side, phase: (front > 0 ? 0 : Math.PI) + (side > 0 ? Math.PI : 0) });
  }
  // tail
  const tail = new THREE.Group();
  tail.position.set(0, 0.1, -1.15);
  body.add(tail);
  let prev = tail;
  const tailSegs = [];
  for (let i = 0; i < 4; i++) {
    const seg = new THREE.Group();
    seg.position.z = i === 0 ? 0 : -0.32;
    prev.add(seg);
    mesh(seg, new THREE.CylinderGeometry(0.09 - i * 0.015, 0.12 - i * 0.015, 0.34, 5), beastFur2, 0, 0, -0.16).rotation.x = Math.PI / 2;
    tailSegs.push(seg);
    prev = seg;
  }

  function update(dt, state) {
    const t = state.time, speed = state.speed || 0;
    const ch = clamp(speed / 2.7, 0, 1.1);
    for (const l of legs) {
      const sw = Math.sin(t * 6.5 + l.phase) * 0.55 * (0.25 + ch);
      l.hip.rotation.x = sw;
      l.knee.rotation.x = Math.max(0, -Math.sin(t * 6.5 + l.phase)) * 0.6 * (0.4 + ch);
    }
    body.position.y = 1.15 + Math.abs(Math.sin(t * 6.5)) * 0.04 * ch;
    neck.rotation.x = Math.sin(t * 2.2) * 0.06 - 0.05;
    head.rotation.y = Math.sin(t * 1.3) * 0.12;
    tailSegs.forEach((s, i) => { s.rotation.y = Math.sin(t * 2 + i * 0.8) * 0.18; s.rotation.x = Math.sin(t * 1.4 + i) * 0.1; });
    chestCore.scale.setScalar(1 + Math.sin(t * 4) * 0.08);
    if (state.mode === 'windup') {
      body.rotation.x = -0.22 * state.phase;
      body.position.y = 1.15 + 0.15 * state.phase;
      neck.rotation.x = -0.4 * state.phase;
    } else if (state.mode === 'strike') {
      const s = Math.sin(state.phase * Math.PI);
      body.rotation.x = 0.3 * s;
      body.position.z = 0.7 * s;
      neck.rotation.x = 0.45 * s;
    } else {
      body.rotation.x = lerp(body.rotation.x, 0, dt * 6);
      body.position.z = lerp(body.position.z, 0, dt * 6);
    }
    if (state.mode === 'stagger') { body.rotation.z = Math.sin(state.phase * 25) * 0.12; }
    else body.rotation.z = lerp(body.rotation.z, 0, dt * 6);
    if (state.mode === 'dead') {
      root.rotation.z = -Math.min(1, state.phase * 1.3) * Math.PI * 0.45;
      root.position.y = -state.phase * 0.7;
      root.scale.setScalar(Math.max(0.001, 1 - state.phase * 0.85));
    }
  }
  return { root, update, chestY: 1.4 };
}

// ---------------- FALLEN KNIGHT ----------------
export function buildFallenKnight() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const hips = new THREE.Group(); hips.position.y = 1.0; body.add(hips);
  const torso = new THREE.Group(); torso.position.y = 0.06; hips.add(torso);
  mesh(torso, new THREE.BoxGeometry(0.5, 0.52, 0.3), darkPlate, 0, 0.36, 0);
  mesh(torso, new THREE.BoxGeometry(0.4, 0.2, 0.26), darkSteel, 0, 0.1, 0);
  mesh(torso, new THREE.BoxGeometry(0.5, 0.05, 0.32), emissiveMat(0x8a3aff, 2.2), 0, 0.28, 0.06);
  mesh(torso, new THREE.BoxGeometry(0.36, 0.06, 0.06), mat('brass'), 0, 0.52, 0.14);
  const head = new THREE.Group(); head.position.y = 0.72; torso.add(head);
  mesh(head, new THREE.CylinderGeometry(0.09, 0.1, 0.1, 6), darkSteel, 0, 0, 0);
  const helm = mesh(head, new THREE.SphereGeometry(0.18, 10, 8), darkPlate, 0, 0.14, 0);
  helm.scale.set(0.95, 1.1, 1.05);
  const visor = mesh(head, new THREE.BoxGeometry(0.28, 0.12, 0.1), darkSteel, 0, 0.12, 0.12);
  mesh(head, new THREE.BoxGeometry(0.05, 0.035, 0.02), purpleEyes, -0.07, 0.15, 0.18);
  mesh(head, new THREE.BoxGeometry(0.05, 0.035, 0.02), purpleEyes, 0.07, 0.15, 0.18);
  // horns
  for (const s of [-1, 1]) {
    const h = mesh(head, new THREE.ConeGeometry(0.045, 0.42, 5), boneMat, s * 0.14, 0.32, 0);
    h.rotation.z = s * -0.5; h.rotation.x = -0.3;
  }
  // shoulders / arms
  const arms = {};
  for (const side of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(side * 0.34, 0.48, 0); torso.add(sh);
    mesh(sh, new THREE.SphereGeometry(0.16, 8, 6), darkPlate, side * 0.02, 0, 0);
    mesh(sh, new THREE.ConeGeometry(0.08, 0.3, 5), boneMat, side * 0.1, 0.15, -0.05).rotation.z = side * 0.5;
    mesh(sh, new THREE.CylinderGeometry(0.07, 0.055, 0.34, 6), darkSteel, 0, -0.18, 0);
    const el = new THREE.Group(); el.position.y = -0.34; sh.add(el);
    mesh(el, new THREE.CylinderGeometry(0.06, 0.05, 0.32, 6), darkSteel, 0, -0.16, 0);
    const hand = new THREE.Group(); hand.position.y = -0.34; el.add(hand);
    mesh(hand, new THREE.BoxGeometry(0.1, 0.1, 0.1), darkPlate, 0, 0, 0);
    arms[side] = { sh, el, hand };
  }
  // legs
  const legs = {};
  for (const side of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(side * 0.15, 0, 0); hips.add(hip);
    mesh(hip, new THREE.CylinderGeometry(0.08, 0.07, 0.44, 6), darkSteel, 0, -0.22, 0);
    const knee = new THREE.Group(); knee.position.y = -0.46; hip.add(knee);
    mesh(knee, new THREE.CylinderGeometry(0.065, 0.055, 0.4, 6), darkSteel, 0, -0.2, 0);
    mesh(knee, new THREE.BoxGeometry(0.14, 0.1, 0.3), darkPlate, 0, -0.43, 0.06);
    legs[side] = { hip, knee };
  }
  // cape
  const capeGeo = new THREE.PlaneGeometry(0.8, 1.3, 3, 7);
  capeGeo.translate(0, -0.65, 0);
  const cape = mesh(torso, capeGeo, cloth, 0, 0.5, -0.2);
  cape.castShadow = true;
  // axe
  const axe = new THREE.Group();
  const shaft = mesh(axe, new THREE.CylinderGeometry(0.035, 0.045, 1.7, 6), mat('woodDark'), 0, 0.55, 0);
  const axeHeadShape = new THREE.Shape();
  axeHeadShape.moveTo(0, 0); axeHeadShape.lineTo(0.42, 0.18); axeHeadShape.lineTo(0.5, 0.55); axeHeadShape.lineTo(0.1, 0.72); axeHeadShape.lineTo(0, 0.6); axeHeadShape.closePath();
  const axeHead = new THREE.Mesh(new THREE.ExtrudeGeometry(axeHeadShape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 1 }), darkSteel);
  axeHead.position.set(0.02, 1.2, -0.03); axe.add(axeHead);
  axeHead.castShadow = true;
  mesh(axe, new THREE.ConeGeometry(0.05, 0.3, 4), boneMat, 0, 1.38, 0);
  axe.position.y = 0.02;
  arms[-1].hand.add(axe);
  axe.rotation.set(Math.PI * 0.85, 0, 0.2);
  glowSprite(root, '150,70,255', 2.6, 1.4, 0.15);

  function update(dt, state) {
    const t = state.time, speed = state.speed || 0;
    const ch = clamp(speed / 2.1, 0, 1);
    const walk = Math.sin(t * 5.5) * 0.5 * (0.25 + ch);
    legs[-1].hip.rotation.x = walk; legs[1].hip.rotation.x = -walk;
    legs[-1].knee.rotation.x = Math.max(0, -walk) * 0.8;
    legs[1].knee.rotation.x = Math.max(0, walk) * 0.8;
    arms[-1].sh.rotation.x = -0.1 - walk * 0.2; arms[1].sh.rotation.x = walk * 0.2;
    torso.rotation.y = walk * 0.1;
    torso.position.y = 0.06 + Math.abs(Math.sin(t * 5.5)) * 0.02;
    head.rotation.y = Math.sin(t * 1.1) * 0.15;
    let swing = 0;
    if (state.mode === 'windup') {
      const p = state.phase;
      torso.rotation.x = -0.15 * p; torso.rotation.y = 0.55 * p;
      arms[-1].sh.rotation.x = -2.3 * p; arms[-1].sh.rotation.z = 0.3 * p;
      arms[-1].el.rotation.x = -0.5 * p;
      axe.rotation.set(Math.PI * 0.8, 0, 0.2 + 0.3 * p);
    } else if (state.mode === 'strike') {
      const p = state.phase;
      swing = Math.sin(p * Math.PI);
      torso.rotation.x = 0.3 * swing; torso.rotation.y = -0.5 * swing;
      arms[-1].sh.rotation.x = -1.1 + 1.2 * swing;
      arms[-1].sh.rotation.z = -0.2 + 0.4 * swing;
      axe.rotation.set(Math.PI * 0.9, 0, 0.2);
    } else {
      torso.rotation.x = lerp(torso.rotation.x, 0, dt * 6);
      torso.rotation.y = lerp(torso.rotation.y, 0, dt * 6);
      arms[-1].sh.rotation.z = lerp(arms[-1].sh.rotation.z, 0, dt * 6);
      arms[-1].el.rotation.x = lerp(arms[-1].el.rotation.x, -0.2, dt * 6);
      axe.rotation.x = lerp(axe.rotation.x, Math.PI * 0.85, dt * 6);
    }
    if (state.mode === 'stagger') { body.rotation.x = -0.12 * Math.sin(state.phase * 14); torso.rotation.y = Math.sin(state.phase * 20) * 0.15; }
    else body.rotation.x = lerp(body.rotation.x, 0, dt * 6);
    if (state.mode === 'dead') {
      root.rotation.z = -Math.min(1, state.phase * 1.3) * Math.PI * 0.5;
      root.position.y = -state.phase * 0.5;
      root.scale.setScalar(Math.max(0.001, 1 - state.phase * 0.9));
    }
  }
  return { root, update, chestY: 1.5 };
}

// ---------------- GUARDIAN ----------------
export function buildGuardian() {
  const root = new THREE.Group();
  const float = new THREE.Group();
  root.add(float);
  const core = new THREE.Group();
  core.position.y = 1.9;
  float.add(core);
  const torso = mesh(core, new THREE.IcosahedronGeometry(0.55, 1), stoneMat, 0, 0, 0);
  torso.scale.set(1, 1.35, 0.85);
  const chestRune = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), runeMat);
  chestRune.position.set(0, 0.05, 0.56); core.add(chestRune);
  // head
  const head = new THREE.Group(); head.position.y = 0.85; core.add(head);
  mesh(head, new THREE.BoxGeometry(0.36, 0.35, 0.34), stoneMat, 0, 0, 0);
  mesh(head, new THREE.BoxGeometry(0.09, 0.04, 0.03), purpleEyes, -0.08, 0.04, 0.18);
  mesh(head, new THREE.BoxGeometry(0.09, 0.04, 0.03), purpleEyes, 0.08, 0.04, 0.18);
  for (let i = 0; i < 3; i++) {
    const h = mesh(head, new THREE.ConeGeometry(0.04, 0.28 + i * 0.08, 4), stoneMat, 0, 0.25, -0.05 + i * 0.1);
    h.rotation.x = -0.2 - i * 0.2;
  }
  // shoulders and arms
  const arms = [];
  for (const side of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(side * 0.7, 0.35, 0); core.add(sh);
    mesh(sh, new THREE.DodecahedronGeometry(0.26, 0), stoneMat, 0, 0, 0);
    const arm = mesh(sh, new THREE.CylinderGeometry(0.16, 0.12, 0.9, 5), stoneMat, 0, -0.5, 0);
    const fist = mesh(sh, new THREE.DodecahedronGeometry(0.3, 0), stoneMat, 0, -1.0, 0);
    fist.scale.set(1, 0.8, 1);
    arms.push({ sh, side });
  }
  // floating rings
  const rings = [];
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.0 + i * 0.32, 0.028, 4, 40), new THREE.MeshBasicMaterial({ color: 0xc9a6ff, transparent: true, opacity: 0.5 - i * 0.1, blending: THREE.AdditiveBlending, depthWrite: false }));
    ring.position.y = 1.9 + (i - 1) * 0.4;
    ring.rotation.x = Math.PI / 2 + (i - 1) * 0.5;
    ring.rotation.y = i * 0.6;
    root.add(ring);
    rings.push(ring);
  }
  // orbiting stones
  const stones = [];
  for (let i = 0; i < 5; i++) {
    const s = mesh(root, new THREE.DodecahedronGeometry(0.16 + Math.random() * 0.12, 0), stoneMat, 0, 2, 0);
    stones.push({ mesh: s, a: i / 5 * TAU, r: 1.35 + Math.random() * 0.4, y: 1.3 + Math.random() * 1.4, sp: 0.4 + Math.random() * 0.4 });
  }
  glowSprite(root, '160,100,255', 3.6, 2.0, 0.2);
  const light = new THREE.PointLight(0xa15aff, 8, 11, 2);
  light.position.y = 2.1; root.add(light);
  // legs: lower stone shards
  for (const side of [-1, 1]) {
    const shard = mesh(root, new THREE.ConeGeometry(0.3, 1.2, 5), stoneMat, side * 0.4, 0.55, 0);
    shard.rotation.z = side * 0.2;
  }
  function update(dt, state) {
    const t = state.time;
    const bob = Math.sin(t * 1.6) * 0.12;
    float.position.y = bob;
    rings.forEach((r, i) => { r.rotation.z = t * (0.3 + i * 0.15) * (state.mode === 'cast' ? 4 : 1); r.rotation.x = Math.PI / 2 + (i - 1) * 0.5 + Math.sin(t * 0.7 + i) * 0.1; });
    stones.forEach(s => {
      s.a += dt * s.sp * (state.mode === 'cast' ? 3 : 1);
      s.mesh.position.set(Math.cos(s.a) * s.r, s.y + Math.sin(t * 1.3 + s.a) * 0.15 + bob, Math.sin(s.a) * s.r);
      s.mesh.rotation.y = t;
    });
    chestRune.material.opacity = 0.5 + Math.sin(t * 2) * 0.2;
    core.rotation.y = Math.sin(t * 0.3) * 0.2;
    head.rotation.y = Math.sin(t * 0.5) * 0.3;
    if (state.mode === 'windup') {
      core.rotation.x = -0.1 * state.phase;
      core.position.y = 1.9 + 0.25 * state.phase;
      arms.forEach((a, i) => { a.sh.rotation.x = -1.6 * state.phase; a.sh.rotation.z = (i ? -1 : 1) * 0.3 * state.phase; });
    } else if (state.mode === 'strike') {
      const s = Math.sin(state.phase * Math.PI);
      core.rotation.x = 0.2 * s;
      core.position.y = 1.9 - 0.25 * s;
      arms.forEach(a => { a.sh.rotation.x = -1.5 + 2.4 * s; });
    } else if (state.mode === 'cast') {
      arms.forEach((a, i) => { a.sh.rotation.x = -1.0; a.sh.rotation.z = (i ? -1 : 1) * 0.8; });
    } else {
      core.rotation.x = lerp(core.rotation.x, 0, dt * 4);
      core.position.y = lerp(core.position.y, 1.9, dt * 4);
      arms.forEach(a => { a.sh.rotation.x = lerp(a.sh.rotation.x, 0, dt * 4); a.sh.rotation.z = lerp(a.sh.rotation.z, 0, dt * 4); });
    }
    if (state.mode === 'stagger') { core.position.x = Math.sin(state.phase * 30) * 0.12; core.rotation.z = Math.sin(state.phase * 20) * 0.1; }
    else { core.position.x = lerp(core.position.x, 0, dt * 4); core.rotation.z = lerp(core.rotation.z, 0, dt * 4); }
    if (state.mode === 'dead') {
      const p = state.phase;
      float.position.y = -p * 2.4;
      float.rotation.z = p * 0.8;
      float.scale.setScalar(Math.max(0.001, 1 - p * 0.8));
    }
  }
  return { root, update, chestY: 2.0 };
}

// ---------------- ABYSS LORD ----------------
export function buildLord() {
  const root = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = 0.2;
  root.add(body);
  const hips = new THREE.Group(); hips.position.y = 2.1; body.add(hips);
  const torso = new THREE.Group(); torso.position.y = 0.15; hips.add(torso);
  mesh(torso, new THREE.BoxGeometry(1.5, 1.1, 0.9), darkPlate, 0, 0.6, 0);
  mesh(torso, new THREE.BoxGeometry(1.2, 0.5, 0.75), darkSteel, 0, 0.1, 0);
  // ribs / glow
  const core = mesh(torso, new THREE.IcosahedronGeometry(0.3, 1), emissiveMat(0xff5a7a, 2.6), 0, 0.55, 0.5);
  for (let i = 0; i < 4; i++) {
    mesh(torso, new THREE.BoxGeometry(0.9 - i * 0.12, 0.07, 0.06), emissiveMat(0xb14bff, 1.8), 0, 0.25 + i * 0.18, 0.48);
  }
  // shoulder pauldrons + spikes
  for (const s of [-1, 1]) {
    const paul = mesh(torso, new THREE.SphereGeometry(0.5, 9, 7), darkPlate, s * 0.95, 0.95, 0);
    paul.scale.set(1.25, 0.8, 1.1);
    for (let i = 0; i < 2; i++) {
      const sp = mesh(torso, new THREE.ConeGeometry(0.12, 0.6 + i * 0.2, 5), boneMat, s * (1.05 + i * 0.2), 1.15 + i * 0.15, -0.15);
      sp.rotation.z = s * -0.6; sp.rotation.x = -0.35;
    }
  }
  // head
  const head = new THREE.Group(); head.position.y = 1.5; torso.add(head);
  mesh(head, new THREE.CylinderGeometry(0.2, 0.26, 0.3, 7), darkSteel, 0, 0.05, 0);
  const skull = mesh(head, new THREE.SphereGeometry(0.36, 10, 8), darkPlate, 0, 0.35, 0);
  skull.scale.set(1, 1.05, 0.95);
  const visor = mesh(head, new THREE.BoxGeometry(0.52, 0.16, 0.2), mat('obsidian'), 0, 0.33, 0.22);
  mesh(head, new THREE.BoxGeometry(0.1, 0.05, 0.03), redEyes, -0.13, 0.36, 0.33);
  mesh(head, new THREE.BoxGeometry(0.1, 0.05, 0.03), redEyes, 0.13, 0.36, 0.33);
  // crown of horns
  const crown = new THREE.Group(); crown.position.y = 0.62; head.add(crown);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI - Math.PI / 2;
    const h = mesh(crown, new THREE.ConeGeometry(0.06, 0.7 + (i % 2) * 0.3, 5), boneMat, Math.sin(a) * 0.35, 0.18, Math.cos(a) * 0.25);
    h.rotation.x = -0.35 + (i % 2) * 0.3;
    h.rotation.z = Math.sin(a) * 0.5;
  }
  const crownRing = mesh(crown, new THREE.TorusGeometry(0.32, 0.035, 4, 20), mat('gold'), 0, 0, 0);
  crownRing.rotation.x = Math.PI / 2 + 0.2;
  // arms
  const arms = {};
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * 1.0, 0.9, 0); torso.add(sh);
    mesh(sh, new THREE.CylinderGeometry(0.2, 0.16, 0.95, 6), darkSteel, 0, -0.45, 0);
    const el = new THREE.Group(); el.position.y = -0.95; sh.add(el);
    mesh(el, new THREE.CylinderGeometry(0.17, 0.13, 0.85, 6), darkPlate, 0, -0.4, 0);
    const hand = new THREE.Group(); hand.position.y = -0.85; el.add(hand);
    mesh(hand, new THREE.BoxGeometry(0.3, 0.3, 0.3), darkPlate, 0, 0, 0);
    for (let i = 0; i < 3; i++) {
      const claw = mesh(hand, new THREE.ConeGeometry(0.04, 0.32, 4), boneMat, -0.1 + i * 0.1, -0.18, 0.1);
      claw.rotation.x = 0.5;
    }
    arms[s] = { sh, el, hand };
  }
  // legs
  const legs = {};
  for (const s of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(s * 0.42, 0, 0); hips.add(hip);
    mesh(hip, new THREE.CylinderGeometry(0.24, 0.2, 1.0, 6), darkSteel, 0, -0.5, 0);
    const knee = new THREE.Group(); knee.position.y = -1.05; hip.add(knee);
    mesh(knee, new THREE.CylinderGeometry(0.2, 0.16, 0.9, 6), darkPlate, 0, -0.45, 0);
    mesh(knee, new THREE.BoxGeometry(0.42, 0.25, 0.8), darkSteel, 0, -0.95, 0.16);
    legs[s] = { hip, knee };
  }
  // greatsword
  const sword = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-0.11, 0); shape.lineTo(0.11, 0); shape.lineTo(0.07, 2.2); shape.lineTo(0, 2.4); shape.lineTo(-0.07, 2.2); shape.closePath();
  const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.08, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 1 }), darkSteel);
  blade.castShadow = true;
  sword.add(blade);
  mesh(sword, new THREE.BoxGeometry(0.7, 0.1, 0.16), mat('brass'), 0, 0.02, 0);
  mesh(sword, new THREE.CylinderGeometry(0.05, 0.06, 0.5, 6), mat('leatherDark'), 0, -0.28, 0);
  mesh(sword, new THREE.SphereGeometry(0.09, 8, 6), emissiveMat(0xff5a7a, 2), 0, -0.56, 0);
  arms[1].hand.add(sword);
  sword.rotation.set(Math.PI * 0.92, 0, 0.1);
  // shadow cape
  const capeGeo = new THREE.PlaneGeometry(1.8, 3.4, 5, 10);
  capeGeo.translate(0, -1.7, 0);
  const cape = mesh(torso, capeGeo, new THREE.MeshStandardMaterial({ color: 0x140d18, roughness: 1, side: THREE.DoubleSide }), 0, 1.3, -0.5);
  // aura
  const aura = glowSprite(root, '140,40,90', 7, 2.4, 0.3);
  const aura2 = glowSprite(root, '120,50,255', 4.5, 2.4, 0.35);
  const light = new THREE.PointLight(0xd05070, 14, 16, 2); light.position.set(0, 3, 0); root.add(light);
  // floating debris
  const debris = [];
  for (let i = 0; i < 10; i++) {
    const d = mesh(root, new THREE.DodecahedronGeometry(0.1 + Math.random() * 0.2, 0), stoneMat, 0, 2, 0);
    debris.push({ mesh: d, a: Math.random() * TAU, r: 2.2 + Math.random() * 2, y: 0.5 + Math.random() * 4, sp: 0.15 + Math.random() * 0.3 });
  }
  function update(dt, state) {
    const t = state.time;
    const speed = state.speed || 0;
    const ch = clamp(speed / 1.9, 0, 1);
    const walk = Math.sin(t * 3.2) * 0.4 * (0.3 + ch);
    legs[-1].hip.rotation.x = walk; legs[1].hip.rotation.x = -walk;
    legs[-1].knee.rotation.x = Math.max(0, -walk) * 0.5; legs[1].knee.rotation.x = Math.max(0, walk) * 0.5;
    arms[-1].sh.rotation.x = walk * 0.3;
    torso.rotation.y = walk * 0.06;
    torso.position.y = 0.15 + Math.abs(Math.sin(t * 3.2)) * 0.02;
    head.rotation.y = Math.sin(t * 0.7) * 0.2;
    core.scale.setScalar(1 + Math.sin(t * 3) * 0.1);
    aura.material.opacity = 0.26 + Math.sin(t * 2.3) * 0.06;
    aura2.material.opacity = 0.2 + Math.sin(t * 1.7 + 1) * 0.06;
    debris.forEach(d => { d.a += dt * d.sp; d.mesh.position.set(Math.cos(d.a) * d.r, d.y + Math.sin(t * 0.8 + d.a) * 0.3, Math.sin(d.a) * d.r); d.mesh.rotation.set(t * 0.5, t * 0.3, 0); });
    const faded = 1 - Math.min(1, state.phase * 1.4);
    cape.position.z = -0.5 - Math.sin(t * 1.1) * 0.1;
    if (state.mode === 'windup') {
      const p = state.phase;
      torso.rotation.x = -0.2 * p; torso.rotation.y = 0.6 * p;
      arms[1].sh.rotation.x = -2.3 * p; arms[1].sh.rotation.z = 0.4 * p; arms[1].el.rotation.x = -0.4 * p;
      sword.rotation.set(Math.PI * 0.7, 0, 0.3);
    } else if (state.mode === 'strike') {
      const s = Math.sin(state.phase * Math.PI);
      torso.rotation.x = 0.4 * s; torso.rotation.y = -0.6 * s;
      arms[1].sh.rotation.x = -1.2 + 1.6 * s;
      arms[1].sh.rotation.z = -0.2 * s;
      sword.rotation.set(Math.PI * 0.95, 0, 0.1);
    } else if (state.mode === 'roar') {
      head.rotation.x = -0.5; torso.rotation.x = -0.2;
      arms[1].sh.rotation.z = -1.0; arms[-1].sh.rotation.z = 1.0;
    } else {
      torso.rotation.x = lerp(torso.rotation.x, 0, dt * 3);
      torso.rotation.y = lerp(torso.rotation.y, 0, dt * 3);
      arms[1].sh.rotation.z = lerp(arms[1].sh.rotation.z, 0, dt * 3);
      arms[1].el.rotation.x = lerp(arms[1].el.rotation.x, 0, dt * 3);
      sword.rotation.x = lerp(sword.rotation.x, Math.PI * 0.92, dt * 3);
    }
    if (state.mode === 'stagger') { torso.rotation.z = Math.sin(state.phase * 20) * 0.08; }
    else torso.rotation.z = lerp(torso.rotation.z, 0, dt * 4);
    if (state.mode === 'dead') {
      const p = state.phase;
      torso.rotation.x = Math.min(1.2, p * 2);
      root.position.y = -p * 1.6;
      root.scale.setScalar(Math.max(0.001, 1 - p * 0.6));
      aura.material.opacity *= (1 - p); aura2.material.opacity *= (1 - p);
    }
  }
  return { root, update, chestY: 3.2 };
}

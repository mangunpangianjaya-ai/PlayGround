import * as THREE from 'three';
import { mat, emissiveMat } from '../world/materials.js';
import { metalTexture, bannerTexture, capeTexture, radialTexture } from '../core/textures.js';
import { clamp, lerp, damp, smoothstep, TAU } from '../core/utils.js';

const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeIn = (t) => t * t;
const easeInOut = (t) => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

function plateMaterial() {
  return new THREE.MeshStandardMaterial({ color: 0xa9adb4, metalness: 0.9, roughness: 0.34 });
}
function darkPlateMaterial() {
  return new THREE.MeshStandardMaterial({ color: 0x5f646b, metalness: 0.9, roughness: 0.42 });
}
function goldMaterial() {
  return new THREE.MeshStandardMaterial({ color: 0xc4a15e, metalness: 0.95, roughness: 0.3 });
}

function part(parent, geo, material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true; mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

// Builds a hanging cloth panel with tapered sides, a curved shoulder line,
// billow, and soft vertical folds. Vertex shading adds readable creases even
// when the panel is in shadow.
function drapeGeometry(topW, bottomW, length, {
  segX = 12, segY = 16, curl = 0.05, billow = 0.1, folds = 0.018, point = 0.08, taper = 0.9,
} = {}) {
  const geo = new THREE.PlaneGeometry(1, 1, segX, segY);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2;
    const t = 0.5 - pos.getY(i);
    const halfW = 0.5 * (topW + (bottomW - topW) * Math.pow(t, taper));
    const x = u * halfW;
    let y = -t * length;
    if (t > 0.98) y -= point * (1 - Math.abs(u)) * ((t - 0.98) / 0.02);
    const wrap = -curl * (1 - u * u) * (1 - t) * (1 - t);
    const flare = billow * t * t;
    const fold = folds * Math.sin(u * Math.PI * 3.6 + t * 0.7) * t;
    pos.setXYZ(i, x, y, wrap - flare + fold);
    const crease = 0.5 + 0.5 * Math.cos(u * Math.PI * 3.6 + 0.7);
    const edge = Math.min(1, (1 - Math.abs(u)) * 4.2);
    const shade = 0.6 + 0.4 * (0.55 + 0.45 * crease) * (0.7 + 0.3 * edge);
    colors[i * 3] = shade;
    colors[i * 3 + 1] = shade;
    colors[i * 3 + 2] = shade;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  return geo;
}

function bladeGeometry(length, width, thickness) {
  const shape = new THREE.Shape();
  const w = width / 2;
  shape.moveTo(-w, 0.14);
  shape.lineTo(w, 0.14);
  shape.lineTo(w * 0.72, length * 0.86);
  shape.lineTo(0, length);
  shape.lineTo(-w * 0.72, length * 0.86);
  shape.lineTo(-w, 0.14);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.008, bevelSegments: 1 });
  geo.translate(0, 0, -thickness / 2);
  return geo;
}

export class KnightModel {
  constructor() {
    this.root = new THREE.Group();
    this.root.name = 'knight';
    this.rollPivot = new THREE.Group();
    this.rollPivot.position.y = 0.95;
    this.root.add(this.rollPivot);
    this.visual = new THREE.Group();
    this.visual.position.y = -0.95;
    this.rollPivot.add(this.visual);

    this.hips = new THREE.Group();
    this.hips.position.y = 0.95;
    this.visual.add(this.hips);
    this.torso = new THREE.Group();
    this.torso.position.y = 0.06;
    this.hips.add(this.torso);

    this.joints = {
      hips: this.hips, torso: this.torso,
      shoulderR: null, elbowR: null, shoulderL: null, elbowL: null,
      hipR: null, kneeR: null, hipL: null, kneeL: null,
    };
    this.baseY = 0.95;
    this.weapon = null;
    this.weaponId = 'longsword';
    this.weaponTier = 0;
    this.focusGlow = 0;
    this.time = 0;
    this.walkPhase = 0;
    this.build();
    this.setWeapon('longsword');
  }

  build() {
    const plate = plateMaterial();
    const dark = darkPlateMaterial();
    const gold = goldMaterial();
    const leather = mat('leather');
    const chain = mat('metalDark');
    const cloth = mat('clothRed');
    const clothDark = mat('leatherDark');

    // ---- pelvis / waist
    part(this.hips, new THREE.BoxGeometry(0.4, 0.2, 0.28), leather, 0, 0.02, 0);
    part(this.hips, new THREE.BoxGeometry(0.34, 0.08, 0.3), gold, 0, 0.12, 0);
    const belt = part(this.hips, new THREE.BoxGeometry(0.44, 0.07, 0.32), mat('leatherDark'), 0, 0.05, 0);
    part(this.hips, new THREE.BoxGeometry(0.1, 0.1, 0.05), gold, 0, 0.05, 0.17);
    // tassets
    for (const s of [-1, 1]) {
      const tasset = part(this.hips, new THREE.BoxGeometry(0.17, 0.26, 0.05), plate, s * 0.13, -0.12, 0.13);
      tasset.rotation.x = 0.12;
      part(this.hips, new THREE.BoxGeometry(0.18, 0.04, 0.06), gold, s * 0.13, -0.25, 0.13);
    }
    // chain skirt
    part(this.hips, new THREE.CylinderGeometry(0.24, 0.29, 0.24, 8, 1, true), chain, 0, -0.1, 0);

    // ---- torso
    const chest = part(this.torso, new THREE.BoxGeometry(0.5, 0.42, 0.3), plate, 0, 0.36, 0);
    chest.scale.set(1, 1, 1);
    const abdomen = part(this.torso, new THREE.BoxGeometry(0.36, 0.2, 0.24), chain, 0, 0.13, 0);
    // chest ridges
    part(this.torso, new THREE.BoxGeometry(0.2, 0.3, 0.03), dark, 0, 0.38, 0.16);
    part(this.torso, new THREE.BoxGeometry(0.06, 0.32, 0.03), gold, 0, 0.38, 0.18);
    // collar
    const collar = part(this.torso, new THREE.CylinderGeometry(0.14, 0.19, 0.13, 8), dark, 0, 0.59, 0);
    // tabard — a narrow hanging cloth panel with a woven crest
    const clothMap = capeTexture();
    const tabMat = new THREE.MeshStandardMaterial({
      map: clothMap, color: 0xffffff, roughness: 0.98, metalness: 0,
      vertexColors: true, alphaTest: 0.38, side: THREE.DoubleSide,
    });
    const tabard = new THREE.Mesh(drapeGeometry(0.33, 0.43, 0.74, {
      segX: 8, segY: 12, curl: 0.028, billow: 0, folds: 0.003, point: 0.035,
    }), tabMat);
    tabard.position.set(0, 0.54, 0.195);
    tabard.castShadow = true;
    this.torso.add(tabard);
    // back plate
    part(this.torso, new THREE.BoxGeometry(0.44, 0.38, 0.06), dark, 0, 0.36, -0.16);

    // ---- head
    this.head = new THREE.Group();
    this.head.position.set(0, 0.68, 0);
    this.torso.add(this.head);
    this.joints.head = this.head;
    part(this.head, new THREE.CylinderGeometry(0.08, 0.09, 0.12, 7), chain, 0, 0.02, 0);
    const helm = part(this.head, new THREE.SphereGeometry(0.17, 12, 10), plate, 0, 0.17, 0);
    helm.scale.set(0.92, 1.08, 1.02);
    // helmet crown ridge
    part(this.head, new THREE.BoxGeometry(0.03, 0.08, 0.28), gold, 0, 0.3, -0.01);
    // visor
    const visor = part(this.head, new THREE.BoxGeometry(0.26, 0.11, 0.08), dark, 0, 0.15, 0.14);
    visor.rotation.x = 0.12;
    part(this.head, new THREE.BoxGeometry(0.2, 0.024, 0.03), new THREE.MeshBasicMaterial({ color: 0x0a0a0c }), 0, 0.165, 0.19);
    // eye glints (subtle)
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffe1b0 });
    part(this.head, new THREE.BoxGeometry(0.022, 0.012, 0.01), eyeMat, -0.055, 0.175, 0.2);
    part(this.head, new THREE.BoxGeometry(0.022, 0.012, 0.01), eyeMat, 0.055, 0.175, 0.2);
    // cheek guards
    for (const s of [-1, 1]) {
      const cheek = part(this.head, new THREE.BoxGeometry(0.06, 0.16, 0.15), plate, s * 0.145, 0.12, 0.02);
      cheek.rotation.z = s * 0.1;
    }
    // plume
    const plumeMat = new THREE.MeshStandardMaterial({ color: 0x5a1614, roughness: 0.95 });
    for (let i = 0; i < 4; i++) {
      const p = part(this.head, new THREE.BoxGeometry(0.05, 0.07, 0.2 + i * 0.01), plumeMat, 0, 0.31 - i * 0.015, -0.06 - i * 0.05);
      p.rotation.x = -0.25 - i * 0.18;
    }

    // ---- arms
    const makeArm = (side) => {
      const sx = side; // -1 = right (sword), +1 = left (shield)
      const shoulder = new THREE.Group();
      shoulder.position.set(sx * 0.32, 0.48, 0);
      this.torso.add(shoulder);
      // pauldron
      const paul = part(shoulder, new THREE.SphereGeometry(0.19, 10, 8), plate, sx * 0.02, 0.03, 0);
      paul.scale.set(1.1, 0.72, 1.05);
      for (let i = 0; i < 2; i++) {
        const lip = part(shoulder, new THREE.BoxGeometry(0.24 - i * 0.035, 0.05, 0.26 - i * 0.035), dark, sx * 0.03, -0.08 - i * 0.06, 0);
        lip.rotation.z = sx * -0.08;
      }
      part(shoulder, new THREE.BoxGeometry(0.26, 0.022, 0.26), gold, sx * 0.02, -0.02, 0);
      // upper arm
      part(shoulder, new THREE.CylinderGeometry(0.065, 0.055, 0.32, 6), chain, 0, -0.17, 0);
      const elbow = new THREE.Group();
      elbow.position.y = -0.32;
      shoulder.add(elbow);
      const elbowPlate = part(elbow, new THREE.SphereGeometry(0.075, 8, 6), plate, 0, 0, 0.01);
      elbowPlate.scale.set(0.9, 0.9, 1);
      part(elbow, new THREE.CylinderGeometry(0.055, 0.05, 0.3, 6), chain, 0, -0.15, 0);
      // vambrace
      part(elbow, new THREE.CylinderGeometry(0.062, 0.048, 0.18, 6), plate, 0, -0.23, 0);
      const hand = new THREE.Group();
      hand.position.y = -0.31;
      elbow.add(hand);
      part(hand, new THREE.BoxGeometry(0.09, 0.1, 0.09), dark, 0, 0, 0);
      return { shoulder, elbow, hand };
    };
    const right = makeArm(-1);
    const left = makeArm(1);
    this.joints.shoulderR = right.shoulder;
    this.joints.elbowR = right.elbow;
    this.joints.shoulderL = left.shoulder;
    this.joints.elbowL = left.elbow;
    this.handR = right.hand;
    this.handL = left.hand;

    // ---- shield
    this.shield = this.buildShield();
    left.elbow.add(this.shield);
    this.shield.position.set(0.1, -0.26, 0.05);
    this.shield.rotation.set(0.1, 0.25, 0.1);

    // ---- legs
    const makeLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.15, -0.02, 0);
      this.hips.add(hip);
      part(hip, new THREE.CylinderGeometry(0.085, 0.07, 0.42, 6), chain, 0, -0.21, 0);
      // cuisse
      const cuisse = part(hip, new THREE.BoxGeometry(0.16, 0.28, 0.17), plate, 0, -0.17, 0.02);
      part(hip, new THREE.BoxGeometry(0.17, 0.04, 0.18), gold, 0, -0.03, 0.02);
      const knee = new THREE.Group();
      knee.position.y = -0.44;
      hip.add(knee);
      const kneeCop = part(knee, new THREE.SphereGeometry(0.085, 8, 6), plate, 0, 0, 0.02);
      kneeCop.scale.set(0.9, 0.95, 1);
      part(knee, new THREE.CylinderGeometry(0.07, 0.055, 0.4, 6), chain, 0, -0.2, 0);
      part(knee, new THREE.CylinderGeometry(0.075, 0.06, 0.2, 6), plate, 0, -0.28, 0);
      const foot = part(knee, new THREE.BoxGeometry(0.13, 0.09, 0.29), dark, 0, -0.44, 0.07);
      foot.rotation.x = 0.02;
      part(knee, new THREE.BoxGeometry(0.14, 0.03, 0.3), gold, 0, -0.4, 0.07);
      return { hip, knee };
    };
    const legR = makeLeg(-1);
    const legL = makeLeg(1);
    this.joints.hipR = legR.hip; this.joints.kneeR = legR.knee;
    this.joints.hipL = legL.hip; this.joints.kneeL = legL.knee;

    // ---- cape: tapered, shoulder-curved, with a tattered hem and woven crest
    const capeGeo = drapeGeometry(0.52, 0.84, 1.12, {
      segX: 14, segY: 20, curl: 0.06, billow: 0.1, folds: 0.02, point: 0.09,
    });
    const capeMat = new THREE.MeshStandardMaterial({
      map: clothMap, color: 0xffffff, roughness: 1, metalness: 0,
      vertexColors: true, alphaTest: 0.36, side: THREE.DoubleSide,
    });
    this.cape = new THREE.Mesh(capeGeo, capeMat);
    this.cape.position.set(0, 0.52, -0.2);
    this.cape.castShadow = true;
    this.cape.receiveShadow = true;
    this.torso.add(this.cape);
    this.capeBase = capeGeo.attributes.position.array.slice();

    // ---- warm lantern light at hip (very subtle)
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xffb46a });
    const lamp = part(this.hips, new THREE.BoxGeometry(0.09, 0.12, 0.09), mat('iron'), 0.2, -0.02, 0.12);
    const glow = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.07, 0.05), lampMat);
    glow.position.set(0.2, -0.02, 0.17); this.hips.add(glow);
    this.hipLight = new THREE.PointLight(0xffa868, 5.2, 12.5, 2);
    this.hipLight.position.set(0.25, 0.36, 0.4);
    this.hips.add(this.hipLight);

    // focus aura
    this.aura = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture('rgba(255,215,140,0.9)'), color: 0xffd28a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.aura.position.y = 1.0;
    this.aura.scale.set(2.6, 2.9, 1);
    this.root.add(this.aura);

    this.root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  }

  buildShield() {
    const shape = new THREE.Shape();
    const w = 0.3, h = 0.42;
    shape.moveTo(-w, h);
    shape.quadraticCurveTo(0, h + 0.12, w, h);
    shape.lineTo(w, -h * 0.45);
    shape.quadraticCurveTo(w * 0.7, -h * 0.95, 0, -h - 0.12);
    shape.quadraticCurveTo(-w * 0.7, -h * 0.95, -w, -h * 0.45);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.035, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.015, bevelSegments: 2 });
    const g = new THREE.Group();
    const face = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x6e727a, metalness: 0.9, roughness: 0.4 }));
    face.castShadow = true; face.receiveShadow = true;
    g.add(face);
    // painted band & emblem
    const emblem = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.46), new THREE.MeshStandardMaterial({ color: 0x5c1a17, roughness: 0.85, map: bannerTexture('#5c1a17', '#d2ae68', '✠') }));
    emblem.position.z = 0.045;
    g.add(emblem);
    const boss = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), goldMaterial());
    boss.position.z = 0.075; boss.scale.z = 0.6; g.add(boss);
    // rim
    const rim = new THREE.Mesh(geo, goldMaterial());
    rim.scale.set(1.06, 1.06, 0.9);
    rim.position.z = -0.02;
    g.add(rim);
    g.scale.setScalar(1.0);
    return g;
  }

  setWeapon(id, tier = this.weaponTier) {
    this.weaponId = id;
    this.weaponTier = tier;
    if (this.weapon) { this.handR.remove(this.weapon); }
    const g = new THREE.Group();
    const steel = new THREE.MeshStandardMaterial({ color: 0xc3c7ce, metalness: 0.98, roughness: 0.18, emissive: 0x000000 });
    const darkSteel = new THREE.MeshStandardMaterial({ color: 0x3e4147, metalness: 0.9, roughness: 0.4 });
    const leather = mat('leatherDark');
    const gold = goldMaterial();
    let blade;
    if (id === 'greatsword') {
      blade = new THREE.Mesh(bladeGeometry(1.55, 0.17, 0.045), steel);
      blade.position.y = 0.22;
      g.add(blade);
      for (const s of [-1, 1]) {
        const fuller = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.1, 0.012), darkSteel);
        fuller.position.set(s * 0.035, 0.82, 0.026); g.add(fuller);
      }
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.055, 0.08), darkSteel);
      guard.position.y = 0.2; g.add(guard);
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.34, 8), leather);
      grip.position.y = 0.02; g.add(grip);
      const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), gold);
      pommel.position.y = -0.16; g.add(pommel);
      g.scale.setScalar(1.06);
    } else if (id === 'spear') {
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 2.5, 8), mat('woodDark'));
      shaft.position.y = 0.95; g.add(shaft);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.36, 4), steel);
      tip.position.y = 2.36; tip.scale.z = 0.45; g.add(tip);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.12, 8), gold);
      collar.position.y = 2.16; g.add(collar);
      const guard = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.04, 8), darkSteel);
      guard.position.y = 2.2; g.add(guard);
      for (let i = 0; i < 3; i++) {
        const tassel = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.02), mat('clothCream'));
        tassel.position.set(0.05 * (i - 1), 2.06, -0.05); g.add(tassel);
      }
    } else {
      blade = new THREE.Mesh(bladeGeometry(1.05, 0.105, 0.03), steel);
      blade.position.y = 0.16;
      g.add(blade);
      const fuller = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.76, 0.01), darkSteel);
      fuller.position.set(0, 0.6, 0.022); g.add(fuller);
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.045, 0.06), gold);
      guard.position.y = 0.15; g.add(guard);
      const guardTips = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, 0.03), darkSteel);
      guardTips.position.y = 0.13; g.add(guardTips);
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.031, 0.22, 8), leather);
      grip.position.y = 0.03; g.add(grip);
      const pommel = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), gold);
      pommel.position.y = -0.09; g.add(pommel);
    }
    this.bladeMaterial = steel;
    this.weapon = g;
    this.weaponMount = new THREE.Group();
    this.weaponMount.add(g);
    this.handR.add(this.weaponMount);
    this.weaponMount.rotation.x = Math.PI * 0.92;
    this.weaponMount.position.z = 0.02;
    this.tierGlow = 0;
  }

  setTier(tier) {
    this.weaponTier = tier;
    if (this.bladeMaterial) {
      const c = new THREE.Color(0xffffff).lerp(new THREE.Color(0x9fd0ff), tier * 0.18);
      this.bladeMaterial.color.copy(c);
    }
  }

  setFocusReady(v) {
    this.focusGlow = v ? 1 : 0;
  }

  // ---------- animation ----------
  resetPose() {
    const j = this.joints;
    j.torso.rotation.set(0, 0, 0);
    j.head.rotation.set(0, 0, 0);
    j.shoulderR.rotation.set(0, 0, 0);
    j.elbowR.rotation.set(0, 0, 0);
    j.shoulderL.rotation.set(0, 0, 0);
    j.elbowL.rotation.set(0, 0, 0);
    j.hipR.rotation.set(0, 0, 0);
    j.kneeR.rotation.set(0, 0, 0);
    j.hipL.rotation.set(0, 0, 0);
    j.kneeL.rotation.set(0, 0, 0);
    this.rollPivot.rotation.set(0, 0, 0);
    this.visual.rotation.set(0, 0, 0);
    this.visual.position.y = -0.95;
    this.weaponMount.rotation.set(Math.PI * 0.92, 0, 0);
  }

  poseTargets(state, dt) {
    const t = {
      torso: [0, 0, 0], head: [0, 0, 0],
      shoulderR: [0, 0, 0], elbowR: [0, 0, 0], shoulderL: [0, 0, 0], elbowL: [0, 0, 0],
      hipR: [0, 0, 0], kneeR: [0, 0, 0], hipL: [0, 0, 0], kneeL: [0, 0, 0],
      mount: [Math.PI * 0.92, 0, 0], roll: [0, 0, 0], lift: 0,
    };
    const st = state.type;
    if (st === 'idle' || st === 'move') {
      const moving = state.speed > 0.2;
      const sp = clamp(state.speed / 5, 0, 1.3);
      this.walkPhase += dt * (4.6 + sp * 3.4) * (moving ? 1 : 0);
      const w = Math.sin(this.walkPhase) * (moving ? 0.58 * clamp(sp, 0.35, 1.1) : 0);
      const w2 = Math.cos(this.walkPhase) * (moving ? 0.48 * clamp(sp, 0.35, 1.1) : 0);
      t.hipR = [w, 0, -0.03];
      t.hipL = [-w, 0, 0.03];
      t.kneeR = [moving ? Math.max(0.06, -w2 * 0.9 + 0.2) : 0.06, 0, 0];
      t.kneeL = [moving ? Math.max(0.06, w2 * 0.9 + 0.2) : 0.06, 0, 0];
      t.shoulderR = [-w * 0.45 - 0.04, 0, -0.09];
      t.shoulderL = [w * 0.45 - 0.02, 0, 0.09];
      t.elbowR = [-0.18 - Math.max(0, w) * 0.2, 0, 0];
      t.elbowL = [-0.35, 0, 0];
      t.torso = [moving ? 0.09 + Math.sin(this.walkPhase * 2) * 0.02 : 0.015 + Math.sin(this.time * 1.6) * 0.012, moving ? -w * 0.12 : 0, 0];
      t.head = [moving ? -0.05 : 0.02, Math.sin(this.time * 0.35) * 0.08, 0];
      t.lift = moving ? Math.abs(Math.sin(this.walkPhase)) * 0.035 : Math.sin(this.time * 1.6) * 0.006;
      t.mount = [Math.PI * 0.94, 0, 0.06];
    } else if (st === 'block') {
      t.torso = [0.06, 0.18, 0];
      t.shoulderL = [-1.45, 0.2, 0.55];
      t.elbowL = [-1.35, 0, 0];
      t.shoulderR = [-0.35, 0, -0.45];
      t.elbowR = [-1.1, 0, 0];
      t.hipR = [-0.12, 0, -0.06]; t.hipL = [0.18, 0, 0.08];
      t.kneeR = [0.3, 0, 0]; t.kneeL = [0.18, 0, 0];
      t.head = [0.04, -0.1, 0];
      t.mount = [Math.PI * 0.55, 0, 0.7];
    } else if (st === 'attack') {
      const p = state.progress;
      const key = this.attackPose(state.heavy, state.combo, p);
      Object.assign(t, key);
    } else if (st === 'special') {
      const p = state.progress;
      Object.assign(t, this.specialPose(p, state.weaponId));
    } else if (st === 'dodge') {
      const p = state.progress;
      const roll = easeInOut(clamp(p / 0.82, 0, 1));
      t.roll = [-roll * TAU, 0, 0];
      t.lift = Math.sin(roll * Math.PI) * 0.42;
      t.shoulderR = [-0.8, 0, -0.5]; t.elbowR = [-1.5, 0, 0];
      t.shoulderL = [-1.1, 0, 0.6]; t.elbowL = [-1.6, 0, 0];
      t.hipR = [0.8, 0, 0]; t.hipL = [0.8, 0, 0]; t.kneeR = [1.2, 0, 0]; t.kneeL = [1.2, 0, 0];
      t.torso = [0.3, 0, 0];
      t.mount = [Math.PI * 0.7, 0, 0.4];
    } else if (st === 'hurt') {
      const p = state.progress;
      const s = Math.sin(p * Math.PI);
      t.torso = [-0.18 * s, 0.3 * s, 0];
      t.head = [-0.2 * s, -0.3 * s, 0];
      t.shoulderR = [-0.3, 0, -0.4]; t.elbowR = [-0.5, 0, 0];
      t.shoulderL = [0.2, 0, 0.4]; t.elbowL = [-0.6, 0, 0];
      t.lift = -0.04 * s;
      t.mount = [Math.PI, 0, 0.2];
    } else if (st === 'drink') {
      t.shoulderL = [-1.9, 0, 0.9]; t.elbowL = [-2.1, 0, 0];
      t.head = [-0.25, 0, 0];
      t.torso = [0.02, 0, 0];
      t.mount = [Math.PI * 0.94, 0, 0.06];
    } else if (st === 'death') {
      const p = state.progress;
      t.roll = [-Math.min(1, easeIn(p) * 1.25) * Math.PI * 0.52, 0, 0];
      t.lift = -Math.min(0.55, p * 0.8);
      t.shoulderR = [0.4, 0, -0.6]; t.shoulderL = [0.3, 0, 0.7];
      t.hipR = [-0.4, 0, 0]; t.hipL = [0.2, 0, 0];
      t.torso = [0.1, 0.2, 0];
      t.mount = [Math.PI * 0.7, 0, 0.3];
    }
    // apply
    const j = this.joints;
    for (const k of ['torso', 'head', 'shoulderR', 'elbowR', 'shoulderL', 'elbowL', 'hipR', 'kneeR', 'hipL', 'kneeL']) {
      const target = t[k];
      j[k].rotation.x = damp(j[k].rotation.x, target[0], 18, dt);
      j[k].rotation.y = damp(j[k].rotation.y, target[1], 18, dt);
      j[k].rotation.z = damp(j[k].rotation.z, target[2], 18, dt);
    }
    this.rollPivot.rotation.x = damp(this.rollPivot.rotation.x, t.roll[0], 22, dt);
    this.rollPivot.rotation.y = damp(this.rollPivot.rotation.y, t.roll[1], 22, dt);
    this.rollPivot.rotation.z = damp(this.rollPivot.rotation.z, t.roll[2], 22, dt);
    this.visual.position.y = damp(this.visual.position.y, -0.95 + t.lift, 14, dt);
    if (this.weaponMount) {
      this.weaponMount.rotation.x = damp(this.weaponMount.rotation.x, t.mount[0], 22, dt);
      this.weaponMount.rotation.y = damp(this.weaponMount.rotation.y, t.mount[1], 22, dt);
      this.weaponMount.rotation.z = damp(this.weaponMount.rotation.z, t.mount[2], 22, dt);
    }
  }

  attackPose(heavy, combo, p) {
    const poses = [];
    if (this.weaponId === 'spear') {
      const wind = { torso: [0.02, 0.55, 0], shoulderR: [-0.6, 0.4, -0.8], elbowR: [-1.5, 0, 0], shoulderL: [-1.0, 0.4, 0.6], elbowL: [-1.3, 0, 0], mount: [Math.PI * 0.42, 0, 0.1], hipR: [-0.15, 0, 0], hipL: [0.2, 0, 0], mountY: 0 };
      const thrust = { torso: [0.12, -0.45, 0], shoulderR: [-1.55, -0.2, -0.15], elbowR: [-0.15, 0, 0], shoulderL: [0.2, 0, 0.5], elbowL: [-0.7, 0, 0], mount: [Math.PI * 0.56, 0, 0], hipR: [0.25, 0, 0], hipL: [-0.3, 0, 0], kneeR: [0.4, 0, 0], kneeL: [0.25, 0, 0] };
      const rest = { torso: [0, 0, 0], shoulderR: [-0.1, 0, -0.1], elbowR: [-0.2, 0, 0], shoulderL: [-0.05, 0, 0.1], elbowL: [-0.35, 0, 0], mount: [Math.PI * 0.92, 0, 0.06] };
      const hold = heavy ? 0.5 : 0.38;
      const strike = heavy ? 0.62 : 0.58;
      return this.blendPose([wind, thrust, rest], [0, hold, strike, 1], p);
    }
    if (heavy) {
      const wind = { torso: [-0.22, 0.15, 0], shoulderR: [-2.7, 0, 0.1], elbowR: [-0.7, 0, 0], shoulderL: [-0.5, 0, 0.4], elbowL: [-1.0, 0, 0], mount: [Math.PI * 0.15, 0, 0], hipR: [-0.2, 0, -0.05], hipL: [0.25, 0, 0.05], kneeR: [0.4, 0, 0], kneeL: [0.2, 0, 0], lift: 0.03 };
      const slam = { torso: [0.55, -0.1, 0], shoulderR: [-0.7, 0, 0.1], elbowR: [-0.2, 0, 0], shoulderL: [-0.9, 0, 0.5], elbowL: [-1.2, 0, 0], mount: [Math.PI * 0.95, 0, 0], hipR: [0.4, 0, 0], hipL: [-0.35, 0, 0], kneeR: [0.7, 0, 0], kneeL: [0.5, 0, 0], lift: -0.12 };
      return this.blendPose([wind, slam, { ...slam, torso: [0.3, -0.1, 0] }], [0, 0.52, 0.66, 1], p);
    }
    // light sword combos
    const forms = [
      { // diagonal right to left
        wind: { torso: [-0.06, 0.55, 0.06], shoulderR: [-1.6, 0, -0.9], elbowR: [-0.5, 0, 0], shoulderL: [0.2, 0, 0.5], elbowL: [-0.8, 0, 0], mount: [Math.PI * 0.3, 0.2, 0.2], lift: 0.02 },
        strike: { torso: [0.12, -0.7, -0.08], shoulderR: [-0.8, 0.2, 0.85], elbowR: [-0.1, 0, 0], shoulderL: [-0.4, 0, 0.4], elbowL: [-0.9, 0, 0], mount: [Math.PI * 0.75, 0, 0] },
        rest: { torso: [0.05, -0.1, 0], shoulderR: [-0.25, 0, -0.2], elbowR: [-0.35, 0, 0], shoulderL: [-0.1, 0, 0.15], elbowL: [-0.4, 0, 0], mount: [Math.PI * 0.92, 0, 0.06] },
      },
      { // backhand
        wind: { torso: [-0.04, -0.5, -0.08], shoulderR: [-0.9, 0, 0.9], elbowR: [-0.9, 0, 0], shoulderL: [0.1, 0, 0.4], elbowL: [-0.7, 0, 0], mount: [Math.PI * 0.7, 0, 0.3], lift: 0.02 },
        strike: { torso: [0.15, 0.65, 0.1], shoulderR: [-1.9, -0.1, -0.8], elbowR: [-0.15, 0, 0], shoulderL: [0.5, 0, 0.5], elbowL: [-0.8, 0, 0], mount: [Math.PI * 0.2, 0.4, 0] },
        rest: { torso: [0.05, 0.1, 0], shoulderR: [-0.25, 0, -0.2], elbowR: [-0.35, 0, 0], shoulderL: [-0.1, 0, 0.15], elbowL: [-0.4, 0, 0], mount: [Math.PI * 0.92, 0, 0.06] },
      },
      { // overhead finisher
        wind: { torso: [-0.16, 0.1, 0], shoulderR: [-2.5, 0, 0.1], elbowR: [-0.7, 0, 0], shoulderL: [-0.4, 0, 0.3], elbowL: [-1.0, 0, 0], mount: [Math.PI * 0.2, 0, 0], lift: 0.03 },
        strike: { torso: [0.55, 0, 0], shoulderR: [-0.85, 0, 0], elbowR: [-0.15, 0, 0], shoulderL: [-0.6, 0, 0.4], elbowL: [-1.0, 0, 0], mount: [Math.PI * 0.93, 0, 0], lift: -0.08 },
        rest: { torso: [0.1, 0, 0], shoulderR: [-0.3, 0, -0.2], elbowR: [-0.4, 0, 0], shoulderL: [-0.1, 0, 0.15], elbowL: [-0.4, 0, 0], mount: [Math.PI * 0.92, 0, 0.06] },
      },
    ];
    const f = forms[combo % forms.length];
    return this.blendPose([f.wind, f.strike, f.rest], [0, 0.4, 0.56, 1], p);
  }

  specialPose(p, weaponId) {
    if (weaponId === 'longsword') {
      const spin = clamp(p / 0.7, 0, 1);
      const a = { torso: [0.05, 0, 0], shoulderR: [-1.5, 0, 0.9], elbowR: [-0.1, 0, 0], shoulderL: [-1.4, 0, -0.9], elbowL: [-0.1, 0, 0], mount: [Math.PI * 0.55, 0, 0], hipR: [-0.1, 0, 0], hipL: [0.1, 0, 0], roll: [0, easeInOut(spin) * TAU * 1.0, 0] };
      return a;
    }
    if (weaponId === 'greatsword') {
      const wind = { torso: [-0.3, 0, 0], shoulderR: [-2.8, 0, 0], elbowR: [-1.2, 0, 0], shoulderL: [-2.6, 0, 0], elbowL: [-1.2, 0, 0], mount: [Math.PI * 0.1, 0, 0], lift: 0.04 };
      const slam = { torso: [0.7, 0, 0], shoulderR: [-0.4, 0, 0], elbowR: [-0.1, 0, 0], shoulderL: [-0.5, 0, 0], elbowL: [-0.6, 0, 0], mount: [Math.PI * 1.0, 0, 0], lift: -0.16, kneeR: [0.8, 0, 0], kneeL: [0.6, 0, 0] };
      return this.blendPose([wind, slam, slam], [0, 0.55, 0.7, 1], p);
    }
    const wind = { torso: [0.04, 0.6, 0], shoulderR: [-0.4, 0.6, -0.6], elbowR: [-1.6, 0, 0], mount: [Math.PI * 0.4, 0, 0], hipR: [-0.3, 0, 0], hipL: [0.3, 0, 0] };
    const thrust = { torso: [0.2, -0.3, 0], shoulderR: [-1.65, 0, -0.1], elbowR: [-0.05, 0, 0], mount: [Math.PI * 0.56, 0, 0], hipR: [0.4, 0, 0], hipL: [-0.4, 0, 0], kneeR: [0.5, 0, 0], kneeL: [0.3, 0, 0] };
    return this.blendPose([wind, thrust, thrust], [0, 0.35, 0.6, 1], p);
  }

  blendPose(poses, times, p) {
    const base = { torso: [0,0,0], head: [0,0,0], shoulderR: [-0.1,0,-0.1], elbowR: [-0.2,0,0], shoulderL: [-0.05,0,0.1], elbowL: [-0.35,0,0], hipR: [0,0,0], kneeR: [0.06,0,0], hipL: [0,0,0], kneeL: [0.06,0,0], mount: [Math.PI*0.94,0,0.06], roll: [0,0,0], lift: 0 };
    let idx = 0;
    while (idx < times.length - 2 && p > times[idx + 1]) idx++;
    const t0 = times[idx], t1 = times[idx + 1] ?? 1;
    let f = clamp((p - t0) / Math.max(0.0001, t1 - t0), 0, 1);
    f = easeInOut(f);
    const a = poses[Math.min(idx, poses.length - 1)];
    const b = poses[Math.min(idx + 1, poses.length - 1)];
    const out = { ...base };
    for (const k of ['torso', 'head', 'shoulderR', 'elbowR', 'shoulderL', 'elbowL', 'hipR', 'kneeR', 'hipL', 'kneeL', 'mount', 'roll']) {
      const av = a[k] || base[k], bv = b[k] || base[k];
      out[k] = [lerp(av[0], bv[0], f), lerp(av[1], bv[1], f), lerp(av[2], bv[2], f)];
    }
    out.lift = lerp(a.lift || 0, b.lift || 0, f);
    return out;
  }

  update(dt, state, speed = 0) {
    this.time += dt;
    const s = { ...state, speed };
    this.poseTargets(s, dt);
    // cape simulation
    if (this.cape) {
      const pos = this.cape.geometry.attributes.position;
      const base = this.capeBase;
      const wind = Math.sin(this.time * 2.1) * 0.035 + Math.sin(this.time * 3.7) * 0.015;
      const back = clamp(speed / 5, 0, 1.4) * 0.35;
      const sway = Math.sin(this.walkPhase) * clamp(speed / 5, 0, 1) * 0.05;
      for (let i = 0; i < pos.count; i++) {
        const i3 = i * 3;
        const y = base[i3 + 1];
        const x = base[i3];
        const z = base[i3 + 2];
        const depth = clamp(-y / 1.12, 0, 1);
        const flutter = Math.sin(this.time * 4.2 + y * 5 + x * 4) * 0.035 * depth;
        pos.array[i3] = x + sway * depth + Math.sin(this.time * 2.3 + y * 3) * 0.018 * depth;
        pos.array[i3 + 1] = y + Math.abs(flutter) * 0.16;
        pos.array[i3 + 2] = z - depth * (0.07 + back * 0.32) + wind * depth * 0.9 + flutter;
      }
      pos.needsUpdate = true;
      this.cape.geometry.computeVertexNormals();
    }
    // aura / focus
    const target = this.focusGlow ? 0.3 + Math.sin(this.time * 4) * 0.06 : 0;
    this.aura.material.opacity = damp(this.aura.material.opacity, target, 6, dt);
    this.hipLight.intensity = 5.1 + Math.sin(this.time * 5) * 0.5 + Math.sin(this.time * 11) * 0.28;
    if (this.bladeMaterial) {
      const e = this.weaponTier >= 3 ? 0.18 + this.focusGlow * 0.5 : this.focusGlow * 0.35;
      this.bladeMaterial.emissive.setRGB(0.45 * e, 0.62 * e, 0.95 * e);
      this.bladeMaterial.emissiveIntensity = 1.2;
    }
  }
}

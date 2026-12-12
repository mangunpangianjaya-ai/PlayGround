import * as THREE from 'three';
import { mat, emissiveMat, box, cyl, sphere } from './materials.js';
import {
  addTorch, addBrazier, addBanner, addMotes, addFogPatches, corruptionCluster,
  runeCircle, addSmokeColumn, makeDeadTreeGeo, makePineGeo, makeRockGeo, makeGrave,
  makeFence, makeBarrel, makeCrate, makeBrokenWall, makeArch, makeColumn, makeStatue,
  makeRift, addCandles, makeLantern, makeCrow, updateProps, resetProps,
} from './props.js';
import { Enemy } from '../enemies/enemy.js';
import { ZONES } from '../data.js';
import { makeTextSprite, radialTexture, runeTexture, bannerTexture } from '../core/textures.js';
import {
  makeRng, clamp, flatDist, fbm, smoothstep, TAU, rand, disposeObject,
} from '../core/utils.js';

function addPointLabel(parent, text, x, y, z, scale = 1) {
  const tex = makeTextSprite(text, { color: '#e2d3b2', size: 48, glow: 'rgba(0,0,0,0.9)' });
  const m = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: 0.9, depthWrite: false });
  const s = new THREE.Sprite(m);
  s.position.set(x, y, z);
  const ratio = tex.image.width / tex.image.height;
  s.scale.set(0.55 * scale * ratio, 0.55 * scale, 1);
  parent.add(s);
  return s;
}

function makeTower(x, z, radius, height) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.add(cyl(radius * 0.94, radius * 1.08, height, 12, mat('stoneBig'), 0, height / 2, 0));
  g.add(cyl(radius * 1.16, radius * 1.1, 0.8, 12, mat('stoneDark'), 0, height * 0.5, 0));
  g.add(cyl(radius * 1.18, radius * 1.18, 0.9, 12, mat('stoneDark'), 0, height - 0.5, 0));
  const merlonCount = 10;
  for (let i = 0; i < merlonCount; i++) {
    const a = i / merlonCount * TAU;
    g.add(box(1.1, 1.4, 1.1, mat('stoneBig'), Math.cos(a) * radius * 0.94, height + 0.6, Math.sin(a) * radius * 0.94));
  }
  // arrow slits
  for (let i = 0; i < 4; i++) {
    const a = i / 4 * TAU + 0.4;
    const slit = box(0.16, 0.9, 0.1, mat('obsidian'), Math.cos(a) * radius * 1.02, height * 0.62, Math.sin(a) * radius * 1.02);
    slit.rotation.y = -a;
    g.add(slit);
  }
  return g;
}

function addBuilding(world, group, x, z, w, d, h, opts = {}) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = opts.rotation || 0;
  const wallMat = opts.wallMat || mat('stone');
  const timber = opts.timber !== false;
  g.add(box(w, h, d, wallMat, 0, h / 2, 0));
  // base plinth
  g.add(box(w + 0.4, 0.8, d + 0.4, mat('stoneDark'), 0, 0.4, 0));
  // timber frame
  if (timber) {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      g.add(box(0.32, h, 0.32, mat('woodBeam'), sx * (w / 2 - 0.2), h / 2, sz * (d / 2 - 0.2)));
    }
    g.add(box(w + 0.1, 0.26, 0.2, mat('woodBeam'), 0, h - 0.2, -d / 2 - 0.05));
    g.add(box(w + 0.1, 0.26, 0.2, mat('woodBeam'), 0, h - 0.2, d / 2 + 0.05));
  }
  // roof (gable)
  const roofH = Math.max(2, w * 0.3);
  const slope = Math.atan2(roofH, w / 2);
  for (const s of [-1, 1]) {
    const panel = box(Math.hypot(w / 2, roofH) + 1.2, 0.25, d + 1.6, mat('roof'), s * w / 4, h + roofH / 2, 0);
    panel.rotation.z = s * slope;
    g.add(panel);
  }
  g.add(box(0.3, 0.4, d + 1.7, mat('woodBeam'), 0, h + roofH, 0));
  // door
  const door = box(1.5, 2.4, 0.16, mat('woodDark'), 0, 1.2, d / 2 + 0.06);
  g.add(door);
  g.add(box(1.9, 0.18, 0.35, mat('stoneDark'), 0, 2.55, d / 2 + 0.1));
  // windows
  for (const sx of [-1, 1]) {
    const win = box(0.9, 1.1, 0.12, new THREE.MeshBasicMaterial({ color: 0xffb46a, transparent: true, opacity: 0.55 }), sx * w * 0.28, h * 0.55, d / 2 + 0.05);
    g.add(win);
    const frame = box(1.15, 1.35, 0.08, mat('woodBeam'), sx * w * 0.28, h * 0.55, d / 2 + 0.02);
    g.add(frame);
    const light = new THREE.PointLight(0xffa050, 3, 4, 2);
    light.position.set(sx * w * 0.28, h * 0.55, d / 2 + 0.7);
    g.add(light);
  }
  // corner banners
  if (opts.banners !== false) {
    addBanner(g, -w / 2 + 0.2, h - 0.4, d / 2 + 0.3, { w: 0.9, h: 2.4, rotation: 0.1 });
  }
  group.add(g);
  world.addBlocker(g);
  world.addObstacle(x, z, Math.max(w, d) * 0.62);
  return g;
}

function makeNpc({ robe = 0x2a2a33, hood = 0x1b1a20, accent = 0x9b7a3f, height = 1.7, staff = false, helm = false, cape = 0x3c1616 } = {}) {
  const g = new THREE.Group();
  const robeMat = new THREE.MeshStandardMaterial({ color: robe, roughness: 0.95 });
  const hoodMat = new THREE.MeshStandardMaterial({ color: hood, roughness: 0.98 });
  const beltMat = mat('leatherDark');
  g.add(cyl(0.2, 0.36, height * 0.62, 9, robeMat, 0, height * 0.31, 0));
  const torso = box(0.44, height * 0.28, 0.3, robeMat, 0, height * 0.7, 0);
  g.add(torso);
  g.add(cyl(0.24, 0.26, 0.09, 8, beltMat, 0, height * 0.56, 0));
  const head = sphere(0.17, new THREE.MeshStandardMaterial({ color: 0x8d715c, roughness: 0.9 }), 0, height * 0.9, 0.02, 8);
  g.add(head);
  if (helm) {
    const h = box(0.3, 0.28, 0.3, mat('metalDark'), 0, height * 0.92, 0);
    g.add(h);
    g.add(box(0.24, 0.03, 0.02, new THREE.MeshBasicMaterial({ color: 0x1a120c }), 0, height * 0.93, 0.16));
  } else {
    const hd = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.38, 8), hoodMat);
    hd.position.set(0, height * 0.94, 0);
    g.add(hd);
    const sh = box(0.5, 0.3, 0.36, hoodMat, 0, height * 0.84, -0.02);
    g.add(sh);
  }
  for (const s of [-1, 1]) {
    const arm = cyl(0.055, 0.07, height * 0.34, 6, robeMat, s * 0.27, height * 0.68, 0.02);
    arm.rotation.z = s * 0.16;
    g.add(arm);
  }
  if (staff) {
    const st = cyl(0.03, 0.04, 2.1, 6, mat('woodDark'), 0.36, 1.0, 0.1);
    g.add(st);
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.1, 0), emissiveMat(0x9a7aff, 2));
    crystal.position.set(0.36, 2.05, 0.1);
    g.add(crystal);
  }
  if (cape) {
    const c = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.1), new THREE.MeshStandardMaterial({ color: cape, side: THREE.DoubleSide, roughness: 1 }));
    c.position.set(0, height * 0.5, -0.24);
    g.add(c);
  }
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

function makeKnightStatue(scale = 1) {
  const g = new THREE.Group();
  const plate = mat('metalDark');
  const gold = mat('gold');
  g.add(box(0.5, 0.55, 0.34, plate, 0, 1.35, 0));
  g.add(box(0.4, 0.3, 0.3, plate, 0, 0.95, 0));
  const head = sphere(0.16, plate, 0, 1.78, 0, 8);
  g.add(head);
  g.add(cyl(0.16, 0.2, 0.2, 8, mat('steelDark'), 0, 1.6, 0));
  for (const s of [-1, 1]) {
    g.add(cyl(0.08, 0.1, 0.7, 6, plate, s * 0.35, 1.3, 0));
    g.add(cyl(0.09, 0.11, 0.7, 6, plate, s * 0.16, 0.45, 0));
    g.add(box(0.14, 0.1, 0.32, plate, s * 0.16, 0.12, 0.08));
  }
  const sword = box(0.1, 1.3, 0.05, mat('metal'), 0.36, 0.9, 0.25);
  sword.rotation.x = 0.2; g.add(sword);
  g.add(box(0.3, 0.05, 0.14, gold, 0.36, 1.55, 0.25));
  const shield = box(0.55, 0.7, 0.08, plate, -0.4, 1.25, 0.2);
  g.add(shield);
  g.scale.setScalar(scale);
  g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export class World {
  constructor(game, scene) {
    this.game = game;
    this.scene = scene;
    this.group = null;
    this.zoneId = 'hub';
    this.zone = null;
    this.enemies = [];
    this.projectiles = [];
    this.shockwaves = [];
    this.pickups = [];
    this.interactables = [];
    this.obstacles = [];
    this.blockers = [];
    this.npcs = [];
    this.loreSprites = [];
    this.heightFn = () => 0;
    this.player = null;
    this.rift = null;
    this.bossTriggered = false;
    this.boss = null;
    this.noGoWarned = 0;
    this.labels = [];
    this.rng = makeRng(1);
    this.elapsed = 0;
    this.markers = [];
    this.waterMat = null;
  }

  clear() {
    if (this.group) {
      this.scene.remove(this.group);
      this.group.traverse((o) => {
        if (o.geometry) o.geometry.dispose?.();
      });
    }
    this.group = null;
    this.enemies.length = 0;
    this.projectiles.length = 0;
    this.shockwaves.length = 0;
    this.pickups.length = 0;
    this.interactables.length = 0;
    this.obstacles.length = 0;
    this.blockers.length = 0;
    this.npcs.length = 0;
    this.labels.length = 0;
    this.rift = null;
    this.boss = null;
    this.bossTriggered = false;
    this.markers.length = 0;
    resetProps();
    this.game.fx.clear();
  }

  addObstacle(x, z, r) { this.obstacles.push({ x, z, r }); }
  addBlocker(obj) { this.blockers.push(obj); }
  addInteractable(def) { this.interactables.push(def); return def; }

  inBounds(x, z) {
    if (this.zoneId === 'hub') return Math.abs(x) < 34.5 && Math.abs(z) < 34.5;
    return Math.hypot(x, z) < 72;
  }

  getHeight(x, z) {
    return this.heightFn(x, z);
  }

  resolveCircle(pos, radius) {
    for (const o of this.obstacles) {
      const dx = pos.x - o.x, dz = pos.z - o.z;
      const d = Math.hypot(dx, dz);
      const min = radius + o.r;
      if (d < min && d > 0.0001) {
        const push = (min - d);
        pos.x += dx / d * push;
        pos.z += dz / d * push;
      }
    }
    if (this.zoneId === 'hub') {
      const lim = 33.2 - radius;
      pos.x = clamp(pos.x, -lim, lim);
      pos.z = clamp(pos.z, -lim, lim);
    } else {
      const r = Math.hypot(pos.x, pos.z);
      const lim = 71 - radius;
      if (r > lim) {
        pos.x = pos.x / r * lim;
        pos.z = pos.z / r * lim;
        if (this.noGoWarned <= 0) {
          this.noGoWarned = 4;
          this.game.ui.toast('The fog refuses you. Turn back.', '◈');
        }
      }
      this.noGoWarned -= 0.016;
    }
  }

  // =============================== HUB ===============================
  buildHub() {
    this.clear();
    this.zoneId = 'hub';
    this.zone = null;
    this.rng = makeRng(913);
    const rng = this.rng;
    this.heightFn = () => 0;
    const g = new THREE.Group();
    this.group = g;
    this.scene.add(g);

    // ---- ground
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 120, 1, 1), mat('cobble'));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    g.add(ground);
    // central circular plaza
    const plaza = new THREE.Mesh(new THREE.CircleGeometry(16, 48), mat('cobbleSmall'));
    plaza.rotation.x = -Math.PI / 2; plaza.position.y = 0.012; plaza.receiveShadow = true;
    g.add(plaza);
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.RingGeometry(15.2 + i * 0.18, 15.35 + i * 0.18, 64), mat('stoneDark'));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.022; g.add(ring);
    }

    // ---- outer walls
    const wallMat = mat('stoneBig');
    const wallH = 14;
    const segs = [
      { x: 0, z: -40, w: 86, d: 3 },
      { x: 0, z: 40, w: 86, d: 3 },
      { x: -40, z: 0, w: 3, d: 80 },
      { x: 40, z: 0, w: 3, d: 80 },
    ];
    for (const s of segs) {
      const wall = box(s.w, wallH, s.d, wallMat, s.x, wallH / 2, s.z);
      g.add(wall);
      this.addBlocker(wall);
      // crenellations
      const along = s.w > s.d ? 'x' : 'z';
      const len = Math.max(s.w, s.d);
      for (let i = -len / 2 + 2; i <= len / 2 - 2; i += 3.2) {
        const bx = along === 'x' ? i : s.x + (i % 3.2 === 0 ? 1 : -1) * 0;
        const bz = along === 'z' ? i : s.z;
        const m = box(1.4, 1.6, 1.4, wallMat, along === 'x' ? s.x + i : s.x, wallH + 0.7, along === 'z' ? s.z + i : s.z);
        g.add(m);
      }
      // wall torch points
      for (let i = -2; i <= 2; i++) {
        if (i === 0 && s.z < 0) continue;
        const tx = along === 'x' ? s.x + i * 13 : s.x + (s.x > 0 ? -2 : 2);
        const tz = along === 'z' ? s.z + i * 13 : s.z + (s.z < 0 ? 2 : -2);
        addTorch(g, tx, 6.2, tz, { intensity: i === 0 ? 16 : 10, distance: 10, scale: 1.1, light: i === 0 && (s.x === 40 || s.z === 40) });
      }
    }
    // towers
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const t = makeTower(sx * 40, sz * 40, 5.2, 19);
      g.add(t);
      this.addBlocker(t);
      this.addObstacle(sx * 40, sz * 40, 5.4);
    }
    // gatehouse towers
    for (const sx of [-1, 1]) {
      const t = makeTower(sx * 8, -39, 4.3, 17.5);
      g.add(t);
      this.addBlocker(t);
      this.addObstacle(sx * 8, -39, 4.5);
      addTorch(g, sx * 6.2, 5.4, -36.4, { intensity: 20, distance: 13, scale: 1.2, light: sx === 1 });
      addBanner(g, sx * 5.6, 10.5, -36.4, { w: 1.2, h: 3.4 });
    }
    // gate arch + doors
    const gateW = 10;
    g.add(box(gateW, 9.5, 0.7, mat('woodDark'), 0, 4.75, -37.6));
    for (let i = 0; i < 14; i++) g.add(box(0.18, 8.6, 0.2, mat('iron'), -gateW / 2 + 0.6 + i * (gateW - 1.2) / 13, 4.6, -37.2));
    for (let i = 0; i < 6; i++) g.add(box(gateW - 0.6, 0.18, 0.25, mat('iron'), 0, 1.2 + i * 1.4, -37.2));
    g.add(box(gateW + 2.5, 2.2, 1.6, mat('stoneDark'), 0, 10.6, -37.8));
    const gateGlow = addTorch(g, 0, 4.6, -35.8, { intensity: 12, distance: 10, scale: 1.3, bracket: false, light: false });
    // gate steps
    for (let i = 0; i < 3; i++) g.add(box(14 - i, 0.22, 1.4, mat('stoneDark'), 0, 0.11 + i * 0.22, -34.4 + i * 1.1));

    // ---- keep
    const keep = new THREE.Group();
    keep.position.set(0, 0, 28);
    keep.add(box(30, 17, 16, mat('stoneBig'), 0, 8.5, 0));
    keep.add(box(32, 1.4, 18, mat('stoneDark'), 0, 1, 0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tw = makeTower(sx * 14, sz * 8, 4.2, 23);
        keep.add(tw);
        this.addObstacle(sx * 14, 28 + sz * 8, 4.4);
      }
      // wings
      keep.add(box(9, 11, 12, mat('stone'), sx * 17, 5.5, 0));
      const roof = new THREE.Mesh(new THREE.ConeGeometry(6.4, 6, 4), mat('roof'));
      roof.position.set(sx * 17, 14, 0); roof.rotation.y = Math.PI / 4;
      keep.add(roof);
      // windows
      for (let i = 0; i < 3; i++) {
        keep.add(box(1.2, 2.2, 0.1, new THREE.MeshBasicMaterial({ color: 0xffb46a, transparent: true, opacity: 0.6 }), sx * 6, 6 + i * 3.2, 8.05));
        keep.add(box(1.7, 2.7, 0.12, mat('woodBeam'), sx * 6, 6 + i * 3.2, 8.02));
      }
    }
    // keep roof center
    const keepRoof = new THREE.Mesh(new THREE.ConeGeometry(12, 9, 4), mat('roof'));
    keepRoof.position.set(0, 21.5, 0); keepRoof.rotation.y = Math.PI / 4;
    keep.add(keepRoof);
    const spire = cyl(0.15, 0.5, 8, 6, mat('stoneDark'), 0, 29, 0);
    keep.add(spire);
    const banner = addBanner(keep, 0, 13, 8.4, { w: 2.2, h: 7.5 });
    const bigDoor = box(4.6, 6.4, 0.3, mat('woodDark'), 0, 3.2, 8.2); keep.add(bigDoor);
    keep.add(box(6, 0.6, 0.8, mat('stoneDark'), 0, 6.7, 8.3));
    addTorch(keep, -3.5, 5, 8.7, { intensity: 18, distance: 13, scale: 1.2 });
    addTorch(keep, 3.5, 5, 8.7, { intensity: 18, distance: 13, scale: 1.2, light: false });
    addBrazier(keep, 0, 0.3, 11, { intensity: 18, distance: 12, light: false });
    g.add(keep);
    this.addBlocker(keep);
    this.addObstacle(0, 28, 16);

    // ---- blacksmith
    const forge = new THREE.Group();
    forge.position.set(-19, 0, 8);
    forge.rotation.y = 0.5;
    // open-sided smithy
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      forge.add(box(0.35, 4.2, 0.35, mat('woodBeam'), sx * 4.5, 2.1, sz * 3.2));
    }
    forge.add(box(10, 0.35, 7, mat('woodBeam'), 0, 4.3, 0));
    for (const s of [-1, 1]) {
      const roofP = box(6.2, 0.25, 8, mat('roof'), s * 2.7, 5.4, 0);
      roofP.rotation.z = s * 0.5; forge.add(roofP);
    }
    forge.add(box(3.4, 1.4, 2.2, mat('stoneDark'), 0, 0.7, 0));
    const coals = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.2, 1.2), emissiveMat(0xff5a1e, 2.6));
    coals.position.set(0, 1.45, 0); forge.add(coals);
    addBrazier(forge, 0, 1.4, 0, { intensity: 30, distance: 12 });
    const chimney = box(1.6, 6.5, 1.6, mat('stoneDark'), 2.6, 3.2, -2.4); forge.add(chimney);
    addSmokeColumn(forge, 2.6, 7, -2.4, 0x5d5a56, 7, 0.5);
    // anvil
    forge.add(box(1.0, 0.25, 0.5, mat('iron'), -2.6, 1.05, 1.6));
    forge.add(box(0.35, 0.85, 0.35, mat('iron'), -2.6, 0.5, 1.6));
    forge.add(box(0.8, 0.2, 0.9, mat('woodDark'), -2.6, 0.1, 1.6));
    // weapon rack
    const rack = new THREE.Group(); rack.position.set(3.2, 0, 1.4);
    rack.add(box(0.1, 2.2, 0.1, mat('woodBeam'), 0, 1.1, 0));
    rack.add(box(2.4, 0.1, 0.1, mat('woodBeam'), 0, 2, 0));
    for (let i = 0; i < 3; i++) {
      const sw = box(0.07, 1.4 + i * 0.15, 0.03, mat('steel'), -0.8 + i * 0.8, 1.2, 0.12);
      rack.add(sw);
    }
    forge.add(rack);
    forge.add(box(1.2, 0.8, 0.8, mat('woodDark'), -3.6, 0.4, -2.2));
    g.add(forge);
    this.addBlocker(forge);
    this.addObstacle(-19, 8, 5.6);
    addPointLabel(g, 'THE FORGE', -19, 6.4, 8, 0.9);

    // ---- merchant stall
    const stall = new THREE.Group();
    stall.position.set(15, 0, 7);
    stall.rotation.y = -0.6;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) stall.add(box(0.18, 2.8, 0.18, mat('woodBeam'), sx * 3, 1.4, sz * 2));
    const canvasMat = new THREE.MeshStandardMaterial({ color: 0x6a2320, roughness: 0.95, side: THREE.DoubleSide });
    for (const s of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 3.4), canvasMat);
      p.position.set(0, 3.4, s * 0.05); p.rotation.x = s * 0.3; p.rotation.y = Math.PI / 2;
      stall.add(p);
    }
    stall.add(box(6, 0.3, 4, mat('woodHoriz'), 0, 1.1, 0));
    stall.add(box(5.4, 0.08, 3.4, new THREE.MeshStandardMaterial({ color: 0x7a1f1b, roughness: 1 }), 0, 1.28, 0));
    for (let i = 0; i < 5; i++) {
      stall.add(cyl(0.1, 0.12, 0.3, 6, i % 2 ? mat('brass') : mat('bone'), -2 + i * 0.9, 1.5, -0.6));
    }
    stall.add(makeBarrel(mat('woodDark'), -3.6, 0, 1.5));
    stall.add(makeBarrel(mat('woodDark'), -3.1, 0, 1.9));
    stall.add(makeCrate(mat('wood'), 0.8, 3.2, 0, -1.1, 0.3));
    makeLantern(stall).position.set(2.8, 2.4, 1.8);
    addTorch(stall, 0, 3.2, 2.2, { intensity: 12, distance: 9, scale: 0.9, bracket: false, light: false });
    g.add(stall);
    this.addBlocker(stall);
    this.addObstacle(15, 7, 4);
    addPointLabel(g, 'MARKET', 15, 6.2, 7, 0.8);

    // ---- chapel
    const chapel = new THREE.Group();
    chapel.position.set(21, 0, -14);
    chapel.rotation.y = -0.5;
    chapel.add(box(12, 10, 8, mat('stoneBig'), 0, 5, 0));
    chapel.add(box(12.6, 1, 8.6, mat('stoneDark'), 0, 0.5, 0));
    for (const s of [-1, 1]) {
      const roofP = box(7.4, 0.3, 9.4, mat('roof'), s * 3.1, 12.2, 0);
      roofP.rotation.z = s * 0.56; chapel.add(roofP);
    }
    const chapelSpire = new THREE.Group(); chapelSpire.position.set(0, 10, -5);
    chapelSpire.add(box(4, 11, 4, mat('stone'), 0, 5.5, 0));
    const sp = new THREE.Mesh(new THREE.ConeGeometry(3, 9, 4), mat('roof'));
    sp.position.y = 15.5; sp.rotation.y = Math.PI / 4; chapelSpire.add(sp);
    chapel.add(chapelSpire);
    // gothic windows
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 2; i++) {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 4.2), new THREE.MeshBasicMaterial({ color: i ? 0x9a6cff : 0x6b9ac9, transparent: true, opacity: 0.55 }));
        win.position.set(sx * 6.05, 6, -1.6 + i * 2.6); win.rotation.y = sx * Math.PI / 2;
        chapel.add(win);
        const frame = box(0.1, 5, 2, mat('stoneDark'), sx * 6.02, 6, -1.6 + i * 2.6);
        chapel.add(frame);
      }

    }
    const door = box(2.2, 4, 0.2, mat('woodDark'), 0, 2, 4.05); chapel.add(door);
    chapel.add(box(3, 0.4, 0.7, mat('stoneDark'), 0, 4.2, 4.1));
    addTorch(chapel, -1.8, 4.3, 4.5, { intensity: 14, distance: 10, scale: 1.0, light: false });
    addTorch(chapel, 1.8, 4.3, 4.5, { intensity: 14, distance: 10, scale: 1.0, light: false });
    g.add(chapel);
    this.addBlocker(chapel);
    this.addObstacle(21, -14, 8);
    addPointLabel(g, 'CHAPEL OF THE VIGIL', 21, 17, -14, 0.9);

    // ---- barracks
    const bar = new THREE.Group();
    bar.position.set(-21, 0, -14);
    bar.rotation.y = 0.5;
    bar.add(box(14, 8, 9, mat('stone'), 0, 4, 0));
    for (const s of [-1, 1]) {
      const roofP = box(8, 0.3, 10.4, mat('roof'), s * 3.6, 10, 0);
      roofP.rotation.z = s * 0.5; bar.add(roofP);
    }
    bar.add(box(2.4, 4.2, 0.2, mat('woodDark'), 0, 2.1, 4.6));
    addBanner(bar, -6.4, 7.2, 4.7, { w: 1.1, h: 3.2 });
    addTorch(bar, 2.4, 3.6, 4.8, { intensity: 10, distance: 8, scale: 0.9, light: false });
    // training dummies
    for (let i = 0; i < 3; i++) {
      const d = new THREE.Group();
      d.position.set(-9 + i * 2.4, 0, 7.5);
      d.add(cyl(0.07, 0.09, 2.0, 6, mat('woodDark'), 0, 1, 0));
      d.add(box(0.7, 1.0, 0.4, mat('wood'), 0, 1.4, 0));
      d.add(sphere(0.25, mat('clothCream'), 0, 2.1, 0, 8));
      d.add(box(1.6, 0.12, 0.12, mat('woodBeam'), 0, 1.6, 0));
      bar.add(d);
    }
    g.add(bar);
    this.addBlocker(bar);
    this.addObstacle(-21, -14, 8);

    // ---- central bonfire
    const fire = new THREE.Group();
    fire.position.set(0, 0, 2);
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU;
      const st = new THREE.DodecahedronGeometry(0.42 + rng() * 0.2, 0);
      const s = new THREE.Mesh(st, mat('stoneDark'));
      s.position.set(Math.cos(a) * 2.6, 0.2, Math.sin(a) * 2.6);
      s.scale.y = 0.6; s.castShadow = true; s.receiveShadow = true; fire.add(s);
    }
    for (let i = 0; i < 6; i++) {
      const log = cyl(0.14, 0.18, 2.2, 6, mat('woodDark'), 0, 0.3 + i * 0.06, 0);
      log.rotation.z = Math.PI / 2 - 0.2 + i * 0.1; log.rotation.y = i * 1.1; fire.add(log);
    }
    addBrazier(fire, 0, 0.1, 0, { intensity: 45, distance: 22 });
    // benches
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * TAU + 0.4;
      const bench = box(2.4, 0.18, 0.6, mat('wood'), Math.cos(a) * 5.6, 0.6, Math.sin(a) * 5.6);
      bench.rotation.y = -a + Math.PI / 2; g.add(bench);
      for (const s of [-1, 1]) g.add(box(0.18, 0.55, 0.5, mat('woodBeam'), Math.cos(a) * 5.6 + Math.cos(a + Math.PI / 2) * s, 0.28, Math.sin(a) * 5.6 + Math.sin(a + Math.PI / 2) * s));
    }
    g.add(fire);
    this.addObstacle(0, 2, 3.2);
    this.addInteractable({ id: 'fire', kind: 'bonfire', name: 'The Last Fire', pos: new THREE.Vector3(0, 0, 2), radius: 4.2, prompt: 'Rest at the Last Fire' });

    // ---- contract board + captain
    const board = new THREE.Group();
    board.position.set(4, 0, -27);
    board.rotation.y = -0.3;
    board.add(box(0.2, 2.6, 0.2, mat('woodBeam'), -1.4, 1.3, 0));
    board.add(box(0.2, 2.6, 0.2, mat('woodBeam'), 1.4, 1.3, 0));
    board.add(box(3.4, 2, 0.14, mat('woodDark'), 0, 2, 0));
    for (let i = 0; i < 4; i++) {
      const pap = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.95), new THREE.MeshStandardMaterial({ color: 0xd8c9a5, roughness: 1 }));
      pap.position.set(-1.1 + i * 0.72, 2 + (i % 2) * 0.15, 0.09);
      pap.rotation.z = (rng() - 0.5) * 0.12;
      board.add(pap);
    }
    addTorch(board, -2.2, 2.6, 0.6, { intensity: 9, distance: 7, scale: 0.8, light: false });
    g.add(board);
    this.addObstacle(4, -27, 2);
    addPointLabel(g, 'CONTRACTS', 4, 3.6, -27, 0.8);
    this.addInteractable({ id: 'board', kind: 'expedition', name: 'Contract Board', pos: new THREE.Vector3(4, 0, -27), radius: 3.2, prompt: 'Study the hunting contracts' });

    // gate interactable
    this.addInteractable({ id: 'gate', kind: 'expedition', name: 'Vigil Gate', pos: new THREE.Vector3(0, 0, -35.4), radius: 4.5, prompt: 'Open the Vigil Gate' });

    // ---- NPCs
    const npcDefs = [
      { id: 'orin', kind: 'smith', name: 'Orin the Smith', pos: [-15.6, 0, 6.2], robe: 0x3b3028, hood: 0x241c16, scale: 1.02, staff: false, prompt: 'Speak with Orin' },
      { id: 'lysa', kind: 'merchant', name: 'Lysa the Merchant', pos: [12.6, 0, 6.2], robe: 0x41302c, hood: 0x2a1f1e, scale: 0.98, prompt: 'Trade with Lysa' },
      { id: 'mirelle', kind: 'sister', name: 'Sister Mirelle', pos: [17.2, 0, -8.4], robe: 0x2a2c38, hood: 0x1b1c24, scale: 0.98, staff: true, prompt: 'Speak with Sister Mirelle' },
      { id: 'aldric', kind: 'captain', name: 'Captain Aldric', pos: [-1.5, 0, -27.4], robe: 0x2b2d35, hood: 0x171820, accent: 0xc9a35c, scale: 1.12, helm: false, cape: 0x4a1a18, prompt: 'Speak with Captain Aldric' },
    ];
    for (const n of npcDefs) {
      const npc = makeNpc({ robe: n.robe, hood: n.hood, scale: n.scale, staff: n.staff, cape: n.cape });
      npc.position.set(...n.pos);
      npc.rotation.y = Math.atan2(-n.pos[0], -n.pos[2]) + Math.PI;
      g.add(npc);
      const label = addPointLabel(g, n.name, n.pos[0], n.pos[1] + 2.5 * n.scale, n.pos[2], 0.8);
      label.material.opacity = 0.55;
      this.labels.push(label);
      this.addObstacle(n.pos[0], n.pos[2], 0.7);
      this.addInteractable({ id: n.id, kind: n.kind, name: n.name, pos: new THREE.Vector3(...n.pos), radius: 3.0, prompt: n.prompt });
    }
    // ambient figures
    const extras = [
      { name: 'Wren, Wall-Watcher', pos: [9, 0, -21], robe: 0x2c3130, hood: 0x1b201f },
      { name: 'Old Tam', pos: [-5.5, 0, 8.5], robe: 0x3a3328, hood: 0x251f18 },
      { name: 'Squire Hal', pos: [-16.5, 0, -7.2], robe: 0x32343c, hood: 0x1c1d23 },
    ];
    for (const e of extras) {
      const npc = makeNpc({ robe: e.robe, hood: e.hood, scale: 0.96, cape: null });
      npc.position.set(...e.pos);
      npc.rotation.y = Math.atan2(-e.pos[0], -e.pos[2]) + Math.PI;
      g.add(npc);
      this.addObstacle(e.pos[0], e.pos[2], 0.6);
      this.addInteractable({ id: e.name, kind: 'flavor', name: e.name, pos: new THREE.Vector3(...e.pos), radius: 2.6, prompt: 'Speak' });
    }
    // guard knights at gate
    for (const sx of [-1, 1]) {
      const k = makeKnightStatue(0.92);
      k.position.set(sx * 3.6, 0, -32.4);
      k.rotation.y = Math.PI;
      g.add(k);
      this.addObstacle(sx * 3.6, -32.4, 0.6);
    }

    // ---- set dressing
    const well = new THREE.Group();
    well.position.set(-8, 0, 16);
    well.add(cyl(1.5, 1.7, 1.2, 12, mat('stoneDark'), 0, 0.6, 0));
    well.add(cyl(1.25, 1.25, 0.1, 12, new THREE.MeshStandardMaterial({ color: 0x101a1c, roughness: 0.15, metalness: 0.6 }), 0, 1.1, 0));
    for (const s of [-1, 1]) well.add(box(0.18, 2.2, 0.18, mat('woodBeam'), s * 1.4, 1.8, 0));
    well.add(box(3.2, 0.2, 0.25, mat('woodBeam'), 0, 3, 0));
    g.add(well);
    this.addObstacle(-8, 16, 1.8);
    for (let i = 0; i < 4; i++) {
      g.add(makeBarrel(mat('wood'), 11 + i * 0.8, 0, 11 + (i % 2) * 0.7));
      g.add(makeCrate(mat('wood'), 0.8, 10.4, 0, 13, rng() * 0.6));
    }
    for (let i = 0; i < 5; i++) {
      const cart = new THREE.Group();
      cart.position.set(-24 + i * 2.2, 0, 23 - i * 1.4);
      const wheel = cyl(0.45, 0.45, 0.12, 10, mat('woodDark'), 0, 0.45, 0.8);
      wheel.rotation.x = Math.PI / 2; cart.add(wheel);
      const wheel2 = wheel.clone(); wheel2.position.z = -0.8; cart.add(wheel2);
      cart.add(box(1.6, 0.16, 2, mat('wood'), 0, 0.8, 0));
      const hay = new THREE.Mesh(new THREE.SphereGeometry(0.6, 7, 5), new THREE.MeshStandardMaterial({ color: 0x8f7b45, roughness: 1 }));
      hay.position.set(0, 1.2, 0); hay.scale.set(1.2, 0.7, 1.4); cart.add(hay);
      g.add(cart);
    }
    this.addObstacle(-21, 22, 3);
    // training ring
    const ring = runeCircle(6, 0xc9a35c, 0.25);
    ring.position.set(8, 0.03, 20); g.add(ring);
    // trees around inner walls
    for (let i = 0; i < 10; i++) {
      const a = rng() * TAU, r = 30 + rng() * 6;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (Math.abs(x) < 18 && z > 12) continue;
      const t = new THREE.Mesh(makePineGeo(rng, 7 + rng() * 4).trunk, mat('bark'));
      const f = new THREE.Mesh(makePineGeo(rng, 7).foliage, mat('pine'));
      t.position.set(x, 0, z); f.position.copy(t.position);
      g.add(t, f);
      this.addObstacle(x, z, 0.5);
    }
    addMotes(g, { count: 80, area: 60, height: 10, color: 0xffcf9a, size: 0.06, speed: 0.3, spin: 0.02, y: 1 });
    addFogPatches(g, rng, 4, 50, 0x9aa0a5);
    // ground textures patches
    for (let i = 0; i < 6; i++) {
      const patch = new THREE.Mesh(new THREE.CircleGeometry(2 + rng() * 4, 16), mat('groundMud'));
      patch.rotation.x = -Math.PI / 2; patch.position.set((rng() - .5) * 50, 0.015, (rng() - .5) * 50);
      patch.material = patch.material.clone(); patch.material.transparent = true; patch.material.opacity = 0.5;
      g.add(patch);
    }

    this.applyLighting('hub');
    // Stand south of the Last Fire so the opening view takes in the bonfire,
    // the contract board, and the torchlit gate rather than a blank wall.
    this.spawnPoint = new THREE.Vector3(0, 0, 12);
    this.spawnYaw = Math.PI;
  }

  // =============================== ZONES ===============================
  buildZone(zoneId) {
    this.clear();
    const zone = ZONES[zoneId];
    this.zoneId = zoneId;
    this.zone = zone;
    this.rng = makeRng(zoneId.split('').reduce((a, c) => a + c.charCodeAt(0), 7) * 31);
    const rng = this.rng;
    this.noGoWarned = 0;
    const g = new THREE.Group();
    this.group = g;
    this.scene.add(g);

    // terrain height
    const seedOff = rng() * 100;
    let amp = 1.6, freq = 0.028;
    if (zoneId === 'sept') { amp = 0.8; freq = 0.045; }
    if (zoneId === 'village') { amp = 1.2; freq = 0.035; }
    if (zoneId === 'throne') { amp = 0.9; freq = 0.05; }
    this.heightFn = (x, z) => {
      const r = Math.hypot(x, z);
      const edge = smoothstep((r - 20) / 46);
      return (fbm(x * freq + seedOff, z * freq + seedOff * 0.7) - 0.5) * amp * edge;
    };

    const size = 160, segs = 96;
    const groundGeo = new THREE.PlaneGeometry(size, size, segs, segs);
    groundGeo.rotateX(-Math.PI / 2);
    const pos = groundGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      pos.setY(i, this.heightFn(x, z));
    }
    groundGeo.computeVertexNormals();
    const groundMatName = { forest: 'groundForest', village: 'groundMud', sept: 'groundRuin', throne: 'groundRuin' }[zone.type] || 'groundForest';
    const ground = new THREE.Mesh(groundGeo, mat(groundMatName));
    ground.receiveShadow = true;
    g.add(ground);
    // ash / moss ground tone overlay via vertex colors? add patches
    this.game.applyZoneAtmosphere(zone);

    // rift & return point
    const rift = makeRift(0xc9a6ff, 1.15);
    rift.position.set(0, this.heightFn(0, 46), 46);
    g.add(rift);
    this.rift = rift;
    this.addInteractable({ id: 'rift', kind: 'rift', name: 'Rift Sigil', pos: new THREE.Vector3(0, 0, 46), radius: 3.8, prompt: 'Return to Greystone Keep' });
    // path marker slabs
    for (let i = 0; i < 7; i++) {
      const stone = box(1.5, 0.18, 1.2, mat('stoneDark'), (rng() - .5) * 3, this.heightFn(0, 38 - i * 4) + 0.06, 38 - i * 4);
      stone.rotation.y = rng() * 0.4; g.add(stone);
    }

    const avoid = [{ x: 0, z: 46, r: 8 }, { x: 0, z: 30, r: 6 }];
    const randomPoint = (minR = 8, maxR = 62) => {
      for (let k = 0; k < 40; k++) {
        const a = rng() * TAU, r = minR + rng() * (maxR - minR);
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (avoid.some(o => flatDist(x, z, o.x, o.z) < o.r)) continue;
        return [x, z];
      }
      return [rng() * 40 - 20, rng() * 40 - 20];
    };

    if (zone.type === 'forest') this._buildForest(g, rng, randomPoint, avoid);
    if (zone.type === 'village') this._buildVillage(g, rng, randomPoint, avoid);
    if (zone.type === 'ruins') this._buildRuins(g, rng, randomPoint, avoid);
    if (zone.type === 'throne') this._buildThrone(g, rng, randomPoint, avoid);

    this._buildBoundary(g, rng, zone);
    addMotes(g, {
      count: zone.type === 'throne' ? 260 : 180, area: 90, height: 16,
      color: zone.type === 'throne' ? 0xff9a8a : 0xb9c4cf, size: 0.07,
      speed: 0.35, spin: 0.015, y: 2,
    });
    addFogPatches(g, rng, 16, 95, zone.type === 'throne' ? 0xa77a86 : 0xa9b3b8);

    // enemies
    const spawn = zone.spawns || {};
    const level = zone.level;
    for (const [type, count] of Object.entries(spawn)) {
      if (type === 'lord') continue;
      for (let i = 0; i < count; i++) {
        const [x, z] = randomPoint(type === 'crawler' ? 18 : 12, 60);
        this.spawnEnemy(type, x, z, { level });
      }
    }
    // extra relic pickups to satisfy collect objectives
    const collectObj = (zone.objectives || []).find(o => o.type === 'collect');
    if (collectObj) {
      for (let i = 0; i < collectObj.count + 1; i++) {
        const [x, z] = randomPoint(18, 55);
        this.spawnPickup(new THREE.Vector3(x, this.heightFn(x, z) + 0.6, z), 'relic', 1, { big: true });
      }
    }
    // lore stone (if not yet found)
    const loreByZone = { ashenwood: 'fallen', hollowmere: 'abyss', sept: 'sept', throne: 'vharn' };
    const codexId = loreByZone[zoneId];
    if (codexId && !this.game.state.codex.includes(codexId)) {
      const [lx, lz] = randomPoint(20, 45);
      const [x, z] = this._findLoreSpot(zoneId, lx, lz);
      const stone = new THREE.Group();
      stone.position.set(x, this.heightFn(x, z), z);
      const col = box(1.4, 2.6, 0.7, mat('stoneDark'), 0, 1.3, 0);
      stone.add(col);
      const rune = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.8), new THREE.MeshBasicMaterial({ map: runeTexture(2), color: 0xc9a6ff, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      rune.position.set(0, 1.5, 0.37); stone.add(rune);
      const light = new THREE.PointLight(0x9a7aff, 5, 6, 2); light.position.y = 1.7; stone.add(light);
      g.add(stone);
      this.addObstacle(x, z, 0.9);
      this.addInteractable({ id: 'lore-' + zoneId, kind: 'lore', name: 'Weathered Stone', pos: new THREE.Vector3(x, 0, z), radius: 2.8, prompt: 'Read the weathered runes', codexId });
      addPointLabel(g, 'ANCIENT STONE', x, 3.6, z, 0.7);
    }

    this.applyLighting(zone.type);
    this.spawnPoint = new THREE.Vector3(6, this.heightFn(6, 42), 42);
    this.spawnYaw = Math.PI;
  }

  _findLoreSpot(zoneId, x, z) {
    if (zoneId === 'ashenwood') return [18, -18];
    if (zoneId === 'hollowmere') return [-20, 12];
    if (zoneId === 'sept') return [16, -8];
    return [0, -14];
  }

  _buildBoundary(g, rng, zone) {
    // ring of jagged stone / dead trees to imply an edge
    const rockGeo = makeRockGeo(rng);
    const rockMat = mat(zone.type === 'throne' ? 'obsidian' : 'stoneDark');
    const inst = new THREE.InstancedMesh(rockGeo, rockMat, 52);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    for (let i = 0; i < 52; i++) {
      const a = i / 52 * TAU + rng() * 0.08;
      const r = 72 + rng() * 8;
      const s = 2 + rng() * 6;
      q.setFromEuler(new THREE.Euler(rng() * 0.3, rng() * TAU, rng() * 0.3));
      m.compose(new THREE.Vector3(Math.cos(a) * r, this.heightFn(Math.cos(a) * r, Math.sin(a) * r) + s * 0.25, Math.sin(a) * r), q, new THREE.Vector3(s, s * (0.8 + rng() * 1.2), s));
      inst.setMatrixAt(i, m);
    }
    inst.castShadow = true; inst.receiveShadow = true;
    g.add(inst);
    // dark fog wall ring
    const fogMat = new THREE.MeshBasicMaterial({ color: 0x0c0d10, transparent: true, opacity: 0.35, side: THREE.BackSide, depthWrite: false });
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(88, 88, 40, 48, 1, true), fogMat);
    wall.position.y = 20;
    g.add(wall);
  }

  _buildForest(g, rng, randomPoint, avoid) {
    // path
    const pathMat = mat('groundMud');
    for (let i = 0; i < 12; i++) {
      const z = 42 - i * 5.6;
      const p = new THREE.Mesh(new THREE.PlaneGeometry(7 + rng() * 2, 6), pathMat);
      p.rotation.x = -Math.PI / 2;
      p.rotation.z = (rng() - .5) * 0.25;
      p.position.set((rng() - .5) * 3.2, this.heightFn(0, z) + 0.03, z);
      p.receiveShadow = true;
      g.add(p);
    }
    // trees
    this._addTrees(g, rng, 62, 12, 66, avoid, 'dead');
    this._addTrees(g, rng, 26, 20, 66, avoid, 'pine');
    this._addRocks(g, rng, 34, 10, 67, avoid);
    // chapel ruin at (0,-24)
    const chapel = new THREE.Group();
    chapel.position.set(0, this.heightFn(0, -24), -24);
    chapel.rotation.y = 0.12;
    const stone = mat('stoneDark');
    chapel.add(makeBrokenWall(stone, 18, 7, 1.1, rng));
    const back = makeBrokenWall(stone, 14, 5, 1.1, rng); back.position.set(0, 0, -9); chapel.add(back);
    const sideL = makeBrokenWall(stone, 9, 5, 1, rng); sideL.position.set(-9, 0, -4.5); sideL.rotation.y = Math.PI / 2; chapel.add(sideL);
    const sideR = makeBrokenWall(stone, 9, 4, 1, rng); sideR.position.set(9, 0, -4.5); sideR.rotation.y = Math.PI / 2; chapel.add(sideR);
    // gothic arch frame
    const arch = makeArch(stone, 5.5, 6.5, 1); arch.position.set(0, 0, 0.5); chapel.add(arch);
    const altar = box(3, 1.1, 1.6, mat('stone'), 0, 0.55, -7);
    chapel.add(altar);
    chapel.add(box(3.4, 0.18, 2, mat('stoneDark'), 0, 1.12, -7));
    for (let i = 0; i < 5; i++) {
      const c = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 4), emissiveMat(0xffc27a, 2));
      c.position.set(-1.8 + i * 0.9, 1.3, -7); chapel.add(c);
    }
    addCandles(chapel, 0, 1.1, -6.2, 5);
    const altarGlow = new THREE.PointLight(0xff9a5a, 8, 9, 2); altarGlow.position.set(0, 2, -6.5); chapel.add(altarGlow);
    // fallen bell
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 1.0, 1.4, 10, 1, true), mat('brass'));
    bell.position.set(-4, 1.2, -3); bell.rotation.z = 1.2; chapel.add(bell);
    g.add(chapel);
    this.addObstacle(0, -24, 9);
    addPointLabel(g, 'THE ASHEN CHAPEL', 0, 9, -24, 1.0);
    addTorch(chapel, -3, 3.6, 0.4, { intensity: 14, distance: 10, scale: 1, light: true });
    // graveyard
    for (let i = 0; i < 12; i++) {
      g.add(makeGrave(mat('stoneDark'), 15 + (rng() - .5) * 8, this.heightFn(15, -16), -16 + (rng() - .5) * 10, rng() * 0.4, rng));
    }
    g.add(makeFence(12, mat('woodDark'), rng).translateX(18).translateZ(-6).translateY(this.heightFn(18, -6)));
    this.addObstacle(18, -14, 5);
    // camp
    const camp = new THREE.Group();
    camp.position.set(28, this.heightFn(28, 26), 26);
    const tent = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.2, 4), new THREE.MeshStandardMaterial({ color: 0x4a3a2c, roughness: 1, side: THREE.DoubleSide }));
    tent.rotation.y = Math.PI / 4; tent.position.y = 1.4; camp.add(tent);
    for (let i = 0; i < 3; i++) camp.add(box(0.16, 1.6, 0.16, mat('woodDark'), Math.cos(i / 3 * TAU) * 1.8, 0.8, Math.sin(i / 3 * TAU) * 1.8));
    g.add(camp);
    addBrazier(g, 31, this.heightFn(31, 31), 31, { intensity: 18, distance: 12 });
    for (let i = 0; i < 4; i++) g.add(makeCrate(mat('wood'), 0.7, 26 + i * 0.9, this.heightFn(26, 22), 22, rng()));
    // corruption clusters
    for (const [x, z, s] of [[32, -8, 1.4], [-30, 28, 1.3], [-24, -32, 1.0], [36, 30, 0.9]]) {
      const c = corruptionCluster(x, this.heightFn(x, z), z, rng, s, x === 32);
      g.add(c);
      this.addObstacle(x, z, 1.2 + s);
    }
    // fallen log & stumps
    for (let i = 0; i < 5; i++) {
      const [x, z] = randomPoint(15, 45);
      const log = cyl(0.5, 0.7, 6, 7, mat('bark'), x, this.heightFn(x, z) + 0.5, z);
      log.rotation.z = Math.PI / 2; log.rotation.y = rng() * TAU; g.add(log);
      this.addObstacle(x, z, 2.6);
    }
    // relic near graveyard
    this.spawnPickup(new THREE.Vector3(20, this.heightFn(20, -8) + 0.7, -8), 'relic', 1, { big: true });
  }

  _buildVillage(g, rng, randomPoint, avoid) {
    // water plane central
    const water = new THREE.Mesh(new THREE.CircleGeometry(26, 36), mat('water'));
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, this.heightFn(0, 0) + 0.06, 2);
    g.add(water);
    this.waterMat = water.material;
    // boardwalks
    for (let i = 0; i < 5; i++) {
      const w = new THREE.Group();
      w.position.set(-14 + i * 7, this.heightFn(0, 0) + 0.16, 4 + (i % 2) * 6);
      w.rotation.y = i * 0.4;
      for (let k = 0; k < 4; k++) w.add(box(6, 0.12, 0.7, mat('wood'), 0, 0, -1.2 + k * 0.8));
      w.add(box(0.2, 0.4, 3.6, mat('woodBeam'), -2.8, -0.2, 0));
      w.add(box(0.2, 0.4, 3.6, mat('woodBeam'), 2.8, -0.2, 0));
      g.add(w);
    }
    // ruined houses
    const houses = [[-24, 10, 0.4], [-28, -8, -0.3], [24, 18, 0.8], [30, 2, -0.5], [-16, -26, 0.2], [16, -28, 0.7], [30, -20, 0.1], [-32, 26, 1.2]];
    for (const [x, z, rot] of houses) {
      const y = this.heightFn(x, z);
      const h = new THREE.Group(); h.position.set(x, y, z); h.rotation.y = rot;
      const w = 7 + rng() * 4, d = 6 + rng() * 3, ht = 5 + rng() * 2;
      h.add(box(w, ht, d, mat('stone'), 0, ht / 2, 0));
      // exposed timber
      for (const sx of [-1, 1]) h.add(box(0.25, ht, 0.25, mat('woodBeam'), sx * (w / 2 - 0.1), ht / 2, d / 2));
      // broken roof
      for (const s of [-1, 1]) {
        if (rng() < 0.4 && s === 1) continue;
        const roofP = box(Math.hypot(w / 2, 2) + 0.6, 0.22, d + 0.6, mat('roof'), s * w / 4, ht + 1, 0);
        roofP.rotation.z = s * 0.55 * (rng() < 0.3 ? 0.5 : 1); h.add(roofP);
      }
      // holes (dark planes on walls)
      h.add(box(1.6, 2, 0.1, mat('obsidian'), w * 0.18, ht * 0.5, d / 2 + 0.05));
      h.add(box(1.1, 1.5, 0.1, mat('woodDark'), -w * 0.25, 1.4, d / 2 + 0.06));
      // windows
      for (let i = 0; i < 2; i++) h.add(box(0.8, 1, 0.08, new THREE.MeshBasicMaterial({ color: 0x8a6aff, transparent: true, opacity: 0.25 }), -w * 0.2 + i * w * 0.35, ht * 0.65, d / 2 + 0.06));
      g.add(h);
      this.addObstacle(x, z, Math.max(w, d) * 0.5);
      this.addBlocker(h);
      // fence
      if (rng() < 0.6) {
        const f = makeFence(5, mat('woodDark'), rng);
        f.position.set(x + (rng() - .5) * 10, y, z + d / 2 + 2); f.rotation.y = rot; g.add(f);
      }
    }
    // abbey ruin (landmark) at south
    const abbey = new THREE.Group();
    abbey.position.set(-4, this.heightFn(-4, -36), -36);
    abbey.add(makeArch(mat('stoneDark'), 7, 9, 1.4));
    const tower = box(6, 14, 6, mat('stone'), -8, 7, 0); abbey.add(tower);
    const towerTop = new THREE.Mesh(new THREE.ConeGeometry(4.4, 5, 4), mat('roof')); towerTop.position.set(-8, 16.5, 0); towerTop.rotation.y = Math.PI / 4; abbey.add(towerTop);
    for (let i = 0; i < 4; i++) {
      const col = makeColumn(mat('stoneDark'), 6 + rng() * 3);
      col.position.set(7 + i * 2.2, 0, -2 - i * 2.5); col.rotation.z = (rng() - .5) * 0.2; abbey.add(col);
    }
    abbey.add(box(2.2, 4, 0.3, mat('woodDark'), 8, 2, 3));
    addTorch(abbey, 5, 4.4, 3.4, { intensity: 14, distance: 10, scale: 1, light: true });
    g.add(abbey);
    this.addObstacle(-4, -36, 5);
    addPointLabel(g, 'HOLLOWMERE ABBEY', -4, 14, -36, 1.0);
    // well & carts
    const well = new THREE.Group();
    well.position.set(14, 0, 12);
    well.add(cyl(1.2, 1.4, 1.0, 12, mat('stoneDark'), 0, 0.5, 0));
    well.add(cyl(1.0, 1.0, 0.12, 12, new THREE.MeshStandardMaterial({ color: 0x0d1416, roughness: 0.2 }), 0, 0.95, 0));
    g.add(well);
    this.addObstacle(14, 12, 1.4);
    for (let i = 0; i < 5; i++) {
      const [x, z] = randomPoint(16, 48);
      g.add(makeBarrel(mat('woodDark'), x, this.heightFn(x, z), z));
    }
    // reeds
    this._addReeds(g, rng, 60);
    // crows
    for (let i = 0; i < 6; i++) {
      const [x, z] = randomPoint(15, 40);
      g.add(makeCrow(x, this.heightFn(x, z) + 2.4 + rng(), z));
    }
    this._addTrees(g, rng, 24, 30, 64, avoid, 'dead');
    this._addRocks(g, rng, 20, 15, 65, avoid);
    for (const [x, z, s] of [[22, -10, 1.1], [-26, 34, 1.2]]) {
      g.add(corruptionCluster(x, this.heightFn(x, z), z, rng, s, x === 22));
      this.addObstacle(x, z, 1.4);
    }
    // relic pickups in houses
    this.spawnPickup(new THREE.Vector3(-24, this.heightFn(-24, 10) + 0.8, 10), 'relic', 1, { big: true });
    this.spawnPickup(new THREE.Vector3(24, this.heightFn(24, 18) + 0.8, 18), 'relic', 1, { big: true });
  }

  _buildRuins(g, rng, randomPoint, avoid) {
    // central platform
    const platform = new THREE.Group();
    platform.position.set(0, 0, -18);
    const stone = mat('stone');
    const dark = mat('stoneDark');
    platform.add(box(34, 1.2, 30, stone, 0, 0.6, 0));
    platform.add(box(36, 0.5, 32, dark, 0, 1.35, 0));
    // steps
    for (let i = 0; i < 4; i++) {
      platform.add(box(20 + i * 2, 0.5, 1.2, dark, 0, 0.25 + i * 0.25, 16 + (3 - i) * 1.2));
    }
    // columns in ring
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * TAU;
      const x = Math.cos(a) * 13, z = Math.sin(a) * 11;
      if (i % 4 === 0) {
        const arch = makeArch(stone, 5.5, 6, 1.2);
        arch.position.set(x, 1.5, z); arch.rotation.y = -a; platform.add(arch);
      } else {
        const col = makeColumn(stone, 6 + rng() * 2.5);
        col.position.set(x, 1.5, z);
        if (rng() < 0.3) col.rotation.z = (rng() - .5) * 0.35;
        platform.add(col);
      }
    }
    // altar
    platform.add(box(7, 1.6, 4, dark, 0, 1.55, -6));
    platform.add(box(8, 0.3, 5, stone, 0, 2.45, -6));
    const altarRune = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), new THREE.MeshBasicMaterial({ map: runeTexture(3), color: 0xc9a6ff, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false }));
    altarRune.rotation.x = -Math.PI / 2; altarRune.position.set(0, 1.42, -16); platform.add(altarRune);
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.7, 0), emissiveMat(0xc9a6ff, 2.5, { transparent: true, opacity: 0.9 }));
    core.position.set(0, 4.2, -6); platform.add(core);
    const coreLight = new THREE.PointLight(0xa17aff, 16, 18, 2); coreLight.position.set(0, 4, -6); platform.add(coreLight);
    // floating stones
    for (let i = 0; i < 8; i++) {
      const s = new THREE.Mesh(new THREE.DodecahedronGeometry(0.4 + rng() * 0.8, 0), dark);
      const a = i / 8 * TAU;
      s.position.set(Math.cos(a) * (5 + rng() * 6), 3 + rng() * 6, -18 + Math.sin(a) * (5 + rng() * 6));
      s.rotation.set(rng(), rng(), rng());
      platform.add(s);
    }
    addMotes(platform, { count: 90, area: 34, height: 8, color: 0xc9a6ff, size: 0.09, speed: 0.5, spin: 0.05, y: 2.5 });
    addTorch(platform, -15, 3, 12, { intensity: 18, distance: 12, scale: 1.2 });
    addTorch(platform, 15, 3, 12, { intensity: 18, distance: 12, scale: 1.2 });
    addBrazier(platform, 0, 1.8, 12, { intensity: 22, distance: 15 });
    g.add(platform);
    this.addObstacle(0, -18, 17);
    addPointLabel(g, 'THE BROKEN SEPT', 0, 16, -18, 1.1);
    // scattered ruins
    for (let i = 0; i < 10; i++) {
      const [x, z] = randomPoint(24, 62);
      const col = makeColumn(stone, 4 + rng() * 4);
      col.position.set(x, this.heightFn(x, z), z); col.rotation.z = (rng() - .5) * 0.5;
      g.add(col); this.addObstacle(x, z, 1.2);
      if (rng() < 0.5) {
        const arch = makeArch(stone, 4 + rng() * 3, 5, 1);
        arch.position.set(x + 5, this.heightFn(x, z), z + 3); arch.rotation.y = rng() * TAU;
        g.add(arch);
      }
    }
    // broken walls
    for (let i = 0; i < 7; i++) {
      const [x, z] = randomPoint(22, 60);
      const wall = makeBrokenWall(stone, 8 + rng() * 6, 4 + rng() * 3, 1, rng);
      wall.position.set(x, this.heightFn(x, z), z); wall.rotation.y = rng() * TAU; g.add(wall);
      this.addObstacle(x, z, 4);
    }
    // monoliths with runes
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU + 0.3;
      const x = Math.cos(a) * 42, z = Math.sin(a) * 42;
      const mono = box(2.4, 9 + rng() * 5, 2.4, dark, x, this.heightFn(x, z) + (9 + rng() * 5) / 2, z);
      mono.rotation.y = rng() * 0.4; g.add(mono);
      const rune = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 3), new THREE.MeshBasicMaterial({ map: runeTexture(i % 3), color: 0xc9a6ff, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
      rune.position.set(x, this.heightFn(x, z) + 4, z + 1.3); g.add(rune);
      this.addObstacle(x, z, 2);
    }
    this._addTrees(g, rng, 20, 30, 65, avoid, 'dead');
    this._addRocks(g, rng, 28, 12, 66, avoid);
    for (const [x, z] of [[18, 26], [-22, 20], [26, -38], [-26, -34]]) {
      g.add(corruptionCluster(x, this.heightFn(x, z), z, rng, 1.2, x === 18));
      this.addObstacle(x, z, 1.6);
    }
    this.spawnPickup(new THREE.Vector3(0, 3.6, -36), 'relic', 1, { big: true });
    this.spawnPickup(new THREE.Vector3(30, this.heightFn(30, 20) + 0.8, 20), 'relic', 1, { big: true });
  }

  _buildThrone(g, rng, randomPoint, avoid) {
    // arena ground obsidian patches
    for (let i = 0; i < 10; i++) {
      const p = new THREE.Mesh(new THREE.CircleGeometry(4 + rng() * 8, 12), mat('obsidian'));
      p.rotation.x = -Math.PI / 2;
      p.position.set((rng() - .5) * 100, this.heightFn(0, 0) + 0.02, (rng() - .5) * 100);
      g.add(p);
    }
    // rib arches
    for (let i = 0; i < 7; i++) {
      const side = i % 2 ? 1 : -1;
      const z = 30 - i * 11;
      const rib = new THREE.Group();
      rib.position.set(side * 30, this.heightFn(side * 30, z), z);
      for (let k = 0; k < 6; k++) {
        const seg = box(1.4, 1.2, 4.2, mat('boneDark'), 0, 8 + k * 1.5, 0);
        seg.rotation.z = -side * (0.55 + k * 0.12);
        seg.position.x = -side * k * 2.0;
        rib.add(seg);
      }
      rib.rotation.y = side * 0.2;
      g.add(rib);
    }
    // throne dais
    const dais = new THREE.Group();
    dais.position.set(0, 0, -34);
    for (let i = 0; i < 5; i++) dais.add(box(24 - i * 3, 0.8, 4, mat('obsidian'), 0, 0.4 + i * 0.8, 6 + i * 2));
    dais.add(box(18, 1.2, 14, mat('obsidian'), 0, 4.6, -2));
    // throne chair
    dais.add(box(8, 1, 6, mat('obsidian'), 0, 5.6, -5));
    dais.add(box(8, 10, 1.2, mat('obsidian'), 0, 10.5, -8));
    dais.add(box(1.2, 7, 6, mat('obsidian'), -4, 8.5, -5));
    dais.add(box(1.2, 7, 6, mat('obsidian'), 4, 8.5, -5));
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI - Math.PI * 0.0;
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.32, 3 + rng() * 3, 5), mat('bone'));
      horn.position.set(-4 + i, 15.5 + rng() * 1.5, -8.4);
      horn.rotation.z = (i - 4) * 0.13;
      dais.add(horn);
    }
    const crownGlow = new THREE.PointLight(0xff4a6a, 22, 30, 2); crownGlow.position.set(0, 12, -8); dais.add(crownGlow);
    const altar = new THREE.Mesh(new THREE.CircleGeometry(9, 36), new THREE.MeshBasicMaterial({ color: 0xc0446a, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending, depthWrite: false }));
    altar.rotation.x = -Math.PI / 2; altar.position.set(0, 4.3, -6); dais.add(altar);
    g.add(dais);
    this.addObstacle(0, -34, 12);
    addPointLabel(g, 'THE THRONE OF ASH', 0, 21, -34, 1.2);
    // jagged spires
    for (let i = 0; i < 14; i++) {
      const a = i / 14 * TAU + rng() * 0.1;
      const r = 44 + rng() * 20;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const h = 8 + rng() * 22;
      const spire = new THREE.Mesh(new THREE.ConeGeometry(1.2 + rng() * 2, h, 5), mat('obsidian'));
      spire.position.set(x, this.heightFn(x, z) + h / 2, z);
      spire.rotation.z = (rng() - .5) * 0.2;
      g.add(spire);
      this.addObstacle(x, z, 2.6);
    }
    // ash mounds
    for (let i = 0; i < 24; i++) {
      const [x, z] = randomPoint(15, 60);
      const mound = new THREE.Mesh(new THREE.SphereGeometry(1.5 + rng() * 3, 7, 5), mat('groundRuin'));
      mound.position.set(x, this.heightFn(x, z) - 0.3, z);
      mound.scale.y = 0.3; mound.receiveShadow = true; g.add(mound);
    }
    // dead trees
    this._addTrees(g, rng, 18, 34, 66, avoid, 'dead');
    for (const [x, z] of [[-22, 18], [24, 22], [18, -10], [-26, -6]]) {
      g.add(corruptionCluster(x, this.heightFn(x, z), z, rng, 1.5, x === -22));
      this.addObstacle(x, z, 1.8);
    }
    // boss spawn
    this.boss = this.spawnEnemy('lord', 0, -26, { level: 4, patrol: false });
    this.boss.root.rotation.y = 0;
    // initial crawlers
    for (let i = 0; i < 4; i++) {
      const [x, z] = randomPoint(20, 40);
      this.spawnEnemy('crawler', x, z, { level: 4 });
    }
    addBrazier(g, -12, 0, 40, { intensity: 22, distance: 14 });
    addBrazier(g, 12, 0, 40, { intensity: 22, distance: 14 });
    addMotes(g, { count: 120, area: 50, height: 12, color: 0xff7a6a, size: 0.09, speed: 0.8, spin: 0.03, y: 1 });
  }

  _buildThroneExtra() {}

  _addTrees(g, rng, count, minR, maxR, avoid, kind) {
    const variants = [];
    if (kind === 'pine') {
      for (let v = 0; v < 3; v++) variants.push(makePineGeo(rng, 8 + v * 2));
      const trunkMat = mat('bark'); const folMat = mat('pine');
      variants.forEach((v, vi) => {
        const trunks = new THREE.InstancedMesh(v.trunk, trunkMat, Math.ceil(count / 3));
        const fols = new THREE.InstancedMesh(v.foliage, folMat, Math.ceil(count / 3));
        let n = 0;
        const m = new THREE.Matrix4();
        for (let i = vi; i < count; i += 3) {
          let x, z, ok = false;
          for (let k = 0; k < 30 && !ok; k++) {
            const a = rng() * TAU, r = minR + rng() * (maxR - minR);
            x = Math.cos(a) * r; z = Math.sin(a) * r;
            ok = !avoid.some(o => flatDist(x, z, o.x, o.z) < o.r);
          }
          if (!ok) continue;
          const s = 0.7 + rng() * 0.8;
          m.compose(new THREE.Vector3(x, this.heightFn(x, z), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rng() * TAU, (rng() - .5) * 0.06)), new THREE.Vector3(s, s, s));
          trunks.setMatrixAt(n, m); fols.setMatrixAt(n, m);
          n++;
          this.addObstacle(x, z, 0.6 * s);
        }
        trunks.count = n; fols.count = n;
        trunks.castShadow = true; fols.castShadow = true; fols.receiveShadow = true;
        g.add(trunks, fols);
      });
    } else {
      for (let v = 0; v < 3; v++) variants.push(makeDeadTreeGeo(rng, 6 + v * 2.5));
      const barkMat = mat('barkDark');
      variants.forEach((geo, vi) => {
        const mesh = new THREE.InstancedMesh(geo, barkMat, Math.ceil(count / 3));
        let n = 0;
        const m = new THREE.Matrix4();
        for (let i = vi; i < count; i += 3) {
          let x, z, ok = false;
          for (let k = 0; k < 30 && !ok; k++) {
            const a = rng() * TAU, r = minR + rng() * (maxR - minR);
            x = Math.cos(a) * r; z = Math.sin(a) * r;
            ok = !avoid.some(o => flatDist(x, z, o.x, o.z) < o.r);
          }
          if (!ok) continue;
          const s = 0.8 + rng() * 0.9;
          m.compose(new THREE.Vector3(x, this.heightFn(x, z), z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, rng() * TAU, (rng() - .5) * 0.08)), new THREE.Vector3(s, s, s));
          mesh.setMatrixAt(n, m);
          n++;
          this.addObstacle(x, z, 0.45 * s);
        }
        mesh.count = n;
        mesh.castShadow = true; mesh.receiveShadow = true;
        g.add(mesh);
      });
    }
  }

  _addRocks(g, rng, count, minR, maxR, avoid) {
    const variants = [];
    for (let v = 0; v < 3; v++) variants.push(makeRockGeo(rng));
    const rockMat = mat('stoneDark');
    variants.forEach((geo, vi) => {
      const inst = new THREE.InstancedMesh(geo, rockMat, Math.ceil(count / 3));
      let n = 0;
      const m = new THREE.Matrix4();
      for (let i = vi; i < count; i += 3) {
        let x, z, ok = false;
        for (let k = 0; k < 25 && !ok; k++) {
          const a = rng() * TAU, r = minR + rng() * (maxR - minR);
          x = Math.cos(a) * r; z = Math.sin(a) * r;
          ok = !avoid.some(o => flatDist(x, z, o.x, o.z) < o.r);
        }
        if (!ok) continue;
        const s = 0.5 + rng() * 1.8;
        m.compose(new THREE.Vector3(x, this.heightFn(x, z) + s * 0.25, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rng() * 0.4, rng() * TAU, rng() * 0.4)), new THREE.Vector3(s, s * (0.5 + rng() * 0.7), s));
        inst.setMatrixAt(n, m);
        n++;
        if (s > 1.1) this.addObstacle(x, z, s * 0.65);
      }
      inst.count = n;
      inst.castShadow = true; inst.receiveShadow = true;
      g.add(inst);
    });
  }

  _addReeds(g, rng, count) {
    const geo = new THREE.ConeGeometry(0.05, 1.2, 4);
    geo.translate(0, 0.6, 0);
    const inst = new THREE.InstancedMesh(geo, mat('foliage'), count);
    const m = new THREE.Matrix4();
    for (let i = 0; i < count; i++) {
      const a = rng() * TAU, r = 12 + rng() * 18;
      const x = Math.cos(a) * r, z = Math.sin(a) * r + 2;
      m.compose(new THREE.Vector3(x, this.heightFn(x, z) + 0.05, z), new THREE.Quaternion().setFromEuler(new THREE.Euler((rng() - .5) * 0.2, rng() * TAU, (rng() - .5) * 0.2)), new THREE.Vector3(1, 0.7 + rng() * 0.8, 1));
      inst.setMatrixAt(i, m);
    }
    g.add(inst);
  }

  applyLighting(type) {
    const game = this.game;
    const presets = {
      hub: { hemi: 0x596070, ground: 0x342818, hemiInt: 0.92, sun: 0xa9c0e0, sunInt: 1.7, fog: 0.0055, sunPos: [-40, 55, 30] },
      forest: { hemi: 0x465464, ground: 0x201e17, hemiInt: 0.95, sun: 0x9fb8ca, sunInt: 1.35, fog: 0.0135, sunPos: [-35, 50, -40] },
      village: { hemi: 0x43505a, ground: 0x1c1e1f, hemiInt: 1.0, sun: 0x88a4b4, sunInt: 1.45, fog: 0.0125, sunPos: [-30, 45, -40] },
      ruins: { hemi: 0x4b4564, ground: 0x1e1a26, hemiInt: 0.95, sun: 0xbda4d6, sunInt: 1.3, fog: 0.012, sunPos: [35, 50, -30] },
      throne: { hemi: 0x5c3644, ground: 0x24161b, hemiInt: 0.98, sun: 0xd08a9a, sunInt: 1.35, fog: 0.014, sunPos: [0, 35, 30] },
    };
    const p = presets[type] || presets.hub;
    if (game.hemi) {
      game.hemi.color.set(p.hemi);
      game.hemi.groundColor.set(p.ground);
      game.hemi.intensity = p.hemiInt;
    }
    if (game.sun) {
      game.sun.color.set(p.sun);
      game.sun.intensity = p.sunInt;
      game.sun.position.set(...p.sunPos);
    }
    if (this.scene.fog) {
      this.scene.fog.density = p.fog;
      this.scene.fog.color.set(type === 'throne' ? '#2a171f' : type === 'ruins' ? '#1f1c26' : type === 'forest' ? '#20272a' : type === 'village' ? '#1a2225' : '#22252b');
    }
    game.applySkyFor(type);
  }

  // =============================== ENTITIES ===============================
  spawnEnemy(type, x, z, opts = {}) {
    const e = new Enemy(type, this, x, z, opts);
    this.enemies.push(e);
    return e;
  }

  removeEnemy(enemy) {
    const i = this.enemies.indexOf(enemy);
    if (i >= 0) this.enemies.splice(i, 1);
    this.scene.remove(enemy.root);
    enemy.root.traverse((o) => { if (o.geometry) o.geometry.dispose?.(); });
  }

  alertEnemies(pos, radius, source = null) {
    for (const e of this.enemies) {
      if (e === source || e.dead) continue;
      if (flatDist(pos.x, pos.z, e.position.x, e.position.z) < radius && e.state === 'idle') {
        e.state = 'chase';
        e.cooldown = rand(0.2, 1.2);
      }
    }
  }

  spawnProjectile(from, dir, { color = 0xb98cff, speed = 11, damage = 20, owner = null, radius = 0.4 } = {}) {
    const g = new THREE.Group();
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(radius * 0.6, 1), emissiveMat(color, 2.5));
    g.add(core);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture('rgba(255,255,255,1)'), color, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.setScalar(radius * 6);
    g.add(glow);
    g.position.copy(from);
    this.scene.add(g);
    this.projectiles.push({ obj: g, vel: dir.clone().multiplyScalar(speed), life: 4, damage, radius, owner, color });
  }

  spawnShockwave(pos, radius, damage, owner) {
    this.shockwaves.push({ pos: pos.clone(), radius, damage, owner, time: 0.42, hit: false, max: 0.42 });
  }

  spawnPickup(pos, type, count = 1, opts = {}) {
    const color = { shard: 0xb58cff, hide: 0xc58a5b, relic: 0x8fd1c3, ember: 0xff9b57, soul: 0xd8f0ff }[type] || 0xffffff;
    const g = new THREE.Group();
    g.position.copy(pos);
    const core = new THREE.Mesh(
      opts.big ? new THREE.OctahedronGeometry(0.32, 0) : new THREE.OctahedronGeometry(0.16, 0),
      emissiveMat(color, opts.big ? 3 : 2.2)
    );
    g.add(core);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: radialTexture('rgba(255,255,255,1)'), color, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.scale.setScalar(opts.big ? 2.6 : 1.2);
    g.add(glow);
    if (opts.big) {
      const ring = runeCircle(1.4, color, 0.5);
      ring.position.y = -pos.y + this.getHeight(pos.x, pos.z) + 0.05;
      g.add(ring);
      const light = new THREE.PointLight(color, 6, 7, 2);
      light.position.y = 0.5;
      g.add(light);
      addPointLabel(this.group, 'RELIC', pos.x, pos.y + 1.6, pos.z, 0.6);
    }
    this.scene.add(g);
    const drop = { obj: g, type, count, core, glow, big: !!opts.big, baseY: pos.y, t: 0, mode: 'idle', vel: null, settled: true, life: 0 };
    this.pickups.push(drop);
    return drop;
  }

  dropMaterial(pos, type, count = 1, { spread = 1.2 } = {}) {
    for (let i = 0; i < count; i++) {
      const a = rand(0, TAU), r = rand(0.2, spread);
      const p = new THREE.Vector3(pos.x + Math.cos(a) * r, pos.y + 0.8, pos.z + Math.sin(a) * r);
      const d = this.spawnPickup(p, type, 1, {});
      d.mode = 'drop';
      d.vel = new THREE.Vector3(Math.cos(a) * rand(1, 3), rand(3, 5), Math.sin(a) * rand(1, 3));
      d.settled = false;
    }
  }

  onEnemyKilled(enemy) {
    this.game.onEnemyKilled(enemy);
    if (!enemy.isBoss) {
      this.dropMaterial(enemy.position, enemy.def.material, randIntLocal(1, enemy.def.dropCount?.[1] || 2));
      if (Math.random() < 0.3) this.dropMaterial(enemy.position, 'ember', 1);
    } else {
      this.dropMaterial(enemy.position, 'soul', 3, {});
    }
    // alert nearby
    this.alertEnemies(enemy.position, 10);
  }

  update(dt, player) {
    this.player = player;
    this.elapsed += dt;
    updateProps(dt, this.elapsed, player?.position);
    for (const e of [...this.enemies]) e.update(dt);
    // projectiles
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      p.obj.position.addScaledVector(p.vel, dt);
      p.obj.rotation.x += dt * 6;
      p.obj.rotation.y += dt * 5;
      const hitPlayer = player && !player.dead && p.obj.position.distanceTo(player.position.clone().add(new THREE.Vector3(0, 1.0, 0))) < p.radius + 0.65;
      const ground = this.getHeight(p.obj.position.x, p.obj.position.z);
      if (hitPlayer) {
        player.takeDamage(p.damage, p.owner);
        this.game.fx.hit(p.obj.position, p.color, false);
      }
      if (p.life <= 0 || hitPlayer || p.obj.position.y < ground + 0.1 || !this.inBounds(p.obj.position.x, p.obj.position.z)) {
        if (!hitPlayer) this.game.fx.burst(p.obj.position, p.color, 8, 2.5, 0.2);
        this.scene.remove(p.obj);
        p.obj.traverse(o => { o.geometry?.dispose?.(); });
        this.projectiles.splice(i, 1);
      }
    }
    // shockwaves
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const s = this.shockwaves[i];
      s.time -= dt;
      if (s.time <= 0) {
        if (player && !player.dead && flatDist(s.pos.x, s.pos.z, player.position.x, player.position.z) < s.radius) {
          player.takeDamage(s.damage, s.owner);
        }
        this.shockwaves.splice(i, 1);
      }
    }
    // pickups
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      p.t += dt;
      if (!p.settled) {
        p.vel.y -= 14 * dt;
        p.obj.position.addScaledVector(p.vel, dt);
        const gy = this.getHeight(p.obj.position.x, p.obj.position.z) + 0.18;
        if (p.obj.position.y < gy) { p.obj.position.y = gy; p.settled = true; p.t = 0; }
      }
      p.obj.position.y = (p.settled ? p.obj.position.y : p.obj.position.y);
      p.core.rotation.y += dt * 2.2;
      p.core.rotation.x = Math.sin(p.t * 1.5) * 0.3;
      const bob = p.settled ? Math.sin(p.t * 2.4) * 0.12 : 0;
      p.core.position.y = bob;
      p.glow.position.y = bob;
      if (player && !player.dead) {
        const pp = p.obj.position;
        const d = flatDist(pp.x, pp.z, player.position.x, player.position.z);
        if (d < 3.6 && p.t > 0.35) {
          const dir = new THREE.Vector3(player.position.x - pp.x, player.position.y + 1.2 - pp.y, player.position.z - pp.z);
          const len = dir.length();
          dir.normalize();
          p.obj.position.addScaledVector(dir, Math.min(len, dt * 9));
          if (len < 0.9) {
            this.game.addMaterial(p.type, p.count);
            this.game.audio.pickup();
            this.game.fx.soul(pp, { shard: 0xb58cff, relic: 0x8fd1c3, ember: 0xff9b57, hide: 0xc58a5b, soul: 0xd8f0ff }[p.type] || 0xffffff);
            this.scene.remove(p.obj);
            this.pickups.splice(i, 1);
            continue;
          }
        }
      }
      if (p.big) {
        p.glow.material.opacity = 0.5 + Math.sin(this.elapsed * 2 + p.baseY) * 0.15;
      }
    }
    // rift animation
    if (this.rift) {
      const t = this.elapsed;
      this.rift.children.forEach((c, i) => {
        if (c.isMesh && c.geometry?.type === 'IcosahedronGeometry') { c.rotation.y = t * 0.8; c.rotation.x = t * 0.3; c.position.y = 1.4 + Math.sin(t * 1.3) * 0.15; }
      });
      const core = this.rift.userData.core;
      if (core) core.rotation.y += dt * 1.2;
      const ring = this.rift.userData.rune;
      if (ring?.userData.runePlane) ring.userData.runePlane.rotation.z += dt * 0.2;
      const beam = this.rift.userData.beam;
      if (beam) beam.material.opacity = 0.2 + Math.sin(t * 2) * 0.06;
    }
    // labels fade by distance
    for (const l of this.labels) {
      if (!l) continue;
      const d = player ? flatDist(l.position.x, l.position.z, player.position.x, player.position.z) : 0;
      l.material.opacity = clamp(1.2 - d / 26, 0, 0.8);
    }
    // boss trigger
    if (this.zoneId === 'throne' && this.boss && !this.bossTriggered && !this.boss.dead && player) {
      if (flatDist(player.position.x, player.position.z, this.boss.position.x, this.boss.position.z) < 26) {
        this.bossTriggered = true;
        this.boss.state = 'roar';
        this.boss.stateTime = 0;
        this.game.audio.roar(true);
        this.game.onBossIntro(this.boss);
      }
    }
    // pulse water
    if (this.waterMat) {
      this.waterMat.opacity = 0.82 + Math.sin(this.elapsed * 0.7) * 0.04;
    }
    // NPC idle
    for (const n of this.npcs) {}
  }
}

function randIntLocal(a, b) { return Math.floor(rand(a, b + 1)); }

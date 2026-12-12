import * as THREE from 'three';
import { radialTexture, smokeTexture } from './core/textures.js';
import { rand, TAU, clamp } from './core/utils.js';

const glowTex = radialTexture('rgba(255,255,255,1)', false);
const smokeTex = smokeTexture('120,110,140');

export class FX {
  constructor(scene, camera) {
    this.scene = scene;
    this.camera = camera;
    this.effects = [];
    this.trails = [];
    this.sprites = [];
  }

  _sprite(pos, size, color, opacity = 0.9, additive = true, tex = glowTex) {
    const m = new THREE.SpriteMaterial({ map: tex, color, transparent: true, opacity, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
    const s = new THREE.Sprite(m);
    s.position.copy(pos);
    s.scale.setScalar(size);
    this.scene.add(s);
    return s;
  }

  hit(pos, color = 0xffcf7a, heavy = false) {
    const n = heavy ? 14 : 8;
    for (let i = 0; i < n; i++) {
      const s = this._sprite(pos, rand(0.15, 0.35) * (heavy ? 1.5 : 1), color, 0.9);
      const v = new THREE.Vector3(rand(-1, 1), rand(-0.4, 1.1), rand(-1, 1)).normalize().multiplyScalar(rand(2, 6) * (heavy ? 1.5 : 1));
      this.effects.push({ obj: s, v, life: 0.35, max: 0.35, type: 'spark' });
    }
    const flash = this._sprite(pos, heavy ? 1.6 : 0.9, color, 0.8);
    this.effects.push({ obj: flash, life: 0.18, max: 0.18, type: 'flash' });
    const light = new THREE.PointLight(color, heavy ? 20 : 9, 6, 2);
    light.position.copy(pos);
    light.userData.base = heavy ? 20 : 9;
    this.scene.add(light);
    this.effects.push({ obj: light, light: true, life: 0.12, max: 0.12, type: 'light' });
  }

  slash(origin, yaw, range, color = 0xffe0a0, arc = 1.5, heavy = false, tilt = 0) {
    const r1 = range * 0.35, r2 = range * 1.05;
    const geo = new THREE.RingGeometry(r1, r2, 24, 1, 0, arc);
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(origin.x, origin.y + 1.1, origin.z);
    mesh.rotation.set(-Math.PI / 2 + tilt, 0, 0);
    const g = new THREE.Group();
    g.position.copy(mesh.position);
    g.rotation.y = yaw - arc / 2;
    mesh.position.set(0, 0, 0);
    // place flat but align forward
    mesh.rotation.set(-Math.PI / 2, 0, 0);
    g.add(mesh);
    g.rotation.x = tilt;
    this.scene.add(g);
    this.effects.push({ obj: g, mesh, life: heavy ? 0.32 : 0.22, max: heavy ? 0.32 : 0.22, type: 'slash', heavy, spin: (arc > 2 ? 1 : 0) });
  }

  ring(pos, color = 0xffcf7a, radius = 2, duration = 0.45, y = 0.06, opacity = 0.8) {
    const geo = new THREE.RingGeometry(radius * 0.82, radius, 48);
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(pos.x, y, pos.z);
    mesh.rotation.x = -Math.PI / 2;
    this.scene.add(mesh);
    this.effects.push({ obj: mesh, life: duration, max: duration, type: 'ring', radius });
  }

  shockwave(pos, color = 0xffc27a, maxRadius = 7) {
    this.ring(pos, color, maxRadius, 0.6, 0.1, 0.9);
    for (let i = 0; i < 16; i++) {
      const a = rand(0, TAU), d = rand(0.5, 3);
      const p = new THREE.Vector3(pos.x + Math.cos(a) * d, 0.2, pos.z + Math.sin(a) * d);
      const s = this._sprite(p, rand(0.4, 1.1), 0xd8c8b0, 0.3, false, smokeTex);
      this.effects.push({ obj: s, v: new THREE.Vector3(Math.cos(a) * rand(1, 3), rand(0.6, 2), Math.sin(a) * rand(1, 3)), life: 0.8, max: 0.8, type: 'smoke', grow: 2 });
    }
    const light = new THREE.PointLight(color, 30, 12, 2); light.position.set(pos.x, 1.2, pos.z); light.userData.base = 30; this.scene.add(light);
    this.effects.push({ obj: light, light: true, life: 0.35, max: 0.35, type: 'light' });
  }

  burst(pos, color = 0xb58cff, count = 20, power = 5, size = 0.4, tex = glowTex, upward = 0.8) {
    for (let i = 0; i < count; i++) {
      const s = this._sprite(pos, rand(size * 0.5, size), color, 0.9, true, tex);
      const v = new THREE.Vector3(rand(-1, 1), rand(-0.2, 1) * upward + 0.2, rand(-1, 1)).normalize().multiplyScalar(rand(power * 0.4, power));
      this.effects.push({ obj: s, v, life: rand(0.4, 1.0), max: 1, type: 'spark', gravity: 2 });
    }
  }

  death(pos, color = 0xb58cff, big = false) {
    this.burst(new THREE.Vector3(pos.x, pos.y + 0.8, pos.z), color, big ? 60 : 28, big ? 10 : 6, big ? 0.8 : 0.4, glowTex, 1.4);
    this.ring(pos, color, big ? 8 : 3.5, 0.9, 0.1, 0.8);
    this.burst(new THREE.Vector3(pos.x, pos.y + 1.2, pos.z), 0x2a1c33, big ? 24 : 12, big ? 5 : 3, big ? 2.2 : 1.2, smokeTex, 1);
    const light = new THREE.PointLight(color, big ? 50 : 18, big ? 25 : 10, 2);
    light.position.set(pos.x, pos.y + 1.5, pos.z); light.userData.base = big ? 50 : 18; this.scene.add(light);
    this.effects.push({ obj: light, light: true, life: big ? 1.2 : 0.5, max: big ? 1.2 : 0.5, type: 'light' });
  }

  heal(pos) {
    for (let i = 0; i < 16; i++) {
      const p = new THREE.Vector3(pos.x + rand(-0.4, 0.4), pos.y + rand(0, 1.6), pos.z + rand(-0.4, 0.4));
      const s = this._sprite(p, rand(0.1, 0.25), 0xd9f0b0, 0.9);
      this.effects.push({ obj: s, v: new THREE.Vector3(rand(-0.3, 0.3), rand(1, 2.4), rand(-0.3, 0.3)), life: 0.9, max: 0.9, type: 'spark' });
    }
    this.ring(pos, 0xbfe39a, 1.4, 0.6, 0.15, 0.5);
  }

  soul(pos, color = 0xc9a6ff) {
    const s = this._sprite(new THREE.Vector3(pos.x, pos.y + 0.6, pos.z), 0.8, color, 0.9);
    s.scale.set(0.5, 0.5, 0.5);
    this.scene.add(s);
    this.trails.push({ obj: s, target: null, life: 1.2, max: 1.2, type: 'soul', color });
  }

  beam(from, to, color = 0xc9a6ff) {
    const dir = new THREE.Vector3().subVectors(to, from);
    const len = dir.length();
    const geo = new THREE.CylinderGeometry(0.04, 0.04, len, 5, 1, true);
    const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false });
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.copy(from).add(dir.multiplyScalar(0.5));
    mesh.lookAt(to);
    mesh.rotateX(Math.PI / 2);
    this.scene.add(mesh);
    this.effects.push({ obj: mesh, life: 0.3, max: 0.3, type: 'beam' });
  }

  dustRing(pos, radius = 4) {
    for (let i = 0; i < 18; i++) {
      const a = rand(0, TAU);
      const p = new THREE.Vector3(pos.x + Math.cos(a) * radius * rand(0.3, 0.9), 0.15, pos.z + Math.sin(a) * radius * rand(0.3, 0.9));
      const s = this._sprite(p, rand(0.5, 1.2), 0xa69a86, 0.25, false, smokeTex);
      this.effects.push({ obj: s, v: new THREE.Vector3(Math.cos(a) * 1.5, rand(0.3, 1.2), Math.sin(a) * 1.5), life: 0.7, max: 0.7, type: 'smoke', grow: 1.5 });
    }
  }

  update(dt, playerPos) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.life -= dt;
      const t = clamp(e.life / e.max, 0, 1);
      if (e.life <= 0) {
        this.scene.remove(e.obj);
        if (e.obj.material) e.obj.material.dispose?.();
        if (e.obj.geometry) e.obj.geometry.dispose?.();
        e.obj.traverse?.((o) => { if (o.material) o.material.dispose?.(); if (o.geometry) o.geometry.dispose?.(); });
        this.effects.splice(i, 1);
        continue;
      }
      if (e.type === 'spark') {
        e.obj.position.addScaledVector(e.v, dt);
        e.v.y -= (e.gravity ?? 0) * dt;
        e.v.multiplyScalar(1 - dt * 1.4);
        e.obj.material.opacity = t * 0.9;
        e.obj.scale.multiplyScalar(1 + dt * 0.8);
      } else if (e.type === 'flash') {
        e.obj.material.opacity = t * 0.8;
        e.obj.scale.setScalar(1 + (1 - t) * 1.4);
      } else if (e.type === 'ring') {
        e.obj.scale.setScalar(0.4 + (1 - t) * 0.95);
        e.obj.material.opacity = t * 0.8;
      } else if (e.type === 'slash') {
        const p = 1 - t;
        e.obj.scale.setScalar(0.85 + p * 0.4);
        e.mesh.material.opacity = t * 0.75;
        if (e.spin) e.obj.rotation.y += dt * 9;
      } else if (e.type === 'smoke') {
        e.obj.position.addScaledVector(e.v, dt);
        e.v.multiplyScalar(1 - dt * 0.8);
        e.obj.material.opacity = t * 0.28;
        if (e.grow) e.obj.scale.multiplyScalar(1 + dt * e.grow);
      } else if (e.type === 'light') {
        e.obj.intensity = t * (e.obj.userData.base ?? 10);
      } else if (e.type === 'beam') {
        e.obj.material.opacity = t * 0.7;
      }
    }
    for (let i = this.trails.length - 1; i >= 0; i--) {
      const s = this.trails[i];
      s.life -= dt;
      if (playerPos) {
        const dir = new THREE.Vector3().subVectors(playerPos.clone().add(new THREE.Vector3(0, 1.2, 0)), s.obj.position);
        const d = dir.length();
        dir.normalize();
        s.obj.position.addScaledVector(dir, Math.min(d, dt * (4 + (1.2 - s.life) * 14)));
        s.obj.position.y += dt * 0.5;
        if (d < 1.2 || s.life <= 0) {
          this.scene.remove(s.obj);
          s.obj.material.dispose();
          this.trails.splice(i, 1);
        } else {
          s.obj.material.opacity = 0.9;
          s.obj.scale.setScalar(0.5 + Math.sin(s.life * 10) * 0.08);
        }
      }
    }
  }

  clear() {
    for (const e of [...this.effects, ...this.trails]) {
      this.scene.remove(e.obj);
    }
    this.effects.length = 0;
    this.trails.length = 0;
  }
}

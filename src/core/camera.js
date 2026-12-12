import * as THREE from 'three';
import { clamp, damp, dampAngle, rand } from './utils.js';

export class ThirdPersonCamera {
  constructor(camera, world) {
    this.camera = camera;
    this.world = world;
    this.yaw = 0;
    this.pitch = 0.18;
    this.distance = 5.2;
    this.targetDistance = 5.2;
    this.target = new THREE.Vector3(0, 1.5, 0);
    this.smoothTarget = new THREE.Vector3(0, 1.5, 0);
    this.lockTarget = null;
    this.shakeAmt = 0;
    this.shakeTime = 0;
    this.baseFov = 58;
    this.mode = 'follow';
    this.titleAngle = 0.6;
    this.transition = 0;
    this.raycaster = new THREE.Raycaster();
    this.raycaster.camera = camera;
    this.currentPos = new THREE.Vector3(8, 6, 8);
  }

  reset(playerPos, yaw = 0) {
    this.yaw = yaw;
    this.pitch = 0.18;
    this.smoothTarget.set(playerPos.x, playerPos.y + 1.5, playerPos.z);
    this.lockTarget = null;
  }

  shake(amount) {
    this.shakeAmt = Math.max(this.shakeAmt, amount);
    this.shakeTime = Math.max(this.shakeTime, 0.35);
  }

  update(dt, player, { allowLook = true } = {}) {
    const cam = this.camera;
    if (this.mode === 'title') {
      this.titleAngle += dt * 0.035;
      const r = 30;
      const x = Math.sin(this.titleAngle) * r;
      const z = Math.cos(this.titleAngle) * r;
      const y = 10 + Math.sin(this.titleAngle * 0.7) * 2.2;
      const target = new THREE.Vector3(0, 4.5, 0);
      cam.position.lerp(new THREE.Vector3(x, y, z + 8), 1 - Math.exp(-1.2 * dt));
      cam.lookAt(target);
      this._setFov(52, dt);
      return;
    }
    if (!player) return;
    const p = player.position;
    this.target.set(p.x, p.y + 1.42, p.z);
    this.smoothTarget.lerp(this.target, 1 - Math.exp(-14 * dt));

    if (this.lockTarget && (!this.lockTarget.alive || this.lockTarget.dead)) this.lockTarget = null;
    if (this.lockTarget) {
      const enemy = this.lockTarget;
      const desiredYaw = Math.atan2(enemy.position.x - p.x, enemy.position.z - p.z);
      this.yaw = dampAngle(this.yaw, desiredYaw, 4.5, dt);
      this.pitch = damp(this.pitch, 0.16, 2, dt);
    }

    this.distance = damp(this.distance, this.targetDistance, 8, dt);
    const fwd = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const right = new THREE.Vector3(-Math.cos(this.yaw), 0, Math.sin(this.yaw));
    const dist = this.distance;
    const h = dist * Math.sin(this.pitch);
    const behind = dist * Math.cos(this.pitch);
    const desired = this.smoothTarget.clone()
      .addScaledVector(fwd, -behind)
      .add(new THREE.Vector3(0, h + 0.25, 0));

    // collision
    let maxDistance = desired.distanceTo(this.smoothTarget);
    if (this.world?.blockers?.length) {
      const origin = this.smoothTarget.clone();
      const dir = desired.clone().sub(origin);
      const len = dir.length();
      dir.normalize();
      this.raycaster.set(origin, dir);
      this.raycaster.far = len;
      const hits = this.raycaster.intersectObjects(this.world.blockers, true);
      if (hits.length) {
        maxDistance = Math.min(maxDistance, Math.max(0.9, hits[0].distance - 0.35));
      }
    }
    // Keep the camera out of trees, rocks, and other tall obstacle cylinders.
    if (this.world?.obstacles?.length) {
      const ox = this.smoothTarget.x;
      const oz = this.smoothTarget.z;
      const vx = desired.x - ox;
      const vz = desired.z - oz;
      const flatLen = Math.hypot(vx, vz);
      if (flatLen > 0.001) {
        const dx = vx / flatLen;
        const dz = vz / flatLen;
        for (const o of this.world.obstacles) {
          const cx = ox - o.x;
          const cz = oz - o.z;
          const rr = o.r + 0.3;
          const b = 2 * (cx * dx + cz * dz);
          const c = cx * cx + cz * cz - rr * rr;
          if (c <= 0) continue;
          const disc = b * b - 4 * c;
          if (disc < 0) continue;
          const t = (-b - Math.sqrt(disc)) / 2;
          if (t > 0.5 && t < flatLen) {
            const allowed = Math.max(0.9, (t - 0.12) * (desired.distanceTo(this.smoothTarget) / flatLen));
            maxDistance = Math.min(maxDistance, allowed);
          }
        }
      }
    }
    const len = desired.distanceTo(this.smoothTarget);
    const distScale = clamp(maxDistance / Math.max(0.001, len), 0.08, 1);
    const finalPos = this.smoothTarget.clone().lerp(desired, distScale);
    const groundY = this.world?.getHeight ? this.world.getHeight(finalPos.x, finalPos.z) : 0;
    finalPos.y = Math.max(finalPos.y, groundY + 0.6);
    if (this.currentPos.lengthSq() === 0) this.currentPos.copy(finalPos);
    this.currentPos.lerp(finalPos, 1 - Math.exp(-18 * dt));
    cam.position.copy(this.currentPos);

    // shake
    if (this.shakeTime > 0) {
      this.shakeTime -= dt;
      const amt = this.shakeAmt * clamp(this.shakeTime / 0.35, 0, 1);
      cam.position.x += rand(-amt, amt);
      cam.position.y += rand(-amt, amt);
      cam.position.z += rand(-amt, amt);
      if (this.shakeTime <= 0) this.shakeAmt = 0;
    }
    const lookAt = this.smoothTarget.clone();
    if (this.lockTarget) {
      const e = this.lockTarget.chest;
      lookAt.lerp(e, 0.3);
    }
    cam.lookAt(lookAt);
    const sprintFov = player.sprinting ? 4 : 0;
    this._setFov(this.baseFov + sprintFov + (this.lockTarget ? -1 : 0), dt);
  }

  _setFov(v, dt) {
    if (Math.abs(this.camera.fov - v) < 0.01) return;
    this.camera.fov = damp(this.camera.fov, v, 4, dt);
    this.camera.updateProjectionMatrix();
  }

  onLook(dx, dy) {
    if (!dx && !dy) return;
    const sens = 0.0024;
    this.yaw -= dx * sens;
    this.pitch = clamp(this.pitch + dy * sens, -0.12, 0.85);
  }

  zoom(delta) {
    this.targetDistance = clamp(this.targetDistance + delta * 0.7, 2.4, 9.5);
  }
}

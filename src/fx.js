import * as THREE from 'three';
import { createGlowTexture, rand } from './textures.js';

/** Additive glow particle pool rendered as Points. */
export class ParticleSystem {
  constructor(scene, max = 520) {
    this.max = max;
    this.cursor = 0;
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.data = [];
    for (let i = 0; i < max; i++) {
      this.pos[i * 3 + 1] = -999;
      this.data.push({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, g: 0, drag: 0 });
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.24, map: createGlowTexture(64), vertexColors: true, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true, toneMapped: false
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
  }

  spawnBurst(x, y, z, color, count = 8, speed = 4, opts = {}) {
    const c = new THREE.Color(color);
    const { life = 0.45, lifeVar = 0.5, up = 0.5, gravity = 7, spread = 1, drag = 1.6, dir = null, bright = 1.4 } = opts;
    for (let k = 0; k < count; k++) {
      const i = this.cursor; this.cursor = (this.cursor + 1) % this.max;
      const d = this.data[i];
      const a = Math.random() * Math.PI * 2;
      const sp = speed * rand(0.35, 1);
      let vx = Math.cos(a) * sp * spread, vz = Math.sin(a) * sp * spread, vy = rand(-0.2, 1) * speed * up;
      if (dir) { vx = vx * 0.45 + dir.x * sp; vz = vz * 0.45 + dir.z * sp; vy += (dir.y || 0) * sp; }
      d.vx = vx; d.vy = vy; d.vz = vz; d.g = gravity; d.drag = drag;
      d.max = life * rand(1 - lifeVar * 0.5, 1 + lifeVar * 0.5); d.life = d.max;
      this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
      const b = bright * rand(0.7, 1.4);
      this.col[i * 3] = c.r * b; this.col[i * 3 + 1] = c.g * b; this.col[i * 3 + 2] = c.b * b;
    }
  }

  update(dt) {
    const pos = this.pos, data = this.data;
    let dirty = false;
    for (let i = 0; i < this.max; i++) {
      const d = data[i];
      if (d.life <= 0) { if (pos[i * 3 + 1] > -500) pos[i * 3 + 1] = -999; continue; }
      dirty = true;
      d.life -= dt;
      if (d.life <= 0) { pos[i * 3 + 1] = -999; continue; }
      const damp = Math.exp(-d.drag * dt);
      d.vx *= damp; d.vz *= damp; d.vy = d.vy * damp - d.g * dt;
      pos[i * 3] += d.vx * dt; pos[i * 3 + 1] += d.vy * dt; pos[i * 3 + 2] += d.vz * dt;
      if (pos[i * 3 + 1] < 0.03) { pos[i * 3 + 1] = 0.03; d.vy *= -0.3; d.vx *= 0.6; d.vz *= 0.6; }
      const k = Math.max(0, d.life / d.max);
      const fade = k * k;
      this.col[i * 3] *= (0.9 + 0.1 * fade); this.col[i * 3 + 1] *= (0.87 + 0.13 * fade); this.col[i * 3 + 2] *= (0.85 + 0.15 * fade);
    }
    if (dirty || this._wasDirty) {
      this.points.geometry.attributes.position.needsUpdate = true;
      this.points.geometry.attributes.color.needsUpdate = true;
    }
    this._wasDirty = dirty;
  }

  clear() {
    for (let i = 0; i < this.max; i++) { this.data[i].life = 0; this.pos[i * 3 + 1] = -999; }
    this.points.geometry.attributes.position.needsUpdate = true;
  }
}

/** Pooled additive beam meshes (tracers, rail shots, lightning arcs). */
export class TracerPool {
  constructor(scene, count = 40) {
    this.pool = [];
    const geo = new THREE.CylinderGeometry(0.5, 0.5, 1, 6, 1, true);
    geo.rotateX(Math.PI / 2); // length along +Z
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false; mesh.frustumCulled = false; mesh.renderOrder = 6;
      scene.add(mesh);
      this.pool.push({ mesh, mat, life: 0, max: 0.1, w: 0.05 });
    }
    this.cursor = 0;
  }

  fire(ax, ay, az, bx, by, bz, color = 0xffc070, width = 0.05, life = 0.085, opacity = 1.4) {
    const t = this.pool[this.cursor]; this.cursor = (this.cursor + 1) % this.pool.length;
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const len = Math.hypot(dx, dy, dz) || 0.01;
    t.mesh.position.set(ax + dx / 2, ay + dy / 2, az + dz / 2);
    t.mesh.lookAt(bx, by, bz);
    t.mesh.scale.set(width, width, len);
    t.mat.color.set(color).multiplyScalar(2.2);
    t.mat.opacity = opacity;
    t.mesh.visible = true;
    t.life = life; t.max = life; t.w = width; t.baseOpacity = opacity;
  }

  update(dt) {
    for (const t of this.pool) {
      if (t.life <= 0) continue;
      t.life -= dt;
      if (t.life <= 0) { t.mesh.visible = false; continue; }
      const k = t.life / t.max;
      t.mat.opacity = t.baseOpacity * k;
    }
  }
}

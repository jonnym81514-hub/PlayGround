import * as THREE from 'three';
import { WEAPONS } from './weapons.js';
import { makeBenchMats, buildBenchGun } from './benchModels.js';
import { createEnvTexture, createGlowTexture, rand, clamp, lerp } from './textures.js';
import { hdrMat } from './models.js';

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export class Workbench {
  constructor(canvas) {
    this.canvas = canvas;
    this.active = false;
    this.currentId = null;
    this.time = 0;
    this.orbitY = 0; this.orbitX = -0.03;
    this.dragY = 0; this.dragX = -0.03;
    this.dragging = false; this.dragStart = null;
    this.partAnims = [];
    this.boltAnims = [];
    this.flashes = [];
    this.celebrateT = 0;
    this.socketsVisible = false;
    this.particleData = [];

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer = renderer;
    const W = Math.max(1, canvas.parentElement?.clientWidth || 600);
    const H = Math.max(1, canvas.parentElement?.clientHeight || 420);
    renderer.setSize(W, H, false);

    const scene = new THREE.Scene();
    this.scene = scene;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envSrc = createEnvTexture('bench');
    this.envRT = pmrem.fromEquirectangular(envSrc);
    scene.environment = this.envRT.texture;
    scene.environmentIntensity = 0.85;
    envSrc.dispose(); pmrem.dispose();

    this.camera = new THREE.PerspectiveCamera(28, W / H, 0.1, 100);
    this.camera.position.set(0.6, 1.8, 11);

    // Lights
    scene.add(new THREE.HemisphereLight(0x9fc4df, 0x1a1511, 0.55));
    const key = new THREE.SpotLight(0xfff0dc, 950, 40, 0.62, 0.55, 1.4);
    key.position.set(-4.8, 5.6, 8.5); key.target.position.set(0, 0.2, 0);
    key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -0.0005; key.shadow.camera.near = 1; key.shadow.camera.far = 30;
    scene.add(key, key.target);
    const rimCyan = new THREE.SpotLight(0x55c9ff, 560, 30, 0.7, 0.7, 1.5);
    rimCyan.position.set(5.5, 1.8, 3.5); rimCyan.target.position.set(0, 0.2, 0); scene.add(rimCyan, rimCyan.target);
    const rimOrange = new THREE.SpotLight(0xff7b30, 420, 26, 0.8, 0.7, 1.5);
    rimOrange.position.set(-6.2, -2.2, 3.0); rimOrange.target.position.set(0, 0, 0); scene.add(rimOrange, rimOrange.target);
    const fill = new THREE.DirectionalLight(0x7d9bb5, 0.45); fill.position.set(2, 4, 8); scene.add(fill);
    const under = new THREE.PointLight(0x4fd8ff, 14, 9, 2); under.position.set(0, -1.3, 2.2); scene.add(under);
    this.lights = { key, rimCyan, rimOrange };

    // Materials and models
    this.mats = makeBenchMats();
    this.glowTex = createGlowTexture(96);
    this.models = {};
    this.gunRoot = new THREE.Group();
    scene.add(this.gunRoot);

    // ---- stage ----
    const stage = new THREE.Group(); scene.add(stage);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x12181c, metalness: 0.85, roughness: 0.38, envMapIntensity: 0.8 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(3.15, 3.32, 0.28, 72), baseMat);
    base.position.y = -1.55; base.receiveShadow = true; stage.add(base);
    const topRingMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff8a2a).multiplyScalar(1.7), toneMapped: false });
    const topRing = new THREE.Mesh(new THREE.TorusGeometry(2.98, 0.022, 8, 100), topRingMat);
    topRing.rotation.x = Math.PI / 2; topRing.position.y = -1.405; stage.add(topRing);
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.012, 6, 90), new THREE.MeshBasicMaterial({ color: 0x3b8ea8, transparent: true, opacity: 0.55 }));
    innerRing.rotation.x = Math.PI / 2; innerRing.position.y = -1.4; stage.add(innerRing);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.02, i % 4 === 0 ? 0.36 : 0.18), new THREE.MeshBasicMaterial({ color: i % 4 === 0 ? 0xff9a3c : 0x4d7888 }));
      tick.position.set(Math.cos(a) * 2.72, -1.4, Math.sin(a) * 2.72); tick.rotation.y = -a; stage.add(tick);
    }
    // blueprint grid + rings behind
    const grid = new THREE.GridHelper(30, 30, 0x3f7a8e, 0x1e3a46);
    grid.rotation.x = Math.PI / 2; grid.position.set(0, 0, -2.8);
    grid.material.transparent = true; grid.material.opacity = 0.22; grid.material.depthWrite = false; scene.add(grid);
    const bpGroup = new THREE.Group(); bpGroup.position.z = -2.75; scene.add(bpGroup);
    const bpMat = new THREE.MeshBasicMaterial({ color: 0x4b93aa, transparent: true, opacity: 0.35, depthWrite: false });
    const bp1 = new THREE.Mesh(new THREE.TorusGeometry(3.38, 0.012, 6, 110, Math.PI * 1.35), bpMat); bpGroup.add(bp1);
    const bp2 = new THREE.Mesh(new THREE.TorusGeometry(3.75, 0.01, 6, 110, Math.PI * 0.7), bpMat); bp2.rotation.z = 1.2; bpGroup.add(bp2);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      const m = new THREE.Mesh(new THREE.BoxGeometry(i % 3 === 0 ? 0.025 : 0.06, i % 3 === 0 ? 0.3 : 0.13, 0.01), bpMat);
      m.position.set(Math.cos(a) * 3.2, Math.sin(a) * 3.2, 0); m.rotation.z = a; bpGroup.add(m);
    }
    this.bpGroup = bpGroup;

    // shadow catcher behind gun
    const catchers = new THREE.Mesh(new THREE.PlaneGeometry(26, 16), new THREE.ShadowMaterial({ color: 0x000000, opacity: 0.38 }));
    catchers.position.set(0, 0, -2.4); catchers.receiveShadow = true; scene.add(catchers);

    // particle sparks
    const N = 140;
    this.sparkGeo = new THREE.BufferGeometry();
    this.sparkPos = new Float32Array(N * 3); this.sparkCol = new Float32Array(N * 3);
    this.sparkGeo.setAttribute('position', new THREE.BufferAttribute(this.sparkPos, 3));
    this.sparkGeo.setAttribute('color', new THREE.BufferAttribute(this.sparkCol, 3));
    this.sparks = new THREE.Points(this.sparkGeo, new THREE.PointsMaterial({ size: 0.075, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, map: this.glowTex }));
    this.sparks.frustumCulled = false; scene.add(this.sparks);
    for (let i = 0; i < N; i++) { this.sparkPos[i * 3 + 1] = -99; this.particleData.push({ life: 0, vx: 0, vy: 0, vz: 0, max: 1 }); }
    this.sparkCursor = 0;
    this.sparkFlash = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: 0xffc06a, blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false }));
    this.sparkFlash.position.set(0, 0, 0.5); scene.add(this.sparkFlash);

    // drag orbit
    canvas.addEventListener('pointerdown', (e) => {
      this.dragging = true; this.dragStart = { x: e.clientX, y: e.clientY, dy: this.dragY, dx: this.dragX };
      canvas.setPointerCapture?.(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!this.dragging || !this.dragStart) return;
      this.dragY = clamp(this.dragStart.dy + (e.clientX - this.dragStart.x) * 0.006, -1.1, 1.1);
      this.dragX = clamp(this.dragStart.dx + (e.clientY - this.dragStart.y) * 0.004, -0.45, 0.4);
    });
    const endDrag = () => { this.dragging = false; };
    canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('dblclick', () => { this.dragY = 0; this.dragX = -0.03; });
  }

  ensureModel(id) {
    if (this.models[id]) return this.models[id];
    const rec = buildBenchGun(id, this.mats);
    const root = rec.root;
    rec.rings = []; rec.bolts = [];
    rec.sockets.forEach((s, i) => {
      // socket marker (dashed-ish glowing target ring)
      const ring = new THREE.Group();
      ring.position.set(s.x, s.y, s.z + 0.015);
      const torus = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.016, 8, 28), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff8a2a).multiplyScalar(1.8), toneMapped: false, transparent: true, opacity: 0.95, depthTest: false }));
      const dot = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xffb56b).multiplyScalar(2.2), toneMapped: false, transparent: true, opacity: 0.95, depthTest: false }));
      dot.position.z = 0.002; ring.add(torus, dot); ring.renderOrder = 10; ring.visible = false;
      root.add(ring); rec.rings.push(ring);

      const bolt = new THREE.Group();
      const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.028, 24), this.mats.steel);
      washer.rotation.x = Math.PI / 2; washer.castShadow = true;
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.094, 0.085, 6), this.mats.steel);
      head.rotation.x = Math.PI / 2; head.position.z = 0.045; head.castShadow = true;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 6), this.mats.dark);
      cap.rotation.x = Math.PI / 2; cap.position.z = 0.092;
      const glint = new THREE.Mesh(new THREE.RingGeometry(0.095, 0.105, 6), new THREE.MeshBasicMaterial({ color: 0xffa24a, transparent: true, opacity: 0.65, side: THREE.DoubleSide }));
      glint.position.z = 0.005; glint.rotation.z = Math.PI / 6;
      bolt.add(washer, head, cap, glint);
      const finalPos = new THREE.Vector3(s.x, s.y, s.z + 0.035);
      bolt.position.copy(finalPos); bolt.visible = false;
      root.add(bolt); rec.bolts.push(bolt);
      rec.sockets[i].finalPos = finalPos;
    });
    // normalize glow references so they pulse
    rec.glows.forEach((g, i) => { g.userData.baseOpacity = g.material.opacity; });
    this.gunRoot.add(root); root.visible = false;
    this.models[id] = rec;
    return rec;
  }

  /** Sync the 3D model to game state. */
  prepare(id, state = null, preview = false) {
    const rec = this.ensureModel(id);
    if (this.currentId && this.models[this.currentId] && this.currentId !== id) this.models[this.currentId].root.visible = false;
    this.currentId = id; this.rec = rec; rec.root.visible = true;
    this.partAnims.length = 0; this.boltAnims.length = 0; this.celebrateT = 0;
    this.orbitY = 0; this.orbitX = -0.03; this.dragY = 0; this.dragX = -0.03;
    const def = WEAPONS[id];
    const complete = preview || !state || state.complete;
    rec.root.rotation.set(0, 0, 0); rec.root.position.set(0, 0, 0);
    def.parts.forEach((p, i) => {
      const grp = rec.parts[p.id].group;
      grp.position.set(0, 0, 0); grp.rotation.set(0, 0, 0);
      grp.visible = complete || (state.started && i < state.partIdx);
    });
    rec.bolts.forEach((b, i) => {
      const on = complete || (state && state.started && state.bolts && state.bolts[i]);
      b.visible = on; b.position.copy(rec.sockets[i].finalPos); b.rotation.set(0, 0, 0); b.scale.setScalar(1);
    });
    this.socketsVisible = !complete && !!state && state.started && state.partIdx >= def.parts.length;
    rec.rings.forEach((r, i) => { r.visible = this.socketsVisible && !rec.bolts[i].visible; });
    this.fitCamera();
  }

  fitCamera() {
    if (!this.rec) return;
    const rec = this.rec;
    const aspect = Math.max(0.4, this.camera.aspect);
    const halfW = Math.max(rec.halfW * 1.02, 3.35) + 0.18;
    const halfH = Math.max(rec.halfH * 1.12, 1.5) + 0.12;
    const vf = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const dist = Math.max(halfW / (vf * aspect), halfH / vf) + 0.7;
    const fx = rec.centerX * 0.5, fy = rec.centerY * 0.5;
    this.camera.position.set(fx + 0.5, fy + 1.35, dist);
    this.camera.lookAt(fx, fy - 0.02, 0);
    this.camera.updateProjectionMatrix();
  }

  startPartAnim(index) {
    const def = WEAPONS[this.currentId];
    const pid = def.parts[index].id;
    const part = this.rec.parts[pid];
    part.group.visible = true;
    part.group.position.copy(part.offset);
    part.group.rotation.set(0.2, 0.25, -0.28);
    this.partAnims.push({ index, group: part.group, offset: part.offset.clone(), t: 0, dur: 0.52, landed: false });
  }

  startBoltAnim(index) {
    const rec = this.rec; const s = rec.sockets[index];
    const bolt = rec.bolts[index];
    bolt.visible = true; bolt.scale.setScalar(1);
    this.boltAnims.push({ index, bolt, final: s.finalPos.clone(), from: new THREE.Vector3(s.x + rand(-0.5, 0.7), s.y - 2.4, s.z + 1.7), t: 0, dur: 0.46, spins: 2 + Math.floor(rand(0, 2)), landed: false });
    this.sparkBurst(new THREE.Vector3(s.x, s.y, s.z + 0.1), 0xffa24a, 10, 1.4);
  }

  hideSocket(index) {
    if (this.rec && this.rec.rings[index]) this.rec.rings[index].visible = false;
  }

  sparkBurst(pos, color, count = 24, power = 2) {
    const c = new THREE.Color(color);
    for (let k = 0; k < count; k++) {
      const i = this.sparkCursor; this.sparkCursor = (this.sparkCursor + 1) % this.particleData.length;
      const d = this.particleData[i];
      d.max = rand(0.32, 0.8); d.life = d.max;
      const a = rand(Math.PI * 2), sp = rand(0.5, 1) * power;
      d.vx = Math.cos(a) * sp; d.vy = Math.sin(a) * sp * 0.8 + rand(0, 0.8); d.vz = rand(0.4, 1.6) * power;
      this.sparkPos[i * 3] = pos.x; this.sparkPos[i * 3 + 1] = pos.y; this.sparkPos[i * 3 + 2] = pos.z;
      const b = rand(0.7, 1.4);
      this.sparkCol[i * 3] = c.r * b; this.sparkCol[i * 3 + 1] = c.g * b; this.sparkCol[i * 3 + 2] = c.b * b;
    }
  }

  celebrate() {
    this.celebrateT = 0.0001;
    this.sparkBurst(new THREE.Vector3(0.2, 0.2, 0.4), 0xffb04a, 46, 2.8);
    this.sparkBurst(new THREE.Vector3(-0.9, 0.1, 0.4), 0x62e2ff, 26, 2.2);
    this.flashes.push({ sprite: this.sparkFlash, t: 0, dur: 0.6, base: 1.0, pos: new THREE.Vector3(0.2, 0.2, 0.4) });
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const w = Math.floor(parent.clientWidth), h = Math.floor(parent.clientHeight);
    if (w < 2 || h < 2) return;
    if (w === this.lastW && h === this.lastH) return;
    this.lastW = w; this.lastH = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.fitCamera();
  }

  update(dt) {
    if (!this.active) return;
    dt = Math.min(dt, 0.05);
    this.time += dt;
    this.resize();
    const rec = this.rec;
    if (!rec) return;
    const root = this.gunRoot;

    // idle sway / user orbit / celebration spin
    const sway = Math.sin(this.time * 0.55) * 0.09;
    this.orbitY += (this.dragY - this.orbitY) * Math.min(1, dt * 9);
    this.orbitX += (this.dragX - this.orbitX) * Math.min(1, dt * 9);
    let spin = 0;
    if (this.celebrateT > 0) {
      this.celebrateT += dt;
      const p = clamp(this.celebrateT / 1.25, 0, 1);
      spin = easeInOut(p) * Math.PI * 2;
      if (p >= 1) this.celebrateT = 0;
    }
    root.rotation.y = sway + this.orbitY + spin;
    root.rotation.x = this.orbitX + Math.sin(this.time * 0.8) * 0.012;
    root.position.y = Math.sin(this.time * 1.15) * 0.028;

    // part fly-ins
    for (let i = this.partAnims.length - 1; i >= 0; i--) {
      const a = this.partAnims[i];
      a.t += dt;
      const p = clamp(a.t / a.dur, 0, 1), e = easeOutCubic(p);
      a.group.position.copy(a.offset).multiplyScalar(1 - e);
      a.group.rotation.set(0.2 * (1 - e), 0.25 * (1 - e), -0.28 * (1 - e));
      if (!a.landed && p > 0.84) {
        a.landed = true;
        this.sparkBurst(new THREE.Vector3(rand(-0.7, 0.7), rand(-0.1, 0.35), 0.42), 0xffb066, 14, 1.6);
      }
      if (p >= 1) { a.group.position.set(0, 0, 0); a.group.rotation.set(0, 0, 0); this.partAnims.splice(i, 1); }
    }

    // bolt installs
    for (let i = this.boltAnims.length - 1; i >= 0; i--) {
      const a = this.boltAnims[i];
      a.t += dt;
      const p = clamp(a.t / a.dur, 0, 1);
      const fly = easeOutCubic(clamp(p / 0.72, 0, 1));
      a.bolt.position.lerpVectors(a.from, a.final, fly);
      // arc upward a little
      a.bolt.position.z += Math.sin(fly * Math.PI) * 0.55;
      const spinP = clamp((p - 0.35) / 0.65, 0, 1);
      a.bolt.rotation.z = (1 - easeOutCubic(spinP)) * Math.PI * 2 * a.spins + (1 - fly) * 2.0;
      const sc = 1 + Math.sin(clamp((p - 0.8) / 0.2, 0, 1) * Math.PI) * 0.1;
      a.bolt.scale.setScalar(sc);
      if (!a.landed && p > 0.86) {
        a.landed = true;
        this.sparkBurst(a.final, 0xffb04a, 26, 2.3);
        this.flashes.push({ sprite: this.sparkFlash, t: 0, dur: 0.32, base: 0.85, pos: a.final.clone().add(new THREE.Vector3(0, 0, 0.12)) });
      }
      if (p >= 1) { a.bolt.position.copy(a.final); a.bolt.rotation.z = 0; a.bolt.scale.setScalar(1); this.boltAnims.splice(i, 1); }
    }

    // socket rings
    rec.rings.forEach((ring, i) => {
      const on = this.socketsVisible && !rec.bolts[i].visible;
      ring.visible = on;
      if (on) {
        const s = 1 + Math.sin(this.time * 5 + i * 1.3) * 0.18;
        ring.scale.setScalar(s);
        ring.rotation.z = Math.sin(this.time * 1.8 + i) * 0.22;
      }
    });

    // glow sprites
    rec.glows.forEach((g, i) => {
      g.material.opacity = (g.userData.baseOpacity ?? 0.4) * (0.82 + Math.sin(this.time * 3.1 + i * 1.7) * 0.18);
    });

    // particles
    const pos = this.sparkPos;
    for (let i = 0; i < this.particleData.length; i++) {
      const d = this.particleData[i];
      if (d.life <= 0) { if (pos[i * 3 + 1] > -50) pos[i * 3 + 1] = -99; continue; }
      d.life -= dt;
      d.vy -= 5.2 * dt;
      pos[i * 3] += d.vx * dt; pos[i * 3 + 1] += d.vy * dt; pos[i * 3 + 2] += d.vz * dt;
      const k = d.life / d.max;
      this.sparkCol[i * 3] *= (0.96 + 0.04); // keep hue, fade via life only
      if (d.life <= 0) pos[i * 3 + 1] = -99;
      else { const s = 0.35 + k * 0.75; this.sparkCol[i * 3] = Math.min(2, this.sparkCol[i * 3] * (0.985 + k * 0.01)); this.sparkCol[i * 3 + 1] *= 0.99; this.sparkCol[i * 3 + 2] *= 0.99; }
    }
    this.sparkGeo.attributes.position.needsUpdate = true;
    this.sparkGeo.attributes.color.needsUpdate = true;

    // flashes (one shared flash sprite; use last active)
    this.sparkFlash.material.opacity = 0;
    for (let i = this.flashes.length - 1; i >= 0; i--) {
      const f = this.flashes[i]; f.t += dt;
      const p = f.t / f.dur;
      if (p >= 1) { this.flashes.splice(i, 1); continue; }
      if (i === this.flashes.length - 1 || f.sprite === this.sparkFlash) {
        this.sparkFlash.position.copy(f.pos);
        this.sparkFlash.material.opacity = Math.max(this.sparkFlash.material.opacity, (1 - p) * f.base);
        const sc = 0.6 + p * 2.6; this.sparkFlash.scale.set(sc, sc, 1);
      }
    }

    this.bpGroup.rotation.z = this.time * 0.035;

    // subtle light shimmer
    this.lights.rimCyan.intensity = 560 + Math.sin(this.time * 2.2) * 40;
    this.renderer.render(this.scene, this.camera);
  }
}

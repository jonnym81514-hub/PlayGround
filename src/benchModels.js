import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { WEAPONS } from './weapons.js';
import { createMetalTexture, createBumpTexture, createGlowTexture, rand } from './textures.js';
import { hdrMat } from './models.js';

export function makeBenchMats() {
  const bump = createBumpTexture(256); bump.repeat.set(2, 2);
  const tex = (base, opts) => createMetalTexture(base, opts);
  const std = (o) => new THREE.MeshStandardMaterial(o);
  return {
    body: std({ map: tex('#46525b', { chips: '#805634', dark: '#0c0f11' }), bumpMap: bump, bumpScale: 0.04, metalness: 0.9, roughness: 0.33 }),
    bodyDark: std({ map: tex('#232a2f', { chips: '#5b4531', dark: '#060708' }), bumpMap: bump, bumpScale: 0.04, metalness: 0.86, roughness: 0.42 }),
    orange: std({ map: tex('#cc6423', { chips: '#6a3b1e', dark: '#1a1a18' }), bumpMap: bump, bumpScale: 0.035, metalness: 0.58, roughness: 0.43 }),
    yellow: std({ map: tex('#d3a127', { chips: '#584521', dark: '#191814' }), bumpMap: bump, bumpScale: 0.03, metalness: 0.52, roughness: 0.48 }),
    steel: std({ map: tex('#8a959a', { chips: '#5d4c3d', dark: '#1b1e20', scratch: 0.5 }), bumpMap: bump, bumpScale: 0.025, metalness: 0.97, roughness: 0.24 }),
    chrome: std({ color: 0xc8d0d2, metalness: 1.0, roughness: 0.13 }),
    dark: std({ color: 0x0d1012, metalness: 0.72, roughness: 0.5 }),
    polymer: std({ color: 0x16191b, metalness: 0.12, roughness: 0.72 }),
    rubber: std({ color: 0x0a0b0c, metalness: 0.04, roughness: 0.94 }),
    copper: std({ color: 0xb96b35, metalness: 0.96, roughness: 0.27 }),
    brass: std({ color: 0xc59d45, metalness: 0.95, roughness: 0.26 }),
    glowCyan: hdrMat(0x55e2ff, 2.1),
    glowOrange: hdrMat(0xff8226, 2.0),
    glowWhite: hdrMat(0xd8f6ff, 2.3),
    glowRed: hdrMat(0xff3e1a, 2.0),
    glowGreen: hdrMat(0x8dff3a, 1.9),
    glass: new THREE.MeshStandardMaterial({ color: 0x1b3d4a, metalness: 0.6, roughness: 0.08, transparent: true, opacity: 0.65 })
  };
}

let BM = null;

function mesh(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true;
  parent.add(m); return m;
}
function B(parent, mat, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) {
  return mesh(parent, new THREE.BoxGeometry(w, h, d), mat, x, y, z, rx, ry, rz);
}
function R(parent, mat, w, h, d, r, x, y, z, rx = 0, ry = 0, rz = 0) {
  return mesh(parent, new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.05, h / 2.05, d / 2.05)), mat, x, y, z, rx, ry, rz);
}
function CylX(parent, mat, r, len, x, y, z, seg = 24, r2 = r) {
  const geo = new THREE.CylinderGeometry(r2, r, len, seg);
  return mesh(parent, geo, mat, x, y, z, 0, 0, Math.PI / 2);
}
function CylZ(parent, mat, r, len, x, y, z, seg = 28, r2 = r) {
  const geo = new THREE.CylinderGeometry(r2, r, len, seg);
  return mesh(parent, geo, mat, x, y, z, Math.PI / 2, 0, 0);
}
function RingX(parent, mat, r, tube, x, y, z, seg = 10, tub = 28) {
  const m = mesh(parent, new THREE.TorusGeometry(r, tube, seg, tub), mat, x, y, z, 0, Math.PI / 2, 0);
  return m;
}
function RingZ(parent, mat, r, tube, x, y, z, seg = 10, tub = 28) {
  return mesh(parent, new THREE.TorusGeometry(r, tube, seg, tub), mat, x, y, z);
}
function DiskZ(parent, mat, r, len, x, y, z, seg = 28) {
  return CylZ(parent, mat, r, len, x, y, z, seg);
}
function TorusArc(parent, mat, r, tube, x, y, z, arc = Math.PI, rotZ = 0) {
  return mesh(parent, new THREE.TorusGeometry(r, tube, 8, 18, arc), mat, x, y, z, 0, 0, rotZ);
}
function Glow(parent, color, x, y, z, scale = 1.2, opacity = 0.5, map = null) {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: map || Glow.tex, color, blending: THREE.AdditiveBlending, transparent: true, opacity, depthWrite: false }));
  s.position.set(x, y, z); s.scale.set(scale, scale, 1); parent.add(s); return s;
}
Glow.tex = null;

function screws(g, list, mat, z, r = 0.026) {
  for (const [x, y] of list) CylZ(g, mat, r, 0.035, x, y, z, 8);
}

function baseModel(id) {
  const root = new THREE.Group();
  const def = WEAPONS[id];
  const parts = {};
  for (const p of def.parts) {
    const group = new THREE.Group();
    group.visible = false;
    parts[p.id] = { group, offset: new THREE.Vector3() };
    root.add(group);
  }
  const P = (pid) => parts[pid].group;
  const off = (pid, x, y, z) => { parts[pid].offset.set(x, y, z); };
  return { root, def, parts, P, off, sockets: [], glows: [], halfW: 3.3, halfH: 1.0 };
}

function buildRivet(m) {
  const { P, off } = m;
  // ---------- RECEIVER ----------
  const g = P('receiver');
  off('receiver', 0, -1.2, 0.25);
  R(g, BM.body, 1.66, 0.5, 0.36, 0.055, 0.18, 0.14, 0);
  R(g, BM.bodyDark, 0.8, 0.14, 0.28, 0.035, 0.34, 0.41, 0);
  for (let x = -0.02; x <= 0.72; x += 0.12) B(g, BM.dark, 0.07, 0.045, 0.22, x, 0.495, 0);
  R(g, BM.orange, 0.62, 0.22, 0.045, 0.02, 0.06, 0.055, 0.19);
  R(g, BM.orange, 0.2, 0.09, 0.05, 0.02, -0.34, 0.2, 0.19);
  B(g, BM.dark, 0.38, 0.13, 0.025, 0.42, 0.25, 0.19);
  R(g, BM.steel, 0.25, 0.09, 0.05, 0.02, 0.44, 0.26, 0.205);
  B(g, BM.dark, 0.2, 0.025, 0.05, 0.55, 0.3, 0.24, 0, 0, -0.1);
  B(g, BM.dark, 0.32, 0.045, 0.16, -0.02, -0.09, -0.02);
  R(g, BM.bodyDark, 0.3, 0.19, 0.31, 0.03, 0.06, -0.09, 0);
  // fire selector + markings
  CylZ(g, BM.steel, 0.07, 0.05, -0.2, 0.02, 0.22, 16);
  B(g, BM.orange, 0.14, 0.035, 0.04, -0.2, 0.02, 0.235, 0, 0, 0.5);
  CylZ(g, BM.steel, 0.045, 0.04, 0.5, 0.06, 0.21, 12);
  CylZ(g, BM.steel, 0.045, 0.04, -0.12, 0.2, 0.225, 12);
  // grip
  R(g, BM.polymer, 0.23, 0.56, 0.27, 0.055, -0.32, -0.3, 0, 0, 0, -0.26);
  for (let i = 0; i < 4; i++) B(g, BM.bodyDark, 0.2, 0.028, 0.03, -0.34 - i * 0.013, -0.17 - i * 0.09, 0.135, 0, 0, -0.26);
  R(g, BM.orange, 0.25, 0.055, 0.285, 0.02, -0.45, -0.555, 0, 0, 0, -0.26);
  // trigger guard + trigger
  TorusArc(g, BM.bodyDark, 0.15, 0.026, -0.1, -0.1, 0, Math.PI, -Math.PI / 2);
  B(g, BM.bodyDark, 0.36, 0.04, 0.08, -0.13, -0.115, 0);
  B(g, BM.steel, 0.045, 0.16, 0.05, -0.1, -0.03, 0, 0, 0, 0.25);
  screws(g, [[-0.4, 0.2], [0.67, 0.33], [0.67, -0.02], [-0.28, 0.33]], BM.steel, 0.205, 0.032);
  m.glows.push(Glow(g, 0x55e2ff, -0.2, 0.12, 0.25, 0.55, 0.4));
  // ---------- BARREL ----------
  const b = P('barrel'); off('barrel', 2.7, 0.55, 0.1);
  CylX(b, BM.dark, 0.075, 0.32, 1.16, 0.17, 0);
  R(b, BM.body, 0.36, 0.34, 0.34, 0.045, 1.12, 0.15, 0);
  CylX(b, BM.steel, 0.058, 1.48, 1.92, 0.17, 0);
  B(b, BM.steel, 0.16, 0.05, 0.16, 1.86, 0.285, 0);
  B(b, BM.bodyDark, 0.3, 0.2, 0.22, 1.92, 0.24, 0);
  CylX(b, BM.bodyDark, 0.13, 0.22, 2.08, 0.24, 0, 16);
  CylZ(b, BM.steel, 0.065, 0.12, 2.08, 0.385, 0, 14);
  B(b, BM.steel, 0.08, 0.24, 0.1, 2.24, 0.3, 0);
  B(b, BM.bodyDark, 0.46, 0.1, 0.22, 2.52, 0.17, 0);
  CylX(b, BM.dark, 0.095, 0.34, 2.59, 0.17, 0, 20);
  for (const x of [2.5, 2.61, 2.71]) CylX(b, BM.steel, 0.105, 0.035, x, 0.17, 0, 20);
  for (const x of [2.585, 2.69]) B(b, BM.dark, 0.04, 0.13, 0.22, x, 0.17, 0);
  // ---------- GAS PISTON ----------
  const p = P('piston'); off('piston', 1.6, 1.0, 0.25);
  CylX(p, BM.steel, 0.035, 0.92, 1.5, 0.31, 0.065);
  CylX(p, BM.copper, 0.05, 0.3, 1.16, 0.31, 0.065);
  for (let i = 0; i < 8; i++) RingX(p, BM.steel, 0.062, 0.014, 1.34 + i * 0.075, 0.31, 0.065, 8, 16);
  R(p, BM.body, 0.22, 0.17, 0.26, 0.03, 1.92, 0.3, 0.02);
  // ---------- HANDGUARD ----------
  const h = P('handguard'); off('handguard', 1.8, -0.35, 0.45);
  R(h, BM.orange, 0.98, 0.33, 0.32, 0.055, 1.44, 0.2, 0);
  R(h, BM.body, 0.92, 0.07, 0.22, 0.02, 1.44, 0.385, 0);
  for (let x = 1.06; x <= 1.85; x += 0.14) B(h, BM.dark, 0.075, 0.04, 0.2, x, 0.43, 0);
  for (const x of [1.22, 1.44, 1.66]) { B(h, BM.dark, 0.14, 0.05, 0.025, x, 0.25, 0.166); B(h, BM.dark, 0.14, 0.05, 0.025, x, 0.14, 0.166); }
  B(h, BM.bodyDark, 0.06, 0.34, 0.34, 1.93, 0.2, 0);
  CylZ(h, BM.steel, 0.04, 0.04, 1.05, 0.1, 0.17, 12);
  // ---------- MAGAZINE ----------
  const mg = P('mag'); off('mag', 0.25, -1.8, 0.3);
  R(mg, BM.bodyDark, 0.25, 0.55, 0.25, 0.035, 0.02, -0.38, 0.0, 0, 0, 0.08);
  R(mg, BM.body, 0.26, 0.42, 0.26, 0.035, -0.03, -0.82, 0.0, 0, 0, 0.22);
  R(mg, BM.orange, 0.27, 0.07, 0.27, 0.02, -0.105, -1.05, 0.0, 0, 0, 0.22);
  for (let i = 0; i < 4; i++) B(mg, BM.dark, 0.23, 0.025, 0.04, 0.0 + i * 0.016, -0.6 - i * 0.105, 0.13, 0, 0, 0.18);
  B(mg, BM.steel, 0.16, 0.11, 0.2, 0.02, -0.07, 0.0);
  // ---------- STOCK ----------
  const s = P('stock'); off('stock', -2.6, 0.4, 0.3);
  R(s, BM.polymer, 1.25, 0.29, 0.29, 0.07, -1.32, 0.18, 0);
  R(s, BM.orange, 0.55, 0.09, 0.3, 0.03, -1.75, 0.31, 0);
  B(s, BM.bodyDark, 0.95, 0.065, 0.2, -1.3, -0.02, 0, 0, 0, -0.11);
  B(s, BM.bodyDark, 0.76, 0.07, 0.2, -1.32, -0.15, 0, 0, 0, 0.25);
  R(s, BM.rubber, 0.16, 0.72, 0.35, 0.035, -2.05, -0.02, 0, 0, 0, -0.06);
  R(s, BM.bodyDark, 0.17, 0.6, 0.32, 0.03, -1.99, 0.0, 0, 0, 0, -0.06);
  CylZ(s, BM.steel, 0.055, 0.1, -2.18, 0.2, 0, 14);
  R(s, BM.body, 0.3, 0.24, 0.34, 0.04, -0.66, 0.13, 0);
  CylZ(s, BM.steel, 0.075, 0.08, -0.64, 0.3, 0.15, 14);
  // ---------- OPTIC ----------
  const o = P('optic'); off('optic', 0.2, 1.55, 0.3);
  R(o, BM.bodyDark, 0.62, 0.09, 0.24, 0.025, 0.27, 0.53, 0);
  R(o, BM.body, 0.42, 0.26, 0.3, 0.045, 0.28, 0.68, 0);
  B(o, BM.dark, 0.3, 0.17, 0.04, 0.28, 0.69, 0.155);
  B(o, BM.glowCyan, 0.22, 0.11, 0.02, 0.28, 0.695, 0.175);
  B(o, BM.orange, 0.1, 0.32, 0.32, 0.1, 0.69, 0);
  B(o, BM.orange, 0.1, 0.32, 0.32, 0.46, 0.69, 0);
  CylZ(o, BM.steel, 0.055, 0.1, 0.28, 0.545, 0.12, 14);
  CylZ(o, BM.steel, 0.045, 0.08, 0.55, 0.69, 0.1, 12);
  m.glows.push(Glow(o, 0x55e2ff, 0.28, 0.7, 0.24, 0.6, 0.35));

  m.sockets = [
    { x: 0.68, y: 0.06, z: 0.235, label: 'TRUNNION' },
    { x: 1.94, y: 0.36, z: 0.255, label: 'GAS BLOCK' },
    { x: 1.22, y: 0.1, z: 0.225, label: 'HANDGUARD' },
    { x: -0.62, y: 0.31, z: 0.235, label: 'STOCK HINGE' },
    { x: 0.46, y: 0.55, z: 0.265, label: 'OPTIC RAIL' }
  ];
  m.halfW = 2.95; m.halfH = 1.05; m.centerX = 0.25; m.centerY = -0.02;
  return m;
}

function buildBreacher(m) {
  const { P, off } = m;
  // receiver
  const g = P('receiver'); off('receiver', 0, -1.2, 0.25);
  R(g, BM.body, 1.62, 0.56, 0.4, 0.07, 0.2, 0.14, 0);
  R(g, BM.bodyDark, 0.74, 0.12, 0.3, 0.035, 0.32, 0.44, 0);
  R(g, BM.orange, 0.56, 0.2, 0.05, 0.025, 0.02, 0.09, 0.2);
  R(g, BM.orange, 0.36, 0.14, 0.05, 0.025, 0.55, 0.27, 0.2);
  B(g, BM.dark, 0.42, 0.14, 0.03, 0.42, 0.27, 0.21);
  R(g, BM.steel, 0.28, 0.1, 0.055, 0.02, 0.44, 0.28, 0.225);
  for (let i = 0; i < 4; i++) B(g, BM.dark, 0.07, 0.035, 0.22, 0.02 + i * 0.12, 0.515, 0);
  B(g, BM.steel, 0.18, 0.07, 0.1, 0.7, 0.37, 0.17, 0, 0, -0.1);
  CylZ(g, BM.steel, 0.075, 0.055, -0.22, 0.04, 0.22, 16);
  B(g, BM.orange, 0.15, 0.04, 0.045, -0.22, 0.04, 0.24, 0, 0, 0.45);
  for (const x of [-0.45, 0.86]) CylZ(g, BM.steel, 0.04, 0.04, x, 0.41, 0.17, 12);
  // grip
  R(g, BM.polymer, 0.25, 0.56, 0.27, 0.055, -0.3, -0.3, 0, 0, 0, -0.3);
  for (let i = 0; i < 4; i++) B(g, BM.bodyDark, 0.21, 0.03, 0.03, -0.33 - i * 0.016, -0.17 - i * 0.09, 0.135, 0, 0, -0.3);
  R(g, BM.orange, 0.26, 0.055, 0.285, 0.02, -0.44, -0.56, 0, 0, 0, -0.3);
  TorusArc(g, BM.bodyDark, 0.15, 0.028, -0.08, -0.1, 0, Math.PI, -Math.PI / 2);
  B(g, BM.bodyDark, 0.36, 0.04, 0.08, -0.11, -0.115, 0);
  B(g, BM.steel, 0.05, 0.16, 0.05, -0.08, -0.03, 0, 0, 0, 0.28);
  m.glows.push(Glow(g, 0xff8a2a, 0.02, 0.1, 0.28, 0.7, 0.3));

  // twin barrels
  const b = P('barrels'); off('barrels', 3.0, 0.45, 0.15);
  CylX(b, BM.body, 0.34, 0.3, 0.98, 0.13, 0, 24);
  CylX(b, BM.steel, 0.072, 1.86, 1.98, 0.245, 0);
  CylX(b, BM.steel, 0.072, 1.86, 1.98, 0.02, 0);
  B(b, BM.bodyDark, 1.74, 0.045, 0.13, 2.0, 0.135, 0);
  R(b, BM.orange, 0.75, 0.055, 0.15, 0.02, 1.55, 0.375, 0.0);
  R(b, BM.body, 0.13, 0.34, 0.27, 0.03, 2.18, 0.13, 0);
  B(b, BM.steel, 0.09, 0.072, 0.3, 2.2, 0.13, 0);
  for (const x of [2.25, 2.36]) CylX(b, BM.dark, 0.084, 0.035, x, 0.245, 0);
  CylX(b, BM.steel, 0.032, 0.1, 2.88, 0.245, 0, 12);
  CylX(b, BM.steel, 0.032, 0.1, 2.88, 0.02, 0, 12);
  B(b, BM.orange, 0.25, 0.06, 0.28, 1.25, 0.37, 0);

  // pump forend
  const p = P('pump'); off('pump', 1.55, -0.45, 0.5);
  R(p, BM.orange, 1.08, 0.3, 0.44, 0.07, 1.62, -0.13, 0);
  for (let i = 0; i < 8; i++) { B(p, BM.dark, 0.045, 0.26, 0.46, 1.2 + i * 0.12, -0.13, 0); B(p, BM.orange, 0.05, 0.27, 0.465, 1.26 + i * 0.12, -0.13, 0); }
  R(p, BM.body, 0.36, 0.09, 0.3, 0.03, 1.12, 0.04, 0);

  // shell tube
  const t = P('tube'); off('tube', 1.2, -1.35, 0.25);
  CylX(t, BM.bodyDark, 0.082, 1.7, 1.68, -0.19, 0);
  CylX(t, BM.steel, 0.092, 0.14, 2.56, -0.19, 0, 20);
  CylX(t, BM.orange, 0.098, 0.06, 2.44, -0.19, 0, 20);
  for (const x of [1.03, 2.08]) R(t, BM.body, 0.11, 0.26, 0.26, 0.025, x, -0.02, 0);
  B(t, BM.steel, 0.06, 0.25, 0.2, 2.6, -0.19, 0);

  // stock
  const s = P('stock'); off('stock', -2.6, 0.35, 0.3);
  R(s, BM.body, 0.35, 0.3, 0.36, 0.05, -0.67, 0.13, 0);
  R(s, BM.polymer, 0.95, 0.24, 0.3, 0.065, -1.2, 0.16, 0, 0, 0, 0.05);
  R(s, BM.polymer, 0.62, 0.56, 0.34, 0.08, -1.86, 0.04, 0, 0, 0, -0.14);
  R(s, BM.orange, 0.55, 0.1, 0.35, 0.035, -1.82, 0.27, 0, 0, 0, -0.14);
  R(s, BM.rubber, 0.17, 0.72, 0.38, 0.04, -2.18, -0.01, 0, 0, 0, -0.14);
  B(s, BM.bodyDark, 0.34, 0.06, 0.37, -2.06, -0.17, 0, 0, 0, -0.14);
  for (const [x, y] of [[-1.75, 0.2], [-1.85, 0.12], [-1.6, 0.28]]) CylZ(s, BM.steel, 0.04, 0.04, x, y, 0.18, 12);
  R(s, BM.bodyDark, 0.62, 0.16, 0.3, 0.04, -1.25, -0.08, 0, 0, 0, -0.15);

  // choke
  const c = P('choke'); off('choke', 2.8, 0.3, 0.35);
  R(c, BM.bodyDark, 0.36, 0.5, 0.36, 0.065, 2.9, 0.13, 0);
  R(c, BM.orange, 0.1, 0.54, 0.38, 0.035, 2.79, 0.13, 0);
  for (const y of [0.24, 0.02]) CylX(c, BM.steel, 0.085, 0.05, 3.1, y, 0, 20);
  for (const x of [2.85, 2.96]) { B(c, BM.dark, 0.055, 0.07, 0.4, x, 0.3, 0); B(c, BM.dark, 0.055, 0.07, 0.4, x, 0.07, 0); }
  for (const x of [2.86, 2.97]) B(c, BM.dark, 0.055, 0.17, 0.3, x, 0.13, 0);
  B(c, BM.steel, 0.36, 0.06, 0.22, 2.92, 0.4, 0);

  m.sockets = [
    { x: 0.62, y: 0.3, z: 0.235, label: 'LOCKING LUG' },
    { x: 2.2, y: 0.13, z: 0.19, label: 'BARREL CLAMP' },
    { x: 1.18, y: 0.12, z: 0.2, label: 'PUMP CARRIER' },
    { x: 2.56, y: -0.19, z: 0.12, label: 'TUBE CAP' },
    { x: -0.62, y: 0.32, z: 0.215, label: 'STOCK BRACE' },
    { x: 2.86, y: 0.36, z: 0.21, label: 'CHOKE COLLAR' }
  ];
  m.halfW = 3.25; m.halfH = 1.05; m.centerX = 0.32; m.centerY = -0.02;
  return m;
}

function buildArc(m) {
  const { P, off } = m;
  // capacitor housing / receiver
  const g = P('receiver'); off('receiver', 0, -1.2, 0.25);
  R(g, BM.body, 1.68, 0.52, 0.4, 0.07, 0.16, 0.13, 0);
  R(g, BM.bodyDark, 0.86, 0.14, 0.32, 0.04, 0.33, 0.44, 0);
  for (let i = 0; i < 6; i++) B(g, BM.dark, 0.07, 0.04, 0.22, 0.0 + i * 0.13, 0.53, 0);
  R(g, BM.orange, 0.5, 0.22, 0.05, 0.025, 0.0, 0.05, 0.205);
  R(g, BM.bodyDark, 0.26, 0.3, 0.06, 0.03, 0.6, 0.11, 0.21);
  B(g, BM.yellow, 0.08, 0.16, 0.03, 0.6, 0.11, 0.25);
  for (const x of [0.3, 0.42]) B(g, BM.steel, 0.05, 0.14, 0.03, x, 0.1, 0.24);
  R(g, BM.orange, 0.18, 0.1, 0.05, 0.02, -0.5, 0.25, 0.205);
  CylZ(g, BM.steel, 0.05, 0.05, -0.4, 0.05, 0.22, 12);
  for (let i = 0; i < 4; i++) B(g, BM.dark, 0.04, 0.15, 0.06, 0.68, 0.22 - i * 0.075, 0.2);
  // grip
  R(g, BM.polymer, 0.25, 0.56, 0.28, 0.055, -0.31, -0.3, 0, 0, 0, -0.3);
  for (let i = 0; i < 4; i++) B(g, BM.bodyDark, 0.21, 0.03, 0.03, -0.34 - i * 0.016, -0.17 - i * 0.09, 0.14, 0, 0, -0.3);
  R(g, BM.glowCyan, 0.06, 0.2, 0.29, 0.02, -0.3, -0.3, 0, 0, 0, -0.3);
  R(g, BM.bodyDark, 0.28, 0.07, 0.3, 0.025, -0.4, -0.5, 0, 0, 0, -0.3);
  TorusArc(g, BM.bodyDark, 0.15, 0.028, -0.08, -0.1, 0, Math.PI, -Math.PI / 2);
  B(g, BM.bodyDark, 0.36, 0.04, 0.08, -0.11, -0.115, 0);
  B(g, BM.steel, 0.05, 0.16, 0.05, -0.08, -0.03, 0, 0, 0, 0.28);
  B(g, BM.glowCyan, 0.3, 0.03, 0.03, 0.35, 0.2, 0.215);
  m.glows.push(Glow(g, 0x4fdcff, 0.35, 0.2, 0.28, 0.95, 0.35));

  // accelerator rail
  const b = P('barrel'); off('barrel', 2.9, 0.45, 0.12);
  CylX(b, BM.bodyDark, 0.22, 0.3, 1.13, 0.18, 0, 20);
  R(b, BM.steel, 1.95, 0.17, 0.24, 0.035, 1.98, 0.18, 0);
  B(b, BM.copper, 1.84, 0.05, 0.28, 1.98, 0.275, 0);
  B(b, BM.bodyDark, 1.72, 0.1, 0.18, 1.98, 0.07, 0);
  for (const x of [1.2, 2.76]) R(b, BM.orange, 0.1, 0.22, 0.31, 0.025, x, 0.18, 0);
  for (const x of [1.5, 1.8, 2.1, 2.4]) B(b, BM.glowCyan, 0.035, 0.05, 0.25, x, 0.27, 0);
  B(b, BM.steel, 0.08, 0.06, 0.08, 2.76, 0.4, 0);
  // coils
  const c = P('coils'); off('coils', 1.9, 1.0, 0.3);
  const coilX = [1.35, 1.68, 2.01, 2.34, 2.64];
  for (let i = 0; i < coilX.length; i++) {
    RingX(c, i % 2 === 0 ? BM.copper : BM.steel, 0.225, 0.05, coilX[i], 0.18, 0, 12, 30);
    RingX(c, BM.glowCyan, 0.185, 0.024, coilX[i] + 0.028, 0.18, 0, 8, 24);
    B(c, BM.bodyDark, 0.075, 0.42, 0.16, coilX[i], 0.0, 0, 0, 0, 0);
    CylZ(c, BM.brass, 0.036, 0.05, coilX[i], 0.41, 0.03, 10);
  }
  B(c, BM.bodyDark, 1.68, 0.08, 0.2, 2.0, -0.04, 0);
  m.glows.push(Glow(c, 0x3fd9ff, 2.0, 0.18, 0.2, 1.8, 0.22));

  // capacitor core
  const k = P('core'); off('core', 0.3, 1.25, 0.35);
  CylX(k, BM.glowCyan, 0.135, 1.18, 0.22, 0.62, 0.02, 24);
  CylX(k, BM.glass, 0.155, 1.05, 0.22, 0.62, 0.02, 24);
  CylX(k, BM.steel, 0.17, 0.16, -0.42, 0.62, 0.02, 24);
  CylX(k, BM.steel, 0.17, 0.16, 0.86, 0.62, 0.02, 24);
  for (const x of [-0.24, 0.12, 0.48]) RingX(k, BM.copper, 0.175, 0.028, x, 0.62, 0.02, 10, 28);
  for (const s of [-1, 1]) B(k, BM.bodyDark, 0.9, 0.045, 0.05, 0.22, 0.62 + s * 0.18, 0.02);
  R(k, BM.bodyDark, 0.24, 0.17, 0.34, 0.035, 0.22, 0.43, 0);
  R(k, BM.orange, 0.42, 0.065, 0.24, 0.02, 0.22, 0.82, 0);
  CylZ(k, BM.brass, 0.035, 0.42, -0.2, 0.62, 0.17, 12);
  m.glows.push(Glow(k, 0x45e0ff, 0.22, 0.62, 0.22, 2.0, 0.42));

  // stock
  const s = P('stock'); off('stock', -2.6, 0.35, 0.3);
  R(s, BM.body, 0.4, 0.34, 0.38, 0.055, -0.6, 0.14, 0);
  B(s, BM.polymer, 1.35, 0.14, 0.22, -1.35, 0.29, 0);
  B(s, BM.polymer, 1.4, 0.13, 0.22, -1.35, -0.04, 0, 0, 0, -0.05);
  R(s, BM.polymer, 0.48, 0.18, 0.28, 0.04, -1.14, 0.125, 0, 0, 0, 0.12);
  B(s, BM.orange, 0.5, 0.07, 0.26, -1.5, 0.29, 0);
  B(s, BM.glowCyan, 0.32, 0.04, 0.23, -1.38, 0.29, 0.0);
  R(s, BM.rubber, 0.2, 0.76, 0.38, 0.045, -2.12, 0.05, 0, 0, 0, -0.06);
  R(s, BM.bodyDark, 0.16, 0.64, 0.33, 0.035, -2.03, 0.06, 0, 0, 0, -0.06);
  B(s, BM.steel, 0.07, 0.44, 0.12, -1.72, 0.14, 0, 0, 0, 0.22);
  for (const [x, y] of [[-1.95, 0.35], [-1.95, -0.2]]) CylZ(s, BM.steel, 0.055, 0.08, x, y, 0.1, 12);

  // muzzle fork
  const f = P('fork'); off('fork', 2.65, 0.2, 0.35);
  R(f, BM.bodyDark, 0.26, 0.46, 0.36, 0.055, 2.86, 0.18, 0);
  R(f, BM.orange, 0.09, 0.5, 0.38, 0.03, 2.79, 0.18, 0);
  B(f, BM.steel, 0.64, 0.09, 0.16, 3.22, 0.38, 0);
  B(f, BM.steel, 0.64, 0.09, 0.16, 3.22, -0.02, 0);
  B(f, BM.glowCyan, 0.58, 0.045, 0.06, 3.22, 0.38, 0.09);
  B(f, BM.glowCyan, 0.58, 0.045, 0.06, 3.22, -0.02, 0.09);
  B(f, BM.bodyDark, 0.12, 0.52, 0.22, 3.0, 0.18, 0);
  CylZ(f, BM.brass, 0.06, 0.3, 3.18, 0.18, 0.02, 14);
  CylX(f, BM.glowWhite, 0.06, 0.74, 3.26, 0.18, 0.02, 16);
  for (const y of [0.34, 0.02]) CylZ(f, BM.steel, 0.035, 0.06, 3.48, y, 0.09, 10);
  m.glows.push(Glow(f, 0x45e0ff, 3.32, 0.18, 0.18, 1.3, 0.38));

  m.sockets = [
    { x: 0.6, y: 0.33, z: 0.245, label: 'BUS BAR' },
    { x: 2.1, y: 0.42, z: 0.175, label: 'RAIL CLAMP' },
    { x: 2.0, y: -0.06, z: 0.16, label: 'COIL MOUNT' },
    { x: -0.5, y: 0.38, z: 0.225, label: 'CORE RETAINER' },
    { x: -0.62, y: 0.31, z: 0.225, label: 'STOCK YOKE' },
    { x: 1.17, y: 0.03, z: 0.18, label: 'FORK COLLAR' }
  ];
  m.halfW = 3.5; m.halfH = 1.15; m.centerX = 0.62; m.centerY = 0.05;
  return m;
}

function buildViper(m) {
  const { P, off } = m;
  // drive housing
  const g = P('receiver'); off('receiver', 0, -1.2, 0.25);
  R(g, BM.body, 1.82, 0.68, 0.48, 0.08, 0.08, 0.16, 0);
  R(g, BM.bodyDark, 0.9, 0.14, 0.36, 0.045, 0.22, 0.47, 0);
  R(g, BM.orange, 0.72, 0.3, 0.06, 0.035, 0.12, 0.17, 0.255);
  R(g, BM.bodyDark, 0.42, 0.16, 0.07, 0.03, 0.64, 0.14, 0.255);
  for (let i = 0; i < 5; i++) B(g, BM.dark, 0.05, 0.1, 0.03, 0.5 + i * 0.075, 0.14, 0.295);
  for (let i = 0; i < 4; i++) B(g, BM.dark, 0.06, 0.04, 0.24, -0.25 + i * 0.13, 0.545, 0);
  R(g, BM.bodyDark, 0.3, 0.18, 0.35, 0.035, 0.86, 0.16, 0);
  for (const [x, y] of [[-0.55, 0.37], [0.75, 0.35], [0.78, -0.08], [-0.62, -0.06], [0.42, 0.42]]) CylZ(g, BM.steel, 0.045, 0.04, x, y, 0.275, 12);
  // grip
  R(g, BM.polymer, 0.26, 0.56, 0.29, 0.06, -0.42, -0.33, 0, 0, 0, -0.28);
  for (let i = 0; i < 4; i++) B(g, BM.bodyDark, 0.22, 0.03, 0.03, -0.45 - i * 0.016, -0.2 - i * 0.09, 0.145, 0, 0, -0.28);
  R(g, BM.orange, 0.27, 0.06, 0.3, 0.025, -0.56, -0.58, 0, 0, 0, -0.28);
  TorusArc(g, BM.bodyDark, 0.16, 0.03, -0.16, -0.12, 0, Math.PI, -Math.PI / 2);
  B(g, BM.bodyDark, 0.36, 0.045, 0.09, -0.19, -0.135, 0);
  B(g, BM.steel, 0.055, 0.18, 0.055, -0.16, -0.04, 0, 0, 0, 0.25);
  B(g, BM.yellow, 0.3, 0.07, 0.035, -0.48, 0.1, 0.245, 0, 0, -0.2);
  m.glows.push(Glow(g, 0xff9a32, 0.1, 0.15, 0.34, 0.9, 0.28));

  // rotating six-barrel cluster
  const b = P('cluster'); off('cluster', 3.1, 0.5, 0.2);
  CylX(b, BM.bodyDark, 0.26, 0.24, 1.08, 0.16, 0, 24);
  const barrels = [[0.16, 0.09], [0.16, 0], [0.16, -0.09], [0.31, 0.05], [0.31, -0.05], [0.02, 0.03]];
  for (const [y, z] of barrels) {
    CylX(b, BM.steel, 0.048, 1.92, 2.03, y, z, 16);
    CylX(b, BM.dark, 0.058, 0.13, 2.96, y, z, 16);
    CylX(b, BM.dark, 0.052, 0.04, 2.9, y, z, 16);
  }
  for (const x of [1.42, 2.18, 2.78]) {
    CylX(b, BM.body, 0.215, 0.075, x, 0.16, 0, 28);
    CylX(b, BM.bodyDark, 0.225, 0.035, x - 0.055, 0.16, 0, 28);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.2; CylZ(b, BM.steel, 0.035, 0.06, x, 0.16 + Math.sin(a) * 0.16, Math.cos(a) * 0.16 + 0.02, 8); }
  }
  R(b, BM.orange, 0.9, 0.07, 0.3, 0.025, 1.78, 0.37, 0);
  R(b, BM.bodyDark, 0.78, 0.09, 0.34, 0.03, 1.78, 0.02, 0);
  B(b, BM.glowOrange, 0.55, 0.035, 0.035, 1.75, 0.43, 0.08);
  m.glows.push(Glow(b, 0xff8c2a, 2.98, 0.16, 0.15, 1.5, 0.22));

  // ammo drum
  const d = P('drum'); off('drum', 0.2, -1.7, 0.4);
  DiskZ(d, BM.bodyDark, 0.6, 0.44, 0.12, -0.36, 0.02, 36);
  DiskZ(d, BM.body, 0.56, 0.06, 0.12, -0.36, 0.26, 36);
  DiskZ(d, BM.orange, 0.42, 0.075, 0.12, -0.36, 0.285, 36);
  DiskZ(d, BM.bodyDark, 0.24, 0.08, 0.12, -0.36, 0.295, 28);
  DiskZ(d, BM.steel, 0.1, 0.12, 0.12, -0.36, 0.31, 16);
  RingZ(d, BM.steel, 0.5, 0.035, 0.12, -0.36, 0.28);
  RingZ(d, BM.steel, 0.33, 0.025, 0.12, -0.36, 0.3);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + 0.3; CylZ(d, BM.steel, 0.035, 0.05, 0.12 + Math.cos(a) * 0.33, -0.36 + Math.sin(a) * 0.33, 0.325, 8); }
  R(d, BM.bodyDark, 0.38, 0.32, 0.36, 0.04, 0.56, -0.06, 0);
  for (let i = 0; i < 3; i++) B(d, BM.brass, 0.055, 0.17, 0.08, 0.46 + i * 0.075, 0.06, 0.2, 0, 0, 0.2);
  m.glows.push(Glow(d, 0xffa23a, 0.12, -0.36, 0.37, 1.2, 0.25));

  // rotary drive motor
  const mo = P('motor'); off('motor', -1.2, 0.45, 0.45);
  CylZ(mo, BM.body, 0.22, 0.25, -0.48, 0.14, 0.21, 28);
  CylZ(mo, BM.copper, 0.15, 0.27, -0.48, 0.14, 0.22, 28);
  CylZ(mo, BM.bodyDark, 0.09, 0.3, -0.48, 0.14, 0.23, 20);
  DiskZ(mo, BM.orange, 0.11, 0.05, -0.48, 0.14, 0.4, 20);
  DiskZ(mo, BM.glowCyan, 0.045, 0.06, -0.48, 0.14, 0.42, 16);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; B(mo, BM.bodyDark, 0.055, 0.1, 0.06, -0.48 + Math.cos(a) * 0.2, 0.14 + Math.sin(a) * 0.2, 0.32, 0, 0, a); }
  R(mo, BM.bodyDark, 0.3, 0.26, 0.22, 0.035, -0.06, 0.1, 0.2);
  m.glows.push(Glow(mo, 0x4fdfff, -0.48, 0.14, 0.44, 1.0, 0.4));

  // carry handle / rail
  const h = P('handle'); off('handle', 0.2, 1.5, 0.25);
  R(h, BM.bodyDark, 1.8, 0.11, 0.22, 0.035, 0.3, 0.66, 0);
  for (let x = -0.45; x <= 1.0; x += 0.13) B(h, BM.dark, 0.07, 0.04, 0.2, x, 0.73, 0);
  for (const x of [-0.25, 0.95]) R(h, BM.body, 0.2, 0.22, 0.26, 0.035, x, 0.55, 0);
  CylX(h, BM.polymer, 0.115, 0.55, 0.32, 0.77, 0, 20);
  for (let x = 0.08; x <= 0.58; x += 0.1) RingX(h, BM.dark, 0.12, 0.018, x, 0.77, 0, 8, 20);
  for (const x of [-0.09, 0.73]) CylZ(h, BM.steel, 0.045, 0.05, x, 0.74, 0.12, 12);

  // brace stock
  const s = P('stock'); off('stock', -2.7, 0.35, 0.3);
  R(s, BM.body, 0.34, 0.42, 0.4, 0.055, -0.78, 0.2, 0);
  B(s, BM.bodyDark, 1.25, 0.12, 0.26, -1.5, 0.35, 0, 0, 0, -0.06);
  B(s, BM.steel, 1.2, 0.075, 0.22, -1.46, 0.05, 0, 0, 0, 0.2);
  R(s, BM.polymer, 0.45, 0.16, 0.3, 0.04, -1.22, 0.28, 0, 0, 0, 0.12);
  R(s, BM.bodyDark, 0.15, 0.78, 0.38, 0.04, -2.18, 0.13, 0, 0, 0, -0.06);
  R(s, BM.rubber, 0.16, 0.84, 0.4, 0.045, -2.29, 0.13, 0, 0, 0, -0.06);
  B(s, BM.orange, 0.34, 0.09, 0.28, -1.84, 0.36, 0, 0, 0, 0.02);
  B(s, BM.yellow, 0.08, 0.42, 0.09, -1.46, 0.2, 0, 0, 0, 0.38);
  for (const [x, y] of [[-2.04, 0.36], [-2.04, -0.15], [-1.0, 0.34]]) CylZ(s, BM.steel, 0.045, 0.06, x, y, 0.16, 12);

  m.sockets = [
    { x: 0.56, y: 0.35, z: 0.3, label: 'GEARBOX COVER' },
    { x: 1.42, y: 0.42, z: 0.16, label: 'BARREL YOKE' },
    { x: 0.5, y: -0.19, z: 0.38, label: 'DRUM LATCH' },
    { x: -0.16, y: 0.33, z: 0.3, label: 'MOTOR MOUNT' },
    { x: -0.48, y: 0.14, z: 0.46, label: 'DRIVE PIN' },
    { x: 0.73, y: 0.67, z: 0.16, label: 'HANDLE RAIL' },
    { x: -0.74, y: 0.38, z: 0.24, label: 'STOCK PINTLE' }
  ];
  m.halfW = 3.1; m.halfH = 1.2; m.centerX = 0.25; m.centerY = 0.04;
  return m;
}

function buildThunder(m) {
  const { P, off } = m;
  // breech / receiver
  const g = P('receiver'); off('receiver', 0, -1.25, 0.25);
  R(g, BM.body, 1.95, 0.72, 0.5, 0.09, 0.02, 0.12, 0);
  R(g, BM.bodyDark, 1.2, 0.16, 0.4, 0.05, 0.18, 0.48, 0);
  R(g, BM.orange, 0.85, 0.3, 0.065, 0.035, 0.1, 0.18, 0.265);
  R(g, BM.bodyDark, 0.52, 0.2, 0.075, 0.035, 0.62, 0.16, 0.265);
  for (let i = 0; i < 6; i++) B(g, BM.dark, 0.055, 0.13, 0.03, 0.45 + i * 0.075, 0.16, 0.31);
  for (let i = 0; i < 5; i++) { R(g, BM.steel, 0.07, 0.44, 0.3, 0.025, -0.68, 0.24 - i * 0.075, 0); R(g, BM.bodyDark, 0.07, 0.46, 0.33, 0.025, -0.73, 0.24 - i * 0.075, 0); }
  R(g, BM.bodyDark, 0.32, 0.2, 0.36, 0.04, 0.96, 0.12, 0);
  R(g, BM.orange, 0.2, 0.1, 0.06, 0.02, -0.52, 0.2, 0.26);
  for (const [x, y] of [[-0.72, 0.48], [0.72, 0.36], [0.83, -0.16], [-0.68, -0.2], [0.36, 0.42]]) CylZ(g, BM.steel, 0.05, 0.045, x, y, 0.285, 12);
  // grip
  R(g, BM.polymer, 0.28, 0.6, 0.31, 0.065, -0.38, -0.36, 0, 0, 0, -0.26);
  for (let i = 0; i < 4; i++) B(g, BM.bodyDark, 0.24, 0.035, 0.03, -0.41 - i * 0.017, -0.21 - i * 0.1, 0.16, 0, 0, -0.26);
  R(g, BM.orange, 0.3, 0.065, 0.33, 0.025, -0.52, -0.65, 0, 0, 0, -0.26);
  TorusArc(g, BM.bodyDark, 0.17, 0.035, -0.1, -0.12, 0, Math.PI, -Math.PI / 2);
  B(g, BM.bodyDark, 0.38, 0.05, 0.1, -0.13, -0.135, 0);
  B(g, BM.steel, 0.06, 0.19, 0.06, -0.1, -0.04, 0, 0, 0, 0.26);
  // warning stripes
  B(g, BM.yellow, 0.35, 0.07, 0.03, -0.38, 0.1, 0.285, 0, 0, -0.2);
  m.glows.push(Glow(g, 0xff8a2a, -0.2, 0.2, 0.34, 0.9, 0.28));

  // upper rail
  const a = P('railA'); off('railA', 2.8, 0.9, 0.25);
  R(a, BM.steel, 2.28, 0.16, 0.3, 0.035, 2.04, 0.4, 0);
  B(a, BM.glowCyan, 1.88, 0.03, 0.1, 2.06, 0.33, 0.12);
  B(a, BM.bodyDark, 2.1, 0.06, 0.34, 2.04, 0.49, 0);
  for (const x of [1.1, 1.88, 2.62, 3.02]) { R(a, BM.orange, 0.1, 0.21, 0.33, 0.03, x, 0.4, 0); CylZ(a, BM.steel, 0.035, 0.05, x, 0.4, 0.17, 10); }
  B(a, BM.bodyDark, 0.16, 0.24, 0.34, 3.13, 0.4, 0);
  // lower rail
  const b = P('railB'); off('railB', 2.8, -0.95, 0.25);
  R(b, BM.steel, 2.28, 0.16, 0.3, 0.035, 2.04, -0.08, 0);
  B(b, BM.glowCyan, 1.88, 0.03, 0.1, 2.06, -0.005, 0.12);
  B(b, BM.bodyDark, 2.1, 0.06, 0.34, 2.04, -0.17, 0);
  for (const x of [1.1, 1.88, 2.62, 3.02]) { R(b, BM.orange, 0.1, 0.21, 0.33, 0.03, x, -0.08, 0); CylZ(b, BM.steel, 0.035, 0.05, x, -0.08, 0.17, 10); }
  B(b, BM.bodyDark, 0.16, 0.24, 0.34, 3.13, -0.08, 0);
  B(b, BM.steel, 0.16, 0.1, 0.16, 1.22, -0.26, 0);
  // vertical inter-rail glow rods
  for (const x of [1.45, 1.72, 2.25, 2.5]) { B(a, BM.glowWhite, 0.045, 0.22, 0.045, x, 0.16, 0.12); B(a, BM.glowWhite, 0.045, 0.22, 0.045, x, 0.16, -0.12); }

  // capacitor bank
  const c = P('capacitor'); off('capacitor', -0.4, 1.4, 0.35);
  R(c, BM.bodyDark, 0.9, 0.22, 0.46, 0.05, -0.28, 0.46, 0);
  for (const z of [0.16, -0.16]) {
    CylX(c, BM.body, 0.19, 1.42, -0.32, 0.72, z, 24);
    CylX(c, BM.steel, 0.215, 0.16, -1.02, 0.72, z, 24);
    CylX(c, BM.steel, 0.215, 0.16, 0.38, 0.72, z, 24);
    CylX(c, BM.orange, 0.2, 0.2, -0.72, 0.72, z, 24);
    CylX(c, BM.glowCyan, 0.205, 0.14, 0.2, 0.72, z, 24);
    for (const x of [-0.52, -0.28, -0.04]) { RingX(c, BM.copper, 0.215, 0.032, x, 0.72, z, 10, 28); }
  }
  for (const x of [-0.1, 0.1]) { B(c, BM.bodyDark, 0.055, 0.28, 0.52, x - 0.32, 0.6, 0); }
  // feed cables curving down to rails
  for (const s of [-1, 1]) {
    CylX(c, BM.copper, 0.045, 0.48, 0.46, 0.53, s * 0.13);
    B(c, BM.orange, 0.2, 0.09, 0.5, 0.5, 0.5, 0);
    CylZ(c, BM.brass, 0.06, 0.08, -0.32, 0.93, 0.24, 12);
  }
  m.glows.push(Glow(c, 0x4bdcff, -0.35, 0.74, 0.35, 2.3, 0.34)); m.glows.push(Glow(c, 0x4bdcff, -0.55, 0.74, -0.3, 1.8, 0.26));

  // brace stock
  const s = P('stock'); off('stock', -2.7, 0.35, 0.3);
  R(s, BM.body, 0.38, 0.52, 0.42, 0.06, -0.64, 0.15, 0);
  R(s, BM.polymer, 1.1, 0.3, 0.36, 0.075, -1.35, 0.3, 0, 0, 0, 0.06);
  R(s, BM.polymer, 0.66, 0.34, 0.38, 0.07, -1.74, -0.04, 0, 0, 0, -0.12);
  CylX(s, BM.steel, 0.065, 1.25, -1.42, 0.02, 0.12, 18);
  CylX(s, BM.copper, 0.09, 0.48, -1.2, 0.02, 0.12, 18);
  CylX(s, BM.steel, 0.075, 1.05, -1.34, 0.52, 0, 18);
  R(s, BM.orange, 0.65, 0.11, 0.38, 0.04, -1.5, 0.42, 0, 0, 0, 0.06);
  R(s, BM.rubber, 0.2, 0.95, 0.44, 0.05, -2.2, 0.08, 0, 0, 0, -0.07);
  R(s, BM.bodyDark, 0.15, 0.84, 0.38, 0.04, -2.08, 0.1, 0, 0, 0, -0.07);
  B(s, BM.hazard, 0.4, 0.14, 0.39, -1.92, 0.24, 0, 0, 0, -0.07);
  for (const [x, y] of [[-1.88, 0.42], [-1.9, -0.2], [-0.82, 0.34]]) CylZ(s, BM.steel, 0.05, 0.06, x, y, 0.19, 12);

  // muzzle brake
  const k = P('brake'); off('brake', 3.2, 0.2, 0.35);
  R(k, BM.bodyDark, 0.46, 0.74, 0.46, 0.08, 3.35, 0.16, 0);
  R(k, BM.orange, 0.1, 0.7, 0.48, 0.035, 3.19, 0.16, 0);
  R(k, BM.orange, 0.1, 0.7, 0.48, 0.035, 3.52, 0.16, 0);
  for (const y of [0.36, -0.04]) {
    B(k, BM.glowCyan, 0.26, 0.11, 0.48, 3.35, y, 0);
    B(k, BM.dark, 0.11, 0.13, 0.5, 3.35, y, 0);
    B(k, BM.steel, 0.26, 0.035, 0.5, 3.35, y - 0.085, 0);
  }
  R(k, BM.steel, 0.16, 0.1, 0.56, 0.035, 3.35, 0.16, 0);
  CylX(k, BM.glowWhite, 0.1, 0.56, 3.36, 0.16, 0.32, 20);
  m.glows.push(Glow(k, 0x62e2ff, 3.36, 0.16, 0.34, 1.6, 0.3));

  m.sockets = [
    { x: 0.48, y: 0.36, z: 0.33, label: 'BREECH LOCK' },
    { x: 2.18, y: 0.47, z: 0.22, label: 'UPPER RAIL' },
    { x: 2.18, y: -0.15, z: 0.22, label: 'LOWER RAIL' },
    { x: 0.62, y: 0.47, z: 0.34, label: 'CAPACITOR BUS' },
    { x: -0.66, y: 0.42, z: 0.3, label: 'STOCK BRACE' },
    { x: 3.52, y: 0.47, z: 0.26, label: 'BRAKE PORT' },
    { x: 1.0, y: -0.12, z: 0.28, label: 'GROUND LUG' }
  ];
  m.halfW = 3.65; m.halfH = 1.35; m.centerX = 0.55; m.centerY = 0.22;
  return m;
}

const BUILDERS = { rivet: buildRivet, breacher: buildBreacher, arc: buildArc, viper: buildViper, thunder: buildThunder };

export function buildBenchGun(id, mats) {
  BM = mats;
  if (!Glow.tex) Glow.tex = createGlowTexture(96);
  const m = baseModel(id);
  BUILDERS[id](m);
  return { root: m.root, parts: m.parts, sockets: m.sockets, halfW: m.halfW, halfH: m.halfH, centerX: m.centerX, centerY: m.centerY, glows: m.glows };
}

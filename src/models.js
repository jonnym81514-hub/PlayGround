import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  createMetalTexture, createBumpTexture, createConcreteTexture, createHazardTexture, createContainerTexture,
  createCorrugatedTexture, createGlowTexture, createSmokeTexture, createSlimeTexture, rand, pick, clamp, lerp
} from './textures.js';

export const UNIT = {
  box: new THREE.BoxGeometry(1, 1, 1),
  sphere: new THREE.SphereGeometry(0.5, 14, 10),
  sphereLow: new THREE.SphereGeometry(0.5, 8, 6),
  cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 14),
  cylLow: new THREE.CylinderGeometry(0.5, 0.5, 1, 8),
  cone: new THREE.ConeGeometry(0.5, 1, 10),
  torus: new THREE.TorusGeometry(0.5, 0.08, 8, 20)
};

export function hdrMat(hex, mult = 2.2) {
  return new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(mult), toneMapped: false });
}

function shadow(m, cast = true, receive = true) {
  m.castShadow = cast; m.receiveShadow = receive;
  return m;
}
export function part(parent, geo, mat, sx = 1, sy = 1, sz = 1, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, cast = true) {
  const m = new THREE.Mesh(geo, mat);
  m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = cast; m.receiveShadow = cast;
  parent.add(m);
  return m;
}
function rb(parent, w, h, d, r, mat, x, y, z, rx = 0, ry = 0, rz = 0, cast = true) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2.05, h / 2.05, d / 2.05)), mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = cast; m.receiveShadow = cast;
  parent.add(m); return m;
}
function bx(parent, w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0, cast = true) {
  return part(parent, UNIT.box, mat, w, h, d, x, y, z, rx, ry, rz, cast);
}
function cy(parent, rTop, rBot, h, mat, x, y, z, rx = 0, ry = 0, rz = 0, seg = 14, cast = true) {
  const geo = (seg <= 8) ? UNIT.cylLow : UNIT.cyl;
  const m = new THREE.Mesh(geo, mat);
  const ratio = (rBot / rTop) || 1;
  m.scale.set(rTop * 2, h, rTop * 2);
  if (rTop === 0) { m.scale.x = rBot * 2; m.scale.z = rBot * 2; }
  else if (Math.abs(rTop - rBot) > 0.0001) {
    const geo2 = new THREE.CylinderGeometry(rTop, rBot, 1, seg);
    m.geometry = geo2; m.scale.set(1, h, 1);
  }
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = cast; m.receiveShadow = cast;
  parent.add(m); return m;
}

export function createWorldAssets() {
  const bump = createBumpTexture(256);
  bump.repeat.set(2, 2);
  const bumpFine = createBumpTexture(256); bumpFine.repeat.set(3, 3);
  const hazardTex = createHazardTexture();
  const hazardSmall = hazardTex.clone(); hazardSmall.needsUpdate = true; hazardSmall.repeat.set(1, 1);
  const mats = {
    armorOrange: new THREE.MeshStandardMaterial({ map: createMetalTexture('#c46122', { chips: '#693d1f', dark: '#1d2022' }), bumpMap: bump, bumpScale: 0.035, metalness: 0.58, roughness: 0.46 }),
    armorYellow: new THREE.MeshStandardMaterial({ map: createMetalTexture('#d19a22', { chips: '#4d3d1f', dark: '#1d1d1b' }), bumpMap: bump, bumpScale: 0.03, metalness: 0.5, roughness: 0.48 }),
    gunmetal: new THREE.MeshStandardMaterial({ map: createMetalTexture('#3a444b', { chips: '#76512f', dark: '#101315', streaks: true }), bumpMap: bump, bumpScale: 0.04, metalness: 0.86, roughness: 0.4 }),
    darkMetal: new THREE.MeshStandardMaterial({ map: createMetalTexture('#23292d', { chips: '#5c422c', dark: '#0a0c0d' }), bumpMap: bump, bumpScale: 0.04, metalness: 0.82, roughness: 0.46 }),
    graphite: new THREE.MeshStandardMaterial({ color: 0x16191c, metalness: 0.65, roughness: 0.6 }),
    steel: new THREE.MeshStandardMaterial({ color: 0x9ba4a7, metalness: 0.96, roughness: 0.27, bumpMap: bumpFine, bumpScale: 0.02 }),
    paleSteel: new THREE.MeshStandardMaterial({ color: 0xc4ccce, metalness: 0.95, roughness: 0.22 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xb76432, metalness: 0.93, roughness: 0.32 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xc4963d, metalness: 0.93, roughness: 0.3 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x0c0d0e, metalness: 0.05, roughness: 0.94 }),
    hazard: new THREE.MeshStandardMaterial({ map: hazardSmall, metalness: 0.42, roughness: 0.55, bumpMap: bump, bumpScale: 0.025 }),
    concrete: new THREE.MeshStandardMaterial({ map: createConcreteTexture([106, 108, 101]), bumpMap: bump, bumpScale: 0.05, metalness: 0.04, roughness: 0.93 }),
    concreteDark: new THREE.MeshStandardMaterial({ map: createConcreteTexture([68, 72, 70]), color: 0xb8b8b0, bumpMap: bump, bumpScale: 0.06, metalness: 0.04, roughness: 0.95 }),
    rust: new THREE.MeshStandardMaterial({ map: createMetalTexture('#6a4a32', { chips: '#3e2a1e', dark: '#181412', scratch: 0.6 }), metalness: 0.5, roughness: 0.74 }),
    corrugated: new THREE.MeshStandardMaterial({ map: createCorrugatedTexture('#4b5357'), metalness: 0.55, roughness: 0.62, side: THREE.DoubleSide }),
    corrugatedRust: new THREE.MeshStandardMaterial({ map: createCorrugatedTexture('#6a4a38'), metalness: 0.45, roughness: 0.72, side: THREE.DoubleSide }),
    roof: new THREE.MeshStandardMaterial({ color: 0x282d2f, metalness: 0.5, roughness: 0.7 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x091418, metalness: 0.9, roughness: 0.08 }),
    window: null,
    coreCyan: hdrMat(0x58e0ff, 2.5),
    coreSoftCyan: hdrMat(0x2aa6cf, 1.5),
    coreOrange: hdrMat(0xff7b22, 2.6),
    coreYellow: hdrMat(0xffc24a, 2.3),
    coreRed: hdrMat(0xff3b18, 2.5),
    toxic: hdrMat(0x8dff3a, 2.0),
    toxicDim: new THREE.MeshStandardMaterial({ color: 0x3c7a24, emissive: 0x52c41f, emissiveIntensity: 0.7, roughness: 0.4, metalness: 0.1 }),
    sandbag: new THREE.MeshStandardMaterial({ map: createConcreteTexture([118, 104, 78]), bumpMap: bump, bumpScale: 0.08, roughness: 0.98, metalness: 0.0 })
  };
  return mats;
}

/* =========================================================================
   ROBOT  — "SCRAPPER / REAVER / TITAN"
   ========================================================================= */
export function createRobot(M) {
  const root = new THREE.Group();
  root.name = 'robot';
  const body = new THREE.Group(); root.add(body);
  const glowTex = createGlowTexture(128);
  const spriteMat = (color, opacity = 0.65) => new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, transparent: true, opacity, depthWrite: false });
  const glowSprites = [];

  // ---- legs ----
  function buildLeg(side) {
    const hip = new THREE.Group();
    hip.position.set(side * 0.48, 1.42, 0);
    root.add(hip);
    // hip socket
    part(hip, UNIT.cyl, M.darkMetal, 0.56, 0.34, 0.56, 0, 0, 0, 0, 0, Math.PI / 2);
    part(hip, UNIT.cyl, M.steel, 0.36, 0.38, 0.36, 0, 0, 0, 0, 0, Math.PI / 2);
    // thigh
    rb(hip, 0.45, 0.6, 0.5, 0.07, M.gunmetal, 0, -0.34, 0.01);
    rb(hip, 0.37, 0.36, 0.12, 0.04, M.armorOrange, 0, -0.32, 0.27, -0.06);
    bx(hip, 0.3, 0.07, 0.08, M.steel, 0, -0.48, 0.3);
    // lower leg group
    const knee = new THREE.Group(); knee.position.set(0, -0.65, 0.02); hip.add(knee);
    part(knee, UNIT.cyl, M.steel, 0.36, 0.47, 0.36, 0, 0, 0, 0, 0, Math.PI / 2);
    part(knee, UNIT.cyl, M.graphite, 0.4, 0.08, 0.4, side * 0.24, 0, 0, 0, 0, Math.PI / 2);
    rb(knee, 0.4, 0.56, 0.45, 0.06, M.darkMetal, 0, -0.36, -0.01);
    rb(knee, 0.36, 0.46, 0.13, 0.04, M.armorOrange, 0, -0.36, 0.22, 0.04);
    bx(knee, 0.42, 0.2, 0.32, M.gunmetal, 0, -0.04, 0.16, 0.25);
    bx(knee, 0.3, 0.09, 0.06, M.hazard, 0, -0.45, 0.29);
    bx(knee, 0.08, 0.38, 0.08, M.steel, side * 0.23, -0.4, 0.05);
    // piston behind
    cy(knee, 0.05, 0.05, 0.44, M.steel, 0, -0.3, -0.25, 0.12);
    cy(knee, 0.07, 0.07, 0.22, M.graphite, 0, -0.46, -0.27, 0.12);
    // ankle + foot
    const ankle = new THREE.Group(); ankle.position.set(0, -0.64, 0); knee.add(ankle);
    part(ankle, UNIT.cyl, M.steel, 0.3, 0.38, 0.3, 0, 0, 0, 0, 0, Math.PI / 2);
    rb(ankle, 0.52, 0.23, 0.84, 0.07, M.darkMetal, 0, -0.07, 0.13);
    rb(ankle, 0.48, 0.16, 0.26, 0.05, M.steel, 0, -0.09, 0.5);
    bx(ankle, 0.55, 0.07, 0.22, M.armorOrange, 0, 0.035, 0.38, -0.1);
    bx(ankle, 0.54, 0.12, 0.18, M.graphite, 0, -0.11, -0.25);
    for (const z of [-0.28, 0.05, 0.5]) bx(ankle, 0.56, 0.06, 0.07, M.graphite, 0, -0.17, z);
    return { hip, knee, ankle };
  }
  const legL = buildLeg(-1), legR = buildLeg(1);

  // ---- pelvis / torso ----
  rb(body, 1.0, 0.4, 0.72, 0.1, M.darkMetal, 0, 1.52, 0);
  rb(body, 0.46, 0.36, 0.18, 0.05, M.armorOrange, 0, 1.52, 0.4, -0.08);
  bx(body, 0.28, 0.1, 0.06, M.steel, 0, 1.56, 0.49);
  for (const s of [-1, 1]) {
    cy(body, 0.12, 0.12, 0.15, M.steel, s * 0.5, 1.52, 0.05, 0, 0, Math.PI / 2);
    rb(body, 0.32, 0.35, 0.1, 0.04, M.armorOrange, s * 0.38, 1.43, 0.3, -0.2, s * 0.3, 0);
  }
  // waist joint
  cy(body, 0.36, 0.42, 0.34, M.graphite, 0, 1.82, -0.02);
  for (let i = 0; i < 3; i++) part(body, UNIT.torus, M.steel, 0.74 - i * 0.03, 0.74 - i * 0.03, 0.74 - i * 0.03, 0, 1.73 + i * 0.1, -0.02, Math.PI / 2, 0, 0);
  for (const s of [-1, 1]) {
    cy(body, 0.065, 0.065, 0.46, M.copper, s * 0.4, 1.88, 0.16, 0.18, 0, s * 0.24);
    cy(body, 0.07, 0.07, 0.12, M.steel, s * 0.43, 2.08, 0.2, 0.18, 0, s * 0.24);
  }

  // chest
  rb(body, 1.44, 1.08, 1.0, 0.14, M.gunmetal, 0, 2.37, 0.02);
  // layered chest armor
  for (const s of [-1, 1]) {
    rb(body, 0.55, 0.74, 0.17, 0.06, M.armorOrange, s * 0.39, 2.44, 0.52, -0.1, s * 0.11, 0);
    bx(body, 0.32, 0.08, 0.06, M.steel, s * 0.42, 2.69, 0.58, -0.1, s * 0.11, s * 0.12);
    bx(body, 0.1, 0.5, 0.08, M.steel, s * 0.64, 2.4, 0.54, -0.1, s * 0.11, 0);
    for (let i = 0; i < 2; i++) cy(body, 0.035, 0.035, 0.06, M.paleSteel, s * 0.5, 2.68 - i * 0.11, 0.6, Math.PI / 2, 0, 0, 8);
  }
  // upper chest / collar
  rb(body, 1.36, 0.22, 0.86, 0.07, M.darkMetal, 0, 2.92, 0.0);
  rb(body, 1.06, 0.13, 0.56, 0.04, M.armorOrange, 0, 3.01, 0.08, -0.04);
  bx(body, 0.5, 0.035, 0.34, M.hazard, 0.0, 3.075, 0.2, -0.04);
  // lower chest vents
  for (let i = 0; i < 4; i++) bx(body, 0.085, 0.045, 0.09, M.graphite, -0.16 + i * 0.105, 1.99, 0.49);
  // abdomen gorget
  rb(body, 0.72, 0.26, 0.5, 0.06, M.darkMetal, 0, 1.94, 0.34, -0.1);

  // reactor core (front)
  const coreFront = new THREE.Group(); coreFront.position.set(0, 2.43, 0.54); body.add(coreFront);
  cy(coreFront, 0.36, 0.4, 0.16, M.darkMetal, 0, 0, 0.02, Math.PI / 2, 0, 0, 18);
  part(coreFront, UNIT.torus, M.steel, 0.62, 0.62, 0.62, 0, 0, 0.105);
  part(coreFront, UNIT.torus, M.armorYellow, 0.48, 0.48, 0.48, 0, 0, 0.12);
  cy(coreFront, 0.215, 0.215, 0.08, M.coreCyan, 0, 0, 0.12, Math.PI / 2, 0, 0, 24);
  cy(coreFront, 0.11, 0.11, 0.1, hdrMat(0xd9fbff, 3.2), 0, 0, 0.15, Math.PI / 2, 0, 0, 20);
  for (let i = 0; i < 3; i++) {
    const a = i * Math.PI * 2 / 3 + 0.5;
    bx(coreFront, 0.05, 0.3, 0.04, M.steel, Math.cos(a) * 0.31, Math.sin(a) * 0.31, 0.11, 0, 0, a + Math.PI / 2);
  }
  for (const z of [0.14]) {
    const sp = new THREE.Sprite(spriteMat(0x33ccff, 0.5)); sp.position.set(0, 0, z + 0.08); sp.scale.set(1.5, 1.5, 1); coreFront.add(sp); glowSprites.push(sp);
  }

  // backpack + rear reactor
  rb(body, 1.02, 0.84, 0.36, 0.09, M.darkMetal, 0, 2.6, -0.58);
  rb(body, 0.78, 0.24, 0.2, 0.05, M.armorOrange, 0, 2.99, -0.62);
  const rear = new THREE.Group(); rear.position.set(0, 2.46, -0.78); body.add(rear);
  cy(rear, 0.31, 0.35, 0.14, M.gunmetal, 0, 0, 0, Math.PI / 2, 0, 0, 18);
  part(rear, UNIT.torus, M.steel, 0.52, 0.52, 0.52, 0, 0, -0.06);
  cy(rear, 0.18, 0.18, 0.07, M.coreCyan, 0, 0, -0.09, Math.PI / 2, 0, 0, 20);
  const rearGlow = new THREE.Sprite(spriteMat(0x33ccff, 0.55)); rearGlow.position.set(0, 0, -0.19); rearGlow.scale.set(1.6, 1.6, 1); rear.add(rearGlow); glowSprites.push(rearGlow);
  // exhaust stacks
  const exhaustTips = [];
  for (const s of [-1, 1]) {
    cy(body, 0.09, 0.115, 0.66, M.darkMetal, s * 0.38, 3.05, -0.62, -0.08);
    cy(body, 0.125, 0.125, 0.1, M.steel, s * 0.38, 3.1, -0.62, -0.08);
    part(body, UNIT.torus, M.steel, 0.24, 0.24, 0.24, s * 0.38, 3.33, -0.65, Math.PI / 2, 0, 0);
    const tip = cy(body, 0.075, 0.075, 0.04, M.coreOrange, s * 0.38, 3.36, -0.655, -0.08, 0, 0, 12, false);
    exhaustTips.push(new THREE.Vector3(s * 0.38, 3.37, -0.68));
  }
  // side radiator fins
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) bx(body, 0.09, 0.46, 0.06, M.graphite, s * 0.68, 2.45, -0.35 - i * 0.12, 0, s * 0.4, 0);

  // head
  const head = new THREE.Group(); head.position.set(0, 3.15, 0.1); body.add(head);
  cy(head, 0.17, 0.21, 0.2, M.graphite, 0, -0.13, -0.03);
  rb(head, 0.62, 0.42, 0.6, 0.08, M.gunmetal, 0, 0.03, 0.0);
  rb(head, 0.52, 0.24, 0.13, 0.04, M.steel, 0, 0.01, 0.3, 0.04);
  bx(head, 0.4, 0.075, 0.05, M.coreCyan, 0, 0.045, 0.372, 0.04);
  bx(head, 0.58, 0.11, 0.46, M.armorOrange, 0, 0.24, 0.03, -0.08);
  bx(head, 0.18, 0.08, 0.08, M.coreOrange, 0, -0.09, 0.35);
  for (const s of [-1, 1]) {
    cy(head, 0.12, 0.12, 0.1, M.darkMetal, s * 0.35, 0.02, -0.02, 0, 0, Math.PI / 2, 12);
    cy(head, 0.07, 0.07, 0.03, M.steel, s * 0.405, 0.02, -0.02, 0, 0, Math.PI / 2, 12);
    bx(head, 0.06, 0.12, 0.28, M.armorOrange, s * 0.3, 0.13, -0.1, 0, 0, s * 0.08);
  }
  cy(head, 0.026, 0.032, 0.52, M.steel, 0.22, 0.45, -0.16, -0.08);
  cy(head, 0.045, 0.045, 0.07, M.coreOrange, 0.22, 0.73, -0.18, -0.08, 0, 0, 10, false);

  // shoulders + arms
  const shoulder = (side) => {
    const g = new THREE.Group(); g.position.set(side * 1.0, 2.78, 0.0); body.add(g);
    part(g, UNIT.sphere, M.graphite, 0.62, 0.62, 0.62, 0, 0, 0);
    rb(g, 0.62, 0.56, 0.86, 0.1, M.armorOrange, side * 0.13, 0.1, 0.0, 0, 0, side * -0.14);
    rb(g, 0.5, 0.18, 0.9, 0.05, M.armorOrange, side * 0.16, 0.38, 0.0, 0, 0, side * -0.14);
    bx(g, 0.56, 0.055, 0.3, M.hazard, side * 0.2, 0.2, 0.32, 0, 0, side * -0.14);
    bx(g, 0.36, 0.09, 0.1, M.steel, side * 0.14, 0.53, -0.14, 0, 0, side * -0.14);
    cy(g, 0.055, 0.055, 0.07, M.paleSteel, side * 0.3, 0.36, 0.33, Math.PI / 2, 0, 0, 8);
    cy(g, 0.055, 0.055, 0.07, M.paleSteel, side * 0.27, 0.26, -0.38, Math.PI / 2, 0, 0, 8);
    return g;
  };
  const shL = shoulder(-1), shR = shoulder(1);

  // left arm (free)
  const armL = new THREE.Group(); armL.position.set(-1.08, 2.55, 0.04); body.add(armL);
  rb(armL, 0.36, 0.54, 0.42, 0.07, M.darkMetal, -0.04, -0.3, 0.02);
  rb(armL, 0.3, 0.26, 0.12, 0.04, M.armorOrange, -0.06, -0.3, 0.25);
  const elbowL = new THREE.Group(); elbowL.position.set(-0.05, -0.58, 0.02); armL.add(elbowL);
  part(elbowL, UNIT.cyl, M.steel, 0.34, 0.4, 0.34, 0, 0, 0, 0, 0, Math.PI / 2);
  rb(elbowL, 0.44, 0.64, 0.48, 0.07, M.gunmetal, -0.02, -0.34, 0.0);
  rb(elbowL, 0.38, 0.44, 0.13, 0.05, M.armorOrange, -0.02, -0.34, 0.25);
  bx(elbowL, 0.36, 0.09, 0.34, M.hazard, -0.02, -0.2, 0.2);
  bx(elbowL, 0.06, 0.52, 0.56, M.steel, -0.27, -0.36, 0.0);
  // fist
  rb(elbowL, 0.42, 0.3, 0.44, 0.08, M.darkMetal, -0.02, -0.77, 0.02);
  for (let i = 0; i < 3; i++) bx(elbowL, 0.11, 0.1, 0.12, M.steel, -0.15 + i * 0.13, -0.8, 0.25);

  // right arm — braced on gun grip
  const armR = new THREE.Group(); armR.position.set(1.04, 2.58, 0.08); body.add(armR);
  part(armR, UNIT.sphere, M.graphite, 0.42, 0.42, 0.42, 0, 0, 0);
  rb(armR, 0.36, 0.56, 0.42, 0.07, M.darkMetal, 0.02, -0.26, 0.18, -0.62);
  part(armR, UNIT.cyl, M.steel, 0.32, 0.4, 0.32, 0.0, -0.4, 0.42, 0, 0, Math.PI / 2);
  rb(armR, 0.4, 0.48, 0.44, 0.07, M.gunmetal, -0.06, -0.52, 0.38, -1.08, 0, 0.28);
  rb(armR, 0.34, 0.26, 0.12, 0.05, M.armorOrange, -0.06, -0.44, 0.6, -1.08, 0, 0.28);
  rb(armR, 0.34, 0.27, 0.36, 0.07, M.darkMetal, -0.19, -0.64, 0.27);
  for (let i = 0; i < 3; i++) bx(armR, 0.075, 0.08, 0.09, M.steel, -0.27 + i * 0.08, -0.67, 0.44, 0.3);

  // ---- tier 2 upgrade group ----
  const tier2 = new THREE.Group(); body.add(tier2); tier2.visible = false;
  for (const s of [-1, 1]) {
    // layered heavy pauldrons
    rb(tier2, 0.7, 0.22, 0.94, 0.06, M.armorOrange, s * 1.14, 3.22, 0.0, 0, 0, s * -0.14);
    rb(tier2, 0.3, 0.12, 0.96, 0.04, M.steel, s * 1.32, 3.1, 0.0, 0, 0, s * -0.14);
    bx(tier2, 0.62, 0.05, 0.22, M.hazard, s * 1.15, 3.345, 0.3, 0, 0, s * -0.14);
    cy(tier2, 0.07, 0.07, 0.07, M.paleSteel, s * 1.2, 3.37, -0.32, 0, 0, 0, 8);
    // hip skirts
    rb(tier2, 0.42, 0.48, 0.14, 0.05, M.armorOrange, s * 0.68, 1.6, 0.24, -0.18, s * 0.5, s * 0.08);
    bx(tier2, 0.36, 0.07, 0.05, M.steel, s * 0.72, 1.41, 0.33, -0.18, s * 0.5, s * 0.08);
    // thigh plates
    rb(tier2, 0.2, 0.42, 0.46, 0.05, M.armorOrange, s * 0.76, 1.1, 0.02, 0, 0, s * 0.06);
    // chest corner braces
    bx(tier2, 0.12, 0.62, 0.14, M.steel, s * 0.64, 2.44, 0.58, -0.1, s * 0.11, 0);
    // glowing vents on chest
    for (let i = 0; i < 2; i++) bx(tier2, 0.2, 0.04, 0.04, M.coreCyan, s * 0.38, 2.18 - i * 0.09, 0.6, -0.1, s * 0.11, 0, false);
  }
  // chest core halo
  part(tier2, UNIT.torus, M.coreCyan, 0.72, 0.72, 0.72, 0, 2.43, 0.72);
  for (let i = 0; i < 2; i++) {
    part(tier2, UNIT.torus, M.coreCyan, 0.64 - i * 0.16, 0.64 - i * 0.16, 0.64 - i * 0.16, 0, 2.46, -0.92 - i * 0.06);
  }
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + Math.PI / 4;
    bx(tier2, 0.06, 0.28, 0.07, M.coreCyan, Math.cos(a) * 0.26, 2.46 + Math.sin(a) * 0.26, -0.9, 0, 0, a, false);
  }
  // second antenna
  cy(tier2, 0.022, 0.028, 0.4, M.steel, -0.22, 3.42, -0.16, -0.08);
  bx(tier2, 0.34, 0.08, 0.26, M.armorYellow, 0, 3.1, 0.28, -0.04);
  // left forearm shield
  bx(tier2, 0.08, 0.52, 0.64, M.gunmetal, -0.31, -0.34, 0.02, 0, 0, 0.02);

  // ---- tier 3 upgrade group ----
  const tier3 = new THREE.Group(); body.add(tier3); tier3.visible = false;
  // shoulder rocket pods
  for (const s of [-1, 1]) {
    const pod = new THREE.Group(); pod.position.set(s * 1.12, 3.55, -0.08); tier3.add(pod);
    rb(pod, 0.5, 0.44, 0.86, 0.08, M.gunmetal, 0, 0, 0);
    rb(pod, 0.54, 0.17, 0.56, 0.05, M.armorOrange, 0, 0.17, -0.04);
    bx(pod, 0.46, 0.065, 0.72, M.hazard, 0, 0.02, 0.05);
    for (let ix = -1; ix <= 1; ix++) for (let iy = -1; iy <= 1; iy++) {
      if (ix === 0 && iy === 0) continue;
      cy(pod, 0.075, 0.075, 0.12, M.graphite, ix * 0.12, iy * 0.1 - 0.02, 0.46, Math.PI / 2, 0, 0, 12);
      cy(pod, 0.052, 0.052, 0.05, M.coreRed, ix * 0.12, iy * 0.1 - 0.02, 0.51, Math.PI / 2, 0, 0, 10, false);
    }
    // pod struts
    bx(pod, 0.16, 0.26, 0.36, M.darkMetal, -s * 0.22, -0.26, 0, 0, 0, s * 0.35);
    // titan horn fins
    rb(tier3, 0.12, 0.56, 0.3, 0.04, M.armorOrange, s * 0.38, 3.6, -0.06, -0.2, 0, s * -0.28);
    bx(tier3, 0.06, 0.36, 0.1, M.steel, s * 0.46, 3.84, -0.14, -0.2, 0, s * -0.28);
    // shoulder sidewalk armor slabs
    bx(tier3, 0.12, 0.46, 0.62, M.armorYellow, s * 1.43, 3.12, 0.0, 0, 0, s * -0.14);
  }
  // halo reactor ring behind back
  const halo = new THREE.Group(); halo.position.set(0, 2.95, -0.92); tier3.add(halo);
  part(halo, UNIT.torus, M.darkMetal, 1.78, 1.78, 1.78, 0, 0.1, 0);
  part(halo, UNIT.torus, M.coreCyan, 1.5, 1.5, 1.5, 0, 0.1, -0.03, 0, 0, 0, false);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    bx(halo, 0.1, 0.16, 0.14, M.steel, Math.cos(a) * 0.82, 0.1 + Math.sin(a) * 0.82, 0.02, 0, 0, a);
  }
  // heavy collar & chest bars
  rb(tier3, 1.56, 0.24, 1.06, 0.08, M.darkMetal, 0, 2.86, 0.0);
  for (const s of [-1, 1]) {
    bx(tier3, 0.1, 0.86, 0.12, M.steel, s * 0.73, 2.4, 0.5, -0.1, s * 0.11, 0);
    bx(tier3, 0.16, 0.28, 0.1, M.coreOrange, s * 0.68, 1.86, 0.31, -0.08, s * 0.3, 0, false);
  }
  rb(tier3, 0.34, 0.14, 0.16, 0.04, M.steel, 0, 3.24, 0.38, -0.08);
  bx(tier3, 0.2, 0.05, 0.06, M.coreCyan, 0, 3.25, 0.47, -0.08, 0, 0, false);

  // gun mount
  const gunMount = new THREE.Group();
  gunMount.position.set(0.86, 2.14, 0.34);
  body.add(gunMount);

  return {
    group: root, body, head, armL, elbowL, armR, shL, shR, legL, legR, tier2, tier3, gunMount, glowSprites, exhaustTips,
    baseGun: new THREE.Vector3(0.86, 2.14, 0.34)
  };
}

/* =========================================================================
   ZOMBIES
   ========================================================================= */
export const ZOMBIE_TYPES = {
  walker: { name: 'WALKER', hp: 36, speed: 2.35, dmg: 9, radius: 0.62, scale: 1.0, range: 1.35, scrap: [2, 4], attackCd: 1.05, skin: 0x6d8265, skinDark: 0x41543c, cloth: 0x3c4c56, pants: 0x3a3a30, eye: 0x9dff5a, lean: 0.08, armPose: -1.2, bulk: 1.0, score: 10 },
  runner: { name: 'RUNNER', hp: 24, speed: 4.45, dmg: 6, radius: 0.55, scale: 0.92, range: 1.3, scrap: [2, 4], attackCd: 0.72, skin: 0x9a8e73, skinDark: 0x5e5440, cloth: 0x7a2b22, pants: 0x25272a, eye: 0xffc857, lean: 0.36, armPose: -1.45, bulk: 0.86, score: 14 },
  spitter: { name: 'SPITTER', hp: 56, speed: 1.8, dmg: 11, radius: 0.72, scale: 1.06, range: 11, scrap: [5, 7], attackCd: 2.5, skin: 0x6f9a45, skinDark: 0x3e612c, cloth: 0x8a7c33, pants: 0x333624, eye: 0xbaff3e, lean: 0.14, armPose: -1.05, bulk: 1.1, ranged: true, score: 22 },
  brute: { name: 'BRUTE', hp: 220, speed: 1.5, dmg: 24, radius: 1.15, scale: 1.5, range: 2.1, scrap: [10, 15], attackCd: 1.45, skin: 0x5d6f5a, skinDark: 0x384435, cloth: 0x353a36, pants: 0x25251f, eye: 0xff5b38, lean: 0.16, armPose: -0.8, bulk: 1.45, score: 60 },
  boss: { name: 'ABOMINATION', hp: 1750, speed: 1.32, dmg: 34, radius: 1.65, scale: 2.1, range: 2.9, scrap: [55, 70], attackCd: 1.8, skin: 0x4e5e50, skinDark: 0x2c372e, cloth: 0x2c2d2c, pants: 0x1d1c1a, eye: 0xff3218, lean: 0.12, armPose: -0.75, bulk: 1.6, score: 300 }
};

export function createZombie(typeKey, M) {
  const cfg = ZOMBIE_TYPES[typeKey];
  const root = new THREE.Group();
  const baseMats = {
    skin: new THREE.MeshStandardMaterial({ color: cfg.skin, roughness: 0.82, metalness: 0.02 }),
    skinDark: new THREE.MeshStandardMaterial({ color: cfg.skinDark, roughness: 0.9 }),
    cloth: new THREE.MeshStandardMaterial({ color: cfg.cloth, roughness: 0.95 }),
    pants: new THREE.MeshStandardMaterial({ color: cfg.pants, roughness: 0.95 }),
    gore: new THREE.MeshStandardMaterial({ color: 0x4a1512, roughness: 0.55, metalness: 0.05 }),
    bone: new THREE.MeshStandardMaterial({ color: 0xcfc7a8, roughness: 0.65 }),
    metal: M ? M.rust : new THREE.MeshStandardMaterial({ color: 0x5d4a3a, roughness: 0.8, metalness: 0.5 })
  };
  const mats = {};
  for (const k in baseMats) mats[k] = baseMats[k].clone();
  const eyeMat = hdrMat(cfg.eye, 2.8);
  const glowMat = typeKey === 'spitter' ? hdrMat(0x9dff38, 1.8) : typeKey === 'boss' ? hdrMat(0xff3a17, 2.6) : null;
  const bulk = cfg.bulk;
  const w = 0.64 * bulk; // torso width

  const body = new THREE.Group(); root.add(body);
  const torso = new THREE.Group(); torso.position.set(0, 0.92, 0); torso.rotation.x = cfg.lean; body.add(torso);

  // pelvis
  rb(torso, w * 0.82, 0.28, 0.34 * bulk, 0.08, mats.pants, 0, 0.02, 0, 0, 0, 0, true);
  // torso rag shirt
  rb(torso, w, 0.66, 0.4 * bulk, 0.14, mats.cloth, 0, 0.42, 0);
  // exposed flesh / torn shirt
  rb(torso, w * 0.62, 0.3, 0.41 * bulk, 0.1, mats.skin, 0.02, 0.6, 0.005);
  bx(torso, w * 0.36, 0.3, 0.03, mats.cloth, -w * 0.23, 0.34, 0.205 * bulk + 0.005, 0, 0, 0.2);
  // ragged cloth strips
  for (let i = 0; i < 3; i++) bx(torso, w * 0.12, rand(0.18, 0.36), 0.035, i === 0 ? mats.gore : mats.cloth, (-0.26 + i * 0.26) * w, 0.04 - rand(0, 0.06), 0.19 * bulk, 0, 0, rand(-0.15, 0.15));
  // belt
  bx(torso, w * 0.86, 0.075, 0.37 * bulk, mats.gore, 0, 0.09, 0.02);

  for (const s of [-1, 1]) {
    // ribs / gore
    if (typeKey === 'brute' || typeKey === 'boss') {
      for (let i = 0; i < 3; i++) bx(torso, 0.16 * bulk, 0.045, 0.04, mats.bone, s * w * 0.29, 0.5 + i * 0.08, 0.21 * bulk, 0, 0, s * 0.2);
    }
  }

  // legs
  const makeLeg = (s) => {
    const leg = new THREE.Group(); leg.position.set(s * 0.21 * bulk, 0.86, 0); body.add(leg);
    bx(leg, 0.25 * bulk, 0.46, 0.27 * bulk, mats.pants, 0, -0.22, 0);
    part(leg, UNIT.sphere, mats.skinDark, 0.26 * bulk, 0.2, 0.25 * bulk, 0, -0.45, 0.02);
    bx(leg, 0.2 * bulk, 0.4, 0.22 * bulk, mats.pants, 0, -0.63, 0.03);
    // torn shin / exposed skin
    bx(leg, 0.16 * bulk, 0.17, 0.185 * bulk, mats.skin, 0, -0.66, 0.045);
    const foot = bx(leg, 0.24 * bulk, 0.13, 0.44 * bulk, mats.gore, 0, -0.86, 0.12);
    for (let i = 0; i < 3; i++) bx(leg, 0.05 * bulk, 0.06, 0.12, mats.bone, (i - 1) * 0.075 * bulk, -0.85, 0.37);
    return leg;
  };
  const legL = makeLeg(-1), legR = makeLeg(1);

  // arms — reaching forward
  const makeArm = (s, heavy = 1) => {
    const arm = new THREE.Group();
    arm.position.set(s * (w * 0.56), 0.66, 0.03);
    torso.add(arm);
    arm.rotation.x = cfg.armPose;
    arm.rotation.z = s * 0.16;
    const aw = 0.19 * bulk * heavy;
    const len = typeKey === 'brute' || typeKey === 'boss' ? 0.48 : 0.56;
    // sleeve / shoulder
    part(arm, UNIT.sphere, mats.cloth, aw * 1.55, aw * 1.5, aw * 1.55, 0, 0, 0);
    bx(arm, aw, len * 0.52, aw, mats.cloth, 0, -len * 0.24, 0);
    // exposed upper arm & elbow
    bx(arm, aw * 0.82, len * 0.24, aw * 0.82, mats.skin, 0, -len * 0.53, 0);
    part(arm, UNIT.sphere, mats.skinDark, aw, aw, aw, 0, -len * 0.62, 0);
    const elbow = new THREE.Group(); elbow.position.set(0, -len * 0.62, 0); arm.add(elbow);
    elbow.rotation.x = 0.25;
    bx(elbow, aw * 0.8, len * 0.62, aw * 0.8, mats.skin, 0, -len * 0.3, 0);
    // torn sleeve strip
    bx(elbow, aw * 0.95, 0.16, aw * 0.95, mats.cloth, 0, -len * 0.12, 0);
    // hand + claw fingers
    const hand = new THREE.Group(); hand.position.set(0, -len * 0.64, 0.0); elbow.add(hand);
    part(hand, UNIT.sphere, mats.skinDark, aw * 1.15, aw * 0.98, aw * 1.28, 0, 0, 0.02);
    for (let i = 0; i < 3; i++) {
      bx(hand, aw * 0.2, aw * 0.62, aw * 0.2, mats.bone, (i - 1) * aw * 0.32, -aw * 0.5, 0.09, 0.5, 0, 0);
    }
    return { arm, elbow, hand };
  };
  const armL = makeArm(-1);
  const armR = makeArm(1, typeKey === 'brute' || typeKey === 'boss' ? 1.28 : 1);

  // head
  const head = new THREE.Group(); head.position.set(0, 0.82, 0.03); torso.add(head);
  head.rotation.x = -cfg.lean * 0.6;
  cy(head, 0.12 * bulk, 0.14 * bulk, 0.14, mats.skinDark, 0, 0.04, 0, 0, 0, 0, 10);
  part(head, UNIT.sphere, mats.skin, 0.48 * bulk, 0.58 * bulk, 0.5 * bulk, 0, 0.3, 0.01);
  // jaw
  const jaw = rb(head, 0.34 * bulk, 0.15 * bulk, 0.3 * bulk, 0.05, mats.skinDark, 0, 0.13, 0.1, 0.2);
  bx(head, 0.26 * bulk, 0.055, 0.2 * bulk, mats.gore, 0, 0.185, 0.17, 0.2);
  for (let i = 0; i < 4; i++) bx(head, 0.035, 0.05, 0.035, mats.bone, (i - 1.5) * 0.06 * bulk, 0.2, 0.255 * bulk, 0.1);
  // brows
  bx(head, 0.42 * bulk, 0.055, 0.12, mats.skinDark, 0, 0.42, 0.19, -0.16);
  // eyes
  for (const s of [-1, 1]) {
    bx(head, 0.085 * bulk, 0.055, 0.04, eyeMat, s * 0.105 * bulk, 0.33, 0.243 * bulk, 0, 0, s * 0.15, false);
  }
  // hair / scalp scraps
  if (typeKey === 'walker' || typeKey === 'spitter') {
    bx(head, 0.38 * bulk, 0.08, 0.34 * bulk, mats.pants, 0, 0.57, -0.02, 0.05);
    bx(head, 0.12 * bulk, 0.22, 0.3 * bulk, mats.pants, -0.22 * bulk, 0.45, -0.05, 0, 0, 0.15);
  }
  if (typeKey === 'runner') {
    // hood
    rb(head, 0.56, 0.34, 0.5, 0.12, mats.cloth, 0, 0.5, -0.06);
    rb(head, 0.62, 0.3, 0.3, 0.08, mats.cloth, 0, 0.36, -0.25, -0.45);
  }

  if (typeKey === 'spitter') {
    // toxic sacs
    for (const [x, y, z, sc] of [[0, 0.58, -0.25, 0.6], [0.18, 0.36, -0.28, 0.36], [-0.2, 0.44, -0.26, 0.4], [0.02, 0.3, 0.2, 0.26]]) {
      const sac = part(torso, UNIT.sphere, glowMat, sc, sc * 1.05, sc, x, y, z, 0, 0, 0, false);
      sac.material = new THREE.MeshStandardMaterial({ color: 0x5c9a2a, emissive: 0x7dff2c, emissiveIntensity: 1.15, roughness: 0.35, transparent: true, opacity: 0.93 });
      mats['sac' + x] = sac.material;
    }
    // tox drips at mouth
    bx(head, 0.1, 0.18, 0.06, glowMat, 0, 0.07, 0.26, 0.1, 0, 0, false);
  }
  if (typeKey === 'brute') {
    // scrap armor
    const armorMat = mats.metal;
    rb(torso, 0.86, 0.46, 0.12, 0.04, armorMat, 0, 0.47, 0.29, -0.05);
    bx(torso, 0.94, 0.08, 0.15, mats.bone, 0, 0.7, 0.26);
    for (const s of [-1, 1]) {
      part(torso, UNIT.sphere, armorMat, 0.62, 0.48, 0.68, s * 0.52 * bulk, 0.68, 0);
      cy(torso, 0.07, 0.07, 0.06, mats.bone, s * 0.55, 0.82, 0.15, Math.PI / 2, 0, 0, 8);
      // spiked knuckles
      for (let i = 0; i < 3; i++) part(armR.hand, UNIT.cone, mats.bone, 0.1, 0.28, 0.1, (i - 1) * 0.11, -0.04, 0.2, 1.4, 0, 0);
    }
    // back spikes
    for (let i = 0; i < 3; i++) part(torso, UNIT.cone, mats.bone, 0.16, 0.44, 0.16, (i - 1) * 0.26, 0.62, -0.32, -1.0, 0, 0);
  }
  if (typeKey === 'boss') {
    // abomination armor + magma core
    rb(torso, 1.05, 0.5, 0.16, 0.06, mats.metal, 0, 0.46, 0.35, -0.06);
    for (const s of [-1, 1]) {
      part(torso, UNIT.sphere, mats.metal, 0.88, 0.7, 0.95, s * 0.6 * bulk, 0.66, 0);
      // horns
      part(head, UNIT.cone, mats.bone, 0.2, 0.66, 0.2, s * 0.3, 0.56, 0.02, s * -0.15, 0, s * -0.65);
      part(head, UNIT.cone, mats.bone, 0.12, 0.34, 0.12, s * 0.48, 0.76, 0.0, s * -0.1, 0, s * -1.05);
      // chest ribs
      for (let i = 0; i < 4; i++) bx(torso, 0.28, 0.055, 0.07, mats.bone, s * 0.22, 0.56 - i * 0.09, 0.37, 0, 0, s * -0.2);
      // back spikes
      for (let i = 0; i < 3; i++) part(torso, UNIT.cone, mats.bone, 0.2, 0.62, 0.2, s * (0.26 + i * 0.1), 0.66 - i * 0.14, -0.32, -1.0, 0, s * 0.3);
    }
    const core = part(torso, UNIT.sphere, glowMat, 0.42, 0.42, 0.24, 0, 0.44, 0.38, 0, 0, 0, false);
    // magma veins
    for (let i = 0; i < 5; i++) bx(torso, 0.045, rand(0.2, 0.42), 0.035, glowMat, rand(-0.42, 0.42), rand(0.2, 0.68), 0.345, rand(-0.3, 0.3), 0, rand(-0.4, 0.4), false);
    // claw blades on right hand
    for (let i = 0; i < 3; i++) part(armR.hand, UNIT.cone, mats.metal, 0.13, 0.54, 0.13, (i - 1) * 0.13, -0.08, 0.28, 1.35, 0, 0);
    // tentacle cables
    for (let i = 0; i < 4; i++) cy(torso, 0.06, 0.06, 0.56, mats.gore, (i - 1.5) * 0.22, 0.22, -0.4, -0.5, 0, 0);
  }

  // collect materials for hit flash
  const flashMats = Object.values(mats);
  for (const m of flashMats) { if (m.emissive) m.userData.baseEmissive = m.emissive.getHex(); }

  root.scale.setScalar(cfg.scale);
  root.userData.parts = { body, torso, head, jaw, legL, legR, armL, armR };
  root.userData.flashMats = flashMats.filter(m => m.emissive);
  root.userData.eyeMat = eyeMat;
  return root;
}

/* =========================================================================
   ENVIRONMENT PROPS
   ========================================================================= */
export function createBarrier(M, length = 3.2) {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-0.4, 0); shape.lineTo(0.4, 0); shape.lineTo(0.31, 0.2); shape.lineTo(0.16, 0.78);
  shape.lineTo(-0.16, 0.78); shape.lineTo(-0.31, 0.2); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 2, steps: 1 });
  geo.translate(0, 0, -length / 2);
  const body = new THREE.Mesh(geo, M.concrete);
  body.castShadow = true; body.receiveShadow = true; g.add(body);
  // hazard top cap
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.29, 0.045, length * 0.86), M.hazard);
  cap.position.set(0, 0.79, 0); cap.castShadow = true; cap.receiveShadow = true; g.add(cap);
  // steel loops
  for (const z of [-length * 0.3, length * 0.3]) {
    const loop = new THREE.Mesh(UNIT.torus, M.steel);
    loop.scale.set(0.24, 0.24, 0.24); loop.position.set(0, 0.86, z); loop.rotation.y = Math.PI / 2; loop.castShadow = true; g.add(loop);
    const base = new THREE.Mesh(UNIT.box, M.steel); base.scale.set(0.08, 0.08, 0.16); base.position.set(0, 0.82, z); g.add(base);
  }
  // rebar at ends
  for (const s of [-1, 1]) {
    const rb1 = new THREE.Mesh(UNIT.cylLow, M.rust); rb1.scale.set(0.05, 0.42, 0.05); rb1.position.set(0.06, 0.55, s * (length / 2 + 0.2)); rb1.rotation.set(s * 0.45, 0, 0.1); g.add(rb1);
    const rb2 = new THREE.Mesh(UNIT.cylLow, M.rust); rb2.scale.set(0.045, 0.3, 0.045); rb2.position.set(-0.1, 0.66, s * (length / 2 + 0.1)); rb2.rotation.set(s * 0.7, 0, -0.15); g.add(rb2);
  }
  return g;
}

export function createContainer(M, color = '#3f5d64', label = 'HELIX') {
  const g = new THREE.Group();
  const W = 2.7, H = 2.75, D = 6.3;
  const sideTex = createContainerTexture(color, label);
  const sideMat = new THREE.MeshStandardMaterial({ map: sideTex, metalness: 0.5, roughness: 0.6, bumpMap: M.concrete.bumpMap, bumpScale: 0.04 });
  const endTex = createContainerTexture(color, label, false);
  const endMat = new THREE.MeshStandardMaterial({ map: endTex, metalness: 0.5, roughness: 0.6 });
  // BoxGeometry groups: +x, -x, +y, -y, +z, -z
  const mats = [sideMat, sideMat, M.roof, M.roof, endMat, endMat];
  const body = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), mats);
  body.position.y = H / 2 + 0.06; body.castShadow = true; body.receiveShadow = true; g.add(body);
  // frame rails
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = new THREE.Mesh(UNIT.box, M.darkMetal); post.scale.set(0.16, H + 0.08, 0.16); post.position.set(sx * W / 2, H / 2 + 0.06, sz * D / 2); post.castShadow = true; g.add(post);
    }
    const top = new THREE.Mesh(UNIT.box, M.darkMetal); top.scale.set(0.14, 0.15, D); top.position.set(sx * W / 2, H + 0.02, 0); top.castShadow = true; g.add(top);
    const bot = new THREE.Mesh(UNIT.box, M.darkMetal); bot.scale.set(0.14, 0.2, D); bot.position.set(sx * W / 2, 0.12, 0); g.add(bot);
  }
  for (const sz of [-1, 1]) {
    const top = new THREE.Mesh(UNIT.box, M.darkMetal); top.scale.set(W, 0.14, 0.14); top.position.set(0, H + 0.02, sz * D / 2); g.add(top);
  }
  // door lock rods on +z end
  for (const x of [-0.55, 0.55]) {
    const rod = new THREE.Mesh(UNIT.cylLow, M.steel); rod.scale.set(0.055, H * 0.95, 0.055); rod.position.set(x, H / 2 + 0.06, D / 2 + 0.09); g.add(rod);
    for (const y of [0.35, H / 2, H - 0.4]) {
      const h = new THREE.Mesh(UNIT.box, M.steel); h.scale.set(0.22, 0.09, 0.1); h.position.set(x, y + 0.06, D / 2 + 0.1); g.add(h);
    }
  }
  return g;
}

export function createBarrel(M, colorMat = null, burning = false) {
  const g = new THREE.Group();
  const paint = colorMat || new THREE.MeshStandardMaterial({ map: createMetalTexture('#7c3d22', { chips: '#4b2d1e', dark: '#17110e', scratch: 0.6 }), metalness: 0.55, roughness: 0.62 });
  const drum = new THREE.Mesh(UNIT.cyl, paint);
  drum.scale.set(0.74, 0.98, 0.74); drum.position.y = 0.49; drum.castShadow = true; drum.receiveShadow = true; g.add(drum);
  for (const y of [0.2, 0.5, 0.8]) {
    const ring = new THREE.Mesh(UNIT.torus, M.rust); ring.scale.set(0.79, 0.79, 0.4); ring.position.y = y; ring.rotation.x = Math.PI / 2; g.add(ring);
  }
  const top = new THREE.Mesh(UNIT.cyl, M.darkMetal); top.scale.set(0.72, 0.05, 0.72); top.position.y = 0.985; g.add(top);
  if (burning) {
    const flame = new THREE.Mesh(UNIT.cyl, M.coreOrange); flame.scale.set(0.58, 0.03, 0.58); flame.position.y = 1.015; g.add(flame);
    const sprites = [];
    for (let i = 0; i < 3; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: createGlowTexture(96), color: i === 0 ? 0xffa12b : 0xff5a16, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.85, depthWrite: false }));
      s.position.set(rand(-0.1, 0.1), 1.3 + i * 0.2, rand(-0.1, 0.1)); s.scale.set(1.5 - i * 0.25, 1.8 - i * 0.3, 1); g.add(s); sprites.push(s);
    }
    g.userData.flames = sprites;
  }
  return g;
}

export function createFloodLight(M) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(UNIT.cyl, M.darkMetal); pole.scale.set(0.22, 7.4, 0.22); pole.position.y = 3.7; pole.castShadow = true; g.add(pole);
  const base = new THREE.Mesh(UNIT.box, M.concreteDark); base.scale.set(0.8, 0.35, 0.8); base.position.y = 0.17; g.add(base);
  const arm = new THREE.Mesh(UNIT.box, M.darkMetal); arm.scale.set(0.16, 0.16, 1.8); arm.position.set(0, 7.25, 0.78); arm.rotation.x = -0.16; g.add(arm);
  const housing = new THREE.Mesh(UNIT.box, M.gunmetal); housing.scale.set(0.95, 0.36, 0.56); housing.position.set(0, 7.02, 1.62); housing.rotation.x = 0.55; housing.castShadow = true; g.add(housing);
  const lens = new THREE.Mesh(UNIT.box, hdrMat(0xffe3b3, 2.0)); lens.scale.set(0.82, 0.06, 0.44); lens.position.set(0, 6.87, 1.74); lens.rotation.x = 0.55; g.add(lens);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: createGlowTexture(128), color: 0xffc37a, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.65, depthWrite: false }));
  glow.position.set(0, 6.8, 1.85); glow.scale.set(3.2, 3.2, 1); g.add(glow);
  g.userData.lightPos = new THREE.Vector3(0, 6.6, 2.0);
  return g;
}

export function createWreckedCar(M) {
  const g = new THREE.Group();
  // chassis body
  rb(g, 1.85, 0.52, 4.1, 0.14, M.rust, 0, 0.62, 0);
  rb(g, 1.7, 0.34, 1.65, 0.18, M.gunmetal, 0, 1.05, -0.25);
  rb(g, 1.55, 0.46, 0.9, 0.12, M.rust, 0, 0.88, 1.45, -0.08);
  // windows
  bx(g, 1.42, 0.22, 0.04, M.glass, 0, 1.12, 0.58, 0.35);
  bx(g, 1.42, 0.22, 0.04, M.glass, 0, 1.12, -1.08, -0.35);
  for (const s of [-1, 1]) bx(g, 0.04, 0.22, 1.1, M.glass, s * 0.84, 1.1, -0.25);
  // wheels
  for (const sx of [-1, 1]) for (const sz of [-1.25, 1.3]) {
    cy(g, 0.4, 0.4, 0.28, M.rubber, sx * 0.96, 0.4, sz, 0, 0, Math.PI / 2, 16);
    cy(g, 0.2, 0.2, 0.3, M.rust, sx * 0.97, 0.4, sz, 0, 0, Math.PI / 2, 12);
  }
  // bumpers, lights
  bx(g, 1.92, 0.2, 0.2, M.darkMetal, 0, 0.48, 2.08);
  bx(g, 1.92, 0.2, 0.2, M.darkMetal, 0, 0.48, -2.08);
  for (const s of [-1, 1]) bx(g, 0.36, 0.16, 0.05, M.coreYellow, s * 0.58, 0.72, 1.93, 0, 0, 0, false);
  // hood open / engine block
  rb(g, 1.2, 0.3, 0.8, 0.08, M.graphite, 0, 0.94, 1.25, -0.22);
  for (let i = 0; i < 3; i++) cy(g, 0.08, 0.08, 0.2, M.steel, (i - 1) * 0.32, 1.1, 1.2, 0.4, 0, 0, 10);
  // rust/damage plates
  bx(g, 0.9, 0.34, 0.06, M.armorOrange, 0.42, 0.68, 2.03, 0, 0, -0.08);
  return g;
}

export function createRuinedPillar(M, height = 7) {
  const g = new THREE.Group();
  const col = new THREE.Mesh(UNIT.box, M.concreteDark); col.scale.set(1.05, height, 1.05); col.position.y = height / 2; col.castShadow = true; col.receiveShadow = true; g.add(col);
  const base = new THREE.Mesh(UNIT.box, M.concrete); base.scale.set(1.45, 0.55, 1.45); base.position.y = 0.27; base.castShadow = true; g.add(base);
  const cap = new THREE.Mesh(UNIT.box, M.concrete); cap.scale.set(1.3, 0.3, 1.3); cap.position.y = height + 0.1; cap.castShadow = true; g.add(cap);
  // broken top
  const brk = new THREE.Mesh(new THREE.DodecahedronGeometry(0.6, 0), M.concreteDark); brk.position.set(0.3, height + 0.25, 0); brk.rotation.set(0.4, 0.2, 0.7); brk.castShadow = true; g.add(brk);
  // rebar sticking out
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(UNIT.cylLow, M.rust); b.scale.set(0.055, 1.3, 0.055); b.position.set((i - 1.5) * 0.28, height + 0.62, (i % 2 - 0.5) * 0.32); b.rotation.set(rand(-0.35, 0.35), 0, rand(-0.35, 0.35)); g.add(b);
  }
  // hazard band
  const band = new THREE.Mesh(UNIT.box, M.hazard); band.scale.set(1.08, 0.42, 1.08); band.position.y = 1.35; g.add(band);
  return g;
}

export function createFencePanel(M, width = 3.2, height = 2.5) {
  const g = new THREE.Group();
  if (!M.fenceMat) {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128; const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 128, 128);
    ctx.strokeStyle = 'rgba(112,120,118,0.95)'; ctx.lineWidth = 2;
    for (let i = -128; i < 256; i += 18) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 128, 128); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(i, 128); ctx.lineTo(i + 128, 0); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(110,68,38,0.55)';
    for (let i = 0; i < 24; i++) ctx.fillRect(rand(128), rand(128), rand(3, 14), rand(2, 8));
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    M.fenceMat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.25, side: THREE.DoubleSide, metalness: 0.6, roughness: 0.6, color: 0xaab4b1 });
  }
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), M.fenceMat);
  mesh.position.y = height / 2 + 0.1; mesh.castShadow = false; g.add(mesh);
  // posts + rails
  for (const s of [-1, 1]) {
    const post = new THREE.Mesh(UNIT.cylLow, M.rust); post.scale.set(0.15, height + 0.65, 0.15); post.position.set(s * width / 2, (height + 0.65) / 2, 0); post.castShadow = true; g.add(post);
  }
  const topRail = new THREE.Mesh(UNIT.cylLow, M.darkMetal); topRail.scale.set(0.09, width, 0.09); topRail.rotation.z = Math.PI / 2; topRail.position.y = height + 0.08; g.add(topRail);
  const barb = new THREE.Mesh(UNIT.cylLow, M.rust); barb.scale.set(0.06, width, 0.06); barb.rotation.z = Math.PI / 2; barb.position.y = height + 0.34; g.add(barb);
  return g;
}

export function createShed(M) {
  const g = new THREE.Group();
  const floor = new THREE.Mesh(UNIT.box, M.concreteDark); floor.scale.set(9, 0.3, 7); floor.position.y = 0.15; floor.receiveShadow = true; g.add(floor);
  // back wall corrugated
  const wall = new THREE.Mesh(UNIT.box, M.corrugated); wall.scale.set(9, 5.2, 0.22); wall.position.set(0, 2.7, -3.4); wall.castShadow = true; g.add(wall);
  const side = new THREE.Mesh(UNIT.box, M.corrugatedRust); side.scale.set(0.22, 5.2, 6.8); side.position.set(-4.4, 2.7, 0); side.castShadow = true; g.add(side);
  // roof sloped with jagged hole
  const roof = new THREE.Mesh(UNIT.box, M.corrugatedRust); roof.scale.set(9.8, 0.2, 7.6); roof.position.set(0.2, 5.6, 0.1); roof.rotation.z = -0.1; roof.rotation.x = 0.05; roof.castShadow = true; g.add(roof);
  // frame beams
  for (const x of [-4.3, 0, 4.3]) {
    const beam = new THREE.Mesh(UNIT.box, M.darkMetal); beam.scale.set(0.22, 5.7, 0.22); beam.position.set(x, 2.85, 3.25); beam.castShadow = true; g.add(beam);
  }
  const lintel = new THREE.Mesh(UNIT.box, M.darkMetal); lintel.scale.set(9.4, 0.3, 0.28); lintel.position.set(0, 5.5, 3.25); g.add(lintel);
  // interior shelves/workbench
  for (const x of [-2.8, 1.4]) {
    const bench = new THREE.Mesh(UNIT.box, M.rust); bench.scale.set(1.9, 0.16, 0.9); bench.position.set(x, 1.1, -2.75); bench.castShadow = true; g.add(bench);
    for (const sx of [-0.8, 0.8]) {
      const leg = new THREE.Mesh(UNIT.box, M.darkMetal); leg.scale.set(0.1, 1.1, 0.8); leg.position.set(x + sx, 0.55, -2.75); g.add(leg);
    }
    // crates
    const crate = new THREE.Mesh(UNIT.box, M.armorOrange); crate.scale.set(0.55, 0.4, 0.5); crate.position.set(x + rand(-0.5, 0.5), 1.38, -2.75); crate.rotation.y = rand(-0.3, 0.3); g.add(crate);
  }
  // string of dim caged bulbs
  for (let i = 0; i < 4; i++) {
    const bulb = new THREE.Mesh(UNIT.sphereLow, hdrMat(0xffb35e, 1.5)); bulb.scale.set(0.16, 0.22, 0.16); bulb.position.set(-3 + i * 2, 4.45, 1.9); g.add(bulb);
    const wire = new THREE.Mesh(UNIT.cylLow, M.rubber); wire.scale.set(0.025, 0.9, 0.025); wire.position.set(-3 + i * 2, 4.95, 1.9); g.add(wire);
  }
  return g;
}

export function createDistantCity(M) {
  const g = new THREE.Group();
  // lit window texture
  const [c, ctx] = [document.createElement('canvas'), null];
  c.width = 128; c.height = 256; const x2 = c.getContext('2d');
  x2.fillStyle = '#070b0d'; x2.fillRect(0, 0, 128, 256);
  for (let y = 8; y < 256; y += 16) for (let x = 6; x < 128; x += 14) {
    const r = Math.random();
    x2.fillStyle = r < 0.13 ? 'rgba(255,186,95,0.95)' : r < 0.2 ? 'rgba(100,200,230,0.8)' : 'rgba(10,16,19,0.9)';
    x2.fillRect(x, y, 8, 9);
  }
  const winTex = new THREE.CanvasTexture(c); winTex.colorSpace = THREE.SRGBColorSpace;
  const bMat = new THREE.MeshStandardMaterial({ color: 0x131a1e, roughness: 0.9, metalness: 0.1, map: winTex, emissive: 0x36302a, emissiveMap: winTex, emissiveIntensity: 0.55 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x0b1013, roughness: 0.95 });
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + rand(-0.08, 0.08);
    const d = rand(46, 68);
    const w = rand(6, 14), d2 = rand(6, 12), h = rand(8, 26) * (0.6 + Math.random() * 0.8);
    const b = new THREE.Mesh(UNIT.box, i % 3 === 0 ? bMat : darkMat);
    b.scale.set(w, h, d2); b.position.set(Math.cos(a) * d, h / 2 - 0.5, Math.sin(a) * d); b.rotation.y = -a; g.add(b);
    // rooftop water tank / antenna
    if (i % 4 === 0) { const ant = new THREE.Mesh(UNIT.cylLow, darkMat); ant.scale.set(0.3, 6, 0.3); ant.position.set(Math.cos(a) * d, h + 2.5, Math.sin(a) * d); g.add(ant); }
  }
  // distant smoke stacks
  for (const [x, z, h] of [[-38, -42, 30], [36, -40, 24], [48, 22, 26]]) {
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 2.0, h, 12), darkMat); stack.position.set(x, h / 2, z); g.add(stack);
    const rim = new THREE.Mesh(UNIT.box, hdrMat(0xff5a1f, 1.5)); rim.scale.set(2.4, 0.25, 2.4); rim.position.set(x, h, z); g.add(rim);
  }
  return g;
}

export function createScrapPile(M) {
  const g = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const mat = pick([M.rust, M.darkMetal, M.gunmetal, M.armorOrange, M.corrugatedRust]);
    const m = new THREE.Mesh(UNIT.box, mat);
    m.scale.set(rand(0.25, 1.2), rand(0.12, 0.4), rand(0.3, 1.0));
    m.position.set(rand(-0.9, 0.9), rand(0.08, 0.45), rand(-0.7, 0.7));
    m.rotation.set(rand(-0.5, 0.5), rand(3), rand(-0.5, 0.5)); m.castShadow = true; g.add(m);
  }
  const tire = new THREE.Mesh(UNIT.torus, M.rubber); tire.scale.set(0.9, 0.9, 0.9); tire.position.set(0.5, 0.16, 0.4); tire.rotation.x = Math.PI / 2; tire.rotation.z = 0.4; g.add(tire);
  return g;
}

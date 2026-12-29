import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const EVOLUTIONS = [
  null,
  {
    tier: 1, mk: 'MK-I', name: 'SCRAPPER', cost: 0, hp: 100, speed: 6.5, dmgMult: 1.0, rateMult: 1.0, dashCd: 1.9,
    desc: 'Baseline salvage frame.'
  },
  {
    tier: 2, mk: 'MK-II', name: 'REAVER', cost: 30, hp: 150, speed: 6.85, dmgMult: 1.25, rateMult: 1.12, dashCd: 1.65,
    desc: 'Plated chassis, overcharged reactor. +25% damage. Unlocks ARC LANCE.'
  },
  {
    tier: 3, mk: 'MK-III', name: 'TITAN', cost: 70, hp: 230, speed: 7.15, dmgMult: 1.55, rateMult: 1.22, dashCd: 1.45,
    desc: 'Siege-class frame with shoulder ordnance. +55% damage. Unlocks VIPER ROTARY & THUNDERHEAD.'
  }
];

export const WEAPON_ORDER = ['rivet', 'breacher', 'arc', 'viper', 'thunder'];

export const WEAPONS = {
  rivet: {
    id: 'rivet', name: 'RIVET CARBINE', short: 'RIVET', cls: 'ASSAULT CARBINE', cost: 0, tier: 1, auto: true,
    damage: 12, rpm: 440, mag: 30, reload: 1.35, spread: 0.028, pellets: 1, speed: 72, range: 46, pierce: 0,
    color: 0xffb057, cssColor: '#ffb057', shake: 0.055, recoil: 0.045, knock: 0.22, zoom: 1,
    desc: 'Standard-issue scrap iron. Full-auto, dependable, hungry for brass.',
    stats: { DMG: 42, RATE: 66, ACC: 80, MAG: 58 },
    parts: [
      { id: 'receiver', name: 'RECEIVER SHELL', note: 'Serial 09-RC. Stripped, cleaned, ready to take a beating.' },
      { id: 'barrel', name: 'BARREL ASSEMBLY', note: 'Cold-forged 7.62 tube with a hand-cut muzzle brake.' },
      { id: 'piston', name: 'GAS PISTON', note: 'Cycles the action. Keep it greasy and it never jams.' },
      { id: 'handguard', name: 'HANDGUARD', note: 'Vented steel shroud. Keeps the heat off your knuckles.' },
      { id: 'mag', name: '30-RND MAGAZINE', note: 'Bent steel box. Feed lips hand-tuned for scrap rounds.' },
      { id: 'stock', name: 'FOLDING STOCK', note: 'Worn polymer buttstock with a rubber recoil pad.' },
      { id: 'optic', name: 'IRON SIGHT RAIL', note: 'Red-dot holo sight zeroed for 25 meters.' }
    ],
    bolts: ['BOLT 01 · TRUNNION', 'BOLT 02 · GAS BLOCK', 'BOLT 03 · HANDGUARD', 'BOLT 04 · STOCK HINGE', 'BOLT 05 · OPTIC RAIL']
  },
  breacher: {
    id: 'breacher', name: 'BREACHER 12', short: 'BREACHER', cls: 'RIOT SHOTGUN', cost: 22, tier: 1, auto: true,
    damage: 10, rpm: 82, mag: 6, reload: 2.0, spread: 0.18, pellets: 9, speed: 60, range: 21, pierce: 0,
    color: 0xff7c3b, cssColor: '#ff7c3b', shake: 0.3, recoil: 0.22, knock: 1.15, zoom: 1.04,
    desc: 'Nine pellets of close-quarters persuasion. Clears a doorway — or a horde.',
    stats: { DMG: 82, RATE: 22, ACC: 38, MAG: 30 },
    parts: [
      { id: 'receiver', name: 'RIOT RECEIVER', note: 'Heavy-gauge receiver, reinforced at the locking lug.' },
      { id: 'barrels', name: 'TWIN BARREL', note: 'Matched 12-gauge tubes, chrome-lined and shortened.' },
      { id: 'pump', name: 'PUMP FOREND', note: 'Ribbed forend. Rack it hard, rack it often.' },
      { id: 'tube', name: 'SHELL TUBE', note: 'Six-round magazine tube with a machined follower.' },
      { id: 'stock', name: 'RECOIL STOCK', note: 'Thick recoil pad — your shoulder will thank you.' },
      { id: 'choke', name: 'BREACH CHOKE', note: 'Slotted door-buster choke. Watch the muzzle.' }
    ],
    bolts: ['BOLT 01 · LOCKING LUG', 'BOLT 02 · BARREL CLAMP', 'BOLT 03 · PUMP CARRIER', 'BOLT 04 · TUBE CAP', 'BOLT 05 · STOCK BRACE', 'BOLT 06 · CHOKE COLLAR']
  },
  arc: {
    id: 'arc', name: 'ARC LANCE', short: 'ARC', cls: 'TESLA RIFLE', cost: 40, tier: 2, auto: true,
    damage: 38, rpm: 165, mag: 14, reload: 1.75, spread: 0.012, pellets: 1, speed: 98, range: 45, pierce: 2, chain: 1,
    color: 0x5fe7ff, cssColor: '#5fe7ff', shake: 0.13, recoil: 0.09, knock: 0.35, zoom: 1,
    desc: 'Accelerates a steel slug through a live tesla coil. Pierces two targets and arcs to a third.',
    stats: { DMG: 66, RATE: 42, ACC: 90, MAG: 52 },
    parts: [
      { id: 'receiver', name: 'CAPACITOR HOUSING', note: 'Insulated receiver with ceramic bus bars.' },
      { id: 'barrel', name: 'ACCELERATOR RAIL', note: 'Copper-lined rail wound by hand. Do not lick.' },
      { id: 'coils', name: 'TESLA COIL ARRAY', note: 'Three field coils. Charge them up and let them sing.' },
      { id: 'core', name: 'CAPACITOR CORE', note: 'Salvaged reactor cell. Holds a nasty charge.' },
      { id: 'stock', name: 'INSULATED STOCK', note: 'Rubber-dipped skeleton stock. Grounds stray current.' },
      { id: 'fork', name: 'MUZZLE FORK', note: 'Twin tungsten prongs that focus the arc.' }
    ],
    bolts: ['BOLT 01 · BUS BAR', 'BOLT 02 · RAIL CLAMP', 'BOLT 03 · COIL MOUNT', 'BOLT 04 · CORE RETAINER', 'BOLT 05 · STOCK YOKE', 'BOLT 06 · FORK COLLAR']
  },
  viper: {
    id: 'viper', name: 'VIPER ROTARY', short: 'VIPER', cls: 'SIX-BARREL MINIGUN', cost: 65, tier: 3, auto: true,
    damage: 9, rpm: 1050, mag: 120, reload: 3.0, spread: 0.065, pellets: 1, speed: 80, range: 42, pierce: 0,
    color: 0xffd36b, cssColor: '#ffd36b', shake: 0.04, recoil: 0.02, knock: 0.07, zoom: 1.08, spinUp: 0.45,
    desc: 'Six barrels, one drive motor, zero mercy. Spins up before it shreds.',
    stats: { DMG: 38, RATE: 98, ACC: 46, MAG: 96 },
    parts: [
      { id: 'receiver', name: 'DRIVE HOUSING', note: 'Cast gearbox shell with a reinforced motor mount.' },
      { id: 'cluster', name: 'SIX-BARREL CLUSTER', note: 'Six cold-hammered barrels on a rotating yoke.' },
      { id: 'drum', name: 'FEED DRUM', note: '120-round drum. Heavy as sin, feeds like silk.' },
      { id: 'motor', name: 'ROTARY DRIVE', note: 'Battery-fed drive motor and planetary gear set.' },
      { id: 'handle', name: 'CARRY HANDLE', note: 'Top rail and carry handle with a heat shield.' },
      { id: 'stock', name: 'PINTLE STOCK', note: 'Skeleton stock braced for sustained fire.' }
    ],
    bolts: ['BOLT 01 · GEARBOX COVER', 'BOLT 02 · BARREL YOKE', 'BOLT 03 · DRUM LATCH', 'BOLT 04 · MOTOR MOUNT', 'BOLT 05 · DRIVE PIN', 'BOLT 06 · HANDLE RAIL', 'BOLT 07 · STOCK PINTLE']
  },
  thunder: {
    id: 'thunder', name: 'THUNDERHEAD', short: 'THUNDERHEAD', cls: 'RAIL CANNON', cost: 95, tier: 3, auto: false,
    damage: 210, rpm: 42, mag: 3, reload: 2.6, spread: 0.004, pellets: 1, speed: 160, range: 75, pierce: 99,
    color: 0xbfe8ff, cssColor: '#bfe8ff', shake: 0.46, recoil: 0.4, knock: 1.6, zoom: 1.1, heavy: true,
    desc: 'A portable mass driver. One shot. Everything in a line is gone.',
    stats: { DMG: 100, RATE: 12, ACC: 97, MAG: 22 },
    parts: [
      { id: 'receiver', name: 'BREECH BLOCK', note: 'Solid tungsten breech rated for absurd pressures.' },
      { id: 'railA', name: 'ACCELERATOR RAIL A', note: 'Upper rail, precision-ground to a mirror finish.' },
      { id: 'railB', name: 'ACCELERATOR RAIL B', note: 'Lower rail. Mind the gap — that is where the magic happens.' },
      { id: 'capacitor', name: 'CAPACITOR BANK', note: 'Twin high-density cells wrapped in copper bus.' },
      { id: 'stock', name: 'BRACE STOCK', note: 'Hydraulic brace stock to soak up the kick.' },
      { id: 'brake', name: 'MUZZLE BRAKE', note: 'Three-port brake. Redirects the boom sideways.' }
    ],
    bolts: ['BOLT 01 · BREECH LOCK', 'BOLT 02 · UPPER RAIL', 'BOLT 03 · LOWER RAIL', 'BOLT 04 · CAPACITOR BUS', 'BOLT 05 · STOCK BRACE', 'BOLT 06 · BRAKE PORT', 'BOLT 07 · GROUND LUG']
  }
};

export const WEAPON_ICONS = {
  rivet: `<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M8 40l30-11h28v31l-15 9H22l-9-8z"/><path d="M62 27h66l8 8h34v14h-26l-4 12H84l-5 16-15 4-8-4 8-28H54z"/><path d="M92 58h16l-4 24H88z"/><path d="M118 20h24v7h-24zM172 31h28v7h-28z"/></g><g fill="var(--accent,#ff8a2a)"><rect x="126" y="30" width="30" height="5" rx="1"/><rect x="58" y="64" width="22" height="6" rx="1" transform="rotate(-72 58 64)"/><rect x="198" y="27" width="9" height="15" rx="1"/></g><circle cx="140" cy="36" r="3" fill="#0c0e0f"/></svg>`,
  breacher: `<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M10 35l34-10h26v33l-14 9H24l-12-9z"/><path d="M66 24h58l6 7h76v17h-52v9H88l-6 13H66z"/><path d="M104 52h50l6 8-8 9h-48z"/><path d="M126 28h28v4h-28zM150 38h12v3h-12z"/></g><g fill="var(--accent,#ff8a2a)"><rect x="142" y="30" width="36" height="5" rx="1"/><rect x="202" y="26" width="12" height="19" rx="2"/><rect x="104" y="57" width="42" height="5" rx="1"/></g><circle cx="96" cy="35" r="3.5" fill="#0c0e0f"/></svg>`,
  arc: `<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M8 39l30-9h22v29l-10 8H22l-12-9z"/><path d="M56 27h54l6 6h62v13h-50v4h-20v9H78l-6 10H56z"/><path d="M100 18h24v6h-24z"/></g><g fill="none" stroke="var(--accent,#5fe7ff)" stroke-width="4"><rect x="118" y="27" width="11" height="26" rx="3"/><rect x="139" y="29" width="11" height="22" rx="3"/><rect x="160" y="31" width="11" height="18" rx="3"/><path d="M186 28v24M200 28v24" stroke-linecap="round"/><path d="M190 41h10" stroke-width="2.5"/></g><g fill="var(--accent,#5fe7ff)" opacity=".7"><rect x="74" y="30" width="18" height="5" rx="1"/><circle cx="92" cy="34" r="3.5"/></g></svg>`,
  viper: `<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M6 38l28-12h38v36l-16 8H20l-14-8z"/><path d="M68 22h64l12 9h58v18h-46v15H84l-8 9H62z"/><circle cx="102" cy="57" r="21"/></g><g fill="#0c0e0f"><circle cx="102" cy="57" r="11"/><circle cx="131" cy="30" r="3"/><circle cx="131" cy="35" r="3"/><circle cx="131" cy="41" r="3"/><path d="M146 43h44v3h-44zM154 47h30v2h-30z"/></g><g fill="var(--accent,#ffd36b)"><rect x="140" y="25" width="34" height="5" rx="1"/><rect x="186" y="27" width="9" height="18" rx="2"/><circle cx="102" cy="57" r="5"/></g></svg>`,
  thunder: `<svg viewBox="0 0 220 84" aria-hidden="true"><g fill="currentColor"><path d="M4 38l28-10h26v32l-14 9H18L4 60z"/><path d="M58 24h54l10 8h44v22h-38l-10 10H72l-8 8H56z"/><path d="M20 48h34v5H20z"/></g><g fill="none" stroke="var(--accent,#bfe8ff)" stroke-width="5" stroke-linecap="round"><path d="M122 28h58M122 42h58M164 25v20M178 25v20"/><path d="M182 24l18 8v10l-18 8" fill="none"/></g><g fill="var(--accent,#bfe8ff)" opacity=".85"><rect x="68" y="35" width="34" height="5" rx="1"/><circle cx="107" cy="36" r="4"/></g></svg>`
};

export function makeWeaponMaterials() {
  const std = (color, metalness, roughness, extra = {}) => new THREE.MeshStandardMaterial({ color, metalness, roughness, ...extra });
  return {
    gunmetal: std(0x262d33, 0.9, 0.34),
    gunmetalLight: std(0x444e56, 0.92, 0.3),
    dark: std(0x101315, 0.55, 0.48),
    steel: std(0x8b9499, 0.96, 0.24),
    polymer: std(0x1b1d1e, 0.15, 0.78),
    rubber: std(0x0d0e0f, 0.05, 0.92),
    orange: std(0xd06a22, 0.55, 0.42),
    yellow: std(0xd6a123, 0.5, 0.45),
    brass: std(0xc59a43, 0.95, 0.28),
    copper: std(0xb96b35, 0.95, 0.3),
    glowCyan: std(0x4ad8ff, 0.25, 0.35, { emissive: 0x35c9ff, emissiveIntensity: 2.8 }),
    glowOrange: std(0xff8a2a, 0.25, 0.35, { emissive: 0xff6a16, emissiveIntensity: 2.4 }),
    glowRed: std(0xff4b2e, 0.25, 0.35, { emissive: 0xff3311, emissiveIntensity: 2.4 }),
    glowGreen: std(0x7dff42, 0.25, 0.35, { emissive: 0x6cff2e, emissiveIntensity: 2.4 })
  };
}

function mesh(geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
const box = (w, h, d, mat, x, y, z, rx = 0, ry = 0, rz = 0) => mesh(new THREE.BoxGeometry(w, h, d), mat, x, y, z, rx, ry, rz);
const rbox = (w, h, d, r, mat, x, y, z, rx = 0, ry = 0, rz = 0) => mesh(new RoundedBoxGeometry(w, h, d, 2, r), mat, x, y, z, rx, ry, rz);
const cylZ = (r, len, mat, x, y, z, seg = 16, rTop = r) => mesh(new THREE.CylinderGeometry(rTop, r, len, seg), mat, x, y, z, Math.PI / 2, 0, 0);
const torusZ = (r, tube, mat, x, y, z, radial = 8, tubular = 20) => mesh(new THREE.TorusGeometry(r, tube, radial, tubular), mat, x, y, z);

/** Held weapon models point down local +Z. Origin is at the grip. */
export function buildHeldWeapon(id, M) {
  const g = new THREE.Group();
  const muzzle = new THREE.Object3D();
  g.userData.muzzle = muzzle;
  g.userData.spinners = [];

  const add = (...m) => { for (const o of m) g.add(o); };

  if (id === 'rivet') {
    add(
      box(0.21, 0.28, 0.55, M.polymer, 0, 0.0, -0.33, -0.06),
      box(0.24, 0.31, 0.08, M.rubber, 0, -0.02, -0.63, -0.06),
      box(0.11, 0.11, 0.42, M.gunmetal, 0, 0.15, -0.28, -0.06),
      rbox(0.27, 0.33, 0.86, 0.045, M.gunmetal, 0, 0.04, 0.26),
      rbox(0.285, 0.14, 0.3, 0.03, M.orange, 0, 0.15, 0.13),
      box(0.3, 0.07, 0.09, M.steel, 0, 0.03, 0.66),
      box(0.12, 0.28, 0.16, M.polymer, 0, -0.19, -0.04, 0.3),
      box(0.125, 0.3, 0.15, M.rubber, 0, -0.2, -0.05, 0.3),
      box(0.16, 0.46, 0.27, M.gunmetalLight, 0, -0.34, 0.38, -0.3),
      box(0.17, 0.07, 0.3, M.dark, 0, -0.56, 0.42, -0.3),
      box(0.24, 0.245, 0.62, M.gunmetalLight, 0, 0.055, 0.98),
      box(0.255, 0.07, 0.46, M.orange, 0, 0.13, 0.98),
      box(0.19, 0.09, 0.05, M.dark, 0, 0.06, 0.82),
      box(0.19, 0.09, 0.05, M.dark, 0, 0.06, 0.96),
      box(0.19, 0.09, 0.05, M.dark, 0, 0.06, 1.1),
      // optic
      box(0.13, 0.07, 0.36, M.dark, 0, 0.245, 0.25),
      box(0.15, 0.16, 0.2, M.gunmetal, 0, 0.34, 0.25),
      box(0.1, 0.055, 0.02, M.glowCyan, 0, 0.355, 0.354),
      box(0.085, 0.07, 0.06, M.dark, 0, 0.24, 0.46),
      cylZ(0.047, 0.52, M.steel, 0, 0.07, 1.47),
      cylZ(0.075, 0.17, M.gunmetal, 0, 0.07, 1.76),
      box(0.17, 0.035, 0.035, M.dark, 0, 0.07, 1.68),
      box(0.16, 0.035, 0.035, M.dark, 0, 0.07, 1.82),
      box(0.055, 0.16, 0.08, M.dark, 0, 0.17, 1.68),
      box(0.022, 0.06, 0.26, M.glowOrange, 0.143, 0.09, 0.38)
    );
    muzzle.position.set(0, 0.07, 1.88);
  } else if (id === 'breacher') {
    add(
      box(0.24, 0.32, 0.44, M.polymer, 0, -0.005, -0.3, -0.1),
      box(0.27, 0.36, 0.08, M.rubber, 0, -0.03, -0.53, -0.1),
      box(0.13, 0.12, 0.26, M.gunmetal, 0, 0.15, -0.26, -0.1),
      rbox(0.32, 0.37, 0.9, 0.05, M.gunmetal, 0, 0.045, 0.26),
      rbox(0.33, 0.13, 0.42, 0.03, M.orange, 0, 0.18, 0.18),
      box(0.13, 0.3, 0.16, M.polymer, 0, -0.19, -0.03, 0.35),
      cylZ(0.068, 1.08, M.gunmetalLight, 0.08, 0.085, 1.28),
      cylZ(0.068, 1.08, M.gunmetalLight, -0.08, 0.085, 1.28),
      box(0.27, 0.13, 0.2, M.steel, 0, 0.085, 0.72),
      box(0.36, 0.085, 0.1, M.dark, 0, 0.085, 1.05),
      box(0.36, 0.085, 0.1, M.dark, 0, 0.085, 1.48),
      cylZ(0.075, 0.86, M.gunmetal, 0, -0.07, 1.22),
      rbox(0.34, 0.25, 0.55, 0.035, M.orange, 0, -0.01, 1.14),
      box(0.35, 0.08, 0.07, M.dark, 0, -0.01, 0.94),
      box(0.35, 0.08, 0.07, M.dark, 0, -0.01, 1.12),
      box(0.35, 0.08, 0.07, M.dark, 0, -0.01, 1.3),
      // dual muzzle brakes
      cylZ(0.092, 0.19, M.dark, 0.08, 0.085, 1.86),
      cylZ(0.092, 0.19, M.dark, -0.08, 0.085, 1.86),
      box(0.29, 0.21, 0.08, M.steel, 0, 0.085, 1.83),
      box(0.2, 0.055, 0.05, M.dark, 0, 0.23, 0.3),
      box(0.07, 0.05, 0.05, M.glowOrange, 0, 0.262, 0.5)
    );
    muzzle.position.set(0, 0.085, 1.99);
  } else if (id === 'arc') {
    add(
      box(0.2, 0.25, 0.5, M.polymer, 0, 0.02, -0.35, -0.05),
      box(0.25, 0.05, 0.34, M.gunmetal, 0, 0.14, -0.38),
      box(0.25, 0.05, 0.34, M.gunmetal, 0, -0.09, -0.38),
      box(0.23, 0.3, 0.1, M.rubber, 0, 0.01, -0.63, -0.05),
      rbox(0.3, 0.36, 0.78, 0.05, M.gunmetal, 0, 0.05, 0.22),
      rbox(0.31, 0.13, 0.48, 0.03, M.gunmetalLight, 0, 0.22, 0.22),
      box(0.13, 0.3, 0.16, M.polymer, 0, -0.19, -0.03, 0.32),
      // glowing capacitor core
      cylZ(0.1, 0.5, M.glowCyan, 0, 0.06, 0.1, 20),
      torusZ(0.11, 0.024, M.copper, 0, 0.06, -0.05),
      torusZ(0.11, 0.024, M.copper, 0, 0.06, 0.25),
      box(0.04, 0.2, 0.48, M.steel, 0.155, 0.07, 0.1),
      box(0.04, 0.2, 0.48, M.steel, -0.155, 0.07, 0.1),
      // rail + coils
      box(0.24, 0.15, 1.0, M.gunmetalLight, 0, 0.07, 1.1),
      box(0.06, 0.06, 0.94, M.copper, 0, 0.155, 1.1),
      torusZ(0.135, 0.035, M.copper, 0, 0.07, 0.86),
      torusZ(0.135, 0.035, M.gunmetalLight, 0, 0.07, 1.02),
      torusZ(0.135, 0.035, M.copper, 0, 0.07, 1.18),
      torusZ(0.135, 0.035, M.gunmetalLight, 0, 0.07, 1.34),
      torusZ(0.135, 0.035, M.copper, 0, 0.07, 1.5),
      box(0.04, 0.035, 0.9, M.glowCyan, 0.13, 0.1, 1.16),
      box(0.04, 0.035, 0.9, M.glowCyan, -0.13, 0.1, 1.16),
      // fork prongs
      box(0.06, 0.07, 0.38, M.steel, 0.1, 0.11, 1.77),
      box(0.06, 0.07, 0.38, M.steel, -0.1, 0.11, 1.77),
      box(0.26, 0.1, 0.08, M.gunmetal, 0, 0.07, 1.62),
      box(0.035, 0.035, 0.2, M.glowCyan, 0, 0.07, 1.7),
      box(0.017, 0.045, 0.34, M.glowCyan, 0.162, 0.24, 0.26),
      box(0.017, 0.045, 0.34, M.glowCyan, -0.162, 0.24, 0.26)
    );
    muzzle.position.set(0, 0.07, 1.98);
  } else if (id === 'viper') {
    add(
      box(0.17, 0.24, 0.42, M.polymer, 0, 0.01, -0.33, -0.04),
      box(0.25, 0.06, 0.38, M.gunmetalLight, 0, 0.15, -0.34),
      box(0.25, 0.06, 0.38, M.gunmetalLight, 0, -0.1, -0.34),
      box(0.22, 0.3, 0.1, M.rubber, 0, 0.01, -0.59),
      rbox(0.36, 0.4, 0.9, 0.055, M.gunmetal, 0, 0.04, 0.24),
      box(0.38, 0.12, 0.44, M.orange, 0, 0.17, 0.2),
      box(0.14, 0.3, 0.16, M.polymer, 0, -0.19, -0.02, 0.3),
      // big drum
      cylZ(0.28, 0.34, M.gunmetalLight, 0, -0.23, 0.26, 24),
      torusZ(0.2, 0.03, M.orange, 0, -0.23, 0.43),
      cylZ(0.09, 0.36, M.dark, 0, -0.23, 0.26, 16),
      // barrel cluster rotating
      box(0.3, 0.3, 0.34, M.gunmetalLight, 0, 0.06, 0.79),
      box(0.21, 0.06, 0.62, M.gunmetal, 0, 0.25, 0.36),
      box(0.15, 0.07, 0.15, M.dark, 0, 0.285, 0.52),
      box(0.27, 0.13, 0.18, M.gunmetal, 0, 0.11, 1.02),
      box(0.27, 0.13, 0.18, M.gunmetal, 0, 0.11, 1.5)
    );
    const cluster = new THREE.Group();
    cluster.position.set(0, 0.07, 1.12);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const bx = Math.cos(a) * 0.085, by = Math.sin(a) * 0.085;
      cluster.add(cylZ(0.032, 1.2, i === 0 ? M.dark : M.steel, bx, by, 0.15, 12));
      cluster.add(cylZ(0.046, 0.09, M.dark, bx, by, 0.78, 12));
    }
    cluster.add(torusZ(0.15, 0.035, M.gunmetalLight, 0, 0, 0.18));
    cluster.add(torusZ(0.14, 0.03, M.brass, 0, 0, -0.33));
    g.add(cluster);
    g.userData.spinners.push(cluster);
    add(
      box(0.1, 0.05, 0.05, M.glowOrange, 0.2, 0.15, 0.64),
      box(0.22, 0.04, 0.42, M.glowOrange, 0, 0.2, 0.32)
    );
    muzzle.position.set(0, 0.07, 1.92);
  } else if (id === 'thunder') {
    add(
      box(0.22, 0.28, 0.58, M.gunmetal, 0, 0.04, -0.34, -0.03),
      box(0.27, 0.09, 0.5, M.gunmetalLight, 0, 0.2, -0.34),
      box(0.27, 0.09, 0.5, M.gunmetalLight, 0, -0.12, -0.34),
      box(0.25, 0.36, 0.1, M.rubber, 0, 0.03, -0.66),
      box(0.28, 0.16, 0.3, M.orange, 0, 0.17, -0.38),
      rbox(0.38, 0.46, 0.82, 0.06, M.gunmetal, 0, 0.04, 0.22),
      box(0.4, 0.13, 0.46, M.orange, 0, 0.22, 0.2),
      box(0.15, 0.32, 0.17, M.polymer, 0, -0.22, -0.02, 0.3),
      // capacitor tanks both sides
      cylZ(0.105, 0.54, M.gunmetalLight, 0.235, 0.0, 0.1, 18),
      cylZ(0.105, 0.54, M.gunmetalLight, -0.235, 0.0, 0.1, 18),
      cylZ(0.085, 0.12, M.glowCyan, 0.235, 0.0, -0.22, 18),
      cylZ(0.085, 0.12, M.glowCyan, -0.235, 0.0, -0.22, 18),
      torusZ(0.11, 0.022, M.copper, 0.235, 0, 0.04),
      torusZ(0.11, 0.022, M.copper, 0.235, 0, 0.22),
      torusZ(0.11, 0.022, M.copper, -0.235, 0, 0.04),
      torusZ(0.11, 0.022, M.copper, -0.235, 0, 0.22),
      // twin rails
      box(0.14, 0.07, 1.56, M.gunmetalLight, 0, 0.15, 1.42),
      box(0.14, 0.07, 1.56, M.gunmetalLight, 0, -0.015, 1.42),
      box(0.05, 0.09, 1.44, M.steel, 0, 0.09, 1.42),
      box(0.05, 0.09, 1.44, M.steel, 0, 0.045, 1.42),
      box(0.22, 0.055, 0.3, M.dark, 0, 0.07, 0.82),
      box(0.22, 0.055, 0.3, M.dark, 0, 0.07, 1.34),
      box(0.22, 0.055, 0.3, M.dark, 0, 0.07, 1.86),
      box(0.045, 0.085, 0.96, M.glowCyan, 0.195, 0.07, 1.3),
      box(0.045, 0.085, 0.96, M.glowCyan, -0.195, 0.07, 1.3),
      box(0.16, 0.03, 0.24, M.glowCyan, 0, 0.3, 0.24),
      // muzzle brake
      rbox(0.34, 0.34, 0.3, 0.04, M.dark, 0, 0.07, 2.26),
      box(0.42, 0.07, 0.06, M.steel, 0, 0.07, 2.2),
      box(0.42, 0.07, 0.06, M.steel, 0, 0.07, 2.33),
      box(0.05, 0.22, 0.2, M.dark, 0, 0.07, 2.27),
      box(0.2, 0.09, 0.64, M.orange, 0, 0.23, 1.25),
      box(0.16, 0.4, 0.12, M.steel, 0, 0.02, 0.7)
    );
    muzzle.position.set(0, 0.07, 2.48);
  }

  g.add(muzzle);
  return g;
}

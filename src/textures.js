import * as THREE from 'three';

export function rand(a = 1, b) {
  if (b === undefined) return Math.random() * a;
  return a + Math.random() * (b - a);
}
export function randInt(a, b) { return Math.floor(rand(a, b + 1)); }
export function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
export function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
export function lerp(a, b, t) { return a + (b - a) * t; }
export function damp(a, b, lambda, dt) { return lerp(a, b, 1 - Math.exp(-lambda * dt)); }

function canvas(w, h = w) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

function speckle(ctx, w, h, count, colors, minR = 0.5, maxR = 2) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = pick(colors);
    const r = rand(minR, maxR);
    ctx.beginPath();
    ctx.arc(rand(w), rand(h), r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function scratchLines(ctx, w, h, count, colors, maxLen = 90, width = 1) {
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    ctx.strokeStyle = pick(colors);
    ctx.lineWidth = rand(0.4, width);
    const x = rand(w), y = rand(h);
    const len = rand(6, maxLen), a = rand(-0.35, 0.35) + (Math.random() < 0.2 ? Math.PI / 2 : 0);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }
}

function tileableNoise(ctx, w, h, size, alpha, light = true) {
  for (let y = 0; y < h; y += size) {
    for (let x = 0; x < w; x += size) {
      const v = Math.random();
      ctx.fillStyle = light ? `rgba(255,255,255,${v * alpha})` : `rgba(0,0,0,${v * alpha})`;
      const ox = rand(-size * 0.25, size * 0.25), oy = rand(-size * 0.25, size * 0.25);
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) {
        ctx.fillRect(x + ox + dx, y + oy + dy, size, size);
      }
    }
  }
}

function grimeEdges(ctx, w, h, color = 'rgba(8,8,7,0.55)', strength = 1) {
  const g = ctx.createLinearGradient(0, h, 0, 0);
  g.addColorStop(0, color); g.addColorStop(0.45, 'rgba(0,0,0,0)'); g.addColorStop(1, color);
  ctx.save(); ctx.globalAlpha = 0.65 * strength; ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.restore();
}

export function createGlowTexture(size = 128, soft = 2.2) {
  const [c, ctx] = canvas(size);
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.45, 'rgba(255,255,255,0.28)');
  g.addColorStop(0.75, 'rgba(255,255,255,0.06)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSmokeTexture(size = 256, seed = Math.random() * 1000) {
  const [c, ctx] = canvas(size);
  let s = seed;
  const r = () => { s = Math.sin(s * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
  for (let i = 0; i < 26; i++) {
    const x = size * (0.25 + r() * 0.5), y = size * (0.25 + r() * 0.5), rad = size * (0.14 + r() * 0.24);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const a = 0.06 + r() * 0.12;
    g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createAsphaltTexture(arenaRadius = 26, worldSize = 84) {
  const S = 1024;
  const [c, ctx] = canvas(S);
  const px = (x) => (x / worldSize + 0.5) * S; // world x -> px
  const pz = (z) => (z / worldSize + 0.5) * S;
  ctx.fillStyle = '#17191a'; ctx.fillRect(0, 0, S, S);

  // large tonal patches
  for (let i = 0; i < 150; i++) {
    const x = rand(S), y = rand(S), r = rand(30, 190);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const col = pick(['rgba(50,54,55,0.22)', 'rgba(8,9,10,0.28)', 'rgba(55,46,36,0.16)', 'rgba(28,36,33,0.2)']);
    g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // aggregate grain
  speckle(ctx, S, S, 9000, ['rgba(255,255,255,0.06)', 'rgba(0,0,0,0.22)', 'rgba(150,148,140,0.08)', 'rgba(70,62,52,0.14)'], 0.4, 2.1);
  // tire marks
  for (let i = 0; i < 20; i++) {
    ctx.strokeStyle = `rgba(5,5,5,${rand(0.1, 0.28)})`;
    ctx.lineWidth = rand(8, 24);
    ctx.beginPath();
    const y = rand(S), x = rand(-100, S * 0.6);
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 180, y + rand(-90, 90), x + 360, y + rand(-90, 90), x + 600, y + rand(-130, 130));
    ctx.stroke();
  }
  // cracks
  for (let i = 0; i < 30; i++) {
    let x = rand(S), y = rand(S), a = rand(Math.PI * 2);
    ctx.strokeStyle = 'rgba(3,4,4,0.7)'; ctx.lineWidth = rand(1, 3.2);
    ctx.beginPath(); ctx.moveTo(x, y);
    const n = randInt(4, 11);
    for (let k = 0; k < n; k++) { a += rand(-0.8, 0.8); x += Math.cos(a) * rand(14, 48); y += Math.sin(a) * rand(14, 48); ctx.lineTo(x, y); }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(125,125,115,0.12)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x - 30, y + 5); ctx.stroke();
  }
  // oil / toxic puddles
  for (let i = 0; i < 14; i++) {
    const x = rand(S), y = rand(S), r = rand(20, 80);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(4,10,9,0.62)'); g.addColorStop(0.7, 'rgba(8,20,16,0.34)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save(); ctx.translate(x, y); ctx.scale(1, rand(0.45, 0.8)); ctx.translate(-x, -y);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  // faded concrete slab joints
  ctx.strokeStyle = 'rgba(5,6,6,0.55)'; ctx.lineWidth = 3;
  for (let i = 0; i <= 84; i += 9) {
    const p = (i / worldSize + 0.5) * S;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(S, p); ctx.stroke();
    ctx.strokeStyle = 'rgba(130,130,120,0.06)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(p + 3, 0); ctx.lineTo(p + 3, S); ctx.stroke();
    ctx.strokeStyle = 'rgba(5,6,6,0.55)'; ctx.lineWidth = 3;
  }

  // ---- arena markings ----
  const cx = px(0), cy = pz(0), R = (arenaRadius / worldSize) * S;
  ctx.save();
  // outer hazard ring background
  ctx.strokeStyle = 'rgba(211,151,27,0.2)'; ctx.lineWidth = 13; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(230,172,32,0.5)'; ctx.lineWidth = 5; ctx.setLineDash([34, 22]); ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(210,220,215,0.2)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, R * 0.62, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(210,220,215,0.13)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R * 0.28, 0, Math.PI * 2); ctx.stroke();
  // radial ticks
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const r1 = R * (i % 4 === 0 ? 0.88 : 0.94), r2 = R * 0.985;
    ctx.strokeStyle = i % 4 === 0 ? 'rgba(232,178,48,0.45)' : 'rgba(216,220,210,0.2)';
    ctx.lineWidth = i % 4 === 0 ? 4 : 2;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1); ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2); ctx.stroke();
  }
  // hazard chevrons around inner edge
  ctx.strokeStyle = 'rgba(233,164,26,0.36)'; ctx.lineWidth = 7;
  for (let i = 0; i < 100; i++) {
    const a = (i / 100) * Math.PI * 2;
    if (i > 70 && i < 80) continue;
    const r0 = R - 24, r1 = R - 6;
    ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); ctx.lineTo(cx + Math.cos(a + 0.016) * r1, cy + Math.sin(a + 0.016) * r1); ctx.stroke();
  }
  // center landing pad cross + brackets
  ctx.strokeStyle = 'rgba(222,226,216,0.24)'; ctx.lineWidth = 6;
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    ctx.beginPath();
    ctx.moveTo(cx + sx * R * 0.2, cy + sy * R * 0.1); ctx.lineTo(cx + sx * R * 0.2, cy + sy * R * 0.2); ctx.lineTo(cx + sx * R * 0.1, cy + sy * R * 0.2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(232,178,48,0.5)'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(cx - 38, cy); ctx.lineTo(cx + 38, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - 38); ctx.lineTo(cx, cy + 38); ctx.stroke();
  // big stenciled sector text near top edge, faded and chipped
  ctx.font = '900 52px "Arial Narrow", Impact, sans-serif';
  ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(220,214,190,0.38)';
  ctx.fillText('SECTOR 09', cx, cy - R * 0.72);
  ctx.font = '700 25px "Arial Narrow", Impact, sans-serif';
  ctx.fillStyle = 'rgba(232,178,48,0.4)';
  ctx.fillText('Q U A R A N T I N E   Y A R D', cx, cy - R * 0.72 + 32);
  ctx.font = '700 25px "Arial Narrow", Impact, sans-serif';
  ctx.fillStyle = 'rgba(220,214,190,0.26)';
  ctx.fillText('H E L I X   I N D U S T R I E S  //  B A Y  0 4', cx, cy + R * 0.8);
  // painted arrows
  ctx.fillStyle = 'rgba(232,178,48,0.25)';
  ctx.save(); ctx.translate(cx, cy + R * 0.42); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(22, 10); ctx.lineTo(9, 10); ctx.lineTo(9, 28); ctx.lineTo(-9, 28); ctx.lineTo(-9, 10); ctx.lineTo(-22, 10); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.restore();

  // wear over markings
  speckle(ctx, S, S, 5200, ['rgba(14,16,17,0.5)', 'rgba(20,20,19,0.4)', 'rgba(80,76,66,0.16)'], 0.8, 4.5);
  grimeEdges(ctx, S, S, 'rgba(7,9,9,0.6)', 1.0);
  scratchLines(ctx, S, S, 260, ['rgba(0,0,0,0.22)', 'rgba(180,175,160,0.07)'], 150, 2);

  // vignette edges to blend into darkness
  const vg = ctx.createRadialGradient(cx, cy, S * 0.3, cx, cy, S * 0.72);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(0.72, 'rgba(4,6,6,0.38)'); vg.addColorStop(1, 'rgba(3,5,5,0.9)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, S, S);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function createConcreteTexture(base = [96, 99, 94]) {
  const S = 512; const [c, ctx] = canvas(S);
  ctx.fillStyle = `rgb(${base[0]},${base[1]},${base[2]})`; ctx.fillRect(0, 0, S, S);
  // patched blotches
  for (let i = 0; i < 80; i++) {
    const x = rand(S), y = rand(S), r = rand(12, 90);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const dark = Math.random() < 0.6;
    g.addColorStop(0, dark ? `rgba(20,22,20,${rand(0.08, 0.22)})` : `rgba(190,190,175,${rand(0.05, 0.14)})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  speckle(ctx, S, S, 4200, ['rgba(0,0,0,0.2)', 'rgba(255,255,255,0.08)', 'rgba(60,55,45,0.16)'], 0.5, 2.2);
  // pores / pitting
  for (let i = 0; i < 140; i++) {
    ctx.fillStyle = 'rgba(8,10,9,0.5)'; ctx.beginPath(); ctx.ellipse(rand(S), rand(S), rand(1, 4), rand(1, 3), rand(6), 0, 7); ctx.fill();
  }
  // cracks
  for (let i = 0; i < 6; i++) {
    let x = rand(S), y = rand(S), a = rand(-1, 1);
    ctx.strokeStyle = 'rgba(8,9,9,0.65)'; ctx.lineWidth = rand(1, 2.4); ctx.beginPath(); ctx.moveTo(x, y);
    for (let k = 0; k < 8; k++) { a += rand(-0.7, 0.7); x += Math.cos(a) * rand(15, 45); y += Math.sin(a) * rand(10, 35); ctx.lineTo(x, y); }
    ctx.stroke();
  }
  // rust drip streaks
  for (let i = 0; i < 10; i++) {
    const x = rand(S), y = rand(S * 0.6), h = rand(30, 150);
    const g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, `rgba(120,62,24,${rand(0.15, 0.36)})`); g.addColorStop(1, 'rgba(120,62,24,0)');
    ctx.fillStyle = g; ctx.fillRect(x, y, rand(3, 11), h);
  }
  grimeEdges(ctx, S, S, 'rgba(10,11,10,0.55)', 0.9);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
  return tex;
}

export function createMetalTexture(base = '#5a6a72', opts = {}) {
  const { chips = '#7a4a26', dark = '#1c2124', scratch = 0.4, streaks = true } = opts;
  const S = 256; const [c, ctx] = canvas(S);
  ctx.fillStyle = base; ctx.fillRect(0, 0, S, S);
  // subtle patina variation
  for (let i = 0; i < 35; i++) {
    const x = rand(S), y = rand(S), r = rand(16, 70);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, Math.random() < 0.5 ? 'rgba(0,0,0,0.16)' : 'rgba(255,255,255,0.07)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  if (streaks) {
    for (let i = 0; i < 240; i++) {
      ctx.strokeStyle = Math.random() < 0.5 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.06)';
      ctx.lineWidth = rand(0.4, 1.2);
      const y = rand(S), x = rand(S); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rand(20, 110), y + rand(-1, 1)); ctx.stroke();
    }
  }
  // chips & scratches revealing metal/rust
  for (let i = 0; i < 26; i++) {
    const x = rand(S), y = rand(S), r = rand(1.2, 6);
    ctx.fillStyle = Math.random() < 0.6 ? chips : dark;
    ctx.globalAlpha = rand(0.35, 0.8);
    ctx.beginPath();
    for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2 + rand(0.5); const rr = r * rand(0.5, 1.2); ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    ctx.closePath(); ctx.fill();
  }
  ctx.globalAlpha = 1;
  scratchLines(ctx, S, S, 46, ['rgba(215,220,220,0.3)', 'rgba(10,10,10,0.4)', `rgba(150,80,35,${scratch * 0.4})`], 46, 1.3);
  // grime along bottom edge
  const g = ctx.createLinearGradient(0, S * 0.72, 0, S); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,10,9,0.38)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
  return tex;
}

export function createBumpTexture(size = 256) {
  const [c, ctx] = canvas(size);
  ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 800; i++) {
    ctx.fillStyle = Math.random() < 0.5 ? `rgba(255,255,255,${rand(0.05, 0.2)})` : `rgba(0,0,0,${rand(0.05, 0.2)})`;
    ctx.fillRect(rand(size), rand(size), rand(1, 14), rand(0.5, 2));
  }
  speckle(ctx, size, size, 1600, ['rgba(255,255,255,0.2)', 'rgba(0,0,0,0.25)'], 0.5, 2);
  const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function createContainerTexture(base = '#3d5a63', label = 'HELIX', hazard = true) {
  const W = 512, H = 512; const [c, ctx] = canvas(W, H);
  ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
  // corrugated vertical ridges
  for (let x = 0; x < W; x += 32) {
    let g = ctx.createLinearGradient(x, 0, x + 32, 0);
    g.addColorStop(0, 'rgba(0,0,0,0.34)'); g.addColorStop(0.28, 'rgba(255,255,255,0.12)'); g.addColorStop(0.55, 'rgba(255,255,255,0.03)');
    g.addColorStop(0.82, 'rgba(0,0,0,0.12)'); g.addColorStop(1, 'rgba(0,0,0,0.38)');
    ctx.fillStyle = g; ctx.fillRect(x, 0, 32, H);
  }
  // horizontal frame bars
  ctx.fillStyle = 'rgba(8,10,10,0.55)'; ctx.fillRect(0, 0, W, 26); ctx.fillRect(0, H - 30, W, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.08)'; ctx.fillRect(0, 26, W, 5);
  // rust streaks from top
  for (let i = 0; i < 46; i++) {
    const x = rand(W), len = rand(30, 240);
    const g = ctx.createLinearGradient(0, 24, 0, 24 + len);
    g.addColorStop(0, `rgba(132,66,26,${rand(0.25, 0.6)})`); g.addColorStop(0.5, `rgba(102,50,20,${rand(0.1, 0.3)})`); g.addColorStop(1, 'rgba(100,50,20,0)');
    ctx.fillStyle = g; ctx.fillRect(x, 24, rand(2, 9), len);
  }
  // worn paint spots
  speckle(ctx, W, H, 1600, ['rgba(0,0,0,0.18)', 'rgba(255,255,255,0.06)', 'rgba(120,64,28,0.2)'], 0.6, 3.4);
  // label plate
  ctx.save();
  ctx.translate(W * 0.5, H * 0.42);
  ctx.fillStyle = 'rgba(12,16,16,0.36)'; ctx.fillRect(-150, -66, 300, 136);
  ctx.strokeStyle = 'rgba(232,226,210,0.4)'; ctx.lineWidth = 4; ctx.strokeRect(-150, -66, 300, 136);
  ctx.font = '900 82px "Arial Narrow", Impact, sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(236,230,214,0.82)';
  ctx.fillText(label, 0, 16);
  ctx.font = '700 23px "Courier New", monospace'; ctx.fillStyle = 'rgba(236,200,110,0.72)';
  ctx.fillText('SECTOR 09 // CARGO 4471', 0, 48);
  ctx.restore();
  if (hazard) {
    ctx.save(); ctx.beginPath(); ctx.rect(30, H * 0.76, W * 0.46, 30); ctx.clip();
    for (let x = -40; x < W; x += 34) { ctx.fillStyle = '#d6a123'; ctx.beginPath(); ctx.moveTo(x, H * 0.76 + 30); ctx.lineTo(x + 17, H * 0.76 + 30); ctx.lineTo(x + 47, H * 0.76); ctx.lineTo(x + 30, H * 0.76); ctx.fill(); ctx.fillStyle = '#17191a'; ctx.beginPath(); ctx.moveTo(x + 17, H * 0.76 + 30); ctx.lineTo(x + 34, H * 0.76 + 30); ctx.lineTo(x + 64, H * 0.76); ctx.lineTo(x + 47, H * 0.76); ctx.fill(); }
    ctx.restore();
  }
  grimeEdges(ctx, W, H, 'rgba(5,7,7,0.7)', 1.1);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

export function createHazardTexture() {
  const S = 256; const [c, ctx] = canvas(S);
  ctx.fillStyle = '#c9941c'; ctx.fillRect(0, 0, S, S);
  ctx.fillStyle = '#161818';
  for (let i = -S; i < S * 2; i += 72) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + 36, 0); ctx.lineTo(i + 36 + S, S); ctx.lineTo(i + S, S); ctx.closePath(); ctx.fill();
  }
  speckle(ctx, S, S, 900, ['rgba(20,20,20,0.5)', 'rgba(120,70,30,0.45)', 'rgba(220,200,130,0.12)'], 0.6, 3.5);
  grimeEdges(ctx, S, S, 'rgba(8,8,8,0.72)', 1.2);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
  return tex;
}

export function createCorrugatedTexture(base = '#4a5054') {
  const S = 256; const [c, ctx] = canvas(S);
  ctx.fillStyle = base; ctx.fillRect(0, 0, S, S);
  for (let x = 0; x < S; x += 16) {
    const g = ctx.createLinearGradient(x, 0, x + 16, 0);
    g.addColorStop(0, 'rgba(0,0,0,0.32)'); g.addColorStop(0.35, 'rgba(255,255,255,0.15)'); g.addColorStop(0.7, 'rgba(0,0,0,0.05)'); g.addColorStop(1, 'rgba(0,0,0,0.34)');
    ctx.fillStyle = g; ctx.fillRect(x, 0, 16, S);
  }
  for (let i = 0; i < 28; i++) {
    const x = rand(S), len = rand(20, 150); const g = ctx.createLinearGradient(0, 0, 0, len);
    g.addColorStop(0, `rgba(126,62,26,${rand(0.2, 0.55)})`); g.addColorStop(1, 'rgba(126,62,26,0)');
    ctx.fillStyle = g; ctx.fillRect(x, 0, rand(2, 7), len);
  }
  speckle(ctx, S, S, 700, ['rgba(0,0,0,0.2)', 'rgba(255,255,255,0.06)', 'rgba(120,62,28,0.22)'], 0.6, 2.6);
  grimeEdges(ctx, S, S, 'rgba(6,8,8,0.68)', 1);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 4;
  return tex;
}

export function createSlimeTexture() {
  const S = 256; const [c, ctx] = canvas(S);
  const g = ctx.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, 'rgba(160,255,70,0.95)'); g.addColorStop(0.35, 'rgba(90,200,40,0.7)'); g.addColorStop(0.72, 'rgba(45,120,25,0.35)'); g.addColorStop(1, 'rgba(20,60,10,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
  speckle(ctx, S, S, 180, ['rgba(220,255,150,0.35)', 'rgba(15,50,10,0.35)'], 1, 4);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createEnvTexture(kind = 'main') {
  const W = 512, H = 256; const [c, ctx] = canvas(W, H);
  if (kind === 'bench') {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#3e4d59'); g.addColorStop(0.42, '#27323a'); g.addColorStop(0.52, '#221f1c'); g.addColorStop(1, '#0b0c0d');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // studio softboxes
    const boxes = [
      [80, 48, 95, 26, '#fff3dc', 0.95], [230, 38, 130, 20, '#d6efff', 0.8], [385, 58, 76, 22, '#ffb26b', 0.9],
      [150, 118, 36, 24, '#6fd4ff', 0.55], [330, 124, 46, 18, '#ffc27a', 0.5],
    ];
    for (const [x, y, w, h, col, a] of boxes) {
      ctx.save(); ctx.filter = 'blur(7px)'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(x, y, w, h); ctx.restore();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(88, 52, 78, 8); ctx.fillStyle = 'rgba(255,220,170,0.8)'; ctx.fillRect(392, 62, 60, 7);
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#0b151d'); g.addColorStop(0.34, '#213a48'); g.addColorStop(0.49, '#a45a2e'); g.addColorStop(0.53, '#3a2a1e'); g.addColorStop(1, '#0a0b0b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    // sun glow
    let sun = ctx.createRadialGradient(W * 0.72, H * 0.45, 0, W * 0.72, H * 0.45, 95);
    sun.addColorStop(0, 'rgba(255,190,110,0.95)'); sun.addColorStop(0.25, 'rgba(255,130,55,0.5)'); sun.addColorStop(1, 'rgba(255,110,30,0)');
    ctx.fillStyle = sun; ctx.fillRect(W * 0.72 - 100, H * 0.45 - 100, 200, 200);
    // cool sky break
    let cool = ctx.createRadialGradient(W * 0.22, H * 0.28, 0, W * 0.22, H * 0.28, 90);
    cool.addColorStop(0, 'rgba(90,170,215,0.45)'); cool.addColorStop(1, 'rgba(60,120,160,0)');
    ctx.fillStyle = cool; ctx.fillRect(W * 0.22 - 95, H * 0.28 - 95, 190, 190);
    // distant city silhouette
    ctx.fillStyle = 'rgba(6,10,11,0.85)';
    let x = 0; while (x < W) { const w = rand(14, 34), h = rand(10, 32); ctx.fillRect(x, H * 0.52 - h, w, h + 4); x += w + rand(1, 8); }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

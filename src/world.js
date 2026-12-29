import * as THREE from 'three';
import {
  createWorldAssets, createBarrier, createContainer, createBarrel, createFloodLight, createWreckedCar,
  createRuinedPillar, createFencePanel, createShed, createDistantCity, createScrapPile, hdrMat
} from './models.js';
import { createAsphaltTexture, createEnvTexture, createGlowTexture, rand, pick } from './textures.js';

/**
 * Builds the quarantine yard: ground, ring of industrial props, lighting, env map and
 * animated flame / glow touches. Props sit outside the playable radius (23.5m).
 */
export function createWorld(renderer, scene, opts = {}) {
  const lowPerf = !!opts.lowPerf;
  const M = createWorldAssets();
  scene.fog = new THREE.FogExp2(0x081013, 0.0092);

  // --- Environment reflections ---
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = createEnvTexture('main');
    const rt = pmrem.fromEquirectangular(envTex);
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.8;
    envTex.dispose(); pmrem.dispose();
  } catch (e) { console.warn('env map failed', e); }

  // --- Lights ---
  const hemi = new THREE.HemisphereLight(0x3b6074, 0x251b11, 1.16);
  scene.add(hemi);

  const moon = new THREE.DirectionalLight(0xb8d7ee, 2.08);
  moon.position.set(-16, 27, 13);
  moon.target.position.set(0, 0, -2);
  moon.castShadow = true;
  const sm = lowPerf ? 1024 : 2048;
  moon.shadow.mapSize.set(sm, sm);
  moon.shadow.camera.left = -31; moon.shadow.camera.right = 31;
  moon.shadow.camera.top = 31; moon.shadow.camera.bottom = -31;
  moon.shadow.camera.near = 2; moon.shadow.camera.far = 80;
  moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.035;
  scene.add(moon, moon.target);

  // warm key + cool rim for hero shots (still active in gameplay as subtle fill)
  const warmKey = new THREE.DirectionalLight(0xffb673, 0.72);
  warmKey.position.set(10, 9, 16); scene.add(warmKey);
  const coolRim = new THREE.DirectionalLight(0x49b9e6, 0.5);
  coolRim.position.set(-10, 6, -12); scene.add(coolRim);

  // --- Ground ---
  const asphalt = createAsphaltTexture(26, 84);
  asphalt.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const groundMat = new THREE.MeshStandardMaterial({ map: asphalt, metalness: 0.08, roughness: 0.88, color: 0xe4eae8 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(86, 86), groundMat);
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  const outer = new THREE.Mesh(new THREE.CircleGeometry(230, 48), new THREE.MeshStandardMaterial({ color: 0x050809, roughness: 1 }));
  outer.rotation.x = -Math.PI / 2; outer.position.y = -0.04; scene.add(outer);

  // soft dark falloff ring outside the arena to hide texture edges
  const edgeTex = createGlowTexture(128);
  const ringGlow = new THREE.Mesh(new THREE.RingGeometry(30, 62, 64), new THREE.MeshBasicMaterial({ color: 0x050708, transparent: true, opacity: 0.62, depthWrite: false }));
  ringGlow.rotation.x = -Math.PI / 2; ringGlow.position.y = 0.012; scene.add(ringGlow);

  // --- Perimeter props ---
  const props = new THREE.Group(); scene.add(props);

  // hazard floor strips just outside the play ring
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.12;
    const strip = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.05, 0.46), M.hazard);
    strip.position.set(Math.cos(a) * 25.2, 0.03, Math.sin(a) * 25.2);
    strip.rotation.y = -a + Math.PI / 2; strip.rotation.z = 0.0; strip.receiveShadow = true;
    props.add(strip);
  }

  // containers (rich silhouettes around the yard)
  const containerSpots = [
    [0.22, 31.5, '#3d5a62', 'HELIX'], [0.75, 33.0, '#7a3f26', 'CARGO'], [1.35, 30.4, '#4d5638', 'S-09'],
    [2.05, 32.5, '#324853', 'HELIX'], [2.75, 31.0, '#6f3a24', 'BIOHAZ'], [3.45, 32.2, '#3b565e', 'CARGO'],
    [4.15, 31.2, '#545a36', 'S-09'], [4.85, 32.8, '#784026', 'HELIX'], [5.55, 30.8, '#36505a', 'CARGO'],
    [6.05, 33.2, '#6a3a27', 'HELIX']
  ];
  for (const [a, r, col, label] of containerSpots) {
    const c = createContainer(M, col, label);
    c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    c.rotation.y = -a + Math.PI / 2 + rand(-0.08, 0.08);
    props.add(c);
  }

  // concrete barriers ring
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.19;
    if (i % 5 === 2) continue;
    const r = 26.1 + rand(-0.15, 0.25);
    const b = createBarrier(M, rand(2.8, 3.6));
    b.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    b.rotation.y = -a + Math.PI / 2 + rand(-0.12, 0.12);
    props.add(b);
  }

  // chain-link fences in the gaps
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.42;
    if (i % 4 === 1) continue;
    const r = 28.4;
    const f = createFencePanel(M, 3.4, 2.5);
    f.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    f.rotation.y = -a + Math.PI / 2;
    props.add(f);
  }

  // ruined pillars
  for (const [x, z, h] of [[-21.5, -14.5, 7.5], [20.8, -16.2, 6.2], [22.2, 11.8, 8.0], [-22.6, 10.4, 6.8], [-8.5, -25.6, 7.2], [10.5, -26.2, 6.5]]) {
    const p = createRuinedPillar(M, h);
    p.position.set(x, 0, z); p.rotation.y = rand(0, 3);
    props.add(p);
  }

  // floodlight towers + point lights
  const glows = [];
  const flameSprites = [];
  const barrelLights = [];
  const floodAngles = [0.55, 1.62, 2.75, 3.9, 5.02];
  floodAngles.forEach((a, idx) => {
    const r = 27.4;
    const fl = createFloodLight(M);
    fl.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    const tx = -Math.cos(a), tz = -Math.sin(a);
    fl.rotation.y = Math.atan2(tx, tz);
    props.add(fl);
    // warm pool of light on the arena floor
    const lp = new THREE.PointLight(0xffc78a, lowPerf ? 46 : 74, 30, 2);
    lp.position.set(Math.cos(a) * (r - 4.4), 6.6, Math.sin(a) * (r - 4.4));
    scene.add(lp);
  });

  // burning barrels at the play boundary
  const barrelAngles = [0.35, 1.45, 2.35, 3.55, 4.55, 5.65];
  barrelAngles.forEach((a) => {
    const r = 24.35;
    const b = createBarrel(M, null, true);
    b.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    b.rotation.y = rand(0, 3);
    props.add(b);
    (b.userData.flames || []).forEach((s) => flameSprites.push({ sprite: s, base: s.scale.x, phase: rand(0, 9), y: s.position.y }));
    const pl = new THREE.PointLight(0xff6a22, lowPerf ? 14 : 24, 11, 2);
    pl.position.set(Math.cos(a) * (r - 0.4), 1.6, Math.sin(a) * (r - 0.4));
    scene.add(pl); barrelLights.push({ light: pl, base: pl.intensity, phase: rand(0, 9) });
  });

  // wrecked cars
  for (const [x, z, ry] of [[-27.5, 4.2, 0.7], [11.5, -28.6, 1.9], [27.2, -6.5, -0.5]]) {
    const car = createWreckedCar(M);
    car.position.set(x, 0, z); car.rotation.y = ry; props.add(car);
  }

  // work shed on the far side (visible from the gameplay camera)
  const shed = createShed(M);
  shed.position.set(-11.5, 0, -31.5); shed.rotation.y = 0.12; props.add(shed);

  // scrap piles
  for (const [x, z, s] of [[-24.2, -6.4, 1.15], [24.0, 3.2, 1.0], [6.0, -24.6, 1.2], [-15.5, 21.0, 1.1], [17.8, 17.2, 0.95], [-3.2, 25.0, 1.05], [25.6, -13.4, 1.0], [-25.6, 16.0, 1.0]]) {
    const pile = createScrapPile(M);
    pile.position.set(x, 0, z); pile.scale.setScalar(s); pile.rotation.y = rand(0, 6); props.add(pile);
  }

  // distant city silhouette + skyline glow
  const city = createDistantCity(M);
  scene.add(city);

  // horizon glow domes (cheap atmosphere)
  const horizonMatA = new THREE.MeshBasicMaterial({ color: 0x2e1509, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false });
  const horizonMatB = new THREE.MeshBasicMaterial({ color: 0x0c2a38, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.BackSide, fog: false });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(190, 24, 12, 0, Math.PI * 2, Math.PI * 0.36, Math.PI * 0.22), horizonMatA));
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(186, 24, 12, 0, Math.PI * 2, Math.PI * 0.1, Math.PI * 0.25), horizonMatB));

  // smoke columns from distant stacks (slow drifting sprites)
  const smokeTex = null;
  const smokeSprites = [];

  // ground fog sprites around the yard perimeter
  const fogTex = createGlowTexture(128);
  const fogMat = new THREE.SpriteMaterial({ map: fogTex, color: 0x2b4a55, transparent: true, opacity: 0.11, depthWrite: false });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + rand(-0.2, 0.2);
    const r = rand(26, 36);
    const s = new THREE.Sprite(fogMat);
    s.position.set(Math.cos(a) * r, rand(1.2, 2.6), Math.sin(a) * r);
    const sc = rand(14, 24); s.scale.set(sc * 1.8, sc * 0.6, 1);
    scene.add(s);
  }

  function update(dt, time) {
    // barrel flames flicker
    for (const f of flameSprites) {
      const k = 0.82 + Math.sin(time * 9 + f.phase) * 0.12 + Math.sin(time * 17 + f.phase * 2) * 0.07;
      f.sprite.scale.set(f.base * k, f.base * (1.15 + Math.sin(time * 11 + f.phase) * 0.13), 1);
      f.sprite.material.opacity = 0.62 + Math.sin(time * 13 + f.phase) * 0.2;
    }
    for (const bl of barrelLights) {
      bl.light.intensity = bl.base * (0.82 + Math.sin(time * 10 + bl.phase) * 0.14 + Math.sin(time * 23 + bl.phase) * 0.06);
    }
  }

  return { M, ground, moon, hemi, warmKey, coolRim, update, props };
}

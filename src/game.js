import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import {
  createRobot, createZombie, ZOMBIE_TYPES, createWorldAssets, hdrMat, UNIT
} from './models.js';
import { EVOLUTIONS, WEAPON_ORDER, WEAPONS, WEAPON_ICONS, makeWeaponMaterials, buildHeldWeapon } from './weapons.js';
import { createWorld } from './world.js';
import { ParticleSystem, TracerPool } from './fx.js';
import { Workbench } from './bench.js';
import { SoundEngine } from './audio.js';
import { createGlowTexture, clamp, damp, rand, randInt, pick } from './textures.js';

const $ = (id) => document.getElementById(id);
const pad2 = (n) => String(n).padStart(2, '0');
const ROMAN = ['I', 'II', 'III'];
const WEAPON_CODES = {
  rivet: 'RC-09 // RIVET CARBINE', breacher: 'BR-12 // BREACHER 12', arc: 'AL-40 // ARC LANCE',
  viper: 'VR-65 // VIPER ROTARY', thunder: 'TH-95 // THUNDERHEAD'
};
const ARENA_R = 23.4;
const TAU = Math.PI * 2;

const IDS = [
  'game-canvas', 'loader', 'title-screen', 'btn-start', 'btn-manual-title', 'title-record', 'hud', 'hud-mk',
  'hud-status', 'hud-frame-name', 'hp-fill', 'hp-text', 'dash-fill', 'dash-state', 'wave-num', 'threat-text',
  'phase-text', 'boss-bar', 'boss-name', 'boss-hp-text', 'boss-fill', 'intermission', 'intermission-num',
  'scrap-count', 'scrap-gain', 'evo-label', 'evo-cost', 'evo-fill', 'btn-evolve', 'btn-evolve-text',
  'btn-bench-quick', 'btn-manual-hud', 'btn-sound-hud', 'sound-ico', 'sound-label', 'btn-pause',
  'hud-weapon-icon', 'hud-weapon-class', 'hud-weapon-name', 'weapon-slots', 'ammo-count', 'ammo-max',
  'ammo-state', 'reload-fill', 'btn-dash', 'btn-reload', 'btn-bench', 'wave-banner', 'wb-kicker', 'wb-title',
  'wb-sub', 'toast', 'crosshair', 'evolve-cine', 'ec-title', 'ec-sub', 'fx-damage', 'fx-evolve-flash',
  'touch-controls', 'stick-move', 'knob-move', 'stick-aim', 'knob-aim', 'tbtn-evolve', 'tbtn-dash',
  'tbtn-reload', 'tbtn-armory', 'touch-weapon', 'tw-name', 'tw-ammo', 'tw-max', 'tw-state', 'bench-overlay', 'bench-head-status', 'bench-scrap', 'btn-bench-close', 'bench-owned',
  'weapon-list', 'bench-stage-code', 'bench-stage-mode', 'bench-canvas', 'bench-complete', 'bench-phase-label',
  'part-progress', 'bp-summary', 'assembly-title', 'assembly-step', 'assembly-steps', 'bolt-panel', 'bolt-count',
  'bolt-grid', 'assembly-note', 'btn-assembly-main', 'btn-equip', 'modal-manual', 'modal-pause', 'pause-stats',
  'btn-resume', 'btn-manual-pause', 'btn-sound-pause', 'pause-sound-label', 'btn-restart-pause', 'modal-over',
  'over-stats', 'btn-redeploy', 'btn-title-over', 'modal-victory', 'victory-stats', 'btn-endless',
  'btn-redeploy-victory', 'btn-title-victory'
];

export class Game {
  constructor() {
    this.el = {};
    for (const id of IDS) this.el[id] = $(id);
    this.body = document.body;

    // --- display / quality ---
    const coarse = window.matchMedia?.('(pointer: coarse)').matches || false;
    this.coarse = coarse;
    this.compact = coarse || window.innerWidth <= 820;
    this.touchUI = coarse || (navigator.maxTouchPoints || 0) > 0 || window.innerWidth <= 820;
    this.software = false;
    this.quality = 2;
    this.bloomEnabled = true;

    // --- state ---
    this.mode = 'title';
    this.manualReturn = 'title';
    this.time = 0; this.last = 0;
    this.audio = new SoundEngine();
    this.scrap = 0; this.tier = 1; this.wave = 0; this.wavePhase = 'idle'; this.endless = false;
    this.waveQueue = []; this.spawnTimer = 0; this.waveHpScale = 1; this.interT = 0;
    this.enemies = []; this.pickups = []; this.globs = [];
    this.stats = { kills: 0, score: 0, scrapEarned: 0, shots: 0, hits: 0, built: 0, time: 0, evolved: 0 };
    this.benchState = {};
    this.owned = {}; this.ammoState = {};
    this.currentWeapon = 'rivet';
    this.benchSel = 'rivet';
    this.reloading = false; this.reloadT = 0; this.reloadDur = 1; this.reloadAuto = false;
    this.fireTimer = 0; this.viperSpin = 0; this.semiPending = false; this.triggerHeld = false; this.wasTrigger = false;
    this.shake = 0; this.fxDmg = 0; this.gunKick = 0; this.lastGrowlT = 0; this.lastHitFxT = 0;
    this.heroT = 0; this.emberT = 0; this.fpsAcc = 0; this.fpsFrames = 0; this.fpsCheckT = 0;
    this.player = this.freshPlayer();
    this.stick = { move: { x: 0, y: 0, mag: 0, active: false }, aim: { x: 0, y: 0, mag: 0, active: false, firing: false } };
    this.keys = new Set();
    this.mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2, nx: 0, ny: 0, down: false, seen: false };
    this.camT = new THREE.Vector3(0, 0, 0);
    this.pointerNDC = new THREE.Vector2();
    this.rayc = new THREE.Raycaster();
    this.aimPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -2.0);
    this.aimPoint = new THREE.Vector3(0, 2, -6);
    this.v1 = new THREE.Vector3(); this.v2 = new THREE.Vector3(); this.v3 = new THREE.Vector3();
    this._toastT = null; this._bannerT = null; this._evolveT = null; this._flashT = null;
    this._scrapGainT = null; this._hudPrev = {};
  }

  freshPlayer() {
    return {
      x: 0, z: 0, kx: 0, kz: 0, hp: 100, maxHp: 100, radius: 0.85, aimX: 0, aimZ: -1, moveX: 0, moveZ: 0, yaw: Math.PI,
      dashT: 0, dashCd: 0, dashDirX: 0, dashDirZ: -1, invuln: 0, lastHurt: 99, walkT: 0, alive: true,
      moving: 0, speedSm: 0
    };
  }

  resetRunState() {
    this.enemies.length = 0; this.pickups.length = 0; this.globs.length = 0;
    this.scrap = 0; this.tier = 1; this.wave = 0; this.wavePhase = 'idle'; this.endless = false;
    this.waveQueue = []; this.spawnTimer = 0; this.interT = 0;
    this.stats = { kills: 0, score: 0, scrapEarned: 0, shots: 0, hits: 0, built: 0, time: 0, evolved: 0 };
    this.owned = { rivet: true }; this.ammoState = {};
    for (const id of WEAPON_ORDER) {
      const def = WEAPONS[id];
      this.benchState[id] = { started: false, partIdx: 0, bolts: def.bolts.map(() => false), complete: false };
      if (id === 'rivet') { this.benchState[id].started = true; this.benchState[id].complete = true; this.benchState[id].partIdx = def.parts.length; this.benchState[id].bolts = def.bolts.map(() => true); }
      this.ammoState[id] = { ammo: def.mag, owned: id === 'rivet' };
    }
    this.currentWeapon = 'rivet'; this.benchSel = 'rivet';
    this.reloading = false; this.reloadT = 0; this.fireTimer = 0; this.viperSpin = 0; this.semiPending = false;
    this.triggerHeld = false; this.wasTrigger = false; this.shake = 0; this.fxDmg = 0; this.gunKick = 0;
    clearTimeout(this._victoryT); clearTimeout(this._evolveT); clearTimeout(this._flashT);
    this.player = this.freshPlayer();
    this.particles && this.particles.clear();
    for (const g of this.globs) this.scene.remove(g.group);
    for (const p of this.pickups) this.scene.remove(p.group);
    this.globs.length = 0; this.pickups.length = 0;
    // remove any leftover enemy groups
    for (const e of this.enemies) if (e.group?.parent) this.scene.remove(e.group);
    this.enemies.length = 0;
    this.el['boss-bar'].classList.add('hidden');
    this.el['intermission'].classList.add('hidden');
    this.el['wave-banner'].classList.remove('show');
  }

  async init() {
    const canvas = this.el['game-canvas'];
    // quick probe so software rasterisers can skip MSAA (huge saving under llvmpipe/SwiftShader)
    let swProbe = false;
    try {
      const pc = document.createElement('canvas');
      const pgl = pc.getContext('webgl2') || pc.getContext('webgl');
      const pdbg = pgl && pgl.getExtension('WEBGL_debug_renderer_info');
      const prn = pdbg ? pgl.getParameter(pdbg.UNMASKED_RENDERER_WEBGL) : (pgl ? pgl.getParameter(pgl.RENDERER) : '');
      swProbe = /swiftshader|llvmpipe|software|basic render/i.test(String(prn));
      const lose = pgl && pgl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
    } catch {}
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: !swProbe, powerPreference: 'high-performance', stencil: false });
    this.renderer = renderer;
    try {
      const gl = renderer.getContext();
      const dbg = gl.getExtension('WEBGL_debug_renderer_info');
      const rn = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : (gl.getParameter(gl.RENDERER) || '');
      this.rendererName = String(rn);
      this.software = /swiftshader|llvmpipe|software|basic render/i.test(this.rendererName);
    } catch { this.rendererName = 'unknown'; }
    renderer.setClearColor(0x060a0c, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (this.software) { this.quality = 1; renderer.shadowMap.type = THREE.PCFShadowMap; }

    const scene = new THREE.Scene(); this.scene = scene;
    scene.background = new THREE.Color(0x06090b);
    const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 260);
    this.camera = camera;

    this.world = createWorld(renderer, scene, { lowPerf: this.software || this.compact });
    this.canvas = canvas;

    // post-processing
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), this.software ? 0.5 : 0.62, 0.62, 0.8);
    composer.addPass(this.bloomPass);
    composer.addPass(new OutputPass());
    this.composer = composer;

    // --- robot ---
    this.robot = createRobot(this.world.M);
    scene.add(this.robot.group);
    this.weaponMats = makeWeaponMaterials();
    this.gunModels = {};
    for (const id of WEAPON_ORDER) {
      const g = buildHeldWeapon(id, this.weaponMats);
      g.scale.setScalar(0.9);
      g.visible = false;
      this.robot.gunMount.add(g);
      this.gunModels[id] = g;
    }
    // robot fill light (reactor glow)
    this.playerLight = new THREE.PointLight(0x49c8ee, 16, 11, 2);
    this.playerLight.position.set(0, 2.6, 0.8);
    scene.add(this.playerLight);
    // muzzle light flash
    this.muzzleLight = new THREE.PointLight(0xffb060, 0, 14, 2);
    scene.add(this.muzzleLight);

    // --- fx ---
    this.particles = new ParticleSystem(scene, 560);
    this.tracers = new TracerPool(scene, 44);

    // shared geoms/materials for globs, pickups, muzzle flash
    this.glowTex = createGlowTexture(128);
    this.globGeo = new THREE.IcosahedronGeometry(0.32, 1);
    this.globMat = new THREE.MeshStandardMaterial({ color: 0x6cd82a, emissive: 0x7dff2c, emissiveIntensity: 2.6, roughness: 0.3, metalness: 0.1 });
    this.muzzleFlash = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: 0xffc070, blending: THREE.AdditiveBlending, transparent: true, opacity: 0, depthWrite: false, depthTest: false }));
    this.muzzleFlash.scale.set(2.4, 2.4, 1); scene.add(this.muzzleFlash);
    this.muzzleFlashT = 0;
    this.ringFlash = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.0, 48), new THREE.MeshBasicMaterial({ color: 0xffa24a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
    this.ringFlash.rotation.x = -Math.PI / 2; this.ringFlash.position.y = 0.08; scene.add(this.ringFlash);
    this.ringFlashT = 0; this.ringFlashDur = 0.5; this.ringFlashMax = 8;

    // pickup templates (materials reused)
    this.scrapGeo = new THREE.OctahedronGeometry(0.3, 0);
    this.scrapMat = new THREE.MeshStandardMaterial({ color: 0xff8c2a, metalness: 0.7, roughness: 0.3, emissive: 0xff6a12, emissiveIntensity: 1.35 });
    this.scrapGlowMat = new THREE.SpriteMaterial({ map: this.glowTex, color: 0xff8a2a, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.55, depthWrite: false });
    this.healthMat = new THREE.MeshStandardMaterial({ color: 0x8dff48, metalness: 0.3, roughness: 0.35, emissive: 0x5dff22, emissiveIntensity: 1.6 });
    this.healthGlowMat = new THREE.SpriteMaterial({ map: this.glowTex, color: 0x88ff4a, blending: THREE.AdditiveBlending, transparent: true, opacity: 0.55, depthWrite: false });

    // title hero zombies
    this.buildHeroZombies();

    // workbench
    this.bench = new Workbench(this.el['bench-canvas']);
    this.bench.active = false;

    this.bindUI();
    this.bindKeyboard();
    this.bindMouse();
    this.bindSticks();
    this.onResize();
    window.addEventListener('resize', () => this.onResize());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) { this.clearInputs(); if (this.mode === 'playing') this.pauseGame(); }
    });
    window.addEventListener('blur', () => this.clearInputs());

    // initial state
    this.resetRunState();
    this.updateSoundUI();
    this.showTitle();
    this.last = performance.now();
    this.initDebug();
    this._readyLoop = true;
    requestAnimationFrame((t) => this.loop(t));
  }

  buildHeroZombies() {
    this.heroZombies = [];
    const HX = 2.4, HZ = 0.8;
    const spots = [
      ['walker', 4.7, 1.9, 0], ['walker', 5.2, -1.3, 1], ['runner', 3.5, -2.9, 2], ['spitter', 5.5, -3.4, 3],
      ['brute', 4.3, -5.0, 4], ['walker', 0.7, -3.2, 5], ['walker', 1.7, -5.6, 6], ['walker', 3.2, 2.9, 7]
    ];
    for (const [type, x, z, k] of spots) {
      const g = createZombie(type, this.world.M);
      g.position.set(x, 0, z);
      g.rotation.y = Math.atan2(HX - x, HZ - z) + rand(-0.15, 0.15);
      g.visible = false;
      this.scene.add(g);
      this.heroZombies.push({ type, group: g, parts: g.userData.parts, cfg: ZOMBIE_TYPES[type], phase: rand(0, TAU), bx: x, bz: z, by: Math.atan2(HX - x, HZ - z) });
    }
  }

  /* ======================================================================
     MODE / VISIBILITY
     ====================================================================== */
  syncVisibility() {
    const E = this.el, m = this.mode;
    const titleShown = m === 'title' || (m === 'manual' && this.manualReturn === 'title');
    const hudShown = m === 'playing' || m === 'paused' || m === 'over' || m === 'victory' || (m === 'manual' && this.manualReturn !== 'title');
    E['title-screen'].classList.toggle('hidden', !titleShown);
    E['hud'].classList.toggle('hidden', !hudShown);
    E['bench-overlay'].classList.toggle('hidden', m !== 'bench');
    E['modal-manual'].classList.toggle('hidden', m !== 'manual');
    E['modal-pause'].classList.toggle('hidden', m !== 'paused');
    E['modal-over'].classList.toggle('hidden', !(m === 'over' && this.overReady));
    E['modal-victory'].classList.toggle('hidden', m !== 'victory');
    E['crosshair'].classList.toggle('hidden', !(m === 'playing' && !this.touchUI));
    this.body.classList.toggle('playing', m === 'playing');
    this.body.classList.toggle('bench-open', m === 'bench');
    this.body.classList.toggle('modal-open', m === 'paused' || m === 'over' || m === 'victory' || m === 'manual');
    this.body.classList.toggle('title-mode', titleShown);
    this.body.classList.toggle('title-screen-shown', titleShown);
  }

  clearInputs() {
    this.keys.clear();
    this.mouse.down = false;
    this.triggerHeld = false;
    for (const k of ['move', 'aim']) { const s = this.stick[k]; s.x = 0; s.y = 0; s.mag = 0; s.active = false; s.firing = false; }
    if (this.el['knob-move']) this.el['knob-move'].style.transform = 'translate(0px, 0px)';
    if (this.el['knob-aim']) this.el['knob-aim'].style.transform = 'translate(0px, 0px)';
    for (const id of ['stick-move', 'stick-aim']) this.el[id].classList.remove('active');
  }

  showTitle() {
    this.mode = 'title';
    this.bench.active = false;
    this.resetRunState();
    this.robot.group.visible = true;
    this.robot.group.position.set(2.4, 0, 0.8);
    this.robot.group.rotation.set(0, -0.38, 0);
    this.robot.body.rotation.set(0, 0, 0);
    this.robot.body.position.y = 0;
    this.robot.tier2.visible = true; this.robot.tier3.visible = true;
    for (const id of WEAPON_ORDER) this.gunModels[id].visible = id === 'thunder';
    this.playerLight.position.set(5.2, 3.0, 2.0); this.playerLight.intensity = 22; this.playerLight.color.set(0x58d6ff);
    for (const h of this.heroZombies) h.group.visible = true;
    this.el['boss-bar'].classList.add('hidden');
    this.el['wave-banner'].classList.remove('show');
    this.el['toast'].classList.remove('show');
    this.el['crosshair'].classList.remove('firing', 'reloading', 'enemy');
    this.el['fx-damage'].style.opacity = '0';
    this.updateRecordUI();
    this.syncVisibility();
    this.camera.fov = this.compact ? 42 : 33; this.camera.updateProjectionMatrix();
  }

  updateRecordUI() {
    const best = this.loadBest();
    this.el['title-record'].textContent = best && best.score > 0
      ? `BEST RUN · WAVE ${pad2(best.wave)} · ${best.kills} KILLS · ${best.score.toLocaleString('en-US')} PTS`
      : 'NO PRIOR RUNS LOGGED';
  }

  loadBest() {
    try { return JSON.parse(localStorage.getItem('deadsteel-best') || 'null'); } catch { return null; }
  }

  saveBest() {
    const score = Math.floor(this.stats.score);
    const best = this.loadBest();
    if (!best || score > best.score) {
      try { localStorage.setItem('deadsteel-best', JSON.stringify({ score, wave: this.wave, kills: this.stats.kills, tier: this.tier })); } catch {}
    }
  }

  startGame() {
    this.audio.init(); this.audio.ui();
    this.clearInputs();
    this.mode = 'playing';
    this.resetRunState();
    for (const h of this.heroZombies) h.group.visible = false;
    this.robot.group.visible = true;
    this.robot.group.position.set(0, 0, 0);
    this.robot.group.rotation.set(0, 0, 0);
    this.robot.body.rotation.set(0, 0, 0);
    this.robot.body.position.y = 0;
    this.robot.tier2.visible = false; this.robot.tier3.visible = false;
    this.overReady = true; this.overT = 0; delete this.debugForceFire; delete this.debugAutoAim; delete this.debugNoSpawn;
    this._chEnemy = null; this._chFiring = false; this._chRel = false; this._chFiringT = 0;
    this.setHeldModel('rivet');
    this.playerLight.position.set(0, 2.8, 0.6); this.playerLight.color.set(0x58d6ff); this.playerLight.intensity = 14;
    // snap camera
    this.camT.set(0, 0, -2);
    this.camera.fov = this.compact ? 50 : 44; this.camera.updateProjectionMatrix();
    this.placeCamera(1, true);
    this.el['boss-bar'].classList.add('hidden');
    this.el['wave-banner'].classList.remove('show');
    this.el['fx-damage'].style.opacity = '0';
    this.el['fx-damage'].classList.remove('low');
    this._hudPrev = {};
    this.syncVisibility();
    this.updateWeaponHUD();
    this.updateScrapHud(true);
    this.updateHUD(true);
    this.fpsAcc = 0; this.fpsFrames = 0; this.fpsCheckT = 0; this._perfWindows = 0;
    this.beginWave(1);
    this.toast('DEFEND SECTOR 09 · HARVEST THE DEAD', 'good');
  }

  /* ======================================================================
     INPUT
     ====================================================================== */
  bindUI() {
    const E = this.el;
    E['btn-start'].addEventListener('click', () => this.startGame());
    E['btn-manual-title'].addEventListener('click', () => this.openManual('title'));
    E['btn-manual-hud'].addEventListener('click', () => { if (this.mode === 'playing') this.openManual('playing'); });
    E['btn-manual-pause'].addEventListener('click', () => { if (this.mode === 'paused') this.openManual('paused'); });
    document.querySelectorAll('[data-close="manual"]').forEach((b) => b.addEventListener('click', () => this.closeManual()));
    E['btn-pause'].addEventListener('click', () => this.pauseGame());
    E['btn-resume'].addEventListener('click', () => this.resumeGame());
    E['btn-sound-hud'].addEventListener('click', () => this.toggleMute());
    E['btn-sound-pause'].addEventListener('click', () => this.toggleMute());
    E['btn-restart-pause'].addEventListener('click', () => { this.audio.ui(); this.startGame(); });
    E['btn-redeploy'].addEventListener('click', () => this.startGame());
    E['btn-title-over'].addEventListener('click', () => { this.audio.ui(); this.showTitle(); });
    E['btn-endless'].addEventListener('click', () => this.continueEndless());
    E['btn-redeploy-victory'].addEventListener('click', () => this.startGame());
    E['btn-title-victory'].addEventListener('click', () => { this.audio.ui(); this.showTitle(); });
    E['btn-evolve'].addEventListener('click', () => this.tryEvolve());
    E['btn-dash'].addEventListener('click', () => this.tryDash());
    E['btn-reload'].addEventListener('click', () => this.startReload());
    E['btn-bench'].addEventListener('click', () => this.openBench());
    E['btn-bench-quick'].addEventListener('click', () => this.openBench());
    E['tbtn-evolve'].addEventListener('pointerdown', (e) => { e.preventDefault(); this.tryEvolve(); });
    E['tbtn-dash'].addEventListener('pointerdown', (e) => { e.preventDefault(); this.tryDash(); });
    E['tbtn-reload'].addEventListener('pointerdown', (e) => { e.preventDefault(); this.startReload(); });
    E['tbtn-armory'].addEventListener('pointerdown', (e) => { e.preventDefault(); this.openBench(); });
    E['touch-weapon'].addEventListener('pointerdown', (e) => { e.preventDefault(); this.cycleWeapon(); });
    E['weapon-slots'].addEventListener('click', (e) => {
      const s = e.target.closest('.wslot'); if (!s) return;
      const id = s.dataset.id; if (id && this.owned[id]) this.equipWeapon(id);
    });

    // workbench bindings
    E['btn-bench-close'].addEventListener('click', () => this.closeBench());
    E['weapon-list'].addEventListener('click', (e) => {
      const c = e.target.closest('.wcard'); if (!c) return;
      this.selectBenchWeapon(c.dataset.id);
    });
    E['btn-assembly-main'].addEventListener('click', () => this.benchPrimary());
    E['btn-equip'].addEventListener('click', () => {
      if (this.benchSel && this.owned[this.benchSel]) { this.equipWeapon(this.benchSel, true); this.audio.ui(); this.renderBench(); this.toast(`${WEAPONS[this.benchSel].name} EQUIPPED`, 'good'); }
    });
    E['bolt-grid'].addEventListener('click', (e) => {
      const b = e.target.closest('.bolt-btn'); if (!b) return;
      this.torqueBolt(parseInt(b.dataset.bolt, 10));
    });
  }

  bindKeyboard() {
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
  }

  onKeyDown(e) {
    const c = e.code;
    const tag = (e.target && e.target.tagName) || '';
    if ((c === 'Space' || c.startsWith('Arrow')) && tag !== 'INPUT') e.preventDefault();
    if (this.mode === 'bench') {
      if (e.repeat) return;
      if (c === 'Escape' || c === 'KeyB') this.closeBench();
      else if (c === 'Space' || c === 'Enter') this.benchPrimary();
      else if (/^Digit[1-9]$/.test(c)) this.torqueBolt(parseInt(c.slice(5), 10) - 1);
      else if (/^Numpad[1-9]$/.test(c)) this.torqueBolt(parseInt(c.slice(6), 10) - 1);
      return;
    }
    if (this.mode === 'manual') { if (!e.repeat && c === 'Escape') this.closeManual(); return; }
    if (this.mode === 'paused') { if (!e.repeat && (c === 'Escape' || c === 'KeyP')) this.resumeGame(); return; }
    if (this.mode === 'title') { if (!e.repeat && c === 'Enter') this.startGame(); return; }
    if (this.mode !== 'playing') return;
    this.keys.add(c);
    if (e.repeat) return;
    if (c === 'ShiftLeft' || c === 'ShiftRight') this.tryDash();
    else if (c === 'KeyR') this.startReload();
    else if (c === 'KeyE') this.tryEvolve();
    else if (c === 'KeyB') this.openBench();
    else if (c === 'KeyP' || c === 'Escape') this.pauseGame();
    else if (c === 'KeyM') this.toggleMute();
    else if (/^Digit[1-5]$/.test(c)) { const id = WEAPON_ORDER[parseInt(c.slice(5), 10) - 1]; if (id && this.owned[id]) this.equipWeapon(id); }
  }

  bindMouse() {
    const cv = this.canvas;
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX; this.mouse.y = e.clientY; this.mouse.seen = true;
      this.mouse.nx = (e.clientX / window.innerWidth) * 2 - 1;
      this.mouse.ny = -(e.clientY / window.innerHeight) * 2 + 1;
    });
    cv.addEventListener('mousedown', (e) => {
      if (e.button !== 0 || this.mode !== 'playing') return;
      this.audio.init();
      this.mouse.down = true;
      if (!WEAPONS[this.currentWeapon].auto) this.semiPending = true;
    });
    window.addEventListener('mouseup', (e) => { if (e.button === 0) this.mouse.down = false; });
    cv.addEventListener('contextmenu', (e) => e.preventDefault());
    cv.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && this.mode === 'playing') { /* touch handled by sticks */ } });
  }

  bindSticks() {
    const setup = (el, knob, kind) => {
      let pid = null, cx = 0, cy = 0, R = 48;
      const st = this.stick[kind];
      const apply = (e) => {
        let dx = e.clientX - cx, dy = e.clientY - cy;
        const len = Math.hypot(dx, dy);
        if (len > R) { dx = dx / len * R; dy = dy / len * R; }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        st.x = dx / R; st.y = dy / R; st.mag = Math.min(1, len / R); st.active = true;
        if (kind === 'aim') {
          const fire = st.mag > 0.3;
          if (fire && !st.firing) this.semiPending = true;
          st.firing = fire;
        }
      };
      const down = (e) => {
        if (pid !== null) return;
        if (this.mode !== 'playing') return;
        e.preventDefault(); e.stopPropagation();
        this.audio.init();
        pid = e.pointerId;
        const r = el.getBoundingClientRect();
        cx = r.left + r.width / 2; cy = r.top + r.height / 2; R = Math.max(24, r.width * 0.34);
        el.classList.add('active');
        try { el.setPointerCapture(pid); } catch {}
        apply(e);
      };
      const move = (e) => { if (pid === null || e.pointerId !== pid) return; e.preventDefault(); apply(e); };
      const up = (e) => {
        if (pid === null) return;
        if (e && e.pointerId !== undefined && e.pointerId !== pid) return;
        pid = null; el.classList.remove('active'); knob.style.transform = 'translate(0px, 0px)';
        st.x = 0; st.y = 0; st.mag = 0; st.active = false; if (kind === 'aim') st.firing = false;
      };
      el.addEventListener('pointerdown', down);
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('lostpointercapture', up);
    };
    setup(this.el['stick-move'], this.el['knob-move'], 'move');
    setup(this.el['stick-aim'], this.el['knob-aim'], 'aim');
  }

  onResize() {
    const w = window.innerWidth, h = window.innerHeight;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches || false;
    this.coarse = coarse;
    this.compact = coarse || w <= 820;
    this.touchUI = coarse || (navigator.maxTouchPoints || 0) > 0 || w <= 820;
    this.body.classList.toggle('compact', this.compact);
    this.body.classList.toggle('touch-ui', this.touchUI);
    this.body.classList.toggle('landscape', w > h);
    const pr = Math.min(window.devicePixelRatio || 1, this.compact ? 1.5 : 2) * (this.quality <= 0 ? (this.software ? 0.62 : 0.75) : 1);
    this.renderer.setPixelRatio(Math.min(pr, this.compact ? 1.5 : 2));
    this.renderer.setSize(w, h, false);
    if (this.composer) this.composer.setSize(w, h);
    this.camera.aspect = w / h;
    if (this.mode === 'title' || (this.mode === 'manual' && this.manualReturn === 'title')) { this.camera.fov = this.compact ? 42 : 33; }
    else if (this.mode === 'playing' || this.mode === 'paused') { this.camera.fov = this.compact ? 50 : 44; }
    this.camera.updateProjectionMatrix();
    if (this.mode === 'bench' && this.bench) this.bench.resize();
    this.syncVisibility();
    // resizing clears the WebGL drawing buffer — redraw immediately so no blank frame is ever presented
    if (this._readyLoop) this.renderFrame();
  }

  /* ======================================================================
     TITLE SCENE
     ====================================================================== */
  updateTitle(dt) {
    this.heroT += dt; const t = this.heroT, r = this.robot;
    r.group.position.set(2.4, Math.sin(t * 1.1) * 0.025, 0.8);
    r.group.rotation.y = -0.38 + Math.sin(t * 0.33) * 0.07;
    r.body.position.y = Math.sin(t * 1.25) * 0.03;
    r.head.rotation.y = Math.sin(t * 0.45) * 0.24 - 0.06;
    r.head.rotation.x = Math.sin(t * 0.6) * 0.035;
    r.armL.rotation.x = Math.sin(t * 0.8) * 0.05;
    r.elbowL.rotation.x = -0.12 + Math.sin(t * 0.7) * 0.03;
    r.armL.rotation.z = 0.04;
    r.legL.hip.rotation.x = 0; r.legR.hip.rotation.x = 0;
    r.legL.knee.rotation.x = 0.06; r.legR.knee.rotation.x = 0.06;
    r.gunMount.position.set(r.baseGun.x, r.baseGun.y + Math.sin(t * 1.25) * 0.025, r.baseGun.z);
    r.gunMount.rotation.x = Math.sin(t * 0.6) * 0.02;
    this.robot.tier2.visible = true; this.robot.tier3.visible = true;
    // drifting embers
    this.emberT -= dt;
    if (this.emberT <= 0) {
      this.emberT = 0.085;
      this.particles.spawnBurst(2.4 + rand(-1.0, 1.0), 0.35 + rand(0, 0.5), 0.6 + rand(-1.3, 0.6), pick([0xff8a3a, 0xffb24a, 0x62e3ff]), 1, 1.1, { life: 2.6, gravity: -0.55, drag: 0.55, up: 1.0, bright: 1.15 });
    }
    for (const h of this.heroZombies) {
      if (!h.group.visible) continue;
      const p = h.parts, ph = h.phase + t * 0.9;
      p.torso.rotation.x = h.cfg.lean + Math.sin(ph * 0.7) * 0.06;
      p.torso.rotation.z = Math.sin(ph) * 0.07;
      p.torso.position.y = 0.92 + Math.abs(Math.sin(ph * 0.6)) * 0.02;
      p.head.rotation.y = Math.sin(ph * 0.6) * 0.22;
      p.head.rotation.x = -h.cfg.lean * 0.6 + Math.sin(ph * 1.2) * 0.06;
      p.armL.arm.rotation.x = h.cfg.armPose - 0.25 + Math.sin(ph * 1.1) * 0.12;
      p.armR.arm.rotation.x = h.cfg.armPose - 0.38 + Math.sin(ph * 1.1 + 1.6) * 0.12;
      p.legL.rotation.x = Math.sin(ph * 0.6) * 0.15; p.legR.rotation.x = -Math.sin(ph * 0.6) * 0.15;
      const hx = this.compact ? h.bx - 1.5 : h.bx, hz = this.compact ? h.bz - 1.6 : h.bz;
      h.group.position.x = hx + Math.sin(ph * 0.45) * 0.2;
      h.group.position.z = hz + Math.cos(ph * 0.5) * 0.18;
      h.group.rotation.y = Math.atan2(2.4 - hx, 0.8 - hz) + rand(-0.02, 0.02) + Math.sin(ph * 0.5) * 0.1;
    }
    if (this.compact) {
      this.camera.position.set(2.3 + Math.sin(t * 0.2) * 0.16, 4.5 + Math.sin(t * 0.27) * 0.06, 13.9 + Math.cos(t * 0.18) * 0.18);
      this.camera.lookAt(2.15, 0.55, 0);
    } else {
      this.camera.position.set(2.15 + Math.sin(t * 0.2) * 0.3, 3.35 + Math.sin(t * 0.27) * 0.07, 10.3 + Math.cos(t * 0.18) * 0.22);
      this.camera.lookAt(0.42, 2.3, 0.5);
    }
    this.playerLight.position.set(5.1, 3.0, 2.1);
    this.playerLight.color.set(0x58d6ff);
    this.playerLight.intensity = 22 + Math.sin(t * 4.2) * 4;
    this.world.update(dt, t + 40);
    this.particles.update(dt);
    this.tracers.update(dt);
    this.muzzleFlash.material.opacity = 0;
    this.ringFlash.material.opacity = 0;
  }

  /* ======================================================================
     WEAPONS / EVOLUTION / SCRAP
     ====================================================================== */
  setHeldModel(id) { for (const k of WEAPON_ORDER) this.gunModels[k].visible = k === id; }

  equipWeapon(id, silent = false) {
    if (!this.owned[id]) return;
    if (this.currentWeapon === id && this.gunModels[id].visible) { if (!silent) this.audio.ui(); return; }
    this.currentWeapon = id;
    this.setHeldModel(id);
    this.reloading = false; this.reloadT = 0; this.fireTimer = 0; this.viperSpin = 0; this.semiPending = false; this.gunKick = 0;
    const st = this.ammoState[id]; if (st.ammo === undefined) st.ammo = WEAPONS[id].mag;
    this.updateWeaponHUD();
    if (!silent) this.audio.ui();
  }

  cycleWeapon() {
    if (this.mode !== 'playing') return;
    const list = WEAPON_ORDER.filter(w => this.owned[w]);
    if (list.length < 2) { this.audio.ui(); return; }
    const i = list.indexOf(this.currentWeapon);
    this.equipWeapon(list[(i + 1) % list.length]);
  }

  updateWeaponHUD() {
    const E = this.el, id = this.currentWeapon, def = WEAPONS[id];
    E['tw-name'].textContent = def.short;
    E['tw-max'].textContent = def.mag;
    E['hud-weapon-icon'].innerHTML = WEAPON_ICONS[id];
    E['hud-weapon-icon'].style.setProperty('--accent', def.cssColor);
    E['hud-weapon-class'].textContent = def.cls;
    E['hud-weapon-name'].textContent = def.name;
    E['ammo-max'].textContent = def.mag;
    let html = '';
    WEAPON_ORDER.forEach((wid, i) => {
      const d = WEAPONS[wid]; const cls = ['wslot'];
      if (this.owned[wid]) cls.push('owned');
      if (wid === id) cls.push('active');
      html += `<button type="button" class="${cls.join(' ')}" data-id="${wid}" title="${d.name}"><b>${i + 1}</b>${d.short}</button>`;
    });
    E['weapon-slots'].innerHTML = html;
    E['ammo-count'].textContent = this.ammoState[id].ammo;
    this._hudPrev = {};
  }

  addScrap(n, direct = false) {
    this.scrap += n;
    if (!direct) { this.stats.scrapEarned += n; this.stats.score += n * 2; }
    this.updateScrapHud();
  }

  updateScrapHud(silent = false) {
    const E = this.el;
    E['scrap-count'].textContent = this.scrap;
    E['bench-scrap'].textContent = this.scrap;
    const next = EVOLUTIONS[this.tier + 1];
    const evoBox = E['btn-evolve'].closest('.evo-box');
    if (next) {
      const prog = clamp(this.scrap / next.cost, 0, 1) * 100;
      const ready = this.scrap >= next.cost;
      E['evo-label'].textContent = `EVOLVE → ${next.name}`;
      E['evo-cost'].textContent = `${Math.min(this.scrap, next.cost)} / ${next.cost}`;
      E['evo-fill'].style.width = prog + '%';
      E['btn-evolve'].disabled = !ready; E['tbtn-evolve'].disabled = !ready;
      evoBox.classList.toggle('ready', ready); evoBox.classList.remove('max');
      E['tbtn-evolve'].classList.toggle('ready', ready);
      E['btn-evolve-text'].textContent = 'EVOLVE';
    } else {
      E['evo-label'].textContent = 'MAX FRAME · TITAN';
      E['evo-cost'].textContent = 'MAX TIER';
      E['evo-fill'].style.width = '100%';
      E['btn-evolve'].disabled = true; E['tbtn-evolve'].disabled = true;
      evoBox.classList.remove('ready'); evoBox.classList.add('max');
      E['tbtn-evolve'].classList.remove('ready');
      E['btn-evolve-text'].textContent = 'MAX TIER';
    }
  }

  flashScrapGain(n) {
    const g = this.el['scrap-gain'];
    if (n <= 0) { g.classList.remove('show'); return; }
    g.textContent = `+${n}`; g.classList.add('show');
    clearTimeout(this._scrapGainT);
    this._scrapGainT = setTimeout(() => g.classList.remove('show'), 900);
    const box = this.el['scrap-count'].closest('.scrap-box');
    box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump');
  }

  tryEvolve() {
    if (this.mode !== 'playing') return;
    const next = EVOLUTIONS[this.tier + 1];
    if (!next) { this.audio.deny(); return; }
    if (this.scrap < next.cost) { this.audio.deny(); this.toast(`NEED ${next.cost - this.scrap} MORE SCRAP TO EVOLVE`, 'warn'); return; }
    this.scrap -= next.cost; this.tier = next.tier; this.stats.evolved++;
    const evo = EVOLUTIONS[this.tier], P = this.player;
    P.maxHp = evo.hp; P.hp = evo.hp;
    this.robot.tier2.visible = this.tier >= 2; this.robot.tier3.visible = this.tier >= 3;
    this.audio.evolve(); this.audio.evolveRoar();
    this.shake = Math.max(this.shake, 0.7);
    const R = 8.4, dmg = 50 + this.tier * 18;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const dx = e.x - P.x, dz = e.z - P.z, d = Math.hypot(dx, dz);
      if (d < R) {
        const f = 1 - d / R, nx = d > 0.01 ? dx / d : 1, nz = d > 0.01 ? dz / d : 0;
        this.hitEnemy(e, dmg * (0.6 + 0.6 * f), nx, nz, (e.type === 'boss' ? 2.6 : 10) * f + 2.4, { stagger: 0.55 });
      }
    }
    this.spawnRing(P.x, P.z, this.tier === 2 ? 0x62e3ff : 0xffb24a, R);
    const cols = [0x62e3ff, 0xffb24a, 0xffffff];
    for (let i = 0; i < 3; i++) this.particles.spawnBurst(P.x, 2.0, P.z, cols[i], 44, 13, { life: 0.85, up: 0.5, gravity: 2.6, drag: 2.1, bright: 1.8 });
    clearTimeout(this._evolveT); clearTimeout(this._flashT);
    this.el['ec-title'].textContent = `${next.mk} ${next.name}`;
    this.el['ec-sub'].textContent = this.tier === 2
      ? 'PLATING ONLINE · REACTOR OVERCHARGED · ARC LANCE UNLOCKED'
      : 'SIEGE FRAME ONLINE · ROTARY + RAIL CANNON UNLOCKED';
    const cine = this.el['evolve-cine']; cine.classList.remove('show'); void cine.offsetWidth; cine.classList.add('show');
    const flash = this.el['fx-evolve-flash']; flash.classList.remove('go'); void flash.offsetWidth; flash.classList.add('go');
    this._evolveT = setTimeout(() => cine.classList.remove('show'), 1750);
    this._flashT = setTimeout(() => flash.classList.remove('go'), 1500);
    const unlock = this.tier === 2 ? 'ARC LANCE BLUEPRINT UNLOCKED' : 'VIPER ROTARY + THUNDERHEAD BLUEPRINTS UNLOCKED';
    this.toast(`${next.mk} ${next.name} ONLINE · ${unlock}`, 'good');
    this.updateScrapHud(); this.updateHUD(true);
    if (this.mode === 'bench') this.renderBench();
  }

  startReload(auto = false) {
    if (this.mode !== 'playing') return;
    const id = this.currentWeapon, def = WEAPONS[id], st = this.ammoState[id];
    if (this.reloading || st.ammo >= def.mag) return;
    this.reloading = true; this.reloadT = 0; this.reloadDur = def.reload; this.reloadAuto = auto; this.viperSpin = 0;
    this.audio.reload();
    this._hudPrev.ammoState = null;
  }

  finishReload() {
    const id = this.currentWeapon;
    this.reloading = false; this.reloadT = 0;
    this.ammoState[id].ammo = WEAPONS[id].mag;
    this._hudPrev.ammoState = null;
  }

  updateWeapon(dt, triggerNow) {
    const id = this.currentWeapon, def = WEAPONS[id], st = this.ammoState[id];
    this.fireTimer -= dt;
    if (this.fireTimer < -0.05) this.fireTimer = -0.05;
    if (this.reloading) {
      this.reloadT += dt;
      if (this.reloadT >= this.reloadDur) this.finishReload();
    }
    if (def.spinUp) {
      if (triggerNow && !this.reloading && st.ammo > 0) this.viperSpin = Math.min(1, this.viperSpin + dt / def.spinUp);
      else this.viperSpin = Math.max(0, this.viperSpin - dt * 2.6);
      const spinners = this.gunModels[id].userData.spinners || [];
      for (const s of spinners) s.rotation.z -= dt * (2 + this.viperSpin * 36);
    }
    if (triggerNow && !this.reloading && st.ammo > 0 && !(def.spinUp && this.viperSpin < 1)) {
      if (def.auto) { if (this.fireTimer <= 0) this.fireShot(); }
      else if (this.semiPending) { if (this.fireTimer <= 0) { this.semiPending = false; this.fireShot(); } }
    } else if (!def.auto && !triggerNow) {
      this.semiPending = false;
    }
    if (st.ammo <= 0 && !this.reloading) this.startReload(true);
  }

  fireShot() {
    const id = this.currentWeapon, def = WEAPONS[id], st = this.ammoState[id], P = this.player, evo = EVOLUTIONS[this.tier];
    if (st.ammo <= 0 || this.reloading) return;
    st.ammo--; this.stats.shots++;
    this.fireTimer = 60 / def.rpm / evo.rateMult;
    const dmgBase = def.damage * evo.dmgMult;
    const muzzle = this.gunModels[id].userData.muzzle;
    muzzle.getWorldPosition(this.v1);
    const mx = this.v1.x, my = this.v1.y, mz = this.v1.z;
    const ax = P.aimX, az = P.aimZ;
    const baseAng = Math.atan2(ax, az);
    const maxHits = def.pierce >= 90 ? 99 : 1 + (def.pierce || 0);
    const thick = id === 'thunder' ? 0.17 : id === 'breacher' ? 0.032 : id === 'arc' ? 0.075 : id === 'viper' ? 0.04 : 0.05;
    const life = id === 'thunder' ? 0.2 : id === 'arc' ? 0.12 : 0.075;

    for (let pel = 0; pel < def.pellets; pel++) {
      const spread = def.spread * (P.moving > 0.2 ? 1.3 : 1);
      const ang = baseAng + (Math.random() + Math.random() + Math.random() - 1.5) * spread * 1.25;
      const dx = Math.sin(ang), dz = Math.cos(ang);
      const range = def.range;
      const hits = [];
      for (const e of this.enemies) {
        if (e.dead) continue;
        const fx = P.x - e.x, fz = P.z - e.z;
        const b = fx * dx + fz * dz;
        const rr = e.radius * (e.type === 'boss' ? 0.92 : 0.88);
        const c = fx * fx + fz * fz - rr * rr;
        const disc = b * b - c;
        if (disc < 0) continue;
        let t = -b - Math.sqrt(disc);
        if (t < 0.6) t = -b + Math.sqrt(disc);
        if (t < 0.6 || t > range) continue;
        hits.push({ e, t });
      }
      hits.sort((a, b) => a.t - b.t);
      let count = 0, endT = 0, chainFrom = null, hitY = 1.2;
      let endEx = 0, endEz = 0, endEy = 0;
      for (const h of hits) {
        if (count >= maxHits) break;
        const e = h.e; const ex = P.x + dx * h.t, ez = P.z + dz * h.t; const hpY = 1.2 * e.cfg.scale;
        this.hitEnemy(e, dmgBase, dx, dz, def.knock, { weapon: id, stagger: def.heavy ? 0.32 : 0.12, hitX: ex, hitZ: ez });
        count++; chainFrom = { e, x: ex, z: ez };
        endEx = ex; endEz = ez; endEy = hpY; endT = h.t;
      }
      if (count === 0) {
        endT = Math.min(range, 46) * 0.9;
        endEx = P.x + dx * endT; endEz = P.z + dz * endT;
        endEy = my - (def.pellets > 1 ? 0.45 : 0.15) - endT * 0.015;
      } else if (def.pierce >= 90) {
        endT = range * 0.92;
        endEx = P.x + dx * endT; endEz = P.z + dz * endT; endEy = 1.45;
      }
      this.tracers.fire(mx, my, mz, endEx, endEy, endEz, def.color, thick, life, id === 'thunder' ? 1.9 : 1.25);
      if (count > 0 && def.chain && chainFrom && !chainFrom.e.dead) {
        const c0 = chainFrom.e; let best = null, bd = 1e9;
        for (const o of this.enemies) {
          if (o.dead || o === c0) continue;
          const d = Math.hypot(o.x - c0.x, o.z - c0.z);
          if (d < 7.5 && d < bd) { bd = d; best = o; }
        }
        if (best) {
          this.tracers.fire(chainFrom.x, 1.2 * c0.cfg.scale, chainFrom.z, best.x, 1.2 * best.cfg.scale, best.z, 0x8ff0ff, 0.085, 0.17, 1.9);
          this.particles.spawnBurst(best.x, 1.3 * best.cfg.scale, best.z, 0x7fe8ff, 12, 6, { life: 0.4 });
          this.hitEnemy(best, dmgBase * 0.65, dx, dz, 0.15, { weapon: id, stagger: 0.1, hitX: best.x, hitZ: best.z, chain: true });
        }
      }
      if (id === 'thunder' && pel === 0) {
        // ground impact burst at the end of the rail line
        this.particles.spawnBurst(endEx, 0.5, endEz, 0x9fe8ff, 26, 9, { life: 0.7, up: 1.0, gravity: 5, bright: 1.8 });
        if (count === 0) this.spawnRing(endEx, endEz, 0x9fe8ff, 3.2);
      }
    }

    this.gunKick = Math.min(0.4, this.gunKick + def.recoil * 0.62);
    this.shake = Math.max(this.shake, def.shake);
    this.muzzleFlash.material.color.set(def.color).multiplyScalar(1.65);
    this.muzzleFlash.position.set(mx, my, mz);
    this.muzzleFlash.material.opacity = 1;
    this.muzzleFlashT = id === 'thunder' ? 0.1 : 0.055;
    const ms = id === 'thunder' ? 1.0 : id === 'breacher' ? 0.6 : 0.36;
    this.muzzleFlash.scale.set(ms * 2.2, ms * 2.2, 1);
    this.muzzleLight.color.set(def.color);
    this.muzzleLight.intensity = id === 'thunder' ? 120 : id === 'breacher' ? 56 : 26;
    this.muzzleLight.distance = id === 'thunder' ? 22 : 12;
    this.muzzleLight.position.set(mx, my, mz);
    this.particles.spawnBurst(mx, my, mz, def.color, id === 'breacher' ? 8 : id === 'thunder' ? 18 : 3, id === 'thunder' ? 10 : 4.2, { life: 0.22, up: 0.4, gravity: 3, dir: { x: ax, y: 0.1, z: az }, spread: 0.5 });
    if (id === 'thunder' || id === 'breacher') this.particles.spawnBurst(mx, my, mz, 0x8f989c, 6, 1.4, { life: 0.55, gravity: -0.5, drag: 2.2, up: 1.3, bright: 0.3 });
    if (id === 'thunder') {
      this.spawnRing(P.x + ax * 1.2, P.z + az * 1.2, 0x9fe8ff, 2.0);
      this.shake = Math.max(this.shake, 0.55);
    }
    this.audio.shoot(id);
    if (st.ammo <= 0) this.startReload(true);
    this._hudPrev.ammoState = null;
  }

  hitEnemy(e, dmg, dx, dz, knock, opts = {}) {
    if (e.dead) return;
    e.hp -= dmg; e.flash = 0.09;
    const km = e.type === 'boss' ? 0.1 : e.type === 'brute' ? 0.32 : e.type === 'spitter' ? 0.75 : 1;
    e.kx += dx * knock * km; e.kz += dz * knock * km;
    e.stagger = Math.max(e.stagger, (opts.stagger || 0.1) * (e.type === 'boss' ? 0.2 : e.type === 'brute' ? 0.45 : 1));
    if (!opts.chain) this.stats.hits++;
    const hx = opts.hitX ?? e.x, hz = opts.hitZ ?? e.z, hy = 1.15 * e.cfg.scale;
    const col = e.type === 'spitter' ? 0x9dff38 : e.type === 'boss' ? 0xff5a2a : 0xff7a3a;
    this.particles.spawnBurst(hx, hy, hz, col, 4, 3.4, { life: 0.32, up: 0.6, gravity: 6, dir: { x: dx, y: 0.1, z: dz }, spread: 0.6 });
    this.audio.hit(e.type === 'brute' || e.type === 'boss' ? 'armor' : 'flesh');
    if (e.hp <= 0) this.killEnemy(e, dx, dz, opts.weapon);
  }

  killEnemy(e, dx, dz, weapon) {
    if (e.dead) return;
    e.dead = true; e.deathT = 0; e.kx = dx * 2.5; e.kz = dz * 2.5;
    const cfg = e.cfg, sc = cfg.scale;
    this.stats.kills++;
    this.stats.score += cfg.score * (1 + 0.08 * (this.wave - 1));
    this.audio.die(e.type);
    this.particles.spawnBurst(e.x, 1.1 * sc, e.z, 0x8fd85a, e.type === 'boss' ? 70 : e.type === 'brute' ? 18 : 8, e.type === 'boss' ? 13 : 5, { life: 0.75, up: 0.9, gravity: 8, bright: 1.15 });
    this.particles.spawnBurst(e.x, 1.0 * sc, e.z, 0xff6a2a, e.type === 'boss' ? 46 : e.type === 'brute' ? 10 : 5, e.type === 'boss' ? 15 : 5.5, { life: 0.55, up: 0.85, gravity: 9, bright: 1.55 });
    const [lo, hi] = cfg.scrap;
    if (e.type === 'boss') {
      for (let i = 0; i < 12; i++) this.spawnPickup('scrap', e.x + rand(-1.8, 1.8), e.z + rand(-1.8, 1.8), Math.ceil(rand(lo, hi) / 4));
      for (let i = 0; i < 3; i++) this.spawnPickup('health', e.x + rand(-2.2, 2.2), e.z + rand(-2.2, 2.2), 25);
      this.shake = Math.max(this.shake, 0.85);
      this.spawnRing(e.x, e.z, 0xff6a2a, 9);
    } else {
      const count = e.type === 'brute' ? 3 : 1;
      for (let i = 0; i < count; i++) this.spawnPickup('scrap', e.x + rand(-0.6, 0.6) * sc, e.z + rand(-0.6, 0.6) * sc, count > 1 ? Math.ceil(rand(lo, hi) / 2) : randInt(lo, hi));
      if ((e.type === 'brute' || e.type === 'spitter') && Math.random() < 0.3) this.spawnPickup('health', e.x + rand(-0.5, 0.5), e.z + rand(-0.5, 0.5), e.type === 'brute' ? 20 : 12);
      else if ((e.type === 'walker' || e.type === 'runner') && Math.random() < 0.055) this.spawnPickup('health', e.x, e.z, 10);
    }
  }

  /* ======================================================================
     WAVES + ENEMIES
     ====================================================================== */
  beginWave(n) {
    const E = this.el;
    this.wave = n; this.wavePhase = 'spawning';
    this.waveQueue = this.buildWaveQueue(n);
    this.waveHpScale = 1 + 0.085 * (n - 1) + (n > 10 ? 0.11 * (n - 10) : 0);
    this.waveSpeedScale = Math.min(1.28, 1 + 0.012 * (n - 1));
    this.interT = 0; this.spawnTimer = 0.5;
    E['intermission'].classList.add('hidden');
    E['wave-num'].textContent = pad2(n);
    const tot = document.querySelector('.wave-total'); if (tot) tot.textContent = (n > 10 || this.endless) ? '/ ∞' : '/ 10';
    const bossWave = n === 5 || n === 10 || (n > 10 && n % 5 === 0);
    const sub = bossWave
      ? (n === 10 ? 'THE ABOMINATION RETURNS — END IT' : 'APEX THREAT DETECTED — HOLD YOUR GROUND')
      : WAVE_SUBS[(n - 1) % WAVE_SUBS.length];
    this.showBanner({
      kicker: bossWave ? 'APEX THREAT // INBOUND' : `INCOMING // WAVE ${pad2(n)}`,
      title: bossWave ? 'ABOMINATION' : `WAVE ${pad2(n)}`, sub, boss: bossWave, dur: bossWave ? 3200 : 2200
    });
    this.audio.waveHorn(bossWave);
    const initial = Math.min(this.waveQueue.length, 3);
    for (let i = 0; i < initial; i++) {
      const type = this.waveQueue.shift();
      this.spawnEnemy(type, { initial: true, index: i });
    }
    this._hudPrev.wavePhase = null; this._hudPrev.threat = null;
    this.updateHUD(true);
  }

  buildWaveQueue(n) {
    let def;
    if (n <= 10) def = WAVE_DEFS[n];
    else {
      const k = n - 10;
      def = {
        walker: 8 + k, runner: 7 + Math.floor(k * 0.8), spitter: 4 + Math.floor(k * 0.5),
        brute: 1 + Math.floor(k * 0.35), boss: n % 5 === 0 ? Math.min(3, Math.floor(n / 10)) : 0
      };
    }
    const list = [];
    for (const type of ['walker', 'runner', 'spitter', 'brute']) {
      for (let i = 0; i < (def[type] || 0); i++) list.push(type);
    }
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = list[i]; list[i] = list[j]; list[j] = tmp;
    }
    for (let b = 0; b < (def.boss || 0); b++) {
      const at = b === 0 ? Math.floor(list.length * 0.5) : list.length - 3 - b * 2;
      list.splice(Math.max(2, Math.min(list.length, at)), 0, 'boss');
    }
    return list;
  }

  spawnEnemy(type, opts = {}) {
    const cfg = ZOMBIE_TYPES[type];
    const P = this.player;
    const isBoss = type === 'boss';
    const bossScale = 1 + 0.045 * (this.wave - 1) + (this.wave > 10 ? 0.1 * (this.wave - 10) : 0);
    let x, z;
    if (opts.x !== undefined) { x = opts.x; z = opts.z; }
    else {
      let ang, r;
      if (opts.initial) {
        const fan = [-0.46, 0.2, -0.1, 0.5, -0.74, 0.78];
        ang = -Math.PI / 2 + fan[(opts.index ?? 0) % fan.length] + rand(-0.05, 0.05);
        r = (isBoss ? 11.4 : 9.8 + (opts.index || 0) * 1.15) + rand(0, 0.7);
      } else if (isBoss) {
        ang = -Math.PI / 2 + rand(-0.5, 0.5); r = rand(12.5, 14.5);
      } else {
        ang = Math.random() < 0.6 ? -Math.PI / 2 + rand(-1.25, 1.25) : rand(0, TAU);
        r = rand(13.0, 15.8);
      }
      x = P.x + Math.cos(ang) * r; z = P.z + Math.sin(ang) * r;
      const cd = Math.hypot(x, z), lim = ARENA_R - 1.2;
      if (cd > lim) { x *= lim / cd; z *= lim / cd; }
    }
    const g = createZombie(type, this.world.M);
    g.position.set(x, 0, z);
    const yaw = Math.atan2(P.x - x, P.z - z);
    g.rotation.y = yaw;
    this.scene.add(g);
    const hp = isBoss ? cfg.hp * bossScale : cfg.hp * this.waveHpScale;
    const e = {
      type, cfg, group: g, parts: g.userData.parts, flashMats: g.userData.flashMats, eyeMat: g.userData.eyeMat,
      x, z, kx: 0, kz: 0, hp, maxHp: hp, speed: cfg.speed * this.waveSpeedScale, radius: cfg.radius,
      dmg: cfg.dmg * Math.min(1.9, 1 + 0.035 * (this.wave - 1)),
      attackCd: rand(0.3, 0.85), attackT: 0, windup: 0, pendingShot: false, walk: rand(0, TAU),
      stagger: 0, flash: 0, flashing: false, dead: false, deathT: 0, deathDur: isBoss ? 1.7 : 1.0,
      yaw, shootCd: rand(0.8, 1.9), enraged: false, growlCd: rand(0.8, 3.5), dirX: 1, dirZ: 1
    };
    this.enemies.push(e);
    if (isBoss) {
      this.shake = Math.max(this.shake, 0.55);
      this.spawnRing(x, z, 0xff4a22, 6.5);
      this.particles.spawnBurst(x, 1.6, z, 0xff5a2a, 40, 11, { life: 0.85, up: 0.8, gravity: 5, bright: 1.3 });
      this.audio.growl('boss');
      this.toast('ABOMINATION HAS ENTERED THE YARD', 'warn', 3000);
      this.showBanner({ kicker: 'APEX THREAT // ON THE FIELD', title: 'ABOMINATION', sub: 'BRING EVERYTHING YOU BUILT', boss: true, dur: 2400 });
    }
    return e;
  }

  updateWaves(dt, time) {
    const E = this.el;
    if (this.wavePhase === 'spawning' || this.wavePhase === 'clearing') {
      if (this.waveQueue.length) {
        if (!this.debugNoSpawn) this.spawnTimer -= dt;
        let alive = 0; for (const e of this.enemies) if (!e.dead) alive++;
        const cap = this.compact ? 26 : 38;
        if (this.spawnTimer <= 0 && alive < cap) {
          const type = this.waveQueue.shift();
          this.spawnEnemy(type);
          const baseInt = Math.max(0.26, 0.78 - this.wave * 0.032);
          this.spawnTimer = type === 'boss' ? 1.6 : baseInt * rand(0.7, 1.25);
        }
      } else if (this.wavePhase === 'spawning') {
        this.wavePhase = 'clearing';
      }
      if (!this.waveQueue.length && this.wavePhase !== 'spawning') {
        let aliveAny = false; for (const e of this.enemies) if (!e.dead) { aliveAny = true; break; }
        if (!aliveAny) this.waveCleared();
      }
    } else if (this.wavePhase === 'intermission') {
      this.interT -= dt;
      const secs = Math.max(0, Math.ceil(this.interT - 0.001));
      if (this._interPrev !== secs) {
        this._interPrev = secs;
        E['intermission-num'].textContent = secs;
        E['intermission'].classList.toggle('hidden', secs <= 0);
      }
      if (this.interT <= 0) {
        E['intermission'].classList.add('hidden');
        this.beginWave(this.wave + 1);
      }
    }

    // boss bar
    let boss = null;
    for (const e of this.enemies) if (!e.dead && e.type === 'boss') { boss = e; break; }
    if (boss) {
      if (this.el['boss-bar'].classList.contains('hidden')) this.el['boss-bar'].classList.remove('hidden');
      const pct = clamp(boss.hp / boss.maxHp, 0, 1);
      const pctStr = Math.ceil(pct * 100) + '%';
      if (this._hudPrev.bossHp !== pctStr) { this._hudPrev.bossHp = pctStr; E['boss-hp-text'].textContent = pctStr; }
      E['boss-fill'].style.width = (pct * 100).toFixed(1) + '%';
      const nm = boss.enraged ? 'ABOMINATION · ENRAGED' : 'ABOMINATION';
      if (this._hudPrev.bossName !== nm) { this._hudPrev.bossName = nm; E['boss-name'].textContent = nm; }
    } else if (this._hudPrev.bossShow) {
      E['boss-bar'].classList.add('hidden');
      this._hudPrev.bossHp = null;
    }
    this._hudPrev.bossShow = !!boss;
  }

  waveCleared() {
    this.wavePhase = 'cleared';
    const bonus = 25 * this.wave + ((this.wave === 5 || this.wave === 10) ? 100 : 0);
    this.stats.score += bonus;
    this.addScrap(0, true);
    this.flashScrapGain(0);
    this.el['boss-bar'].classList.add('hidden');
    this.el['intermission'].classList.add('hidden');
    this.saveBest();
    if (this.wave >= 10 && !this.endless) {
      this.toast('ALL WAVES CLEARED · YARD SECURED', 'good', 2600);
      clearTimeout(this._victoryT);
      this._victoryT = setTimeout(() => { if (this.mode === 'playing' && this.wave >= 10) this.victory(); }, 1400);
      return;
    }
    this.toast(`WAVE ${pad2(this.wave)} CLEARED · +${bonus} PTS · +${this.tier >= 3 ? 4 : 6} HP`, 'good', 2200);
    this.interT = 5.0; this._interPrev = null;
    this.el['intermission'].classList.remove('hidden');
    this.particles.spawnBurst(this.player.x, 1.4, this.player.z, 0xffc24a, 16, 5, { life: 0.8, up: 1.2, gravity: 3, bright: 1.4 });
  }

  updateEnemies(dt, time) {
    const P = this.player, list = this.enemies;
    let remove = false;
    for (let i = list.length - 1; i >= 0; i--) {
      const e = list[i];
      if (e.dead) {
        e.deathT += dt;
        const t = e.deathT, dur = e.deathDur, g = e.group;
        e.x += e.kx * dt; e.z += e.kz * dt; e.kx *= Math.exp(-5.5 * dt); e.kz *= Math.exp(-5.5 * dt);
        const fallP = clamp((t - 0.06) / (dur * 0.42), 0, 1);
        g.position.set(e.x, 0, e.z);
        g.rotation.x = -fallP * fallP * 1.42;
        g.position.y = -fallP * fallP * 0.12 * e.cfg.scale;
        const shrink = clamp((t - dur * 0.62) / (dur * 0.38), 0, 1);
        const sc = 1 - shrink * shrink;
        g.scale.setScalar(Math.max(0.001, sc));
        // sink & fade flash
        if (e.flashing) { e.flashing = false; for (const m of e.flashMats) { m.emissive.setHex(m.userData.baseEmissive || 0); m.emissiveIntensity = 1; } }
        if (t >= dur) {
          this.disposeEnemy(e);
          list.splice(i, 1); remove = true;
        }
        continue;
      }

      // hit flash
      e.flash -= dt;
      if (e.flash > 0 && !e.flashing) {
        e.flashing = true;
        for (const m of e.flashMats) { m.emissive.setHex(0xffc27a); m.emissiveIntensity = 1.35; }
      } else if (e.flash <= 0 && e.flashing) {
        e.flashing = false;
        for (const m of e.flashMats) { m.emissive.setHex(m.userData.baseEmissive || 0); m.emissiveIntensity = 1; }
      }

      if (e.stagger > 0) e.stagger -= dt;
      if (e.attackT > 0) e.attackT -= dt;
      e.attackCd -= dt; e.growlCd -= dt;

      const dx = P.x - e.x, dz = P.z - e.z;
      const dist = Math.hypot(dx, dz) || 0.001;
      const nx = dx / dist, nz = dz / dist;
      const turn = 1 - Math.exp(-(e.type === 'boss' ? 4.2 : 9) * dt);
      e.yaw = angleLerp(e.yaw, Math.atan2(dx, dz), turn);

      let sp = e.speed;
      if (e.stagger > 0) sp *= 0.25;
      if (e.enraged) sp *= 1.36;
      const reach = e.cfg.range + P.radius * 0.55;
      let mvx = 0, mvz = 0;

      if (e.cfg.ranged) {
        // spitter: keeps mid range, strafes, spits globs
        const want = 7.4;
        if (dist > want + 1.3) { mvx = nx; mvz = nz; }
        else if (dist < want - 2.4) { mvx = -nx; mvz = -nz; }
        e.strafe = e.strafe || (Math.random() < 0.5 ? 1 : -1);
        mvx += -nz * e.strafe * 0.45; mvz += nx * e.strafe * 0.45;
        if (Math.random() < 0.004) e.strafe *= -1;
        if (e.pendingShot) {
          e.windup -= dt;
          if (e.windup <= 0) { e.pendingShot = false; this.spawnGlob(e); }
        } else if (e.shootCd <= 0 && dist < 13 && dist > 2.2) {
          e.pendingShot = true; e.windup = 0.3;
          e.shootCd = e.cfg.attackCd * rand(0.8, 1.2);
        }
      } else {
        if (e.attackT <= 0.12) {
          if (dist > reach * 0.94) { mvx = nx; mvz = nz; }
          else if (dist < reach * 0.6) { mvx = -nx * 0.35; mvz = -nz * 0.35; }
        }
        if (e.attackCd <= 0 && dist <= reach && e.attackT <= 0) {
          e.attackCd = e.cfg.attackCd * rand(0.9, 1.12);
          e.attackT = e.type === 'boss' ? 0.48 : 0.34;
          if (dist <= reach + 0.35) this.damagePlayer(e.dmg, e.x, e.z);
          if (e.type === 'boss' || e.type === 'brute') {
            this.shake = Math.max(this.shake, e.type === 'boss' ? 0.42 : 0.2);
            this.particles.spawnBurst(e.x + nx * e.radius * 0.5, 0.25, e.z + nz * e.radius * 0.5, 0xb0a58c, 8, 3.2, { life: 0.45, up: 0.7, gravity: 5, bright: 0.45 });
            if (e.type === 'boss') this.spawnRing(e.x + nx * 0.8, e.z + nz * 0.8, 0xff5a26, 3.4);
          }
        }
      }

      // knockback + movement
      const dampK = Math.exp(-7 * dt);
      e.kx *= dampK; e.kz *= dampK;
      const mvl = Math.hypot(mvx, mvz);
      if (mvl > 1) { mvx /= mvl; mvz /= mvl; }
      e.x += (mvx * sp + e.kx) * dt;
      e.z += (mvz * sp + e.kz) * dt;

      // boss enrage
      if (e.type === 'boss' && !e.enraged && e.hp < e.maxHp * 0.5) {
        e.enraged = true;
        this.audio.growl('boss'); this.audio.evolveRoar();
        this.shake = Math.max(this.shake, 0.6);
        this.spawnRing(e.x, e.z, 0xff3a18, 6.0);
        this.particles.spawnBurst(e.x, 1.8, e.z, 0xff4a22, 46, 11, { life: 0.9, up: 0.9, gravity: 4, bright: 1.7 });
        this.toast('ABOMINATION ENRAGED · KEEP MOVING', 'warn', 2600);
      }
      // ambient embers for boss
      if (e.type === 'boss' && Math.random() < dt * 16) {
        this.particles.spawnBurst(e.x + rand(-0.9, 0.9), rand(1.0, 3.0), e.z + rand(-0.9, 0.9), 0xff5a22, 1, 1.0, { life: 0.7, gravity: -1.4, drag: 1.2, up: 0.4, bright: 1.5 });
      }
      // growls
      if (e.growlCd <= 0) {
        e.growlCd = rand(4.5, 9) * (e.type === 'boss' ? 0.4 : 1);
        if (dist < 20) this.audio.growl(e.type);
      }

      // arena bounds
      const cd = Math.hypot(e.x, e.z), lim = ARENA_R - 0.4;
      if (cd > lim) { e.x *= lim / cd; e.z *= lim / cd; }

      // --- animate ---
      const moving = (Math.abs(mvx) + Math.abs(mvz)) > 0.05 && e.attackT <= 0;
      e.walk += dt * (moving ? (2.2 + e.speed * 1.15) * (e.enraged ? 1.25 : 1) : 1.2) / (e.type === 'boss' ? 1.7 : 1);
      const w = e.walk, p = e.parts, cfg = e.cfg;
      const lunge = e.attackT > 0 ? Math.sin(clamp(e.attackT / (e.type === 'boss' ? 0.48 : 0.34), 0, 1) * Math.PI) : 0;
      const wind = e.pendingShot ? 1 - clamp(e.windup / 0.3, 0, 1) : 0;
      const stride = moving ? 0.5 : 0.1;
      p.legL.rotation.x = Math.sin(w) * stride;
      p.legR.rotation.x = -Math.sin(w) * stride;
      p.torso.position.y = 0.92 + Math.abs(Math.sin(w)) * (moving ? 0.045 : 0.015);
      p.torso.rotation.x = cfg.lean + lunge * 0.32 - wind * 0.22 + Math.sin(w * 2) * 0.025;
      p.torso.rotation.z = Math.sin(w) * 0.065 + (e.enraged ? Math.sin(time * 22 + i) * 0.035 : 0);
      p.head.rotation.x = -cfg.lean * 0.55 - lunge * 0.28 + Math.sin(w * 2 + 0.6) * 0.04 + wind * 0.22;
      p.head.rotation.y = Math.sin(w * 0.5 + i) * 0.14;
      p.head.rotation.z = Math.sin(w * 1.3 + i) * 0.05;
      const armBase = cfg.armPose + wind * 0.35;
      p.armL.arm.rotation.x = armBase - lunge * 0.95 + Math.sin(w) * 0.1;
      p.armR.arm.rotation.x = armBase - lunge * 0.95 - Math.sin(w) * 0.1 - (e.pendingShot ? 0.2 : 0);
      p.armL.arm.rotation.z = -0.16 + Math.sin(w * 0.9) * 0.05;
      p.armR.arm.rotation.z = 0.16 - Math.sin(w * 0.9) * 0.05;
      p.armL.elbow.rotation.x = 0.25 + lunge * 0.35;
      p.armR.elbow.rotation.x = 0.25 + lunge * 0.35;
      if (e.type === 'spitter' && e.eyeMat) e.eyeMat.color.setHex(wind > 0.1 ? 0xffffff : cfg.eye).multiplyScalar(2.9 + wind * 1.2);

      e.group.position.set(e.x, 0, e.z);
      e.group.rotation.set(0, e.yaw, 0);
      e.group.scale.setScalar(1);

      // body block: keep enemies from stacking inside each other / the player
      if (dist < e.radius * 0.55 + P.radius * 0.9) {
        const push = (e.radius * 0.55 + P.radius * 0.9 - dist);
        e.x -= nx * push * 0.7; e.z -= nz * push * 0.7;
      }
    }

    // enemy-enemy separation (kept cheap: O(n^2) on small counts)
    for (let i = 0; i < list.length; i++) {
      const a = list[i]; if (a.dead) continue;
      for (let j = i + 1; j < list.length; j++) {
        const b = list[j]; if (b.dead) continue;
        let dx = b.x - a.x, dz = b.z - a.z;
        const min = (a.radius + b.radius) * 0.86;
        const d2 = dx * dx + dz * dz;
        if (d2 < min * min && d2 > 0.0001) {
          const d = Math.sqrt(d2), push = (min - d) * 0.5;
          dx /= d; dz /= d;
          const wa = a.type === 'boss' ? 0.12 : a.type === 'brute' ? 0.35 : 1;
          const wb = b.type === 'boss' ? 0.12 : b.type === 'brute' ? 0.35 : 1;
          a.x -= dx * push * (1 + wb - wa * 0.5); a.z -= dz * push * (1 + wb - wa * 0.5);
          b.x += dx * push * (1 + wa - wb * 0.5); b.z += dz * push * (1 + wa - wb * 0.5);
        }
      }
    }
    for (const e of list) {
      if (e.dead) continue;
      e.group.position.x = e.x; e.group.position.z = e.z;
    }
    if (remove) this._hudPrev.threat = null;
  }

  disposeEnemy(e) {
    if (e.group?.parent) this.scene.remove(e.group);
    e.group.traverse((o) => {
      if (o.isMesh && o.geometry && KEEP_GEO && !KEEP_GEO.has(o.geometry)) { try { o.geometry.dispose(); } catch {} }
      const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (const m of mats) { if (m && m !== this.globGlowMat) { try { m.dispose(); } catch {} } }
    });
  }

  spawnGlob(e) {
    const P = this.player;
    const sx = e.x + Math.sin(e.yaw) * 0.55 * e.cfg.scale, sz = e.z + Math.cos(e.yaw) * 0.55 * e.cfg.scale;
    const sy = 1.86 * e.cfg.scale;
    const tx = P.x + P.moveX * P.moving * 1.15, tz = P.z + P.moveZ * P.moving * 1.15;
    const d = Math.hypot(tx - sx, tz - sz);
    const T = clamp(d / 13.5, 0.38, 1.5);
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(this.globGeo, this.globMat); g.add(mesh);
    const glow = new THREE.Sprite(this.globGlowMat); glow.scale.set(1.7, 1.7, 1); g.add(glow);
    g.position.set(sx, sy, sz); this.scene.add(g);
    this.globs.push({
      group: g, mesh, x: sx, y: sy, z: sz,
      vx: (tx - sx) / T, vy: (1.05 - sy + 0.5 * 17 * T * T) / T, vz: (tz - sz) / T,
      dmg: e.dmg * 1.05, life: 3.4, trailT: 0, dead: false
    });
    this.particles.spawnBurst(sx, sy, sz, 0x8dff3a, 5, 2.4, { life: 0.3, gravity: 2, dir: { x: (tx - sx) / d, y: 0.3, z: (tz - sz) / d }, spread: 0.4 });
  }

  updateGlobs(dt) {
    const P = this.player;
    for (let i = this.globs.length - 1; i >= 0; i--) {
      const g = this.globs[i];
      g.life -= dt;
      g.vy -= 17 * dt;
      g.x += g.vx * dt; g.y += g.vy * dt; g.z += g.vz * dt;
      g.group.position.set(g.x, g.y, g.z);
      const s = 1 + Math.sin(this.time * 26 + i) * 0.12;
      g.group.scale.setScalar(s);
      g.mesh.rotation.y += dt * 6; g.mesh.rotation.x += dt * 3.4;
      g.trailT -= dt;
      if (g.trailT <= 0) { g.trailT = 0.045; this.particles.spawnBurst(g.x + rand(-0.1, 0.1), g.y + rand(-0.1, 0.1), g.z + rand(-0.1, 0.1), 0x8dff3a, 1, 0.5, { life: 0.42, gravity: 1.4, up: 0.2, drag: 1.4, bright: 1.25 }); }
      let hit = false;
      const dx = g.x - P.x, dz = g.z - P.z, dP = Math.hypot(dx, dz);
      if (dP < 1.05 && g.y < 2.9) {
        this.damagePlayer(g.dmg, g.x - g.vx * 0.1, g.z - g.vz * 0.1);
        hit = true;
      } else if (g.y <= 0.16) {
        if (dP < 1.7) this.damagePlayer(g.dmg * 0.55, g.x, g.z);
        hit = true;
      } else if (g.life <= 0 || Math.hypot(g.x, g.z) > 40) hit = true;
      if (hit) {
        this.particles.spawnBurst(g.x, Math.max(0.25, g.y), g.z, 0x8dff3a, 16, 5.2, { life: 0.55, up: 0.7, gravity: 7, bright: 1.45 });
        this.particles.spawnBurst(g.x, Math.max(0.25, g.y), g.z, 0xd7ff9a, 6, 2.4, { life: 0.4, up: 0.6, gravity: 5, bright: 1.6 });
        this.scene.remove(g.group);
        this.globs.splice(i, 1);
      }
    }
  }

  /* ======================================================================
     PICKUPS / RINGS
     ====================================================================== */
  spawnPickup(kind, x, z, value) {
    const g = new THREE.Group();
    const mat = kind === 'health' ? this.healthMat : this.scrapMat;
    const mesh = new THREE.Mesh(this.scrapGeo, mat);
    if (kind === 'health') mesh.scale.set(0.95, 1.15, 0.95);
    g.add(mesh);
    const glow = new THREE.Sprite(kind === 'health' ? this.healthGlowMat : this.scrapGlowMat);
    glow.scale.set(1.5, 1.5, 1); g.add(glow);
    const lim = ARENA_R - 1.2, cd = Math.hypot(x, z);
    if (cd > lim) { x *= lim / cd; z *= lim / cd; }
    g.position.set(x, 0.65, z);
    this.scene.add(g);
    this.pickups.push({
      kind, value, group: g, mesh, x, z, y: 0.65, vx: rand(-1.8, 1.8), vz: rand(-1.8, 1.8), vy: rand(3.4, 5.2),
      age: 0, life: 30, spin: rand(0, TAU), magnet: false
    });
  }

  updatePickups(dt) {
    const P = this.player;
    for (let i = this.pickups.length - 1; i >= 0; i--) {
      const p = this.pickups[i];
      p.age += dt; p.life -= dt; p.spin += dt * 3.2;
      // pop out physics
      if (p.y > 0.62 || p.vy > 0) {
        p.vy -= 16 * dt; p.y += p.vy * dt;
        p.x += p.vx * dt; p.z += p.vz * dt;
        p.vx *= Math.exp(-3.2 * dt); p.vz *= Math.exp(-3.2 * dt);
        if (p.y < 0.62) { p.y = 0.62; p.vy = Math.abs(p.vy) * 0.32; if (p.vy < 0.6) p.vy = 0; }
      }
      const dx = P.x - p.x, dz = P.z - p.z, d = Math.hypot(dx, dz) || 0.001;
      const canHeal = p.kind === 'scrap' || P.hp < P.maxHp - 0.5;
      const magnetR = p.kind === 'scrap' ? 4.6 : 3.2;
      if (p.age > 0.28 && p.alive !== false && canHeal && d < magnetR) {
        p.magnet = true;
        const pull = 8 + (magnetR - d) * 4.2 + (P.dashT > 0 ? 14 : 0);
        const step = Math.min(d - 0.25, pull * dt);
        if (step > 0) { p.x += dx / d * step; p.z += dz / d * step; p.y = damp(p.y, 1.25, 10, dt); }
        if (d < 1.25) {
          // collect
          if (p.kind === 'scrap') {
            this.addScrap(p.value); this.flashScrapGain(p.value); this.audio.pickup();
            this.particles.spawnBurst(p.x, p.y + 0.2, p.z, 0xffa23a, 7, 3.0, { life: 0.36, up: 0.7, gravity: 3.5, bright: 1.5 });
          } else {
            const heal = Math.min(p.value, P.maxHp - P.hp); P.hp += heal;
            this.audio.pickup();
            this.particles.spawnBurst(p.x, p.y + 0.2, p.z, 0x8dff48, 9, 3.2, { life: 0.45, up: 0.8, gravity: 2.5, bright: 1.5 });
            this.toast(`+${Math.round(heal)} HP · NANO-REPAIR`, 'good', 1300);
          }
          this.scene.remove(p.group); this.pickups.splice(i, 1);
          continue;
        }
      }
      p.group.position.set(p.x, p.y + Math.sin(p.age * 3.4 + p.spin) * 0.09, p.z);
      p.mesh.rotation.y = p.spin;
      p.mesh.rotation.x = p.spin * 0.35;
      const fade = p.life < 4 ? (0.45 + 0.55 * Math.abs(Math.sin(p.life * 6.5))) : 1;
      p.group.scale.setScalar(p.age < 0.2 ? 0.3 + p.age * 3.5 : fade);
      if (p.life <= 0) { this.scene.remove(p.group); this.pickups.splice(i, 1); }
    }
  }

  spawnRing(x, z, color, radius) {
    this.ringFlash.position.set(x, 0.09, z);
    this.ringFlash.material.color.set(color).multiplyScalar(1.9);
    this.ringFlashT = 0.52; this.ringFlashDur = 0.52; this.ringFlashMax = radius;
    this.ringFlash.visible = true;
  }

  updateRings(dt) {
    if (this.ringFlashT > 0) {
      this.ringFlashT -= dt;
      const k = clamp(1 - this.ringFlashT / this.ringFlashDur, 0, 1);
      const e = 1 - Math.pow(1 - k, 3);
      const sc = 0.25 + (this.ringFlashMax - 0.25) * e;
      this.ringFlash.scale.set(sc, sc, 1);
      this.ringFlash.material.opacity = (1 - k) * 0.95;
      if (this.ringFlashT <= 0) { this.ringFlash.material.opacity = 0; this.ringFlash.visible = false; }
    }
  }

  /* ======================================================================
     PLAYER + ROBOT
     ====================================================================== */
  nearestEnemy(x, z, maxDist = 99, minDot = -2, aimX = 0, aimZ = 0) {
    let best = null, bestScore = -1e9;
    for (const e of this.enemies) {
      if (e.dead) continue;
      const dx = e.x - x, dz = e.z - z, d = Math.hypot(dx, dz) || 0.001;
      if (d > maxDist) continue;
      const dot = (dx * aimX + dz * aimZ) / d;
      if (minDot > -1.5 && dot < minDot) continue;
      const score = (minDot > -1.5 ? dot * 2.2 - d * 0.045 : -d);
      if (score > bestScore) { bestScore = score; best = e; }
    }
    return best;
  }

  updatePlayer(dt) {
    const P = this.player, evo = EVOLUTIONS[this.tier];
    // --- movement input ---
    let mx = 0, mz = 0;
    const k = this.keys;
    if (k.has('KeyW') || k.has('ArrowUp')) mz -= 1;
    if (k.has('KeyS') || k.has('ArrowDown')) mz += 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) mx -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) mx += 1;
    const mv = this.stick.move;
    if (mv.active) { mx += mv.x; mz += mv.y; }
    let ml = Math.hypot(mx, mz);
    if (ml > 1) { mx /= ml; mz /= ml; ml = 1; }
    P.moveX = mx; P.moveZ = mz; P.moving = ml;

    // --- aim ---
    let ax = P.aimX, az = P.aimZ;
    if (this.touchUI) {
      const st = this.stick.aim;
      if (st.active && st.mag > 0.16) {
        let l = Math.hypot(st.x, st.y) || 1; ax = st.x / l; az = st.y / l;
        // subtle aim assist toward the nearest hostile inside a ~20 degree cone
        const t = this.nearestEnemy(P.x, P.z, 26, 0.93, ax, az);
        if (t) {
          const dx = t.x - P.x, dz = t.z - P.z, d = Math.hypot(dx, dz) || 1;
          const w = 0.62;
          ax = ax * (1 - w) + (dx / d) * w; az = az * (1 - w) + (dz / d) * w;
          const l2 = Math.hypot(ax, az) || 1; ax /= l2; az /= l2;
        }
      } else {
        // touch assist: face nearest threat, else face travel direction
        const t = this.nearestEnemy(P.x, P.z, 24);
        if (t) { const dx = t.x - P.x, dz = t.z - P.z, d = Math.hypot(dx, dz) || 1; ax = dx / d; az = dz / d; }
        else if (P.moving > 0.2) { ax = P.moveX / P.moving; az = P.moveZ / P.moving; }
      }
    } else {
      this.pointerNDC.set(this.mouse.nx, this.mouse.ny);
      this.rayc.setFromCamera(this.pointerNDC, this.camera);
      if (this.rayc.ray.intersectPlane(this.aimPlane, this.aimPoint)) {
        const dx = this.aimPoint.x - P.x, dz = this.aimPoint.z - P.z, l = Math.hypot(dx, dz);
        if (l > 0.4) { ax = dx / l; az = dz / l; }
      }
    }
    if (this.debugAutoAim) {
      const dtgt = this.nearestEnemy(P.x, P.z, 42);
      if (dtgt) { const ddx = dtgt.x - P.x, ddz = dtgt.z - P.z, dl = Math.hypot(ddx, ddz) || 1; ax = ddx / dl; az = ddz / dl; }
    }
    P.aimX = ax; P.aimZ = az;

    // --- timers ---
    if (P.dashCd > 0) P.dashCd = Math.max(0, P.dashCd - dt);
    if (P.invuln > 0) P.invuln -= dt;
    P.lastHurt += dt;
    if (P.lastHurt > 6 && P.hp < P.maxHp) P.hp = Math.min(P.maxHp, P.hp + 5.2 * dt);

    // --- movement ---
    if (P.dashT > 0) {
      P.dashT -= dt;
      const step = 25.5 * dt;
      P.x += P.dashDirX * step; P.z += P.dashDirZ * step;
      this.particles.spawnBurst(P.x - P.dashDirX * 0.4 + rand(-0.3, 0.3), rand(1.2, 2.9), P.z - P.dashDirZ * 0.4 + rand(-0.3, 0.3), 0x62e3ff, 2, 2.0, { life: 0.34, up: 0.25, gravity: 0, drag: 2.2, bright: 1.35 });
    } else if (P.dashCd <= 0) {
      P.x += mx * evo.speed * dt; P.z += mz * evo.speed * dt;
    } else {
      // brief momentum bleed right after dash ends
      P.x += mx * evo.speed * 0.86 * dt; P.z += mz * evo.speed * 0.86 * dt;
    }
    P.x += P.kx * dt; P.z += P.kz * dt;
    const kd = Math.exp(-9 * dt); P.kx *= kd; P.kz *= kd;
    const cd = Math.hypot(P.x, P.z), lim = ARENA_R - 0.55;
    if (cd > lim) { P.x *= lim / cd; P.z *= lim / cd; }

    // --- robot visuals ---
    this.updateRobot(dt);

    // --- weapon ---
    const trig = this.mouse.down || this.stick.aim.firing || !!this.debugForceFire;
    this.updateWeapon(dt, trig);

    // --- crosshair ---
    if (!this.touchUI) {
      const ch = this.el['crosshair'];
      let onEnemy = false;
      for (const e of this.enemies) {
        if (e.dead) continue;
        const dx = e.x - P.x, dz = e.z - P.z, d = Math.hypot(dx, dz);
        if (d < 1 || d > 42) continue;
        const dot = (dx * ax + dz * az) / d;
        if (dot > 0.985 || (dot > 0 && Math.sqrt(Math.max(0, 1 - dot * dot)) * d < e.radius * 1.05)) { onEnemy = true; break; }
      }
      if (this._chEnemy !== onEnemy) { this._chEnemy = onEnemy; ch.classList.toggle('enemy', onEnemy); }
      const firing = this._chFiringT > 0; if (this._chFiringT > 0) this._chFiringT -= dt;
      if (this._chFiring !== firing) { this._chFiring = firing; ch.classList.toggle('firing', firing); }
      const rel = this.reloading;
      if (this._chRel !== rel) { this._chRel = rel; ch.classList.toggle('reloading', rel); }
    }
  }

  updateRobot(dt) {
    const P = this.player, r = this.robot, evo = EVOLUTIONS[this.tier], t = this.time;
    P.walkT += dt * (P.dashT > 0 ? 17 : P.moving > 0.1 ? (5.4 + evo.speed * 0.7) : 0);
    const w = P.walkT;
    const stride = (P.moving > 0.1 ? 0.62 : 0) * Math.min(1, P.moving + 0.3);
    P.yaw = P.yaw === undefined ? Math.atan2(P.aimX, P.aimZ) : angleLerp(P.yaw, Math.atan2(P.aimX, P.aimZ), 1 - Math.exp(-15 * dt));
    const dashLean = clamp(P.dashT / 0.19, 0, 1);
    r.group.position.x = P.x; r.group.position.z = P.z; r.group.position.y = 0;
    r.group.rotation.order = 'YXZ';
    r.group.rotation.set(damp(r.group.rotation.x || 0, dashLean * 0.3 + P.moving * 0.04, 12, dt), P.yaw, 0);
    r.body.position.y = P.moving > 0.1 ? Math.abs(Math.sin(w)) * 0.062 : Math.sin(t * 1.45) * 0.02;
    const s = Math.sin(w) * stride;
    r.legL.hip.rotation.x = s; r.legR.hip.rotation.x = -s;
    r.legL.knee.rotation.x = 0.08 + Math.max(0, -Math.sin(w + 0.5)) * 0.6 * stride + dashLean * 0.2;
    r.legR.knee.rotation.x = 0.08 + Math.max(0, Math.sin(w + 0.5)) * 0.6 * stride + dashLean * 0.2;
    r.legL.ankle.rotation.x = -s * 0.3; r.legR.ankle.rotation.x = s * 0.3;
    r.armL.rotation.x = -s * 0.5 - dashLean * 0.25;
    r.armL.rotation.z = 0.04 + Math.sin(t * 1.25) * 0.014;
    r.elbowL.rotation.x = -0.14 - Math.max(0, -s) * 0.28;
    r.shL.rotation.x = -s * 0.2; r.shR.rotation.x = s * 0.2;
    r.head.rotation.y = Math.sin(t * 0.65) * 0.07;
    r.head.rotation.x = Math.sin(t * 1.05) * 0.018 + dashLean * 0.1;
    this.gunKick = damp(this.gunKick, 0, 11, dt);
    const bg = r.baseGun;
    r.gunMount.position.set(bg.x, bg.y + r.body.position.y * 0.9 - 0.02, bg.z - this.gunKick * 0.62);
    r.gunMount.rotation.x = -this.gunKick * 0.42 + Math.sin(t * 1.25) * 0.012;
    for (let i = 0; i < r.glowSprites.length; i++) {
      const g = r.glowSprites[i];
      g.material.opacity = (0.4 + Math.sin(t * 4.2 + i * 1.4) * 0.13) * (P.invuln > 0 ? 1.55 : 1);
    }
    this.playerLight.position.set(P.x, 3.05, P.z + 0.75);
    const targetInt = P.dashT > 0 ? 36 : (this.tier >= 2 ? 21 : 14);
    this.playerLight.intensity = damp(this.playerLight.intensity, targetInt, 8, dt);
    this.playerLight.color.set(this.tier >= 3 ? 0x58d6ff : this.tier === 2 ? 0x58d6ff : 0x58d6ff);
    if (P.moving > 0.2 || P.dashT > 0) {
      this.emberT -= dt;
      if (this.emberT <= 0) {
        this.emberT = P.dashT > 0 ? 0.018 : 0.07;
        const bx = P.x - P.aimX * 0.74, bz = P.z - P.aimZ * 0.74;
        this.particles.spawnBurst(bx + rand(-0.24, 0.24), 3.2, bz + rand(-0.24, 0.24), P.dashT > 0 ? 0x62e3ff : 0xff8a2a, 1, 1.25, { life: 0.4, gravity: -0.9, drag: 1.4, up: 0.35, bright: 1.25 });
      }
    }
    if (this.tier >= 3 && Math.random() < dt * 5) {
      this.particles.spawnBurst(P.x + rand(-0.8, 0.8), 2.6 + rand(0, 1.2), P.z + rand(-0.8, 0.8), 0xffb24a, 1, 0.7, { life: 0.5, gravity: -1.0, drag: 1.4, up: 0.4, bright: 1.25 });
    }
  }

  tryDash() {
    if (this.mode !== 'playing') return;
    const P = this.player, evo = EVOLUTIONS[this.tier];
    if (!P.alive || P.dashCd > 0 || P.dashT > 0) return;
    let dx = P.moveX, dz = P.moveZ;
    const l = Math.hypot(dx, dz);
    if (l < 0.15) { dx = P.aimX; dz = P.aimZ; } else { dx /= l; dz /= l; }
    P.dashDirX = dx; P.dashDirZ = dz;
    P.dashT = 0.19; P.dashCd = evo.dashCd + 0.04;
    P.invuln = Math.max(P.invuln, 0.36);
    this.audio.dash();
    this.shake = Math.max(this.shake, 0.12);
    this.spawnRing(P.x, P.z, 0x62e3ff, 2.2);
    this.particles.spawnBurst(P.x, 1.4, P.z, 0x62e3ff, 16, 7.5, { life: 0.42, up: 0.35, gravity: 0, drag: 2.4, dir: { x: -dx, y: 0.1, z: -dz }, spread: 0.5, bright: 1.45 });
    if (this.mouse.seen === false) {}
    this._hudPrev.dashState = null;
  }

  damagePlayer(amount, sx, sz) {
    const P = this.player;
    if (this.mode !== 'playing' || !P.alive || P.invuln > 0 || amount <= 0) return;
    P.hp -= amount; P.lastHurt = 0;
    this.fxDmg = Math.min(1, this.fxDmg + 0.32 + amount / 55);
    this.shake = Math.max(this.shake, Math.min(0.62, 0.14 + amount / 85));
    this.audio.hurt();
    const dx = P.x - sx, dz = P.z - sz, d = Math.hypot(dx, dz) || 1;
    P.kx += (dx / d) * Math.min(7, 2 + amount * 0.16);
    P.kz += (dz / d) * Math.min(7, 2 + amount * 0.16);
    this.fxDmg = Math.min(1, this.fxDmg + 0.32 + amount / 55);
    this.particles.spawnBurst(P.x + rand(-0.3, 0.3), 1.9, P.z + rand(-0.3, 0.3), 0xff5a2a, 8, 4.6, { life: 0.4, up: 0.65, gravity: 7, bright: 1.6 });
    this.particles.spawnBurst(P.x, 2.0, P.z, 0xffd08a, 4, 3.0, { life: 0.22, up: 0.5, gravity: 5, bright: 1.8 });
    if (P.hp <= 0) { P.hp = 0; this.die(); }
  }

  die() {
    if (this.mode !== 'playing') return;
    const P = this.player;
    P.alive = false;
    this.mode = 'over'; this.overReady = false; this.overT = 0;
    this.clearInputs();
    this.audio.die('boss'); this.audio.hurt();
    this.shake = 0.85;
    this.stats.score += 0;
    this.saveBest();
    this.spawnRing(P.x, P.z, 0xff5a2a, 6.5);
    this.particles.spawnBurst(P.x, 2.2, P.z, 0xff8a2a, 54, 12, { life: 0.95, up: 0.8, gravity: 5, bright: 1.8 });
    this.particles.spawnBurst(P.x, 2.2, P.z, 0x62e3ff, 34, 9.5, { life: 0.9, up: 0.8, gravity: 3, bright: 1.6 });
    this.particles.spawnBurst(P.x, 1.6, P.z, 0xfff0c0, 18, 7, { life: 0.5, up: 0.6, gravity: 2, bright: 2.0 });
    this.el['wave-banner'].classList.remove('show');
    this.el['intermission'].classList.add('hidden');
    this.fillStats(this.el['over-stats']);
    this.syncVisibility();
  }

  /* ======================================================================
     HUD
     ====================================================================== */
  updateHUD(force = false) {
    const E = this.el, P = this.player, evo = EVOLUTIONS[this.tier], p = this._hudPrev;
    const set = (key, el, val) => { if (force || p[key] !== val) { p[key] = val; el.textContent = val; } };
    set('mk', E['hud-mk'], evo.mk);
    set('fname', E['hud-frame-name'], evo.name);
    const hp = Math.max(0, Math.ceil(P.hp));
    set('hp', E['hp-text'], String(hp));
    const maxLabel = E['hp-text'].nextElementSibling;
    if (maxLabel && (force || p.hpMax !== P.maxHp)) { p.hpMax = P.maxHp; maxLabel.textContent = `/ ${P.maxHp}`; }
    const hpWs = (clamp(P.hp / P.maxHp, 0, 1) * 100).toFixed(1) + '%';
    if (force || p.hpW !== hpWs) { p.hpW = hpWs; E['hp-fill'].style.width = hpWs; }
    const low = P.hp < P.maxHp * 0.3;
    if (force || p.low !== low) { p.low = low; E['hp-fill'].parentElement.classList.toggle('low', low); E['hud-status'].textContent = low ? 'CRITICAL' : 'ONLINE'; E['hud-status'].style.color = low ? '#ff5a42' : ''; }
    const evoDash = evo.dashCd;
    const dashPct = P.dashT > 0 ? 1 : clamp(1 - P.dashCd / evoDash, 0, 1);
    const dw = Math.round(dashPct * 100) + '%';
    if (force || p.dashW !== dw) {
      p.dashW = dw; E['dash-fill'].style.width = dw;
      E['dash-fill'].parentElement.classList.toggle('ready', dashPct >= 0.999);
      E['btn-dash'].classList.toggle('cooling', dashPct < 0.999);
    }
    const dstate = P.dashT > 0 ? 'DASH' : P.dashCd > 0 ? (Math.ceil(P.dashCd * 10) / 10).toFixed(1) + 's' : 'READY';
    if (force || p.dashState !== dstate) { p.dashState = dstate; E['dash-state'].textContent = dstate; E['dash-state'].style.color = dstate === 'READY' ? '#62e3ff' : ''; }
    // ammo
    const id = this.currentWeapon, def = WEAPONS[id], st = this.ammoState[id];
    const ammoStr = String(st.ammo);
    if (force || p.ammo !== ammoStr) { p.ammo = ammoStr; E['ammo-count'].textContent = ammoStr; }
    const aState = this.reloading ? 'RELOADING' : st.ammo <= 0 ? 'EMPTY' : st.ammo <= Math.ceil(def.mag * 0.25) ? 'LOW AMMO' : 'READY';
    if (force || p.ammoState !== aState || p.twAmmo !== ammoStr) {
      p.ammoState = aState; p.twAmmo = ammoStr;
      E['ammo-state'].textContent = aState;
      E['ammo-state'].classList.toggle('reloading', aState === 'RELOADING');
      E['ammo-state'].classList.toggle('empty', aState === 'EMPTY');
      E['tw-ammo'].textContent = ammoStr;
      E['tw-state'].textContent = aState;
      E['tw-state'].className = aState === 'RELOADING' ? 'reloading' : aState === 'EMPTY' ? 'empty' : '';
    }
    if (force || p.ammoMax !== def.mag) { p.ammoMax = def.mag; E['ammo-max'].textContent = def.mag; }
    const rf = this.reloading ? Math.round(clamp(this.reloadT / this.reloadDur, 0, 1) * 100) + '%' : '0%';
    if (force || p.reloadFill !== rf) { p.reloadFill = rf; E['reload-fill'].style.width = rf; }

    // waves / threat
    let alive = 0; for (const e of this.enemies) if (!e.dead) alive++;
    const threat = `HOSTILES ${pad2(alive + this.waveQueue.length)}`;
    if (force || p.threat !== threat) { p.threat = threat; E['threat-text'].textContent = threat; }
    let phase = 'STANDBY';
    switch (this.wavePhase) {
      case 'spawning': phase = 'HOSTILE INBOUND'; break;
      case 'clearing': phase = 'CLEAR THE YARD'; break;
      case 'intermission': phase = 'REGROUP'; break;
      case 'cleared': phase = 'SECURED'; break;
    }
    if (this.wavePhase === 'spawning' && !this.waveQueue.length) phase = 'CLEAR THE YARD';
    if (force || p.wavePhase !== phase) { p.wavePhase = phase; E['phase-text'].textContent = phase; }
  }

  updateCombatFx(dt) {
    const E = this.el, P = this.player;
    // camera shake decay
    this.shake = damp(this.shake, 0, 6.5, dt);
    // damage overlay
    this.fxDmg = damp(this.fxDmg, 0, 3.4, dt);
    const low = P.hp < P.maxHp * 0.3 && P.alive;
    const dmgEl = E['fx-damage'];
    if (low) { if (!dmgEl.classList.contains('low')) dmgEl.classList.add('low'); dmgEl.style.opacity = ''; }
    else {
      if (dmgEl.classList.contains('low')) dmgEl.classList.remove('low');
      dmgEl.style.opacity = Math.min(1, this.fxDmg).toFixed(3);
    }
    // muzzle flash / light decay
    if (this.muzzleFlashT > 0) {
      this.muzzleFlashT -= dt;
      if (this.muzzleFlashT <= 0) { this.muzzleFlash.material.opacity = 0; this.muzzleLight.intensity = 0; }
      else this.muzzleLight.intensity *= Math.exp(-dt * 17);
    } else if (this.muzzleLight.intensity !== 0) this.muzzleLight.intensity = 0;
  }

  /* ======================================================================
     CAMERA
     ====================================================================== */
  placeCamera(dt, snap = false) {
    const P = this.player;
    const tx = P.x * 0.86 + P.aimX * 0.55, tz = P.z * 0.86 + P.aimZ * 0.55 - 2.5;
    if (snap) this.camT.set(tx, 0.6, tz);
    else {
      this.camT.x = damp(this.camT.x, tx, 5.5, dt);
      this.camT.z = damp(this.camT.z, tz, 5.5, dt);
      this.camT.y = damp(this.camT.y, 0.6, 5.5, dt);
    }
    const c = this.camera, comp = this.compact;
    const ox = comp ? 0 : this.camT.x * 0.26;
    const oy = comp ? 23.2 : 15.5;
    const oz = comp ? 17.6 : 11.7;
    const shake = this.shake;
    const sx = shake > 0.001 ? (Math.random() - 0.5) * shake * 0.95 : 0;
    const sy = shake > 0.001 ? (Math.random() - 0.5) * shake * 0.75 : 0;
    const sz = shake > 0.001 ? (Math.random() - 0.5) * shake * 0.95 : 0;
    c.position.set(this.camT.x * (comp ? 0.28 : 0.36) + sx, oy + sy, this.camT.z + (comp ? oz : oz) + sz);
    // look slightly ahead of the player, toward the crosshair side
    const lx = comp ? this.camT.x * 0.94 : this.camT.x * 0.9;
    const lz = this.camT.z - (comp ? 1.2 : 1.0);
    const d = Math.hypot(c.position.x - lx, c.position.y - 0.5, c.position.z - lz);
    const half = Math.tan(THREE.MathUtils.degToRad(c.fov / 2)) * d;
    const shift = this.compact ? 0.95 : 1.7;
    c.lookAt(lx, 0.5 - half * 0.0 + (this.compact ? 0.3 : 0.15), lz - shift);
  }

  /* ======================================================================
     WORKBENCH / ARMORY
     ====================================================================== */
  benchLocked(id) { return WEAPONS[id].tier > this.tier; }

  openBench() {
    if (this.mode !== 'playing') return;
    this.audio.init(); this.audio.ui();
    this.clearInputs();
    this.mode = 'bench'; this.bench.active = true;
    if (!this.benchSel || !WEAPONS[this.benchSel]) this.benchSel = this.currentWeapon;
    const id = this.benchSel, st = this.benchState[id];
    this.bench.prepare(id, st, this.benchLocked(id));
    this.syncVisibility();
    this.renderBench();
    requestAnimationFrame(() => {
      if (this.mode !== 'bench') return;
      this.bench.resize(); this.bench.fitCamera();
    });
  }

  closeBench() {
    if (this.mode !== 'bench') return;
    this.audio.ui();
    this.mode = 'playing'; this.bench.active = false;
    this.clearInputs();
    this.syncVisibility();
    this.last = performance.now();
  }

  selectBenchWeapon(id, silent = false) {
    if (!WEAPONS[id] || !this.benchState[id]) return;
    this.benchSel = id;
    const st = this.benchState[id];
    this.bench.prepare(id, st, this.benchLocked(id));
    if (!silent) this.audio.ui();
    this.renderBench();
  }

  renderBench() {
    const E = this.el, id = this.benchSel, d = WEAPONS[id], st = this.benchState[id];
    if (!d || !st) return;
    const locked = this.benchLocked(id);
    const partsN = d.parts.length, boltsN = d.bolts.length;
    const boltsDone = st.bolts.filter(Boolean).length;
    const complete = st.complete;

    // ---- blueprint list ----
    let listHtml = '';
    for (const wid of WEAPON_ORDER) {
      const wd = WEAPONS[wid], wst = this.benchState[wid], wLocked = this.benchLocked(wid);
      const equipped = this.currentWeapon === wid;
      const cls = ['wcard'];
      if (wid === id) cls.push('selected');
      if (equipped && !wLocked) cls.push('equipped');
      if (wLocked) cls.push('locked');
      const tierTxt = wd.tier === 1 ? 'MK-I' : wd.tier === 2 ? 'MK-II' : 'MK-III';
      let stateHtml, meta;
      if (wLocked) {
        stateHtml = `<b>LOCKED</b>${EVOLUTIONS[wd.tier].mk} ${EVOLUTIONS[wd.tier].name}`;
        meta = `<span class="wc-tier">${tierTxt}</span><span class="wc-cost">${wd.cost} SCRAP</span>`;
      } else if (wst.complete) {
        stateHtml = equipped ? '<b>EQUIPPED</b>ACTIVE' : '<b>OWNED</b>READY';
        meta = `<span class="wc-owned">OWNED</span><span class="wc-tier">${tierTxt}</span>`;
      } else if (wst.started) {
        stateHtml = `<b>IN BUILD</b>${wst.partIdx >= wd.parts.length ? 'BOLTS ' + wst.bolts.filter(Boolean).length + '/' + wd.bolts.length : 'PARTS ' + wst.partIdx + '/' + wd.parts.length}`;
        meta = `<span class="wc-progress">IN BUILD</span><span class="wc-tier">${tierTxt}</span>`;
      } else {
        stateHtml = `<b>${wd.cost} SCRAP</b>BLUEPRINT`;
        meta = `<span class="wc-cost">${wd.cost} SCRAP</span><span class="wc-tier">${tierTxt}</span>`;
      }
      listHtml += `<button type="button" class="${cls.join(' ')}" data-id="${wid}" aria-label="${wd.name}"><span class="wc-icon" style="display:block;--accent:${wd.cssColor}">${WEAPON_ICONS[wid]}</span><span class="wc-info"><span class="wc-class">${wd.cls}</span><span class="wc-name">${wd.name}</span><span class="wc-meta">${meta}</span></span><span class="wc-state">${stateHtml}</span></button>`;
    }
    E['weapon-list'].innerHTML = listHtml;
    E['bench-owned'].textContent = `${WEAPON_ORDER.filter(w => this.owned[w]).length} / ${WEAPON_ORDER.length} OWNED`;

    // ---- stage chrome ----
    E['bench-stage-code'].textContent = WEAPON_CODES[id] + (locked ? ' // LOCKED' : '');
    let modeTxt, headTxt;
    if (locked) { modeTxt = 'LOCKED BLUEPRINT'; headTxt = 'BLUEPRINT LOCKED'; }
    else if (complete) { modeTxt = 'BUILD COMPLETE'; headTxt = 'BUILD COMPLETE'; }
    else if (!st.started) { modeTxt = 'BLUEPRINT PREVIEW'; headTxt = 'AWAITING BLUEPRINT'; }
    else if (st.partIdx < partsN) { modeTxt = 'ASSEMBLY IN PROGRESS'; headTxt = 'ASSEMBLY IN PROGRESS'; }
    else { modeTxt = 'TORQUE SEQUENCE'; headTxt = 'TORQUE BOLTS'; }
    E['bench-stage-mode'].textContent = modeTxt;
    E['bench-head-status'].textContent = headTxt;
    E['bench-complete'].classList.toggle('hidden', !(complete && !locked));

    // ---- summary ----
    const mk = d.tier === 1 ? 'MK-I' : d.tier === 2 ? 'MK-II' : 'MK-III';
    E['bp-summary'].innerHTML = `<div class="bp-top"><span class="bp-tier">TIER ${mk}${locked ? ' · LOCKED' : ''}</span><span class="bp-cost">${complete ? 'OWNED' : locked ? 'LOCKED' : 'COST ' + d.cost + ' SCRAP'}</span></div><div class="bp-name">${d.name}</div><div class="bp-class">${d.cls}</div><p class="bp-desc">${d.desc}</p><div class="bp-stats">${Object.entries(d.stats).map(([k, v]) => `<div class="bp-stat"><span>${k}</span><i style="--v:${v}%"></i><b>${v}</b></div>`).join('')}</div>`;

    // ---- assembly steps ----
    let steps = '';
    d.parts.forEach((pt, i) => {
      let cls;
      if (locked) cls = 'locked';
      else if (complete) cls = 'done';
      else if (!st.started) cls = 'locked';
      else if (i < st.partIdx) cls = 'done';
      else if (i === st.partIdx) cls = 'active';
      else cls = 'locked';
      if (!locked && st.started && st.partIdx >= partsN && !complete) cls = 'done';
      const mark = cls === 'done' ? '✓' : cls === 'active' ? '▸' : '';
      steps += `<div class="step ${cls}"><span class="sidx">${pad2(i + 1)}</span><span class="sbox">${mark}</span><span class="sname">${pt.name}</span></div>`;
    });
    E['assembly-steps'].innerHTML = steps;

    const boltPhase = !locked && !complete && st.started && st.partIdx >= partsN;
    E['bolt-panel'].classList.toggle('hidden', !boltPhase);
    if (boltPhase) {
      E['bolt-count'].textContent = `${boltsDone} / ${boltsN}`;
      E['bolt-grid'].innerHTML = d.bolts.map((label, i) => {
        const done = !!st.bolts[i];
        const bits = label.split('·');
        const a = (bits[0] || '').trim(), b = (bits[1] || '').trim();
        return `<button type="button" class="bolt-btn ${done ? 'done' : ''}" data-bolt="${i}" ${done ? 'disabled' : ''}><span class="hex"></span><span class="bl"><b>${a}</b>${b}</span></button>`;
      }).join('');
    } else {
      E['bolt-count'].textContent = `0 / ${boltsN}`;
    }

    // ---- step header ----
    E['assembly-title'].textContent = complete ? 'ASSEMBLY COMPLETE' : 'ASSEMBLY SEQUENCE';
    let stepTxt;
    if (locked) stepTxt = 'LOCKED';
    else if (complete) stepTxt = 'DONE';
    else if (!st.started) stepTxt = `0 / ${partsN}`;
    else if (st.partIdx < partsN) stepTxt = `${st.partIdx} / ${partsN}`;
    else stepTxt = `BOLTS ${boltsDone} / ${boltsN}`;
    E['assembly-step'].textContent = stepTxt;

    // ---- progress dots ----
    let dots = '';
    d.parts.forEach((_, i) => {
      const done = complete || (st.started && i < st.partIdx);
      const active = !complete && st.started && i === st.partIdx;
      dots += `<span class="pdot ${done ? 'done' : active ? 'active' : ''}"></span>`;
    });
    let firstOpenBolt = -1;
    if (st.started) for (let i = 0; i < boltsN; i++) if (!st.bolts[i]) { firstOpenBolt = i; break; }
    d.bolts.forEach((_, i) => {
      const done = complete || (st.started && !!st.bolts[i]);
      const active = !complete && boltPhase && i === firstOpenBolt;
      dots += `<span class="pdot bolt ${done ? 'done' : active ? 'active' : ''}"></span>`;
    });
    E['part-progress'].innerHTML = dots;

    // ---- phase label ----
    let phase;
    if (locked) phase = 'BLUEPRINT LOCKED';
    else if (complete) phase = this.currentWeapon === id ? 'COMPLETE · EQUIPPED' : 'ASSEMBLY COMPLETE';
    else if (!st.started) phase = 'AWAITING ASSEMBLY';
    else if (st.partIdx < partsN) phase = `FITTING PART ${st.partIdx + 1} / ${partsN}`;
    else phase = `TORQUING BOLTS ${boltsDone} / ${boltsN}`;
    E['bench-phase-label'].textContent = phase;

    // ---- note + actions ----
    const note = E['assembly-note'], main = E['btn-assembly-main'], equip = E['btn-equip'];
    equip.classList.add('hidden'); equip.disabled = true;
    if (locked) {
      note.innerHTML = `<b>TIER LOCKED</b> Requires the ${EVOLUTIONS[d.tier].mk} ${EVOLUTIONS[d.tier].name} frame. Evolve with scrap in the field to unlock this blueprint.`;
      main.disabled = true; main.textContent = `LOCKED · ${EVOLUTIONS[d.tier].mk} ${EVOLUTIONS[d.tier].name} REQUIRED`;
    } else if (complete) {
      const equipped = this.currentWeapon === id;
      note.innerHTML = `<b>BUILD COMPLETE</b> ${d.name} is in your loadout${equipped ? ' and currently equipped' : ''}. Switch owned weapons on the fly with <b>1–5</b>.`;
      main.disabled = true; main.textContent = equipped ? 'EQUIPPED · ACTIVE' : 'ASSEMBLY COMPLETE';
      if (!equipped) { equip.classList.remove('hidden'); equip.disabled = false; }
    } else if (!st.started) {
      const can = this.scrap >= d.cost;
      note.innerHTML = can
        ? `<b>READY TO BUILD</b> Starting assembly charges <b>${d.cost} scrap</b>. Fit ${partsN} parts one at a time, then torque ${boltsN} bolts.`
        : `<b>INSUFFICIENT SCRAP</b> You need <b>${d.cost - this.scrap}</b> more scrap. Kill the dead and harvest the drops.`;
      main.disabled = !can;
      main.textContent = can ? `BEGIN ASSEMBLY · ${d.cost} SCRAP` : `NEED ${d.cost - this.scrap} MORE SCRAP`;
    } else if (st.partIdx < partsN) {
      const part = d.parts[st.partIdx];
      note.innerHTML = `<b>FIT ${pad2(st.partIdx + 1)} / ${pad2(partsN)} · ${part.name}</b> ${part.note}`;
      main.disabled = false; main.textContent = `INSTALL ${part.name}`;
    } else {
      let idx = st.bolts.findIndex(b => !b); if (idx < 0) idx = 0;
      const bits = d.bolts[idx].split('·');
      const a = (bits[0] || '').trim(), b = (bits[1] || '').trim();
      note.innerHTML = `<b>TORQUE ${boltsDone} / ${boltsN}</b> Click a glowing socket on the model or a bolt below — or press <b>SPACE</b> / its number key to ratchet it home.`;
      main.disabled = false; main.textContent = `TORQUE ${a}${b ? ' · ' + b : ''}`;
    }
    this.pendingBenchAnims = [];
    E['bench-scrap'].textContent = this.scrap;
  }

  benchPrimary() {
    if (this.mode !== 'bench') return;
    const id = this.benchSel, d = WEAPONS[id], st = this.benchState[id];
    if (!d || !st) return;
    if (this.benchLocked(id)) {
      this.audio.deny();
      this.toast(`${d.name} REQUIRES ${EVOLUTIONS[d.tier].mk} ${EVOLUTIONS[d.tier].name}`, 'warn');
      return;
    }
    if (st.complete) {
      if (this.currentWeapon !== id) {
        this.equipWeapon(id, true);
        this.audio.ui();
        this.toast(`${d.name} EQUIPPED`, 'good', 1500);
        this.renderBench();
      } else this.audio.ui();
      return;
    }
    const partsN = d.parts.length;
    if (!st.started) {
      if (this.scrap < d.cost) {
        this.audio.deny();
        this.toast(`NEED ${d.cost - this.scrap} MORE SCRAP FOR ${d.name}`, 'warn');
        return;
      }
      this.scrap -= d.cost;
      st.started = true; st.partIdx = 0;
      this.updateScrapHud();
      this.installPart(0);
      this.audio.ui();
      return;
    }
    if (st.partIdx < partsN) { this.installPart(st.partIdx); return; }
    let idx = st.bolts.findIndex(b => !b);
    if (idx >= 0) this.torqueBolt(idx);
  }

  installPart(idx) {
    const id = this.benchSel, d = WEAPONS[id], st = this.benchState[id];
    if (!st.started || st.complete || idx < 0 || idx >= d.parts.length || idx !== st.partIdx) return;
    const heavy = id === 'thunder' || id === 'breacher' || idx === 0;
    st.partIdx = idx + 1;
    this.bench.startPartAnim(idx);
    this.audio.part(heavy);
    if (st.partIdx >= d.parts.length) {
      this.toast(`${d.name} · FRAME COMPLETE · TORQUE ${d.bolts.length} BOLTS`, 'good', 1600);
    }
    this.renderBench();
  }

  torqueBolt(i) {
    if (this.mode !== 'bench') return;
    const id = this.benchSel, d = WEAPONS[id], st = this.benchState[id];
    if (!st || !st.started || st.complete || st.partIdx < d.parts.length) return;
    if (this.benchLocked(id) || !Number.isInteger(i) || i < 0 || i >= d.bolts.length || st.bolts[i]) {
      if (!st.bolts[i]) this.audio.deny();
      return;
    }
    st.bolts[i] = true;
    this.bench.startBoltAnim(i);
    this.bench.hideSocket(i);
    this.audio.bolt(6);
    const remaining = st.bolts.filter(b => !b).length;
    if (remaining === 0) {
      this.finishBuild(id);
      return;
    }
    this.renderBench();
  }

  finishBuild(id) {
    const d = WEAPONS[id], st = this.benchState[id];
    st.complete = true;
    this.owned[id] = true;
    this.ammoState[id].ammo = d.mag;
    this.stats.built++;
    this.bench.celebrate();
    this.audio.complete();
    // completion auto-equips the freshly built weapon
    this.equipWeapon(id, true);
    this.updateWeaponHUD();
    this.toast(`${d.name} ASSEMBLED · AUTO-EQUIPPED`, 'good', 2600);
    const E = this.el;
    E['bench-complete'].classList.remove('hidden');
    E['bench-complete'].classList.remove('stamp'); void E['bench-complete'].offsetWidth;
    this.renderBench();
    E['bench-complete'].classList.remove('hidden');
    this.updateScrapHud();
  }

  /* ======================================================================
     MODALS / PAUSE / RESULTS / FEEDBACK
     ====================================================================== */
  toast(msg, kind = '', dur = 2200) {
    const t = this.el['toast'];
    t.textContent = msg; t.className = 'toast show' + (kind ? ' ' + kind : '');
    clearTimeout(this._toastT);
    this._toastT = setTimeout(() => t.classList.remove('show'), dur);
  }

  showBanner({ kicker, title, sub, boss = false, dur = 2200 }) {
    const E = this.el, b = E['wave-banner'];
    E['wb-kicker'].textContent = kicker; E['wb-title'].textContent = title; E['wb-sub'].textContent = sub;
    b.classList.remove('show'); b.classList.toggle('boss', boss); void b.offsetWidth; b.classList.add('show');
    clearTimeout(this._bannerT);
    this._bannerT = setTimeout(() => b.classList.remove('show'), dur);
  }

  fillStats(el) {
    const s = this.stats;
    const cells = [
      ['WAVE REACHED', pad2(this.wave) + (this.endless ? ' +' : ''), ''],
      ['HOSTILES DOWN', String(s.kills), 'c-cyan'],
      ['SCORE', Math.floor(s.score).toLocaleString('en-US'), 'c-amber'],
      ['TIME IN YARD', fmtTime(s.time), ''],
      ['SCRAP HARVESTED', String(s.scrapEarned), 'c-green'],
      ['WEAPONS BUILT', `${s.built} / 4`, '']
    ];
    el.innerHTML = cells.map(([label, val, cls]) => `<div class="stat-cell ${cls}"><span>${label}</span><b>${val}</b></div>`).join('');
    const p = this._hudPrev || {};
    p.hudStats = null;
  }

  pauseGame() {
    if (this.mode !== 'playing') return;
    this.mode = 'paused';
    this.clearInputs();
    this.audio.ui();
    this.fillStats(this.el['pause-stats']);
    this.syncVisibility();
  }

  resumeGame() {
    if (this.mode !== 'paused') return;
    this.mode = 'playing';
    this.audio.init(); this.audio.ui();
    this.clearInputs();
    this.last = performance.now();
    this.syncVisibility();
  }

  openManual(returnTo) {
    this.manualReturn = returnTo;
    this.mode = 'manual';
    this.clearInputs();
    this.audio.ui();
    this.syncVisibility();
  }

  closeManual() {
    if (this.mode !== 'manual') return;
    this.mode = this.manualReturn || 'title';
    this.audio.ui();
    this.last = performance.now();
    this.syncVisibility();
  }

  toggleMute() {
    this.audio.init();
    const m = !this.audio.muted;
    this.audio.setMuted(m);
    this.updateSoundUI();
    if (!m) this.audio.ui();
  }

  updateSoundUI() {
    const m = this.audio.muted, E = this.el;
    E['sound-ico'].textContent = m ? '✕' : '♪';
    E['sound-label'].textContent = m ? 'MUTED' : 'SOUND';
    E['pause-sound-label'].textContent = m ? 'SOUND: OFF' : 'SOUND: ON';
    E['btn-sound-hud'].classList.toggle('muted', m);
    E['btn-sound-pause'].classList.toggle('muted', m);
  }

  victory() {
    if (this.mode !== 'playing') return;
    this.stats.score += 500; // sector-clear bonus
    this.mode = 'victory';
    this.clearInputs();
    this.saveBest();
    this.audio.victory();
    this.fillStats(this.el['victory-stats']);
    this.el['wave-banner'].classList.remove('show');
    this.el['boss-bar'].classList.add('hidden');
    this.el['fx-damage'].classList.remove('low');
    this.el['fx-damage'].style.opacity = '0';
    // hero landing pose
    this.robot.group.rotation.set(0, 0.45, 0);
    this.robot.group.position.y = 0;
    this.particles.spawnBurst(this.player.x, 1.4, this.player.z, 0xffc24a, 30, 8, { life: 0.9, up: 1.1, gravity: 3.5, bright: 1.5 });
    this.syncVisibility();
    this.updateRecordUI();
  }

  continueEndless() {
    if (this.mode !== 'victory') return;
    this.audio.init(); this.audio.ui();
    this.endless = true;
    this.mode = 'playing';
    this.syncVisibility();
    this.updateScrapHud();
    this.updateHUD(true);
    this.last = performance.now();
    this.beginWave(this.wave + 1);
    this.toast('ENDLESS PROTOCOL ENGAGED · HOLD THE YARD', 'good', 2600);
  }

  /* ======================================================================
     QUALITY / DEBUG / MAIN LOOP
     ====================================================================== */
  renderFrame() {
    if (this.quality <= 0 || !this.composer) {
      this.renderer.setRenderTarget(null);
      this.renderer.render(this.scene, this.camera);
    } else this.composer.render();
  }

  applyQuality() {
    this.bloomEnabled = this.quality >= 1;
    if (this.bloomPass) this.bloomPass.enabled = this.bloomEnabled;
    if (this.quality <= 0 && !this._shadowsOff) {
      // lowest tier: drop the shadow pass entirely so software / weak GPUs can keep up
      this._shadowsOff = true;
      this.scene.traverse((o) => { if (o.isDirectionalLight && o.castShadow) o.castShadow = false; });
    }
    this.onResize();
  }

  trackQuality(rawDt) {
    if (rawDt <= 0 || rawDt > 0.5) return;
    this.fpsAcc += rawDt; this.fpsFrames++; this.fpsCheckT += rawDt;
    // slower first window gives the opening seconds a fair chance to warm shaders / compile pipelines
    const win = this._perfWindows ? 2.6 : 4.4;
    if (this.fpsCheckT >= win) {
      const fps = this.fpsFrames / this.fpsAcc;
      this.fpsAcc = 0; this.fpsFrames = 0; this.fpsCheckT = 0; this._perfWindows = (this._perfWindows || 0) + 1;
      this.lastFps = Math.round(fps);
      if (fps < 27 && this.quality > 0) {
        this.quality -= 1;
        this.applyQuality();
        if (this.mode === 'playing') this.toast('RENDER LOAD HIGH · ADAPTIVE QUALITY ENGAGED', '', 1500);
      }
    }
  }

  initDebug() {
    const g = this;
    window.__DEADSTEEL = {
      ready: true, game: g,
      state: () => ({
        mode: g.mode, wave: g.wave, wavePhase: g.wavePhase, tier: g.tier, scrap: g.scrap, hp: Math.round(g.player.hp * 10) / 10,
        enemies: g.enemies.filter(e => !e.dead).length, queue: g.waveQueue.length, weapon: g.currentWeapon,
        owned: { ...g.owned }, quality: g.quality, bloom: g.bloomEnabled, renderer: g.rendererName, software: g.software,
        fps: g.lastFps || 0, benchSel: g.benchSel, compact: g.compact, touchUI: g.touchUI
      }),
      start: () => g.startGame(),
      setScrap: (n) => { g.scrap = n; g.updateScrapHud(); },
      addScrap: (n) => g.addScrap(n, true),
      evolve: () => g.tryEvolve(),
      openBench: () => g.openBench(),
      closeBench: () => g.closeBench(),
      select: (id) => g.selectBenchWeapon(id),
      primary: () => g.benchPrimary(),
      torque: (i) => g.torqueBolt(i),
      equip: (id) => { if (WEAPONS[id]) { g.owned[id] = true; g.ammoState[id].ammo = WEAPONS[id].mag; g.equipWeapon(id, true); g.updateWeaponHUD(); } },
      spawn: (type, x, z) => g.spawnEnemy(type, x !== undefined ? { x, z } : {}),
      killAll: () => { for (const e of g.enemies) if (!e.dead) g.killEnemy(e, 0, -1, 'rivet'); },
      clearWave: () => { g.waveQueue.length = 0; for (const e of g.enemies) if (!e.dead) g.killEnemy(e, 0, -1, 'rivet'); },
      nextWave: (n) => { if (n) g.beginWave(n); else g.beginWave(g.wave + 1); },
      hurt: (n) => { g.player.invuln = 0; g.damagePlayer(n, g.player.x + 1, g.player.z); },
      autoAim: (on) => { g.debugAutoAim = on !== false; },
      fire: (on) => { g.debugForceFire = on !== false; },
      noSpawn: (on) => { g.debugNoSpawn = on !== false; },
      pause: () => g.pauseGame(),
      resume: () => g.resumeGame(),
      manual: (on) => { if (on) g.openManual(g.mode === 'paused' ? 'paused' : g.mode === 'title' ? 'title' : 'playing'); else g.closeManual(); },
      toggleMute: () => g.toggleMute()
    };
  }

  loop(now) {
    requestAnimationFrame((t) => this.loop(t));
    const rawDt = (now - this.last) / 1000;
    this.last = now;
    const dt = clamp(Number.isFinite(rawDt) ? rawDt : 0.016, 0.0001, 0.05);
    this.time += dt;
    const m = this.mode;
    if (m === 'playing') {
      this.stats.time += dt;
      this.updatePlayer(dt);
      this.updateWaves(dt, this.time);
      this.updateEnemies(dt, this.time);
      this.updateGlobs(dt);
      this.updatePickups(dt);
      this.updateCombatFx(dt);
      this.updateRings(dt);
      this.world.update(dt, this.time);
      this.particles.update(dt);
      this.tracers.update(dt);
      this.placeCamera(dt);
      this.updateHUD();
      this.renderFrame();
      this.trackQuality(rawDt);
    } else if (m === 'title' || (m === 'manual' && this.manualReturn === 'title')) {
      this.updateTitle(dt);
      this.renderFrame();
    } else if (m === 'bench') {
      this.bench.update(dt);
    } else if (m === 'over' && !this.overReady) {
      this.overT += dt;
      const k = clamp(this.overT / 0.55, 0, 1), e = k * k;
      const r = this.robot;
      r.group.rotation.order = 'YXZ';
      r.group.rotation.x = e * 1.25;
      r.group.rotation.z = e * 0.18;
      r.group.position.y = e * 0.42;
      this.particles.update(dt); this.tracers.update(dt); this.updateRings(dt); this.updateCombatFx(dt);
      this.world.update(dt, this.time);
      if (this.overT >= 0.85) { this.overReady = true; this.syncVisibility(); }
      this.renderFrame();
    } else {
      // paused / manual / victory / over: scene is frozen, keep the frame fresh
      this.renderFrame();
    }
  }
}

/* ========================================================================
   MODULE CONSTANTS / HELPERS
   ======================================================================== */
function angleLerp(a, b, t) {
  let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
  return a + d * t;
}
function fmtTime(sec) {
  sec = Math.max(0, Math.floor(sec));
  return `${Math.floor(sec / 60)}:${pad2(sec % 60)}`;
}
const WAVE_DEFS = [
  null,
  { walker: 8 },
  { walker: 7, runner: 4 },
  { walker: 6, runner: 5, spitter: 3 },
  { walker: 7, runner: 6, spitter: 4, brute: 1 },
  { walker: 8, runner: 5, spitter: 3, brute: 1, boss: 1 },
  { walker: 8, runner: 8, spitter: 5, brute: 2 },
  { walker: 8, runner: 9, spitter: 6, brute: 3 },
  { walker: 10, runner: 10, spitter: 7, brute: 3 },
  { walker: 11, runner: 12, spitter: 8, brute: 4 },
  { walker: 10, runner: 9, spitter: 5, brute: 2, boss: 1 }
];
const WAVE_SUBS = [
  'THE DEAD ARE AT THE GATE', 'RUNNERS INBOUND — KEEP MOVING', 'SPITTERS ON THE RIDGE — WATCH THE SKY',
  'A BRUTE JOINS THE HORDE', 'SOMETHING BIG IS COMING', 'THE HORDE GROWS HUNGRY',
  'NO RESCUE IS COMING', 'SCRAPE THE BARREL CLEAN', 'THEY JUST KEEP COMING', 'END IT — FINAL PUSH'
];
const KEEP_GEO = new Set(Object.values(UNIT));

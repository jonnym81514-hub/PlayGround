#!/usr/bin/env node
// Captures final-desktop.png (1440x900) and final-mobile.png (390x844) from a running build.
// Exit codes: 0 ok · 75 transient browser/network failure · 1 script or render defect.
import { mkdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const URL_TO_OPEN = process.env.CAPTURE_URL || `http://localhost:${process.env.PORT || 3000}`;
const OUT_DIR = resolve(process.env.CAPTURE_DIR || join(process.env.TMPDIR || '/tmp', 'deadsteel-capture'));
const MODE = process.env.CAPTURE_MODE || 'final'; // 'final' -> PNG deliverables, anything else -> JPEG self-check
const WAIT_AFTER_START = Number(process.env.CAPTURE_WAIT_MS || 1300);
mkdirSync(OUT_DIR, { recursive: true });

const transient = (message, cause) => Object.assign(new Error(message), { exitCode: 75, cause });
let exitCode = 0;
const defect = (message) => { console.error('[capture] DEFECT:', message); exitCode = 1; };
const noteTransient = (message) => { console.error('[capture] TRANSIENT:', message); if (exitCode === 0) exitCode = 75; };

function loadPlaywright() {
  const candidates = [];
  const rt = process.env.OMGITHUB_PLAYWRIGHT_DIR || join(process.env.HOME || '', '.local/share/omgithub-playwright');
  // node resolves "playwright" by walking up from the anchor file into <rt>/node_modules
  if (existsSync(join(rt, 'node_modules', 'playwright'))) candidates.push(join(rt, 'index.cjs'));
  if (existsSync(join(rt, 'package.json'))) candidates.push(join(rt, 'package.json'));
  candidates.push(join(ROOT, 'package.json'));
  for (const pkg of candidates) {
    try {
      const req = createRequire(pkg);
      const pw = req('playwright');
      if (pw?.chromium) return { pw, runtimeDir: dirname(pkg) };
    } catch {}
  }
  throw new Error('Playwright runtime not found (looked in ~/.local/share/omgithub-playwright and project node_modules).');
}

function resolveConfig(rt) {
  const file = process.env.PLAYWRIGHT_CONFIG || join(rt, process.platform === 'darwin' ? 'metal.json' : 'linux.json');
  if (!existsSync(file)) return { launchOptions: { headless: process.env.DISPLAY ? false : true, args: ['--enable-gpu', '--ignore-gpu-blocklist'] } };
  const cfg = JSON.parse(readFileSync(file, 'utf8'));
  if (process.platform === 'linux') {
    try {
      if (!process.env.DISPLAY) process.env.DISPLAY = ':' + readFileSync(join(rt, 'display'), 'utf8').trim();
      // if Xvfb isn't actually running, fall back to headless so the capture still works
      const disp = String(process.env.DISPLAY || '').replace(/^:/, '');
      if (disp && existsSync(`/tmp/.X11-unix/X${disp}`) === false) {
        console.warn('[capture] display', process.env.DISPLAY, 'not present — using headless Chromium');
        return { launchOptions: { ...(cfg.browser?.launchOptions || {}), headless: true } };
      }
    } catch {}
  }
  return { launchOptions: { ...(cfg.browser?.launchOptions || {}) } };
}

function classifyGotoError(err) {
  const msg = String(err && err.message || err);
  if (/ECONNREFUSED|ERR_CONNECTION|ENOTFOUND|ETIMEDOUT|net::ERR|Timeout|timeout|socket hang up|Navigation failed/i.test(msg)) return true;
  return false;
}

let browser = null;
try {
  const { pw, runtimeDir } = loadPlaywright();
  const { launchOptions } = resolveConfig(runtimeDir);
  try {
    browser = await pw.chromium.launch({ ...launchOptions, timeout: 30000 });
  } catch (err) {
    throw transient(`Browser launch failed: ${err.message}`, err);
  }

  const views = [
    { name: 'desktop', width: 1440, height: 900, mobile: false },
    { name: 'mobile', width: 390, height: 844, mobile: true }
  ];
  for (const v of views) {
    const ctx = await browser.newContext({
      viewport: { width: v.width, height: v.height },
      screen: { width: v.width, height: v.height },
      deviceScaleFactor: 1,
      isMobile: v.mobile, hasTouch: v.mobile,
      userAgent: v.mobile ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' : undefined,
      locale: 'en-US'
    });
    const page = await ctx.newPage();
    page.setDefaultTimeout(30000);
    const failures = [];
    page.on('pageerror', (err) => { failures.push('pageerror: ' + err.message); console.error(`[capture:${v.name}] pageerror:`, err.message); });
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        const t = msg.text();
        if (/favicon|Failed to load resource.*favicon/i.test(t)) return;
        failures.push('console.error: ' + t); console.error(`[capture:${v.name}] console.error:`, t);
      }
    });
    page.on('response', (res) => {
      const u = res.url(); let origin = '';
      try { origin = new URL(u).origin; } catch {}
      if (origin === new URL(URL_TO_OPEN).origin && res.status() >= 400) failures.push(`HTTP ${res.status()}: ${u}`);
    });

    let response;
    try {
      response = await page.goto(URL_TO_OPEN, { waitUntil: 'load', timeout: 45000 });
    } catch (err) {
      await ctx.close().catch(() => {});
      if (classifyGotoError(err)) throw transient(`Navigation failed: ${err.message}`, err);
      throw err;
    }
    if (!response) { await ctx.close(); throw transient('No HTTP response from ' + URL_TO_OPEN); }
    const status = response.status();
    if (!response.ok()) {
      await ctx.close();
      if ([408, 429, 500, 502, 503, 504].includes(status)) throw transient(`HTTP ${status} loading ${URL_TO_OPEN}`);
      defect(`HTTP ${status} loading ${URL_TO_OPEN}`);
      continue;
    }

    // Wait until the app reports it has booted and the loader began fading.
    try {
      await page.waitForFunction(() => window.__READY__ === true && document.getElementById('loader')?.classList.contains('done'), null, { timeout: 40000 });
    } catch (err) {
      const st = await page.evaluate(() => document.getElementById('loader-status')?.textContent || '').catch(() => '');
      await ctx.close().catch(() => {});
      if (/^BOOT FAILURE/.test(st)) { defect(`${v.name}: app reported "${st}"`); continue; }
      throw transient(`${v.name}: boot timed out (loader status: "${st}")`, err);
    }
    await page.waitForTimeout(650); // loader fade-out
    await page.evaluate(() => document.fonts.ready).catch(() => {});
    // let the title scene render a couple of frames so shader compilation does not block the click
    await page.evaluate(() => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(() => res(true))))).catch(() => {});

    // Click the single START button.
    const start = page.locator('#btn-start');
    try {
      await start.waitFor({ state: 'visible', timeout: 6000 });
    } catch (err) {
      await ctx.close().catch(() => {});
      defect(`${v.name}: START button not visible`);
      continue;
    }
    const visibleStartCount = await page.locator('button:visible', { hasText: /^\s*START\s*$/ }).count().catch(() => 1);
    if (visibleStartCount > 1) console.warn(`[capture:${v.name}] warning: ${visibleStartCount} visible START-labelled buttons`);
    let clicked = false;
    const tClick = Date.now();
    while (Date.now() - tClick < 15000 && !clicked) {
      try { await start.click({ timeout: 5000 }); clicked = true; } catch { await page.waitForTimeout(250); }
    }
    if (!clicked) {
      // last resort: synthetic click only if the button is visible and actually hit-testable
      clicked = await page.evaluate(() => {
        const b = document.getElementById('btn-start');
        if (!b) return false;
        const r = b.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) return false;
        const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
        if (top !== b && !b.contains(top)) return false;
        b.click();
        return true;
      }).catch(() => false);
    }
    if (!clicked) { await ctx.close().catch(() => {}); defect(`${v.name}: START button could not be clicked`); continue; }

    await page.waitForTimeout(WAIT_AFTER_START);
    const state = await page.evaluate(() => (window.__DEADSTEEL && typeof window.__DEADSTEEL.state === 'function') ? window.__DEADSTEEL.state() : null).catch(() => null);
    if (!state) { await ctx.close().catch(() => {}); defect(`${v.name}: game state hook missing after START`); continue; }
    if (state.mode !== 'playing') { defect(`${v.name}: expected mode "playing" after START, got "${state.mode}"`); }
    if (!(state.enemies > 0)) { defect(`${v.name}: no hostiles spawned ~${WAIT_AFTER_START}ms after START (wave ${state.wave}, phase ${state.wavePhase})`); }
    if (state.compact !== v.mobile) console.warn(`[capture:${v.name}] note: compact=${state.compact} (mobile=${v.mobile})`);

    const file = join(OUT_DIR, MODE === 'final' ? `final-${v.name}.png` : `check-${v.name}.jpg`);
    try {
      if (MODE === 'final') await page.screenshot({ path: file, type: 'png', fullPage: false, timeout: 30000 });
      else await page.screenshot({ path: file, type: 'jpeg', quality: 82, fullPage: false, timeout: 30000 });
    } catch (err) {
      await ctx.close().catch(() => {});
      if (err.name === 'TimeoutError' || !browser.isConnected()) throw transient(`${v.name}: screenshot failed: ${err.message}`, err);
      defect(`${v.name}: screenshot failed: ${err.message}`); continue;
    }
    const size = (() => { try { return statSync(file).size; } catch { return 0; } })();
    if (size < 6000) defect(`${v.name}: screenshot suspiciously small (${size} bytes)`);
    console.log(`[capture:${v.name}] saved ${file} (${(size / 1024).toFixed(1)} KB) · state=${JSON.stringify(state)}`);
    if (failures.length) defect(`${v.name}: ${failures.join(' | ')}`);
    await ctx.close().catch(() => {});
  }
} catch (err) {
  if (err && err.exitCode === 75) noteTransient(err.message);
  else if (err && err.exitCode === 1) defect(err.message);
  else { console.error('[capture] unexpected error:', err); if (exitCode === 0) exitCode = 1; }
} finally {
  if (browser) { try { await browser.close(); } catch (err) { noteTransient('browser close failed: ' + err.message); } }
}
process.exit(exitCode);

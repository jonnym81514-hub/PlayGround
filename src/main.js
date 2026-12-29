import '@fontsource/barlow-condensed/500.css';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import '@fontsource/barlow-condensed/800.css';
import '@fontsource/barlow-condensed/900.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles.css';
import { Game } from './game.js';

const $ = (id) => document.getElementById(id);
const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => resolve()));

async function boot() {
  const loader = $('loader');
  const status = $('loader-status');
  try {
    if (status) status.textContent = 'CALIBRATING REACTOR CORE…';
    await nextFrame();
    const game = new Game();
    window.__GAME__ = game;
    if (status) status.textContent = 'SPOOLING TURBINES…';
    await nextFrame();
    await game.init();
    if (status) status.textContent = 'FRAME OS READY';
    document.body.classList.add('booted');
    loader.classList.add('done');
    setTimeout(() => { loader.style.display = 'none'; }, 420);
    window.__READY__ = true;
  } catch (err) {
    console.error('BOOT FAILURE', err);
    if (status) {
      status.textContent = 'BOOT FAILURE — ' + (err && err.message ? err.message : String(err));
      status.style.color = '#ff6a4a';
    }
  }
}

boot();

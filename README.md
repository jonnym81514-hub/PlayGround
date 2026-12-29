# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/jonnym81514-hub/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/jonnym81514-hub/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/jonnym81514-hub/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/jonnym81514-hub/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/jonnym81514-hub/PlayGround).
- 🛠️ [Check build runs](https://github.com/jonnym81514-hub/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/jonnym81514-hub/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/jonnym81514-hub).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->

---

## DEADSTEEL // TITAN PROTOCOL

A complete, single-page 3D arena survival game. You are UNIT 09, a salvage-frame robot holding Quarantine Sector 09 against escalating waves of the dead. Harvest scrap, evolve your frame, and assemble five weapons part by part and bolt by bolt at the field workbench.

### Play

```bash
./start.sh            # installs deps, builds static dist/, writes deployment-output.json, serves on $PORT (default 3000)
./capture.sh          # optional: fresh final-desktop.png + final-mobile.png into $CAPTURE_DIR for a running server
```

Open the printed URL (default `http://localhost:3000`). Tap **START**.

### Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Move | `WASD` / arrows | left stick |
| Aim + fire | mouse + hold LMB | right stick |
| Dash | `Shift` | `DASH` button |
| Reload | `R` | `RELOAD` button |
| Workbench | `B` (or `⚙ ARMORY`) | `⚙ ARMORY` button |
| Evolve frame | `E` | `EVOLVE` button |
| Switch weapon | `1`–`5` / weapon chips | tap ammo strip to cycle owned weapons |
| Pause / manual / mute | `P`/`Esc`, `?`, `M` | HUD buttons |

In the workbench: pick a blueprint, press **BEGIN ASSEMBLY** (charges scrap), install each part one at a time (`Space` or the main button), then torque each glowing bolt (click the bolt chip, press `1`–`9`, or `Space`). Finished weapons auto-equip. Blueprints above your current frame tier are visible but locked until you evolve.

### Features

- Three frames: MK-I SCRAPPER → MK-II REAVER → MK-III TITAN (visual armor upgrades, stat boosts, evolution shockwave, unlock tiers).
- Five weapons: RIVET CARBINE, BREACHER 12, ARC LANCE (pierce + chain), VIPER ROTARY (spin-up), THUNDERHEAD (rail cannon). Each is assembled from 6–7 parts and 5–7 bolts in an interactive 3D preview.
- Five enemy types – walkers, runners, spitters with arcing acid globs, armored brutes and the enraged ABOMINATION boss – across 10 hand-tuned waves, then an endless protocol.
- Scrap drops with magnetic pickup, nano-repair health drops, dash i-frames, health regeneration, adaptive quality (bloom/shadows/pixel-ratio step-down on slow GPUs or software rasterisers).
- Fully procedural visuals and audio: canvas-generated PBR textures, primitive/extruded Three.js models, PMREM environment reflections, bloom post-processing and a WebAudio synth engine. No external art or sound assets.
- Desktop and mobile layouts (portrait + landscape), safe-area insets, touch joysticks and on-screen controls.

### Stack

Vite 7, Three.js 0.180, plain ES modules, local `@fontsource` fonts. Build output is static in `dist/` and served by `server.mjs` (used by `start.sh`).

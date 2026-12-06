# The Clockwork Lighthouse

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/nimonandang15/clockwork-lighthouse/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/nimonandang15/clockwork-lighthouse/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

A painted point-and-click mystery on Gull Rock: the lighthouse lamp is dark, the fishing boat *Merryweather* is caught in the storm, and old keeper Maren's knee will not climb the stairs tonight. You climb instead.

**3 scenes** (cliff path at dusk, the keeper's study, the lamp room at night) · **16 hotspots** · **3 satchel objects** (brass key, oil can, lens cloth) · **1 keeper who remembers** what you did · **6 journal clues** · **3 lamp steps** — oil the gears, clean the lens, turn the crank three times — and **1 ship to save**.

## How to play

Open `game/index.html` in a desktop browser (or `node serve.ts` and visit http://localhost:8080). No network requests, no build step — static files only.

- **Mouse:** click a pulsing hotspot to talk, take, read, climb or use. Click an object in the satchel, then click where to use it.
- **Keyboard:** Tab cycles hotspots, Enter uses one, Space continues dialogue, Esc closes panels.
- **The puzzle is story-gated, not brute force:** the notice board and the logbook tell you what the lighthouse needs, and Maren's lines change with what you have already done. Wrong uses get story answers, not silence.

## Files

- `game/index.html` — the page shell (HUD, dialogue, satchel, title and win screens)
- `game/css/style.css` — gouache-dusk UI: hotspot markers, dialogue, inventory strip
- `game/js/data.js` — all story content: scenes, hotspots, Maren's memory lines, clues
- `game/js/main.js` — game controller: scenes, story state, the lamp's three steps, the win
- `game/js/dialogue.js` — typewriter dialogue box
- `game/js/inventory.js` — the satchel strip: hold, select, use
- `game/js/hotspots.js` — clickable painted things, hover labels, keyboard play
- `game/js/audio.js` — WebAudio chimes generated in code (no audio files)
- `game/assets/scene-*.jpg` — three hand-painted gouache scenes, made for this game

## Entry

Built for [make.fun — Make the best point and click game](https://make.fun/c/best-point-and-click-game-20261206-2000). `main.ts` hands the game in with the kit's vendored `vendor/makefun-game.ts` dossier builder. MIT licensed.

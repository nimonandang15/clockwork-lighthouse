// The Clockwork Lighthouse — game controller: scenes, story state, puzzles,
// the lamp's three steps, the journal, and the win. One file, one job:
// running the game.
'use strict';

import { SCENES, MAREN_LINES, JOURNAL_CLUES, SOLO_LINES } from './data.js';
import { DialogueBox } from './dialogue.js';
import { Inventory } from './inventory.js';
import { HotspotLayer } from './hotspots.js';
import { SoundBank } from './audio.js';

const $ = (id) => document.getElementById(id);

class LighthouseGame {
  constructor() {
    this.sound = new SoundBank();
    this.dialogue = new DialogueBox($('dialogue'), () => {});
    this.inventory = new Inventory($('inventory'), (id) => {
      // Selecting an item shows its blurb in the strip's hint — never a
      // blocking dialogue, so the player can use it on a hotspot at once.
      const hint = document.querySelector('#inventory .inv-hint');
      hint.textContent = id
        ? this.describeItem(id) + ' — now click where to use it.'
        : 'Click an object, then click where to use it. Tab cycles hotspots, Enter uses one.';
    });
    this.hotspots = new HotspotLayer($('hotspots'), $('cursor-label'), (h) => this.useHotspot(h));
    this.sceneId = 'cliff';
    this.taken = new Set();       // hotspot ids already used up
    this.metMaren = false;        // Maren remembers whether you spoke to her
    this.readLogbook = false;
    this.oiled = false;
    this.cleaned = false;
    this.cranks = 0;
    this.lit = false;
    this.journal = new Set();
    this.clicks = 0;
    this.startedAt = Date.now();
    this.shotMode = new URLSearchParams(location.search).get('shot');

    $('journal-btn').addEventListener('click', () => $('journal').classList.toggle('hidden'));
    $('journal').querySelector('.close').addEventListener('click', () => $('journal').classList.add('hidden'));
    document.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        if (this.dialogue.visible) { e.preventDefault(); this.dialogue.advance(); return; }
      }
      if (e.key === 'Escape') { this.dialogue.hide(); $('journal').classList.add('hidden'); return; }
      if (!this.dialogue.visible) this.hotspots.handleKey(e);
    });
    $('title-screen').addEventListener('click', () => this.begin());
    $('win-screen').querySelector('button').addEventListener('click', () => location.reload());
  }

  describeItem(id) {
    const blurbs = {
      key: 'The brass key, warm from the sun. It opens the lighthouse door.',
      oil: 'Lamp oil, thick and dark. The lamp gears drink it.',
      cloth: 'The lens cloth, soft as a sigh. It wipes salt off the great lens.',
    };
    return blurbs[id] || '';
  }

  begin() {
    $('title-screen').classList.add('hidden');
    this.showScene('cliff');
    this.say([SCENES.cliff.intro]);
  }

  // Switch the painted scene, rebuild its hotspots, update the top bar.
  showScene(id) {
    this.sceneId = id;
    const scene = SCENES[id];
    const img = $('scene-img');
    img.classList.add('fading');
    setTimeout(() => {
      img.src = scene.image;
      img.alt = scene.name;
      img.onload = () => img.classList.remove('fading');
    }, 180);
    $('scene-name').textContent = scene.name;
    this.hotspots.show(scene, (hid) => this.taken.has(hid));
    this.renderLampDots();
  }

  renderLampDots() {
    const dots = $('lamp-progress').querySelectorAll('.lamp-dot');
    dots[0].classList.toggle('lit', this.oiled);
    dots[1].classList.toggle('lit', this.cleaned);
    dots[2].classList.toggle('lit', this.lit);
  }

  say(lines) { this.dialogue.say(lines); }

  addJournal(key) {
    if (this.journal.has(key)) return;
    this.journal.add(key);
    const li = document.createElement('li');
    li.textContent = JOURNAL_CLUES[key];
    $('journal-list').appendChild(li);
    $('journal-count').textContent = this.journal.size;
  }

  // Maren's lines depend on what the player has already done — she remembers.
  marenLines() {
    if (this.lit) return MAREN_LINES.lampLit;
    if (this.sceneId === 'study') return this.readLogbook ? MAREN_LINES.studyAfterLog : MAREN_LINES.study;
    return this.inventory.has('key') || this.taken.has('key-glade') ? MAREN_LINES.cliffWithKey : MAREN_LINES.cliff;
  }

  useHotspot(h) {
    if (this.dialogue.visible) return;
    this.clicks++;
    $('click-count').textContent = this.clicks + ' clicks';
    const used = this.inventory.selected;
    if (used) return this.useItemOn(used, h);
    this.sound.click();
    const actions = {
      talkMaren: () => { this.metMaren = true; this.say(this.marenLines()); },
      door: () => this.openDoor(),
      notice: () => { this.addJournal('notice'); this.sound.page(); this.say([SOLO_LINES.noticeRead]); },
      takeKey: () => this.takeItem('key', 'key-glade', SOLO_LINES.keyTaken),
      sea: () => { this.addJournal('sea'); this.say([SOLO_LINES.seaLook]); },
      logbook: () => { this.readLogbook = true; this.addJournal('logbook'); this.sound.page(); this.say([SOLO_LINES.logbookRead]); },
      takeOil: () => this.takeItem('oil', 'oil-can', SOLO_LINES.oilTaken),
      takeCloth: () => this.takeItem('cloth', 'lens-cloth', SOLO_LINES.clothTaken),
      stairs: () => { this.say([SOLO_LINES.stairsUp]); setTimeout(() => this.showScene('lamp'), 900); },
      telescope: () => { this.addJournal('telescope'); this.say([SOLO_LINES.telescopeLook]); },
      lens: () => this.touchLens(),
      crank: () => this.turnCrank(),
      worktable: () => { this.addJournal('worktable'); this.say([SOLO_LINES.worktableLook]); },
      ship: () => { this.addJournal('ship'); this.say([SOLO_LINES.shipLook]); },
      stairsDown: () => { this.say([SOLO_LINES.stairsDown]); setTimeout(() => this.showScene('study'), 900); },
    };
    (actions[h.action] || (() => this.say(['NARRATOR: Nothing happens.'])))();
  }

  openDoor() {
    if (this.sceneId !== 'cliff') return;
    if (!this.inventory.has('key') && !this.taken.has('key-glade')) {
      this.sound.denied();
      this.say([SOLO_LINES.doorNoKey]);
      return;
    }
    this.sound.unlock();
    this.inventory.markUsed('key');
    this.say([SOLO_LINES.doorUnlocked]);
    setTimeout(() => this.showScene('study'), 1000);
  }

  takeItem(itemId, hotspotId, line) {
    this.taken.add(hotspotId);
    this.inventory.add(itemId);
    this.sound.pickup();
    this.say([line]);
    this.hotspots.show(SCENES[this.sceneId], (hid) => this.taken.has(hid));
  }

  touchLens() {
    if (this.lit) { this.say(['NARRATOR: The lens burns bright and steady. The sea is gold as far as the eye can see.']); return; }
    if (!this.oiled && !this.cleaned) { this.say([SOLO_LINES.lensDirty]); return; }
    if (this.oiled && !this.cleaned) { this.say([SOLO_LINES.lensOiled]); return; }
    this.say([SOLO_LINES.lensReady]);
  }

  turnCrank() {
    if (this.lit) { this.say(['NARRATOR: The crank is still. The lamp turns on its own now, sweeping the sea.']); return; }
    if (!this.oiled || !this.cleaned) {
      this.sound.denied();
      this.say([SOLO_LINES.crankTooSoon]);
      return;
    }
    this.cranks++;
    this.sound.crankTurn();
    if (this.cranks === 1) this.say([SOLO_LINES.crankOne]);
    else if (this.cranks === 2) this.say([SOLO_LINES.crankTwo]);
    else this.lightLamp();
  }

  lightLamp() {
    this.lit = true;
    this.sound.lampLit();
    $('beam').classList.add('on');
    this.renderLampDots();
    this.say([SOLO_LINES.crankThree]);
    setTimeout(() => this.win(), 1600);
  }

  win() {
    const mins = Math.max(1, Math.round((Date.now() - this.startedAt) / 60000));
    $('click-count').textContent = this.clicks + ' clicks';
    $('win-clicks').textContent = this.clicks;
    $('win-time').textContent = mins + ' min';
    $('win-clues').textContent = this.journal.size + ' of 6';
    $('win-screen').classList.remove('hidden');
  }

  // Using an inventory item on a hotspot: the story decides, not brute force.
  useItemOn(itemId, h) {
    this.inventory.clearSelection();
    const right = (itemId === 'oil' && h.action === 'lens' && !this.oiled)
      || (itemId === 'cloth' && h.action === 'lens' && this.oiled && !this.cleaned);
    if (right && itemId === 'oil') {
      this.oiled = true;
      this.inventory.markUsed('oil');
      this.sound.pickup();
      this.renderLampDots();
      this.say(['NARRATOR: The gears drink the oil and sigh, brass turning on brass. The lens still wears its coat of salt — the cloth, now.']);
      return;
    }
    if (right && itemId === 'cloth') {
      this.cleaned = true;
      this.inventory.markUsed('cloth');
      this.sound.pickup();
      this.renderLampDots();
      this.say([SOLO_LINES.lensCleaned]);
      return;
    }
    this.sound.denied();
    if (itemId === 'cloth' && h.action === 'lens' && !this.oiled) this.say([SOLO_LINES.wrongCloth]);
    else if (itemId === 'oil' && h.action === 'lens' && this.oiled) this.say([SOLO_LINES.wrongOil]);
    else if (itemId === 'key') this.say([SOLO_LINES.wrongKey]);
    else if (itemId === 'oil' && h.action === 'lens') this.say([SOLO_LINES.lensDirty]);
    else this.say(['NARRATOR: That does not belong here. The story will tell you what fits — read the notice, read the logbook.']);
  }

  // Screenshot presets (?shot=...): real game states, rendered by the game itself.
  applyShotPreset() {
    const mode = this.shotMode;
    if (!mode) return;
    $('title-screen').classList.add('hidden');
    if (mode === 'cliff') {
      this.showScene('cliff');
      this.say(['MAREN: The lamp is dark and the Merryweather is out there in the storm. My knee will not climb those stairs tonight.']);
    } else if (mode === 'cover') {
      this.metMaren = true;
      this.showScene('study');
      this.inventory.add('key');
      this.inventory.add('oil');
      this.taken.add('key-glade');
      this.say(['MAREN: Oil for the gears, cloth for the lens, three turns of the crank. That is the whole of it. The hard part is the climb.']);
    } else if (mode === 'play') {
      this.metMaren = true;
      this.readLogbook = true;
      this.oiled = true;
      this.cleaned = true;
      this.clicks = 27;
      this.showScene('lamp');
      this.inventory.add('cloth');
      this.inventory.markUsed('cloth');
      this.addJournal('notice');
      this.addJournal('logbook');
      this.addJournal('sea');
      this.renderLampDots();
      this.say(['NARRATOR: Oil in the gears, salt off the glass. The lens is ready. Three turns of the crank, and she will burn.']);
    } else if (mode === 'end') {
      this.oiled = true;
      this.cleaned = true;
      this.lit = true;
      this.clicks = 42;
      this.showScene('lamp');
      $('beam').classList.add('on');
      Object.keys(JOURNAL_CLUES).forEach((k) => this.addJournal(k));
      this.renderLampDots();
      this.win();
    }
  }
}

const game = new LighthouseGame();
game.applyShotPreset();

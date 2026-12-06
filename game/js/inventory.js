// The Clockwork Lighthouse — inventory strip: hold, select and use items.
// Click an item to select it, then click a hotspot to use it there.
// One file, one job: the player's pockets.
'use strict';

import { ITEMS } from './data.js';

export class Inventory {
  constructor(stripEl, onSelect) {
    this.strip = stripEl;
    this.onSelect = onSelect || (() => {});
    this.held = [];      // item ids, in the order they were taken
    this.used = new Set();
    this.selected = null;
    this.slots = [];
    for (let i = 0; i < 4; i++) {
      const slot = document.createElement('div');
      slot.className = 'inv-slot empty';
      slot.innerHTML = '<span class="glyph"></span><span class="name"></span>';
      slot.addEventListener('click', () => this.toggleSelect(i));
      this.strip.appendChild(slot);
      this.slots.push(slot);
    }
    this.hintEl = document.createElement('div');
    this.hintEl.className = 'inv-hint';
    this.hintEl.textContent = 'Click an object, then click where to use it. Tab cycles hotspots, Enter uses one.';
    this.strip.appendChild(this.hintEl);
  }

  add(id) {
    if (!this.held.includes(id)) this.held.push(id);
    this.render();
  }

  has(id) { return this.held.includes(id) && !this.used.has(id); }
  count() { return this.held.filter((id) => !this.used.has(id)).length; }

  markUsed(id) {
    this.used.add(id);
    if (this.selected === id) this.selected = null;
    this.render();
  }

  toggleSelect(slotIndex) {
    const id = this.held[slotIndex];
    if (!id || this.used.has(id)) return;
    this.selected = this.selected === id ? null : id;
    this.render();
    this.onSelect(this.selected);
  }

  clearSelection() {
    this.selected = null;
    this.render();
  }

  render() {
    this.slots.forEach((slot, i) => {
      const id = this.held[i];
      const glyph = slot.querySelector('.glyph');
      const name = slot.querySelector('.name');
      slot.classList.remove('empty', 'selected', 'used');
      if (!id) {
        slot.classList.add('empty');
        glyph.textContent = '';
        name.textContent = '';
        return;
      }
      const item = ITEMS[id];
      glyph.textContent = item.glyph;
      name.textContent = item.name;
      if (this.used.has(id)) slot.classList.add('used');
      if (this.selected === id) slot.classList.add('selected');
    });
  }
}

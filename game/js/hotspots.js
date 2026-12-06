// The Clockwork Lighthouse — hotspots: the clickable painted things.
// Pulsing markers, hover labels, a cursor that names its verb, and
// keyboard play: Tab cycles the hotspots, Enter uses the focused one.
// One file, one job: pointing and clicking.
'use strict';

export class HotspotLayer {
  constructor(layerEl, labelEl, onUse) {
    this.layer = layerEl;
    this.label = labelEl;
    this.onUse = onUse;
    this.hotspots = [];
    this.focusIndex = -1;
    this.stage = document.getElementById('stage');
    this.stage.addEventListener('mousemove', (e) => this.moveLabel(e));
    this.stage.addEventListener('mouseleave', () => this.label.classList.remove('on'));
  }

  // Build the current scene's hotspot buttons from the scene data.
  show(scene, isTaken) {
    this.layer.innerHTML = '';
    this.hotspots = [];
    this.focusIndex = -1;
    scene.hotspots.forEach((h) => {
      if (isTaken && isTaken(h.id)) return;
      const btn = document.createElement('button');
      btn.className = 'hotspot';
      btn.style.left = h.x + '%';
      btn.style.top = h.y + '%';
      btn.style.width = h.w + '%';
      btn.style.height = h.h + '%';
      btn.setAttribute('aria-label', h.label);
      btn.innerHTML = '<span class="marker"></span><span class="tag">' + h.verb + ' — ' + h.label + '</span>';
      btn.addEventListener('mouseenter', () => this.showLabel(h));
      btn.addEventListener('mouseleave', () => this.label.classList.remove('on'));
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        this.onUse(h);
      });
      btn.addEventListener('focus', () => this.showLabel(h));
      this.layer.appendChild(btn);
      this.hotspots.push({ def: h, el: btn });
    });
  }

  showLabel(h) {
    this.label.textContent = h.verb + ' — ' + h.label;
    this.label.classList.add('on');
  }

  moveLabel(e) {
    const rect = this.stage.getBoundingClientRect();
    this.label.style.left = (e.clientX - rect.left) + 'px';
    this.label.style.top = (e.clientY - rect.top) + 'px';
  }

  // Keyboard: Tab cycles, Enter uses. Returns true when it handled the key.
  handleKey(e) {
    if (e.key !== 'Tab' && e.key !== 'Enter') return false;
    if (this.hotspots.length === 0) return false;
    e.preventDefault();
    if (e.key === 'Tab') {
      const dir = e.shiftKey ? -1 : 1;
      this.focusIndex = (this.focusIndex + dir + this.hotspots.length) % this.hotspots.length;
      this.hotspots.forEach((h, i) => h.el.classList.toggle('kb-focus', i === this.focusIndex));
      const h = this.hotspots[this.focusIndex].def;
      this.showLabel(h);
      this.hotspots[this.focusIndex].el.focus();
      return true;
    }
    if (this.focusIndex >= 0) {
      this.onUse(this.hotspots[this.focusIndex].def);
      return true;
    }
    return false;
  }
}

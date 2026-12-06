// The Clockwork Lighthouse — dialogue box: typewriter text, speaker names,
// click or Space to finish the line, then to close. One file, one job.
'use strict';

export class DialogueBox {
  constructor(boxEl, onClose) {
    this.box = boxEl;
    this.speakerEl = boxEl.querySelector('.speaker');
    this.lineEl = boxEl.querySelector('.line');
    this.continueEl = boxEl.querySelector('.continue');
    this.onClose = onClose || (() => {});
    this.queue = [];
    this.current = null;
    this.timer = null;
    this.typing = false;
    this.box.addEventListener('click', () => this.advance());
  }

  // Show a list of lines in order. Each line is "SPEAKER: text" or "TEXT".
  say(lines) {
    this.queue = lines.slice();
    this.box.classList.remove('hidden');
    this.nextLine();
  }

  nextLine() {
    if (this.queue.length === 0) {
      this.hide();
      this.onClose();
      return;
    }
    const raw = this.queue.shift();
    const cut = raw.indexOf(': ');
    if (cut > 0 && cut < 24) {
      this.speakerEl.textContent = raw.slice(0, cut);
      this.current = raw.slice(cut + 2);
    } else {
      this.speakerEl.textContent = '';
      this.current = raw;
    }
    this.typeLine();
  }

  typeLine() {
    this.typing = true;
    this.continueEl.style.visibility = 'hidden';
    this.lineEl.textContent = '';
    let i = 0;
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      i += 2;
      this.lineEl.textContent = this.current.slice(0, i);
      if (i >= this.current.length) {
        clearInterval(this.timer);
        this.typing = false;
        this.continueEl.style.visibility = 'visible';
      }
    }, 18);
  }

  // Click / Space: finish the line while typing, else move to the next line.
  advance() {
    if (this.box.classList.contains('hidden')) return;
    if (this.typing) {
      clearInterval(this.timer);
      this.typing = false;
      this.lineEl.textContent = this.current;
      this.continueEl.style.visibility = 'visible';
      return;
    }
    this.nextLine();
  }

  hide() {
    clearInterval(this.timer);
    this.typing = false;
    this.box.classList.add('hidden');
  }

  get visible() {
    return !this.box.classList.contains('hidden');
  }
}

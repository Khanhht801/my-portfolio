import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createTechMarquee } from '../scripts/tech-marquee.mjs';

for (const count of [6, 10]) {
  const dom = new JSDOM('<div class="marquee-mask"><div class="marquee-track"></div></div>');
  const { window } = dom;
  const mask = window.document.querySelector('.marquee-mask');
  const track = mask.firstElementChild;
  const size = { viewport: 1440, item: 80.25, gap: 23.5 };
  const frames = [];
  let resized;
  window.requestAnimationFrame = callback => frames.push(callback);
  window.ResizeObserver = class {
    constructor(callback) { resized = callback; }
    observe() {}
  };
  mask.getBoundingClientRect = () => ({ width: size.viewport });
  window.HTMLElement.prototype.getBoundingClientRect = function () {
    const index = [...track.children].indexOf(this);
    return { left: index * (size.item + size.gap), width: size.item };
  };
  track.style.columnGap = `${size.gap}px`;
  for (let index = 0; index < count; index++) {
    const item = window.document.createElement('div');
    item.textContent = `Technology ${index}`;
    track.appendChild(item);
  }
  const flush = () => { while (frames.length) frames.shift()(); };
  const assertCoverage = () => {
    const cycle = count * (size.item + size.gap);
    assert.equal(track.dataset.marqueeReady, 'true');
    assert.equal(Number.parseFloat(track.style.getPropertyValue('--marquee-translate')), -cycle);
    // Both directions visit these same phases, including the loop endpoints.
    for (let phase = 0; phase <= 100; phase++) {
      const translation = -cycle * phase / 100;
      const visible = [...track.children].map((_, index) => ({
        left: index * (size.item + size.gap) + translation,
        right: index * (size.item + size.gap) + translation + size.item,
      })).filter(item => item.right >= 0 && item.left <= size.viewport);
      assert(visible.length > 0);
      assert(visible[0].left <= size.gap + 0.001, 'No empty leading region');
      assert(visible.at(-1).right >= size.viewport - size.gap - 0.001, 'No empty trailing region');
      for (let index = 1; index < visible.length; index++) {
        assert(visible[index].left - visible[index - 1].right <= size.gap + 0.001);
      }
    }
    const clones = [...track.querySelectorAll('[data-marquee-clone]')];
    assert(clones.every(item => item.getAttribute('aria-hidden') === 'true'));
    assert.equal(track.children.length % count, 0, 'Clone complete sequences');
  };

  const controller = createTechMarquee(track);
  assertCoverage();
  const firstClone = track.children[count];
  resized();
  flush();
  assert.equal(track.children[count], firstClone, 'Observer notifications must not restart unchanged loops');

  // Reproduce shrinking icons through CSS without resizing the browser window.
  size.item = 64;
  resized();
  flush();
  assertCoverage();

  // A larger viewport needs more copies, not a blank tail.
  size.viewport = 2560;
  size.gap = 16;
  track.style.columnGap = '16px';
  resized();
  flush();
  assertCoverage();

  size.viewport = 375;
  controller.refresh();
  flush();
  assertCoverage();
  dom.window.close();
}
console.log('Tech marquee coverage, fractional spacing and CSS/viewport resize checks passed.');

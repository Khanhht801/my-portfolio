import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { initPageMotion } from '../src/motion/page.mjs';

const dom = new JSDOM(`<main>
  <section id="about"><ul><li>1</li><li>2</li><li>3</li></ul></section>
  <section id="contact"><div class="absolute rounded-full"></div><div class="contact-meta"></div></section>
</main>`, { pretendToBeVisual: true });
const { window } = dom;
globalThis.window = window; globalThis.document = window.document;
Object.defineProperty(window.document, 'hidden', { get: () => false });
const observers = [];
globalThis.IntersectionObserver = window.IntersectionObserver = class {
  constructor(callback, options) { this.callback = callback; this.options = options; observers.push(this); }
  observe() {} disconnect() { this.disconnected = true; }
};
window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
const animations = [];
window.Element.prototype.animate = function (frames, options) {
  const animation = { element: this, frames, options, state: 'running', play() { this.state = 'running'; }, pause() { this.state = 'paused'; }, cancel() { this.state = 'cancelled'; }, addEventListener() {} };
  animations.push(animation);
  return animation;
};
const config = [
  { section: '#about', reveal: [{ items: 'li', preset: 'fadeUp' }] },
  { section: '#contact', reveal: [{ items: '.contact-meta', preset: 'card3D' }], ambient: [{ selector: ':scope > .absolute', cls: 'fx-orb' }] },
  { section: '#about', reveal: [{ items: 'li', preset: 'slideIn', direction: 'alternate' }, { items: 'li', preset: 'scaleIn' }] },
  { section: '#missing', reveal: [{ items: 'li', preset: 'fadeUp' }] },
];
const dispose = initPageMotion(document, config);
assert.equal(animations.length, 10, 'Each configured target gets one prepared entrance; missing sections are skipped');
assert.ok(animations.every(a => a.state === 'paused'), 'Entrances wait for the viewport');
assert.ok(document.querySelector('.absolute').classList.contains('fx-orb'), 'Ambient class is applied');
assert.equal(animations[2].options.delay, 280, 'Stagger caps and increases by index');
observers.filter(o => o.options.threshold === .12)[0].callback([{ target: document.querySelector('li'), isIntersecting: true }]);
assert.equal(animations[0].state, 'running');
assert.match(animations[4].frames[0].transform, /-28px/, 'Alternate slide starts from the left first');
assert.match(animations[5].frames[0].transform, /28px/);
assert.ok(!/-28px/.test(animations[5].frames[0].transform), 'Then from the right');
assert.ok(animations.slice(4).every(a => a.options.duration <= 700), 'Small entrances stay short');
dispose();
assert.ok(!document.querySelector('.absolute').classList.contains('fx-orb'), 'Dispose removes ambient classes');
assert.ok(observers.every(o => o.disconnected));
dom.window.close();
console.log('Shared page motion reveals, ambient classes and cleanup checks passed.');

import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { initInteractiveMotion } from '../src/motion/interactive.mjs';

const dom = new JSDOM(`
  <header><a class="site-header__cta" href="#contact">Contact</a></header>
  <main>
    <section id="hero"><div class="hero-portrait-stage"></div><a class="btn-shimmer" href="#work">Work</a></section>
    <section id="work"><ul><li class="project-tile"><span>Card 1</span></li></ul></section>
    <section id="experience">
      <ol>
        <li class="journey-item"><article class="journey-card">One</article></li>
        <li class="journey-item"><article class="journey-card">Two</article></li>
      </ol>
    </section>
    <section id="contact"><a class="contact-email">Mail</a><a class="contact-social">GitHub</a></section>
  </main>
`, { pretendToBeVisual: true });

const { window } = dom;
globalThis.window = window;
globalThis.document = window.document;

let reduceMotion = false;
window.matchMedia = (query) => ({
  matches: query.includes('prefers-reduced-motion') ? reduceMotion : query.includes('pointer: fine'),
  addEventListener() {},
  removeEventListener() {},
});

let rafQueue = [];
globalThis.requestAnimationFrame = window.requestAnimationFrame = (cb) => {
  rafQueue.push(cb);
  return rafQueue.length;
};
globalThis.cancelAnimationFrame = window.cancelAnimationFrame = () => {
  rafQueue = [];
};

const observers = [];
globalThis.IntersectionObserver = window.IntersectionObserver = class {
  constructor(callback) { this.callback = callback; observers.push(this); }
  observe() {}
  disconnect() { this.disconnected = true; }
};

const hero = document.querySelector('#hero');
const stage = document.querySelector('.hero-portrait-stage');
const tile = document.querySelector('.project-tile');
const cta = document.querySelector('.site-header__cta');
const items = [...document.querySelectorAll('.journey-item')];

hero.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1000, height: 600 });
tile.getBoundingClientRect = () => ({ left: 100, top: 100, width: 300, height: 400 });
cta.getBoundingClientRect = () => ({ left: 0, top: 0, width: 120, height: 44 });

const dispose = initInteractiveMotion(document);

// 1. Experience milestone active state
assert.ok(items[0].classList.contains('is-active-milestone'), 'First milestone starts active');
observers[0].callback([{ target: items[1], isIntersecting: true, intersectionRatio: 0.7 }]);
assert.ok(items[1].classList.contains('is-active-milestone'), 'Most visible milestone becomes active');
assert.ok(!items[0].classList.contains('is-active-milestone'));

// 2. Hero parallax updates CSS variables on pointermove
const pointerEvent = (type, clientX, clientY) => {
  const event = new window.Event(type, { bubbles: true });
  event.clientX = clientX;
  event.clientY = clientY;
  return event;
};
hero.dispatchEvent(pointerEvent('pointermove', 900, 100));
assert.ok(rafQueue.length > 0, 'Parallax schedules animation frame');
rafQueue.shift()();
assert.ok(stage.style.getPropertyValue('--px').endsWith('px'), 'Hero parallax sets --px');
assert.ok(stage.style.getPropertyValue('--py').endsWith('px'), 'Hero parallax sets --py');

// 3. Delegated card spotlight
tile.querySelector('span').dispatchEvent(pointerEvent('pointermove', 220, 250));
assert.ok(tile.classList.contains('fx-spotlight'));
assert.equal(tile.style.getPropertyValue('--mx'), '120.0px');
assert.equal(tile.style.getPropertyValue('--my'), '150.0px');
assert.equal(tile.style.getPropertyValue('--spot-opacity'), '1');
document.querySelector('#work').dispatchEvent(pointerEvent('pointerleave', 0, 0));
assert.equal(tile.style.getPropertyValue('--spot-opacity'), '0');

// 4. Magnetic CTA hover + leave reset
cta.dispatchEvent(pointerEvent('pointermove', 90, 22));
assert.match(cta.style.transform, /^translate3d\(/);
cta.dispatchEvent(pointerEvent('pointerleave', 0, 0));
assert.equal(cta.style.transform, '');

// 5. Cleanup restores DOM cleanly
dispose();
assert.ok(observers[0].disconnected);
assert.ok(!items[1].classList.contains('is-active-milestone'));
assert.equal(stage.style.getPropertyValue('--px'), '');
assert.ok(!tile.classList.contains('fx-spotlight'));

// 6. Reduced motion disables pointer FX
reduceMotion = true;
const disposeReduced = initInteractiveMotion(document);
tile.querySelector('span').dispatchEvent(pointerEvent('pointermove', 220, 250));
assert.ok(!tile.classList.contains('fx-spotlight'), 'Spotlight stays off under reduced motion');
cta.dispatchEvent(pointerEvent('pointermove', 90, 22));
assert.equal(cta.style.transform, '', 'Magnetic pull stays off under reduced motion');
disposeReduced();

dom.window.close();
console.log('Interactive parallax, card spotlight, magnetic CTA and milestone checks passed.');

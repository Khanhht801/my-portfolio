import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { initWorkProcessMotion } from '../src/sections/work-process-motion.mjs';

function setup({ reduced = false, apis = true } = {}) {
  const dom = new JSDOM(`<section>
    <div class="work-process__stage"><svg class="work-process__route"><path class="work-process__route-track"/><path class="work-process__route-draw"/></svg><span class="work-process__plane"></span>
    <ol>${Array.from({ length: 5 }, (_, i) => `<li id="s${i}" class="work-process__step" tabindex="-1"><article class="work-process__surface"><span class="work-process__sweep"></span><span class="work-process__number"></span><div class="work-process__copy"><h3>Step ${i + 1}</h3><p>Description</p><p>Output</p></div><div class="work-process__art"></div></article></li>`).join('')}</ol></div></section>`, { pretendToBeVisual: true });
  const { window } = dom;
  globalThis.window = window;
  globalThis.document = window.document;
  let top = 200;
  let hidden = false;
  Object.defineProperty(window.document, 'hidden', { get: () => hidden });
  Object.defineProperty(window, 'innerHeight', { value: 800 });
  const observers = [];
  class Observer {
    constructor(callback, options) { this.callback = callback; this.options = options; this.targets = []; observers.push(this); }
    observe(target) { this.targets.push(target); }
    disconnect() { this.disconnected = true; }
  }
  if (apis) window.IntersectionObserver = globalThis.IntersectionObserver = Observer;
  else { delete window.IntersectionObserver; delete globalThis.IntersectionObserver; }
  const listeners = new Set();
  const preference = { matches: reduced, addEventListener: (_, listener) => listeners.add(listener), removeEventListener: (_, listener) => listeners.delete(listener) };
  window.matchMedia = query => query.includes('reduced-motion') ? preference : { matches: false };
  const frames = new Map();
  let nextFrame = 0;
  globalThis.requestAnimationFrame = callback => { frames.set(++nextFrame, callback); return nextFrame; };
  globalThis.cancelAnimationFrame = id => frames.delete(id);
  const animations = [];
  if (apis) window.Element.prototype.animate = function (keyframes, options) {
    const events = {};
    const animation = { element: this, keyframes, options, state: 'running', play() { this.state = 'running'; }, pause() { this.state = 'paused'; }, cancel() { this.state = 'cancelled'; events.cancel?.(); }, addEventListener: (name, listener) => { events[name] = listener; } };
    animations.push(animation);
    return animation;
  };
  const section = window.document.querySelector('section');
  const stage = section.querySelector('.work-process__stage');
  const cards = [...section.querySelectorAll('.work-process__step')];
  Object.defineProperties(stage, { clientWidth: { value: 1000 }, offsetHeight: { value: 2200 } });
  stage.getBoundingClientRect = () => ({ top });
  cards.forEach((card, index) => Object.defineProperties(card, { offsetTop: { value: index * 450 }, offsetHeight: { value: 300 } }));
  const route = section.querySelector('.work-process__route-draw');
  route.getTotalLength = () => 2000;
  route.getPointAtLength = distance => ({ x: 33, y: 150 + distance });
  const cleanup = initWorkProcessMotion(section);
  const flush = () => { const queued = [...frames.values()]; frames.clear(); queued.forEach(callback => callback()); };
  const enter = () => { observers.find(o => o.options.rootMargin === '180px 0px')?.callback([{ isIntersecting: true }]); flush(); };
  const scroll = value => { top = value; window.dispatchEvent(new window.Event('scroll')); flush(); };
  return { dom, window, section, stage, cards, route, observers, animations, frames, listeners, preference, cleanup, flush, enter, scroll, visibility(value) { hidden = value; window.document.dispatchEvent(new window.Event('visibilitychange')); } };
}

{
  const env = setup();
  const { section, cards, animations, observers } = env;
  assert.ok(animations.length > 5);
  assert.ok(animations.every(animation => animation.state === 'paused'), 'Unseen content has prepared entrances');
  assert.equal(section.dataset.motionActive, 'false', 'Legacy CSS loops start paused outside the viewport');
  env.enter();
  assert.equal(section.dataset.motionActive, 'true', 'Entering the viewport resumes CSS loops');
  for (let i = 0; i < 20; i++) env.window.dispatchEvent(new env.window.Event('scroll'));
  assert.equal(env.frames.size, 1, 'Scroll bursts coalesce into a single scheduled frame');
  env.flush();
  const observer = observers.find(o => o.options.threshold === .12);
  observer.callback([{ target: cards[0], isIntersecting: true }]);
  const entrance = animations.find(animation => animation.element === cards[0].querySelector('article'));
  assert.equal(entrance.state, 'running');
  const count = animations.length;
  observer.callback([{ target: cards[0], isIntersecting: false }, { target: cards[0], isIntersecting: true }]);
  assert.equal(animations.length, count, 'Re-entering a card does not replay the entrance or sweep');
  env.scroll(-650);
  assert.ok(cards[2].classList.contains('is-active'), 'The nearest step remains highlighted');
  const offset = Number(env.route.style.strokeDashoffset);
  assert.ok(offset > 0 && offset < 2000);
  assert.match(section.querySelector('.work-process__plane').style.transform, /translate3d/);
  env.scroll(-5000);
  assert.equal(env.route.style.strokeDashoffset, '0', 'Path progress clamps at the end');
  env.scroll(5000);
  assert.equal(env.route.style.strokeDashoffset, '2000', 'Path progress clamps at the start');
  cards[1].dispatchEvent(new env.window.FocusEvent('focusin', { bubbles: true }));
  assert.ok(animations.filter(animation => cards[1].contains(animation.element)).every(animation => animation.state === 'cancelled'), 'Anchor focus reveals all child content immediately');
  env.visibility(true);
  assert.equal(section.dataset.motionActive, 'false', 'Hiding the tab pauses legacy CSS loops too');
  assert.equal(entrance.state, 'paused');
  assert.ok(!section.classList.contains('is-in-view'));
  env.visibility(false);
  assert.equal(entrance.state, 'running');
  cards[0].dispatchEvent(new env.window.FocusEvent('focusin', { bubbles: true }));
  assert.equal(entrance.state, 'cancelled', 'Focus also cancels an entrance that is already running');
  env.preference.matches = true;
  env.listeners.forEach(listener => listener());
  env.flush();
  assert.ok(animations.every(animation => animation.state === 'cancelled'), 'Live reduced-motion changes cancel prepared and running effects');
  assert.equal(cards[0].style.getPropertyValue('--card-y'), '');
  env.cleanup();
  assert.equal(section.hasAttribute('data-motion-active'), false, 'Unmount restores the original activity attribute');
  assert.equal(env.frames.size, 0);
  assert.equal(env.listeners.size, 0);
  assert.ok(observers.every(observer => observer.disconnected));
  env.window.dispatchEvent(new env.window.Event('scroll'));
  assert.equal(env.frames.size, 0, 'No scroll callbacks survive unmount');
  env.dom.window.close();
}
{
  const env = setup();
  env.enter();
  const observer = env.observers.find(o => o.options.rootMargin === '180px 0px');
  observer.callback([{ isIntersecting: false }]);
  env.window.dispatchEvent(new env.window.Event('scroll'));
  assert.equal(env.frames.size, 0, 'Offscreen sections do not schedule scroll work');
  assert.ok(!env.section.classList.contains('is-in-view'));
  env.cleanup(); env.dom.window.close();
}
{
  const env = setup({ reduced: true });
  assert.equal(env.animations.length, 0, 'Reduced motion at load never hides content');
  env.enter(); env.scroll(-650);
  assert.ok(env.cards[2].classList.contains('is-active'));
  assert.equal(env.cards[0].style.getPropertyValue('--image-y'), '');
  assert.equal(env.route.style.strokeDashoffset, '0');
  env.cleanup(); env.dom.window.close();
}
{
  const env = setup({ apis: false });
  env.flush(); env.scroll(-650);
  assert.equal(env.animations.length, 0);
  assert.ok(env.cards[2].classList.contains('is-active'), 'Fallback retains active-step feedback without animation APIs');
  env.cleanup(); env.dom.window.close();
}
console.log('Work Process entrances, scroll path, progress, focus, visibility, reduced-motion and cleanup checks passed.');

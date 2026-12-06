import { sweep as sweepPreset } from './presets.mjs';

// Prepares paused entrances for each item and plays them once when it first
// scrolls into view. `build(item, index)` returns [{ element, frames, options }].
// `sweep(item)` optionally returns an element for a one-off light sweep.
// Reduced motion / missing APIs leave everything visible. Keyboard focus
// never waits for an entrance.
export function revealOnView(motion, items, { build, sweep, threshold = .12, rootMargin = '0px 0px -4% 0px' }) {
  const { section } = motion;
  const revealed = new Set();
  const pending = new Map();

  function reveal(item) {
    if (revealed.has(item)) return;
    revealed.add(item);
    const prepared = pending.get(item);
    if (!prepared) return;
    pending.delete(item);
    prepared.forEach(animation => { motion.release(animation); animation.play(); });
    const sweepElement = sweep?.(item);
    if (sweepElement) {
      const { frames, options } = sweepPreset();
      motion.animate(sweepElement, frames, options);
    }
  }

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, { threshold, rootMargin }) : null;

  if (observer && !motion.preference.matches && typeof items[0].animate === 'function') {
    items.forEach((item, index) => {
      pending.set(item, build(item, index).map(({ element, frames, options }) => motion.animate(element, frames, options, { hold: true })));
      observer.observe(item);
    });
  } else {
    items.forEach(item => observer?.observe(item));
  }

  function focus(event) {
    const item = event.target.closest && items.find(candidate => candidate.contains(event.target));
    if (!item) return;
    motion.cancelWithin(item);
    pending.delete(item); revealed.add(item);
  }
  section.addEventListener('focusin', focus);
  motion.onReduceMotion(() => pending.clear());
  motion.onDispose(() => {
    observer?.disconnect();
    pending.clear();
    section.removeEventListener('focusin', focus);
  });
}

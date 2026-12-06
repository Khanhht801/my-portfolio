import { createSectionMotion } from './core.mjs';
import { revealOnView } from './reveal.mjs';
import { card3D, fadeUp } from './presets.mjs';

// Declarative motion for the sections that use the shared util. Targets are
// chosen so they never overlap the legacy `.animate-booted` / marquee entrances
// in script.js. Work Process has its own richer setup (see work-process-motion).
// - reveal: [{ items, preset }] one-shot entrances when first scrolled into view
// - ambient: selectors of decorative elements that get a looping `.fx-*` drift
export const sectionMotions = [
  { section: '#about', reveal: [{ items: '.about-values li', preset: 'fadeUp' }] },
  { section: '#experience', reveal: [{ items: '.journey-card', preset: 'card3D' }] },
  {
    section: '#capabilities',
    reveal: [{ items: '.tech-row-heading', preset: 'fadeUp' }],
    ambient: [{ selector: ':scope > .absolute.rounded-full', cls: 'fx-orb' }],
  },
  {
    section: '#testimonials',
    ambient: [{ selector: '.testimonials-section__orb', cls: 'fx-orb' }],
  },
  {
    section: '#contact',
    reveal: [{ items: '.contact-meta', preset: 'fadeUp' }],
    ambient: [{ selector: ':scope > .absolute.rounded-full', cls: 'fx-orb' }],
  },
];

const presets = {
  fadeUp: (item, index) => ({ element: item, ...fadeUp(Math.min(index, 3)) }),
  card3D: (item, index, motion) => ({ element: item, ...card3D(index % 2 ? 1 : -1, motion.narrow.matches) }),
};

export function initPageMotion(root = document, config = sectionMotions) {
  const disposers = [];
  config.forEach(({ section: selector, reveal = [], ambient = [] }) => {
    const section = root.querySelector(selector);
    if (!section) return;
    const motion = createSectionMotion(section);
    const added = [];
    ambient.forEach(({ selector: target, cls }) => section.querySelectorAll(target).forEach((element, index) => {
      element.classList.add(cls); added.push([element, cls]);
      if (index) element.style.animationDelay = `${-index * 4}s`;
    }));
    reveal.forEach(({ items, preset }) => {
      const elements = [...section.querySelectorAll(items)];
      if (!elements.length) return;
      revealOnView(motion, elements, { build: (item, index) => [presets[preset](item, index, motion)] });
    });
    disposers.push(() => {
      motion.dispose();
      added.forEach(([element, cls]) => { element.classList.remove(cls); element.style.removeProperty('animation-delay'); });
    });
  });
  return () => disposers.forEach(dispose => dispose());
}

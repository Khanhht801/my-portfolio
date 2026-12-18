import { createSectionMotion } from './core.mjs';
import { revealOnView } from './reveal.mjs';
import { card3D, fadeUp, scaleIn, slideIn } from './presets.mjs';
import { initInteractiveMotion } from './interactive.mjs';

// Declarative motion for the sections that use the shared util. Targets are
// chosen so they never overlap the legacy `.animate-booted` / marquee entrances
// in script.js. Work Process has its own richer setup (see work-process-motion).
// - reveal: [{ items, preset }] one-shot entrances when first scrolled into view
// - ambient: selectors of decorative elements that get a looping `.fx-*` drift
export const sectionMotions = [
  {
    section: '#hero',
    reveal: [{ items: '.hero-skill-strip__inner span', preset: 'fadeUp' }],
  },
  {
    section: '#work',
    reveal: [{ items: '.project-gallery__progress', preset: 'fadeUp' }],
  },
  {
    section: '#about',
    reveal: [
      { items: '.about-heading > :not(.animate-booted)', preset: 'fadeUp' },
      { items: '.about-values li', preset: 'scaleIn' },
    ],
  },
  {
    section: '#experience',
    reveal: [
      { items: '.journey-item__date', preset: 'slideIn', direction: -1 },
      { items: '.journey-card', preset: 'card3D' },
      { items: '.journey-card__tags li', preset: 'scaleIn' },
    ],
  },
  {
    section: '#capabilities',
    reveal: [
      { items: '.tech-section-kicker', preset: 'slideIn', direction: -1 },
      { items: '.tech-section-heading > p', preset: 'fadeUp' },
      { items: '.tech-row-heading', preset: 'slideIn', direction: 'alternate' },
    ],
    ambient: [{ selector: ':scope > .absolute.rounded-full', cls: 'fx-orb' }],
  },
  {
    section: '#testimonials',
    reveal: [{ items: '.testimonials-heading__kicker', preset: 'fadeUp' }],
    ambient: [{ selector: '.testimonials-section__orb', cls: 'fx-orb' }],
  },
  {
    section: '#contact',
    ambient: [{ selector: ':scope > .absolute.rounded-full', cls: 'fx-orb' }],
  },
  {
    section: '[data-section="08-footer"] > footer',
    reveal: [{ items: ':scope > .z-10 > div', preset: 'fadeUp' }],
  },
];

const side = (direction, index) => (direction === 'alternate' ? (index % 2 ? 1 : -1) : direction ?? -1);
const presets = {
  fadeUp: (item, index) => ({ element: item, ...fadeUp(Math.min(index, 3)) }),
  scaleIn: (item, index) => ({ element: item, ...scaleIn(Math.min(index, 3)) }),
  slideIn: (item, index, motion, direction) => ({ element: item, ...slideIn(side(direction, index)) }),
  card3D: (item, index, motion) => ({ element: item, ...card3D(index % 2 ? 1 : -1, motion.narrow.matches) }),
};

export function initPageMotion(root = document, config = sectionMotions) {
  const disposers = [];
  if (config === sectionMotions) disposers.push(initInteractiveMotion(root));
  config.forEach(({ section: selector, reveal = [], ambient = [] }) => {
    const section = root.querySelector(selector);
    if (!section) return;
    const motion = createSectionMotion(section);
    const added = [];
    ambient.forEach(({ selector: target, cls }) => section.querySelectorAll(target).forEach((element, index) => {
      element.classList.add(cls); added.push([element, cls]);
      if (index) element.style.animationDelay = `${-index * 4}s`;
    }));
    reveal.forEach(({ items, preset, direction }) => {
      const elements = [...section.querySelectorAll(items)];
      if (!elements.length) return;
      revealOnView(motion, elements, { build: (item, index) => [presets[preset](item, index, motion, direction)] });
    });
    disposers.push(() => {
      motion.dispose();
      added.forEach(([element, cls]) => { element.classList.remove(cls); element.style.removeProperty('animation-delay'); });
    });
  });
  return () => disposers.forEach(dispose => dispose());
}

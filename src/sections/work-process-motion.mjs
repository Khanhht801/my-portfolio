import { clamp, createSectionMotion, createScrollLoop } from '../motion/core.mjs';
import { revealOnView } from '../motion/reveal.mjs';
import { card3D, fadeUp, popIn } from '../motion/presets.mjs';

// Section-specific part only: route drawing, plane and active step.
// Lifecycle, entrances and scheduling come from ../motion.
export function initWorkProcessMotion(section) {
  if (!section) return () => {};
  const stage = section.querySelector('.work-process__stage');
  const cards = [...section.querySelectorAll('.work-process__step')];
  const track = section.querySelector('.work-process__route-track');
  const route = section.querySelector('.work-process__route-draw');
  const plane = section.querySelector('.work-process__plane');
  const svg = section.querySelector('.work-process__route');
  if (!stage || !route || !cards.length) return () => {};

  const motion = createSectionMotion(section);
  const { preference, narrow } = motion;
  let centers = [];
  let heights = [];
  let length = 0;
  let active = -1;
  let needsMeasure = true;

  function measure() {
    needsMeasure = false;
    const width = stage.clientWidth;
    const height = stage.offsetHeight;
    heights = cards.map(card => card.offsetHeight);
    centers = cards.map((card, index) => card.offsetTop + heights[index] / 2);
    const x = narrow.matches ? 14.5 : 33;
    const points = centers.map(y => ({ x, y }));
    const d = points.reduce((path, point, index) => {
      if (!index) return `M${point.x},${point.y}`;
      const previous = points[index - 1];
      const gap = point.y - previous.y;
      const bend = (index % 2 ? 1 : -1) * (narrow.matches ? 11 : 23);
      return `${path} C${point.x + bend},${previous.y + gap * .35} ${point.x + bend},${previous.y + gap * .65} ${point.x},${point.y}`;
    }, '');
    svg.setAttribute('viewBox', `0 0 ${Math.max(1, width)} ${Math.max(1, height)}`);
    track.setAttribute('d', d);
    route.setAttribute('d', d);
    length = typeof route.getTotalLength === 'function' ? route.getTotalLength() : 0;
    if (length) route.style.strokeDasharray = `${length}`;
  }

  function update() {
    if (needsMeasure) measure();
    const rect = stage.getBoundingClientRect();
    const viewport = window.innerHeight;
    const cursor = viewport * .55 - rect.top;
    const first = centers[0];
    const last = centers[centers.length - 1];
    const progress = clamp((cursor - first) / Math.max(1, last - first));
    let closest = 0;
    centers.forEach((center, index) => {
      if (Math.abs(center - cursor) < Math.abs(centers[closest] - cursor)) closest = index;
    });
    if (closest !== active) {
      active = closest;
      cards.forEach((card, index) => card.classList.toggle('is-active', index === active));
    }
    route.style.strokeDashoffset = preference.matches ? '0' : `${length * (1 - progress)}`;
    if (preference.matches) return;

    // Touch scrolling needs no additional card parallax. On desktop only write
    // to cards near the viewport, using geometry cached during measurement.
    if (!narrow.matches) cards.forEach((card, index) => {
      const center = centers[index] + rect.top;
      if (center + heights[index] / 2 < -100 || center - heights[index] / 2 > viewport + 100) return;
      const relative = clamp((centers[index] + rect.top - viewport * .5) / viewport, -1, 1);
      card.style.setProperty('--card-y', `${relative * 8}px`);
      card.style.setProperty('--card-tilt', `${relative * -1}deg`);
      card.style.setProperty('--image-y', `${relative * -16}px`);
    });
    if (length && typeof route.getPointAtLength === 'function') {
      const distance = length * progress;
      const point = route.getPointAtLength(distance);
      const ahead = route.getPointAtLength(Math.min(length, distance + 3));
      const behind = route.getPointAtLength(Math.max(0, distance - 3));
      const angle = Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180 / Math.PI + 45;
      plane.style.transform = `translate3d(${point.x}px,${point.y}px,0) translate(-50%,-50%) rotate(${angle}deg)`;
      plane.style.opacity = '1';
    }
  }

  const loop = createScrollLoop(motion, update);

  revealOnView(motion, cards, {
    sweep: card => card.querySelector('.work-process__sweep'),
    build(card, index) {
      const direction = index % 2 ? 1 : -1;
      const entrance = card3D(direction, narrow.matches);
      const children = [card.querySelector('.work-process__number'), ...card.querySelectorAll('.work-process__copy > *'), card.querySelector('.work-process__art')];
      return [
        { element: card.querySelector('.work-process__surface'), ...entrance },
        ...children.map((element, order) => ({
          element, ...(element.classList.contains('work-process__art') ? popIn(direction, order) : fadeUp(order)),
        })),
      ];
    },
  });

  const resetParallax = () => {
    cards.forEach(card => {
      card.style.removeProperty('--card-y'); card.style.removeProperty('--card-tilt'); card.style.removeProperty('--image-y');
    });
  };
  motion.onReduceMotion(resetParallax);

  const resize = () => {
    if (narrow.matches) resetParallax();
    needsMeasure = true;
    loop.schedule();
  };
  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(stage);
  window.addEventListener('resize', resize);
  motion.onDispose(() => {
    resetParallax();
    resizeObserver?.disconnect();
    window.removeEventListener('resize', resize);
  });
  document.fonts?.ready.then(() => { if (!motion.disposed) resize(); });
  loop.schedule();

  return motion.dispose;
}

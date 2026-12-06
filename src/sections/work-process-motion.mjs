const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// One scheduled frame per scroll event; layout is measured only on resize.
// Native scrolling, anchor navigation and readable static HTML remain the fallback.
export function initWorkProcessMotion(section) {
  if (!section) return () => {};
  const stage = section.querySelector('.work-process__stage');
  const cards = [...section.querySelectorAll('.work-process__step')];
  const links = [...section.querySelectorAll('[data-process-link]')];
  const track = section.querySelector('.work-process__route-track');
  const route = section.querySelector('.work-process__route-draw');
  const plane = section.querySelector('.work-process__plane');
  const svg = section.querySelector('.work-process__route');
  if (!stage || !route || !cards.length) return () => {};

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = window.matchMedia('(max-width: 767px)');
  const animations = new Set();
  const animationTargets = new WeakMap();
  const revealed = new Set();
  const pending = new Map();
  let frame = 0;
  let inView = !('IntersectionObserver' in window);
  let disposed = false;
  let centers = [];
  let length = 0;
  let active = -1;
  let needsMeasure = true;

  function measure() {
    needsMeasure = false;
    const width = stage.clientWidth;
    const height = stage.offsetHeight;
    centers = cards.map(card => card.offsetTop + card.offsetHeight / 2);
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
    frame = 0;
    if (disposed || !inView || document.hidden) return;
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
      links.forEach((link, index) => {
        if (index === active) link.setAttribute('aria-current', 'step');
        else link.removeAttribute('aria-current');
        link.classList.toggle('is-complete', index < active);
      });
    }
    section.style.setProperty('--journey-progress', progress);
    route.style.strokeDashoffset = preference.matches ? '0' : `${length * (1 - progress)}`;
    if (preference.matches) return;

    const strength = narrow.matches ? .45 : 1;
    cards.forEach((card, index) => {
      const relative = clamp((centers[index] + rect.top - viewport * .5) / viewport, -1, 1);
      card.style.setProperty('--card-y', `${relative * 13 * strength}px`);
      card.style.setProperty('--card-tilt', `${relative * -2 * strength}deg`);
      card.style.setProperty('--image-y', `${relative * -30 * strength}px`);
    });
    section.style.setProperty('--ambient-y', `${(progress - .5) * -100 * strength}px`);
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

  function schedule() {
    if (!disposed && inView && !document.hidden && !frame) frame = requestAnimationFrame(update);
  }

  function animate(element, frames, options) {
    const animation = element.animate(frames, options);
    animationTargets.set(animation, element);
    animations.add(animation);
    animation.addEventListener('finish', () => animations.delete(animation), { once: true });
    animation.addEventListener('cancel', () => animations.delete(animation), { once: true });
    return animation;
  }

  function reveal(card) {
    if (revealed.has(card)) return;
    revealed.add(card);
    const prepared = pending.get(card);
    if (!prepared) return;
    pending.delete(card);
    prepared.forEach(animation => animation.play());
    const sweep = card.querySelector('.work-process__sweep');
    animate(sweep, [{ transform: 'translateX(-160%) skewX(-24deg)', opacity: 0 }, { opacity: .65, offset: .35 }, { transform: 'translateX(220%) skewX(-24deg)', opacity: 0 }], { duration: 1150, delay: 200, easing: 'ease-in-out' });
  }

  const cardObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
      if (entry.isIntersecting) reveal(entry.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -4% 0px' }) : null;

  // Without both APIs, leave all content visible and retain progress navigation.
  if (cardObserver && !preference.matches && typeof cards[0].animate === 'function') {
    cards.forEach((card, index) => {
      const direction = index % 2 ? 1 : -1;
      const mobile = narrow.matches;
      const sequence = [];
      const entrance = animate(card.querySelector('.work-process__surface'), [
        { opacity: 0, transform: `translate3d(${direction * (mobile ? 18 : 65)}px,45px,-65px) rotateX(8deg) rotateY(${direction * 7}deg) rotateZ(${direction * 2}deg) scale(.94)`, filter: 'blur(5px)' },
        { opacity: 1, transform: 'translate3d(0,-4px,0) rotateX(-1deg) rotateY(0deg) rotateZ(0deg) scale(1.007)', filter: 'blur(0px)', offset: .8 },
        { opacity: 1, transform: 'none', filter: 'blur(0px)' },
      ], { duration: 1050, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' });
      entrance.pause();
      sequence.push(entrance);
      const children = [card.querySelector('.work-process__number'), ...card.querySelectorAll('.work-process__copy > *'), card.querySelector('.work-process__art')];
      children.forEach((element, order) => {
        const art = element.classList.contains('work-process__art');
        const animation = animate(element, art ? [
          { opacity: 0, transform: `translate3d(${direction * -20}px,25px,-30px) rotate(-9deg) scale(.8)` },
          { opacity: 1, transform: 'translate3d(0,-8px,20px) rotate(3deg) scale(1.06)', offset: .7 },
          { opacity: 1, transform: 'none' },
        ] : [{ opacity: 0, transform: 'translateY(14px)', filter: 'blur(2px)' }, { opacity: 1, transform: 'none', filter: 'blur(0px)' }], {
          duration: art ? 1100 : 620, delay: 100 + order * 90, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards',
        });
        animation.pause();
        sequence.push(animation);
      });
      pending.set(card, sequence);
      cardObserver.observe(card);
    });
  } else {
    cards.forEach(card => cardObserver?.observe(card));
  }

  const sectionObserver = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    visibility();
  }, { rootMargin: '180px 0px' }) : null;
  sectionObserver?.observe(section);

  function resize() { needsMeasure = true; schedule(); }
  function visibility() {
    const running = inView && !document.hidden;
    section.classList.toggle('is-in-view', running);
    if (!running && frame) { cancelAnimationFrame(frame); frame = 0; }
    // Pause entrances too, not just the CSS ambient motion.
    animations.forEach(animation => {
      if ([...pending.values()].some(sequence => sequence.includes(animation))) return;
      if (running) animation.play(); else animation.pause();
    });
    schedule();
  }
  function reduceMotion() {
    if (preference.matches) {
      animations.forEach(animation => animation.cancel());
      animations.clear(); pending.clear();
      cards.forEach(card => {
        card.style.removeProperty('--card-y'); card.style.removeProperty('--card-tilt'); card.style.removeProperty('--image-y');
      });
      section.style.removeProperty('--ambient-y');
    }
    schedule();
  }
  function focus(event) {
    const card = event.target.closest('.work-process__step');
    if (!card) return;
    // Never make keyboard users wait for a prepared entrance.
    animations.forEach(animation => {
      if (card.contains(animationTargets.get(animation))) animation.cancel();
    });
    pending.delete(card); revealed.add(card);
  }
  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
  resizeObserver?.observe(stage);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', visibility);
  section.addEventListener('focusin', focus);
  preference.addEventListener('change', reduceMotion);
  document.fonts?.ready.then(() => { if (!disposed) resize(); });
  schedule();

  return () => {
    disposed = true;
    if (frame) cancelAnimationFrame(frame);
    sectionObserver?.disconnect(); cardObserver?.disconnect(); resizeObserver?.disconnect();
    animations.forEach(animation => animation.cancel()); animations.clear(); pending.clear();
    window.removeEventListener('scroll', schedule); window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', visibility); section.removeEventListener('focusin', focus);
    preference.removeEventListener('change', reduceMotion);
    section.classList.remove('is-in-view');
  };
}

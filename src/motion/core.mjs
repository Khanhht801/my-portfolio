export const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

// Shared lifecycle for a section's motion: viewport activity, tab visibility,
// reduced-motion preference and tracking of Web Animations so they can be
// paused, cancelled and disposed together. Content stays readable without it.
export function createSectionMotion(section, { rootMargin = '180px 0px' } = {}) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = window.matchMedia('(max-width: 767px)');
  const animations = new Set();
  const targets = new WeakMap();
  const held = new Set(); // prepared entrances: stay paused until released
  const subscribers = new Set();
  const reduceHandlers = new Set();
  const disposers = new Set();
  let inView = !('IntersectionObserver' in window);
  let disposed = false;
  const previousActivity = section.getAttribute('data-motion-active');
  section.setAttribute('data-motion-active', String(inView && !document.hidden));

  const motion = {
    section, preference, narrow,
    get running() { return !disposed && inView && !document.hidden; },
    get disposed() { return disposed; },
    // Called after activity (viewport/tab) or reduced-motion changes.
    subscribe(fn) { subscribers.add(fn); },
    onReduceMotion(fn) { reduceHandlers.add(fn); },
    onDispose(fn) { disposers.add(fn); },
    animate(element, frames, options, { hold = false } = {}) {
      const animation = element.animate(frames, options);
      targets.set(animation, element);
      animations.add(animation);
      if (hold) { held.add(animation); animation.pause(); }
      const forget = () => { animations.delete(animation); held.delete(animation); };
      animation.addEventListener('finish', forget, { once: true });
      animation.addEventListener('cancel', forget, { once: true });
      return animation;
    },
    release(animation) { held.delete(animation); },
    cancelWithin(container) {
      animations.forEach(animation => {
        if (container.contains(targets.get(animation))) animation.cancel();
      });
    },
  };

  const notify = () => subscribers.forEach(fn => fn());

  function activity() {
    const running = motion.running;
    section.setAttribute('data-motion-active', String(running));
    section.classList.toggle('is-in-view', running);
    // Pause entrances too, not just the CSS ambient motion.
    animations.forEach(animation => {
      if (held.has(animation)) return;
      if (running) animation.play(); else animation.pause();
    });
    notify();
  }

  function reduce() {
    if (preference.matches) {
      animations.forEach(animation => animation.cancel());
      animations.clear(); held.clear();
      reduceHandlers.forEach(fn => fn());
    }
    notify();
  }

  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    activity();
  }, { rootMargin }) : null;
  observer?.observe(section);
  document.addEventListener('visibilitychange', activity);
  preference.addEventListener('change', reduce);

  motion.dispose = () => {
    disposed = true;
    observer?.disconnect();
    disposers.forEach(fn => fn());
    animations.forEach(animation => animation.cancel());
    animations.clear(); held.clear();
    document.removeEventListener('visibilitychange', activity);
    preference.removeEventListener('change', reduce);
    section.classList.remove('is-in-view');
    if (previousActivity === null) section.removeAttribute('data-motion-active');
    else section.setAttribute('data-motion-active', previousActivity);
  };
  return motion;
}

// One scheduled frame per scroll event; runs only while the section is active.
export function createScrollLoop(motion, update) {
  let frame = 0;
  function schedule() {
    if (motion.running && !frame) frame = requestAnimationFrame(run);
  }
  function run() {
    frame = 0;
    if (motion.running) update();
  }
  motion.subscribe(() => {
    if (!motion.running && frame) { cancelAnimationFrame(frame); frame = 0; }
    schedule();
  });
  window.addEventListener('scroll', schedule, { passive: true });
  motion.onDispose(() => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    window.removeEventListener('scroll', schedule);
  });
  return { schedule };
}

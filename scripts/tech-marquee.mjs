// Keep enough complete sets to cover the viewport throughout either direction.
export function createTechMarquee(track) {
  const mask = track?.closest('.marquee-mask');
  if (!mask) return null;

  const view = track.ownerDocument.defaultView;
  let frame = 0;
  let measuredLayout = '';

  const measure = () => {
    frame = 0;
    const items = [...track.children].filter(item => !item.hasAttribute('data-marquee-clone'));
    if (!items.length) return;

    const viewportWidth = mask.getBoundingClientRect().width;
    const widths = items.map(item => item.getBoundingClientRect().width);
    const layout = [viewportWidth, view.getComputedStyle(track).columnGap, ...widths].join('|');
    if (layout === measuredLayout && track.dataset.marqueeReady === 'true') return;
    if (viewportWidth <= 0 || widths.some(width => width <= 0)) return;

    track.removeAttribute('data-marquee-ready');
    track.querySelectorAll('[data-marquee-clone]').forEach(clone => clone.remove());

    const appendSet = () => {
      let first;
      for (const item of items) {
        const clone = item.cloneNode(true);
        clone.dataset.marqueeClone = 'true';
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
        first ??= clone;
      }
      return first;
    };

    const firstClone = appendSet();
    // Rects preserve fractional pixels; a common animated transform cancels out.
    const cycleWidth = firstClone.getBoundingClientRect().left - items[0].getBoundingClientRect().left;
    if (cycleWidth <= 0) return;

    // One set is consumed by the translation; another guards the trailing gap.
    const totalSets = Math.ceil(viewportWidth / cycleWidth) + 2;
    for (let sets = 2; sets < totalSets; sets++) appendSet();

    track.style.setProperty('--marquee-translate', `${-cycleWidth}px`);
    measuredLayout = layout;
    track.dataset.marqueeReady = 'true';
  };

  const refresh = () => {
    if (!frame) frame = view.requestAnimationFrame(measure);
  };

  const observer = view.ResizeObserver ? new view.ResizeObserver(refresh) : null;
  observer?.observe(mask);
  observer?.observe(track);
  track.ownerDocument.fonts?.ready.then(refresh);
  measure();

  return { refresh };
}

import { clamp, createSectionMotion } from '../motion/core.mjs';
import { revealOnView } from '../motion/reveal.mjs';
import { card3D, fadeUp, scaleIn, slideIn } from '../motion/presets.mjs';

// Shared kinetic layer for standalone Project Detail pages:
// 1. Scroll progress bar + floating pill navbar morph on scroll
// 2. Active nav-link scroll-spy across sections
// 3. WAAPI reveals (card3D + sweep shimmer, scaleIn, fadeUp, slideIn) & `.is-in-view` ambient pause
// 4. Multi-layer pointer parallax on Hero showcase stage
// 5. Delegated pointer spotlight & magnetic pull on CTA buttons
export function initProjectPageMotion(root = document) {
  const disposers = [];
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia?.('(pointer: fine)');
  const canUsePointerFx = () => !reducedMotion?.matches && (finePointer ? finePointer.matches : true);

  // 1. Scroll progress bar & floating pill header morph
  const progressBar = root.getElementById?.('pd-scroll-progress');
  const header = root.getElementById?.('pd-header');
  let scrollFrame = 0;

  const updateScrollUi = () => {
    scrollFrame = 0;
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar) {
      const ratio = total > 0 ? clamp(scrollTop / total, 0, 1) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 24);
    }
  };

  const onScroll = () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollUi);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  updateScrollUi();
  disposers.push(() => {
    window.removeEventListener('scroll', onScroll);
    if (scrollFrame) cancelAnimationFrame(scrollFrame);
  });

  // 2. Scroll-spy on sticky nav links
  const navLinks = [...root.querySelectorAll('.pd-nav-link[href^="#"]')];
  if ('IntersectionObserver' in window && navLinks.length) {
    const sections = navLinks
      .map((link) => root.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${id}`;
        link.classList.toggle('nav-link-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((sec) => spy.observe(sec));
    disposers.push(() => spy.disconnect());
  }

  // 3. Section motion lifecycle (.is-in-view for ambient orbs/waves/sparks + WAAPI reveals)
  const sections = [...root.querySelectorAll('.pd-hero, .pd-section')];
  sections.forEach((section) => {
    const motion = createSectionMotion(section);

    const kickers = [...section.querySelectorAll('.pd-kicker')];
    if (kickers.length) {
      revealOnView(motion, kickers, {
        build: (item) => [{ element: item, ...slideIn(-1, 0) }],
      });
    }

    const headings = [...section.querySelectorAll('.pd-sec-title, .pd-sec-header > p')];
    if (headings.length) {
      revealOnView(motion, headings, {
        build: (item, index) => [{ element: item, ...fadeUp(Math.min(index, 2)) }],
      });
    }

    const cards = [...section.querySelectorAll('[data-pd-reveal="card"]')];
    if (cards.length) {
      revealOnView(motion, cards, {
        build: (item, index) => [{ element: item, ...card3D(index % 2 ? 1 : -1, motion.narrow.matches) }],
        sweep: (item) => item.querySelector('.pd-sweep'),
        threshold: 0.08,
      });
    }

    const scales = [...section.querySelectorAll('[data-pd-reveal="scale"]')];
    if (scales.length) {
      revealOnView(motion, scales, {
        build: (item, index) => [{ element: item, ...scaleIn(Math.min(index, 4)) }],
        threshold: 0.08,
      });
    }

    disposers.push(() => motion.dispose());
  });

  // 4. Multi-layer pointer parallax on Hero showcase stage
  const hero = root.querySelector('.pd-hero');
  const stage = hero?.querySelector('.pd-stage');
  if (hero && stage) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const reset = () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      targetX = targetY = currentX = currentY = 0;
      stage.style.removeProperty('--px');
      stage.style.removeProperty('--py');
    };

    const tick = () => {
      rafId = 0;
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      stage.style.setProperty('--px', `${currentX.toFixed(2)}px`);
      stage.style.setProperty('--py', `${currentY.toFixed(2)}px`);
      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onMove = (event) => {
      if (!canUsePointerFx()) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = clamp((event.clientX - rect.left) / rect.width, 0, 1) - 0.5;
      const ny = clamp((event.clientY - rect.top) / rect.height, 0, 1) - 0.5;
      targetX = nx * 24;
      targetY = ny * 18;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onLeave = () => {
      if (!canUsePointerFx()) { reset(); return; }
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave, { passive: true });
    reducedMotion?.addEventListener('change', reset);

    disposers.push(() => {
      hero.removeEventListener('pointermove', onMove);
      hero.removeEventListener('pointerleave', onLeave);
      reducedMotion?.removeEventListener('change', reset);
      reset();
    });
  }

  // 5. Pointer spotlight on cards
  const spotCards = [...root.querySelectorAll('.pd-card-spot')];
  spotCards.forEach((card) => {
    const onMove = (event) => {
      if (!canUsePointerFx()) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      card.style.setProperty('--mx', `${clamp(event.clientX - rect.left, 0, rect.width).toFixed(1)}px`);
      card.style.setProperty('--my', `${clamp(event.clientY - rect.top, 0, rect.height).toFixed(1)}px`);
      card.style.setProperty('--spot-opacity', '1');
    };
    const onLeave = () => card.style.setProperty('--spot-opacity', '0');
    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave, { passive: true });
    disposers.push(() => {
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
      card.style.removeProperty('--mx');
      card.style.removeProperty('--my');
      card.style.removeProperty('--spot-opacity');
    });
  });

  // 6. Subtle magnetic pull on shimmer CTAs
  const magnetic = [...root.querySelectorAll('.pd-btn-shimmer')];
  magnetic.forEach((button) => {
    const onMove = (event) => {
      if (!canUsePointerFx()) return;
      const rect = button.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
      const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
      button.style.transform = `translate3d(${dx.toFixed(2)}px, ${(dy - 2).toFixed(2)}px, 0)`;
    };
    const onLeave = () => button.style.removeProperty('transform');
    button.addEventListener('pointermove', onMove, { passive: true });
    button.addEventListener('pointerleave', onLeave, { passive: true });
    disposers.push(() => {
      button.removeEventListener('pointermove', onMove);
      button.removeEventListener('pointerleave', onLeave);
      button.style.removeProperty('transform');
    });
  });

  return () => disposers.forEach((dispose) => dispose());
}

import { clamp } from './core.mjs';

// Interactive light-mode polish:
// 1. Multi-layer pointer parallax on Hero portrait stage (damped RAF, auto-sleeps)
// 2. Delegated pointer spotlight on Project, Experience & Contact cards
// 3. Subtle magnetic hover on primary CTA buttons
// 4. Scroll-lit active milestone tracking on Experience timeline
export function initInteractiveMotion(root = document) {
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia?.('(pointer: fine)');
  const disposers = [];

  // Ensure cross-page hash links (e.g. returning from /projects/<slug>/ to /#work)
  // land directly on the target section even when mounted dynamically in dev mode.
  if (root === document && window.location?.hash?.length > 1 && (window.scrollY || 0) === 0) {
    const hashTarget = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (hashTarget && typeof hashTarget.scrollIntoView === 'function') {
      requestAnimationFrame(() => hashTarget.scrollIntoView({ behavior: 'auto', block: 'start' }));
    }
  }

  // 1. Experience active milestone highlight (works for touch & desktop, even with reduced motion)
  const experience = root.querySelector('#experience');
  if (experience && 'IntersectionObserver' in window) {
    const items = [...experience.querySelectorAll('.journey-item')];
    if (items.length) {
      const visible = new Map();
      const setActive = (target) => {
        items.forEach((item) => item.classList.toggle('is-active-milestone', item === target));
      };
      setActive(items[0]);

      const milestoneObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) visible.set(entry.target, entry.intersectionRatio);
            else visible.delete(entry.target);
          });
          if (!visible.size) return;
          let best = null;
          let bestRatio = -1;
          visible.forEach((ratio, el) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              best = el;
            }
          });
          if (best) setActive(best);
        },
        { rootMargin: '-22% 0px -32% 0px', threshold: [0.15, 0.4, 0.7] },
      );

      items.forEach((item) => milestoneObserver.observe(item));
      disposers.push(() => {
        milestoneObserver.disconnect();
        items.forEach((item) => item.classList.remove('is-active-milestone'));
      });
    }
  }

  // Pointer-driven enhancements stay disabled on coarse pointers or reduced motion.
  const canUsePointerFx = () => !reducedMotion?.matches && (finePointer ? finePointer.matches : true);

  // 2. Hero layered parallax
  const hero = root.querySelector('#hero');
  const stage = hero?.querySelector('.hero-portrait-stage');
  if (hero && stage) {
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const resetParallax = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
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

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onHeroMove = (event) => {
      if (!canUsePointerFx()) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = clamp((event.clientX - rect.left) / rect.width, 0, 1) - 0.5;
      const ny = clamp((event.clientY - rect.top) / rect.height, 0, 1) - 0.5;
      targetX = nx * 24;
      targetY = ny * 18;
      scheduleTick();
    };

    const onHeroLeave = () => {
      if (!canUsePointerFx()) {
        resetParallax();
        return;
      }
      targetX = 0;
      targetY = 0;
      scheduleTick();
    };

    hero.addEventListener('pointermove', onHeroMove, { passive: true });
    hero.addEventListener('pointerleave', onHeroLeave, { passive: true });
    reducedMotion?.addEventListener('change', resetParallax);

    disposers.push(() => {
      hero.removeEventListener('pointermove', onHeroMove);
      hero.removeEventListener('pointerleave', onHeroLeave);
      reducedMotion?.removeEventListener('change', resetParallax);
      resetParallax();
    });
  }

  // 3. Delegated pointer spotlight on cards (works for dynamically cloned marquee cards too)
  const spotlightSelectors = [
    ['#work', '.project-tile'],
    ['#experience', '.journey-card'],
    ['#contact', '.contact-social'],
  ];

  spotlightSelectors.forEach(([sectionSelector, cardSelector]) => {
    const container = root.querySelector(sectionSelector);
    if (!container) return;

    let activeCard = null;
    const clearCard = (card) => {
      if (!card) return;
      card.style.setProperty('--spot-opacity', '0');
    };

    const onPointerMove = (event) => {
      if (!canUsePointerFx()) return;
      const card = event.target?.closest?.(cardSelector);
      if (!card || !container.contains(card)) {
        if (activeCard) {
          clearCard(activeCard);
          activeCard = null;
        }
        return;
      }
      if (activeCard && activeCard !== card) clearCard(activeCard);
      activeCard = card;
      card.classList.add('fx-spotlight');
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = clamp(event.clientX - rect.left, 0, rect.width);
      const y = clamp(event.clientY - rect.top, 0, rect.height);
      card.style.setProperty('--mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--my', `${y.toFixed(1)}px`);
      card.style.setProperty('--spot-opacity', '1');
    };

    const onPointerLeave = () => {
      clearCard(activeCard);
      activeCard = null;
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    disposers.push(() => {
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.querySelectorAll(cardSelector).forEach((card) => {
        card.classList.remove('fx-spotlight');
        card.style.removeProperty('--mx');
        card.style.removeProperty('--my');
        card.style.removeProperty('--spot-opacity');
      });
    });
  });

  // 4. Subtle magnetic pull on key CTA buttons
  const magneticButtons = [
    ...root.querySelectorAll('.site-header__cta, #hero .btn-shimmer, .about-action--primary, .contact-email'),
  ];

  magneticButtons.forEach((button) => {
    const onMove = (event) => {
      if (!canUsePointerFx()) return;
      const rect = button.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
      const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 6;
      button.style.transform = `translate3d(${dx.toFixed(2)}px, ${(dy - 2).toFixed(2)}px, 0)`;
    };

    const onLeave = () => {
      button.style.removeProperty('transform');
    };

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

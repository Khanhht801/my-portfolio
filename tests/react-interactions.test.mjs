import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';
import { createElement, act } from 'react';
import { createRoot } from 'react-dom/client';

const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/', pretendToBeVisual: true });
const { window } = dom;
globalThis.window = window;
globalThis.document = window.document;
globalThis.MutationObserver = window.MutationObserver;
globalThis.requestAnimationFrame = window.requestAnimationFrame.bind(window);
globalThis.cancelAnimationFrame = window.cancelAnimationFrame.bind(window);
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
window.HTMLElement.prototype.getAnimations = () => [];
window.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); this.querySelector('button')?.focus(); };
window.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); this.dispatchEvent(new window.Event('close')); };
const server = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const root = createRoot(document.getElementById('root'));
  await act(async () => { root.render(createElement(App)); });
  const toggle = document.getElementById('mobile-toggle');
  assert.ok(document.querySelector('#work') && document.querySelector('#contact'));
  const process = document.querySelector('#work-process');
  assert.ok(process, 'The work process is rendered in the main page');
  const mainSections = [...document.querySelectorAll('main section[id]')].map(section => section.id);
  assert.equal(mainSections[mainSections.indexOf('capabilities') + 1], 'work-process');
  assert.equal(mainSections[mainSections.indexOf('work-process') + 1], 'testimonials');
  assert.equal(process.querySelectorAll('ol > li').length, 5, 'All five process steps are readable without interaction');
  await act(async () => toggle.click());
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  await act(async () => document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })));
  assert.equal(toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(document.activeElement, toggle, 'Escape returns focus to the menu toggle');
  assert.equal(document.querySelectorAll('main').length, 1);
  assert.equal(document.querySelectorAll('main h1').length, 1);
  assert.match(document.querySelector('h1').textContent, /Fullstack/);
  assert.equal(document.querySelectorAll('[data-project-track] > li:not([data-project-marquee-clone])').length, 5);
  assert.equal(document.querySelector('[data-project-track]').tagName, 'UL');
  for (const image of document.querySelectorAll('img')) assert.ok(image.hasAttribute('alt'), 'Every image needs explicit alternative text');
  const heroPortrait = document.querySelector('#hero img');
  assert.equal(heroPortrait.getAttribute('loading'), 'eager', 'The above-the-fold portrait must not be lazy loaded');
  assert.equal(heroPortrait.getAttribute('fetchpriority'), 'high');
  for (const image of document.querySelectorAll('#hero img, #about [data-slide] img')) {
    assert.ok(image.getAttribute('srcset')?.includes('w'), 'Portraits provide width-based responsive sources');
    assert.ok(image.getAttribute('sizes'), 'Responsive sources declare their layout slots');
    assert.ok(Number(image.getAttribute('width')) > 0 && Number(image.getAttribute('height')) > 0);
  }
  heroPortrait.dispatchEvent(new window.Event('error'));
  assert.equal(heroPortrait.getAttribute('srcset'), null, 'An unavailable responsive source must not override the original-image fallback');
  assert.equal(heroPortrait.getAttribute('src'), 'image/chandung2remove.png');
  for (const link of document.querySelectorAll('a[href^="#"]')) assert.ok(document.getElementById(link.getAttribute('href').slice(1)), 'Internal links need a real target');
  const slider = document.querySelector('[data-autoplay-slider]');
  const next = slider.querySelector('[data-slide-next]');
  assert.equal(next.tagName, 'BUTTON', 'The portrait action uses native keyboard activation');
  assert.equal(next.type, 'button');
  assert.equal(slider.querySelector('[role="tablist"], [role="tab"]'), null, 'Photo buttons are not incomplete tabs');
  assert.equal(slider.querySelector('[data-dot-index="0"]').getAttribute('aria-pressed'), 'true');
  const slides = [...slider.querySelectorAll('[data-slide]')];
  const before = slides.map(slide => slide.className);
  await act(async () => slider.querySelector('[data-slide-next]').click());
  assert.notDeepEqual(slides.map(slide => slide.className), before);
  assert.equal(slider.querySelector('[data-dot-index="1"]').getAttribute('aria-pressed'), 'true');
  assert.equal(slides[0].getAttribute('aria-hidden'), 'true');
  next.focus();
  await act(async () => next.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })));
  assert.equal(slider.querySelector('[data-dot-index="0"]').getAttribute('aria-pressed'), 'true');
  assert.equal(document.activeElement, next, 'Arrow navigation preserves focus');
  const { default: ProjectDetailPage } = await server.ssrLoadModule('/src/pages/ProjectDetailPage.jsx');
  const expectedProjectPages = [
    ['projects/futurelearn/', 'futurelearn', /FutureLearn/, 'https://future-learn.khanhht.tech'],
    ['projects/learnspace/', 'learnspace', /LearnSpace/, 'https://learn-space.khanhht.tech'],
    ['projects/dreamtrip/', 'dreamtrip', /DreamTrip/, 'https://dreamtrip.khanhht.tech/'],
    ['projects/noi-dung-tuyen-sinh/', 'noi-dung-tuyen-sinh', /nội dung & tuyển sinh/, null],
    ['projects/portfolio-khanhht/', 'portfolio-khanhht', /Portfolio cá nhân/, 'https://khanhht.tech'],
  ];
  for (const [href] of expectedProjectPages) {
    assert.ok(document.querySelector(`#work a.project-tile__case-link[href="${href}"]`), `Missing standalone link ${href}`);
    assert.ok(document.querySelector(`[data-project-marquee-clone] a.project-tile__case-link[href="${href}"]`), `Missing cloned standalone link ${href}`);
  }
  assert.equal(document.querySelector('#work a[href^="https://github.com/Khanhht801/"]'), null, 'Project cards must not expose source links');
  await act(async () => root.unmount());

  // Render each standalone project detail page and verify heading, navigation and links.
  for (const [, slug, expectedHeading, expectedLive] of expectedProjectPages) {
    const pageRoot = createRoot(document.getElementById('root'));
    await act(async () => { pageRoot.render(createElement(ProjectDetailPage, { slug })); });
    assert.equal(document.querySelectorAll('main h1').length, 1, `${slug} has one main h1`);
    assert.match(document.querySelector('h1').textContent, expectedHeading);
    assert.ok(document.querySelector('a[href="../../#work"]'), `${slug} links back to work section`);
    assert.equal(document.querySelectorAll('.pd-pager__card').length, 2, `${slug} renders prev/next project switcher`);
    assert.equal(document.querySelector('a[href^="https://github.com/Khanhht801/"]'), null, `${slug} must not expose project source links`);
    assert.ok(document.querySelector('.pd-hero__cta a[href="#highlights"]'), `${slug} links to its feature showcase`);
    if (expectedLive) {
      assert.ok(document.querySelector(`a[href="${expectedLive}"]`), `${slug} links to live site`);
    }
    for (const img of document.querySelectorAll('img')) {
      assert.ok(img.hasAttribute('alt'), `${slug} image has alt text`);
    }
    await act(async () => pageRoot.unmount());
  }
  console.log('React interactions and standalone project detail page checks passed.');
} finally {
  dom.window.close();
  await server.close();
}

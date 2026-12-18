// Prerenders the React home page and standalone project detail pages into dist/
// so crawlers and social bots receive real content without executing JavaScript.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = resolve(import.meta.dirname, '..');

const server = await createServer({
  root,
  configFile: resolve(root, 'vite.config.mjs'),
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true },
});

try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const { default: ProjectDetailPage } = await server.ssrLoadModule('/src/pages/ProjectDetailPage.jsx');
  const { PROJECTS } = await server.ssrLoadModule('/src/data/projects.mjs');

  const homeTarget = resolve(root, 'dist/index.html');
  const homeMarkup = renderToString(createElement(App));
  const homeHtml = await readFile(homeTarget, 'utf8');
  const emptyHome = '<div id="root"></div>';
  if (!homeHtml.includes(emptyHome)) throw new Error('dist/index.html has no empty #root to prerender into.');
  await writeFile(homeTarget, homeHtml.replace(emptyHome, () => `<div id="root">${homeMarkup}</div>`));
  console.log(`Prerendered ${homeMarkup.length} characters into dist/index.html`);

  for (const project of PROJECTS) {
    const target = resolve(root, `dist/projects/${project.slug}/index.html`);
    const markup = renderToString(createElement(ProjectDetailPage, { slug: project.slug }));
    const html = await readFile(target, 'utf8');
    const empty = `<div id="root" data-project-slug="${project.slug}"></div>`;
    if (!html.includes(empty)) throw new Error(`dist/projects/${project.slug}/index.html has no matching #root.`);
    await writeFile(target, html.replace(empty, () => `<div id="root" data-project-slug="${project.slug}">${markup}</div>`));
    console.log(`Prerendered ${markup.length} characters into dist/projects/${project.slug}/index.html`);
  }
} finally {
  await server.close();
}

// Prerenders the React app into dist/index.html so crawlers and social bots
// receive real content without executing JavaScript. The client then hydrates it.
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const root = resolve(import.meta.dirname, '..');
const target = resolve(root, 'dist/index.html');

const server = await createServer({
  root,
  configFile: resolve(root, 'vite.config.mjs'),
  logLevel: 'error',
  appType: 'custom',
  server: { middlewareMode: true },
});
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx');
  const markup = renderToString(createElement(App));
  const html = await readFile(target, 'utf8');
  const empty = '<div id="root"></div>';
  if (!html.includes(empty)) throw new Error('dist/index.html has no empty #root to prerender into.');
  await writeFile(target, html.replace(empty, () => `<div id="root">${markup}</div>`));
  console.log(`Prerendered ${markup.length} characters into dist/index.html`);
} finally {
  await server.close();
}

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

// GitHub Pages needs real files for direct requests. Use the same React content as the SPA.
const server = await createServer({
  configFile: false,
  esbuild: { jsx: 'automatic' },
  ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['module', 'import'] } },
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom'
});
try {
  const template = await readFile('dist/index.html', 'utf8');
  const { MemoryRouter } = await server.ssrLoadModule('react-router-dom');
  const { PrivacyPage } = await server.ssrLoadModule('/src/features/legal/PrivacyPage.tsx');
  const { TermsPage } = await server.ssrLoadModule('/src/features/legal/TermsPage.tsx');
  const { GameDetailsPage } = await server.ssrLoadModule('/src/features/home/GameDetailsPage.tsx');
  for (const [path, Page] of [['/privacy/', PrivacyPage], ['/terms/', TermsPage], ['/games/limas-war/', GameDetailsPage]]) {
    const dom = new JSDOM(template);
    const { document } = dom.window;
    const root = document.getElementById('root');
    root.innerHTML = renderToStaticMarkup(
      createElement(MemoryRouter, { initialEntries: [path] }, createElement(Page))
    );
    document.title = root.querySelector('h1').textContent + ' | Diguifi Studios';
    const url = 'https://diguifi.com' + path;
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('meta[property="og:url"]').content = url;
    for (const tag of document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')) {
      tag.content = document.title;
    }
    for (const tag of document.querySelectorAll('meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]')) {
      tag.content = root.querySelector('.privacy-body p, .game-details-tagline').textContent;
    }
    await mkdir('dist' + path, { recursive: true });
    await writeFile('dist' + path + 'index.html', dom.serialize());
  }
} finally {
  await server.close();
}

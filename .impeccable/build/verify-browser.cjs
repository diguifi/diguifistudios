const { chromium } = require('playwright-core');
const fs = require('node:fs/promises');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const results = [];
  for (const width of [320, 390, 760, 960, 1280, 1440, 1536]) {
    const page = await browser.newPage({ viewport: { width, height: width < 760 ? 844 : 1024 }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:5174/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, 'Horizontal overflow at ' + width);
    assert.equal(await page.locator('.screening-entry').count(), 21);
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').innerText(), 'Skip to content');
    await page.keyboard.press('Enter');
    assert.equal(await page.locator(':focus').getAttribute('id'), 'main-content');
    const index = page.getByRole('navigation', { name: 'Project index' });
    await index.getByRole('link', { name: 'Tiny Land (2020)', exact: true }).click();
    await page.waitForFunction(() => document.querySelector('#project-tiny-land').getBoundingClientRect().top < 160);
    assert.equal(await index.getByRole('link', { name: 'Tiny Land (2020)', exact: true }).getAttribute('aria-current'), 'location');
    await page.getByRole('link', { name: "Open project: We're just old kids", exact: true }).click();
    await page.getByRole('heading', { name: "We're just old kids", exact: true }).waitFor();
    await page.getByRole('button', { name: 'Zoom promo image' }).click();
    assert.equal(await page.locator(':focus').getAttribute('aria-label'), 'Close zoomed image');
    await page.keyboard.press('Tab');
    assert.equal(await page.locator(':focus').getAttribute('aria-label'), 'Close zoomed image');
    await page.keyboard.press('Escape');
    assert.equal(await page.getByRole('dialog').count(), 0);
    assert.equal(await page.locator(':focus').getAttribute('aria-label'), 'Zoom promo image');
    assert.deepEqual(errors, []);
    results.push({ width, overflow: false, projects: 21, skipLink: true, indexNavigation: true, directProjectNavigation: true, lightboxKeyboard: true, pageErrors: errors });
    await page.close();
  }

  for (const [name, width, height, route] of [
    ['desktop',1536,1024,'/'], ['desktop-1440',1440,960,'/'], ['mobile',390,844,'/'],
    ['details',1440,960,'/games/were-just-old-kids'], ['login',1440,960,'/login'],
    ['privacy-mobile',390,844,'/privacy']
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    await page.goto('http://127.0.0.1:5174' + route, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: '.impeccable/review/' + name + '.png' });
    if (route === '/') {
      await page.locator('.studio-note').scrollIntoViewIfNeeded();
      await page.locator('.screening-entry').evaluateAll(async entries => {
        for (const entry of entries) { entry.scrollIntoView(); await new Promise(resolve => setTimeout(resolve, 40)); }
      });
      await page.evaluate(() => scrollTo(0,0));
      await page.screenshot({ path: '.impeccable/review/' + name + '-full.png', fullPage: true });
    }
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 1440, height: 960 } });
  await page.route('**/api/produto', route => route.abort());
  await page.goto('http://127.0.0.1:5174/store');
  await page.getByRole('button', { name: 'Try again' }).waitFor();
  await page.screenshot({ path: '.impeccable/review/store-error.png' });
  await page.getByRole('button', { name: 'Try again' }).click();
  await page.getByRole('button', { name: 'Try again' }).waitFor();
  results.push({ storeFailureAndRetry: true, fixture: 'Network requests aborted to verify recovery UI; no real purchase attempted.' });
  await page.close();
  await fs.writeFile('.impeccable/review/interaction-results.json', JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results));
  await browser.close();
})().catch(error => { console.error(error); process.exitCode=1; });

const { chromium } = require('playwright-core');
const fs = require('node:fs/promises');

(async () => {
  await fs.mkdir('.impeccable/review', { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const results = [];
  for (const [name, width, height, route] of [
    ['desktop', 1536, 1024, '/'], ['mobile', 390, 844, '/'],
    ['store', 1440, 900, '/store'], ['login', 1440, 900, '/login'],
    ['details', 1440, 900, '/games/were-just-old-kids']
  ]) {
    const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:5174' + route, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('main').waitFor();
    if (route === '/') await page.locator('.screening-artwork img').first().waitFor({ state: 'visible' });
    await page.screenshot({ path: '.impeccable/review/' + name + '.png', fullPage: false });
    const metrics = await page.evaluate(() => ({
      width: innerWidth, documentWidth: document.documentElement.scrollWidth,
      images: Array.from(document.querySelectorAll('.screening-entry:first-child img')).map(img => ({ loaded: img.complete && img.naturalWidth > 0, src: img.getAttribute('src') })),
      bodyFont: getComputedStyle(document.body).fontFamily,
      headingFont: getComputedStyle(document.querySelector('h1')).fontFamily
    }));
    results.push({ name, ...metrics, errors });
    await page.close();
  }
  await fs.writeFile('.impeccable/review/browser-results.json', JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results));
  await browser.close();
})().catch(error => { console.error(error); process.exitCode = 1; });

import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const send = require('next/dist/compiled/send');
const { chromium } = require('playwright-core');

const outDir = join(process.cwd(), 'out');

function startStaticServer() {
  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      send(req, url.pathname, { root: outDir, index: ['index.html'] })
        .on('directory', () => {
          res.writeHead(308, { Location: url.pathname + '/' + url.search });
          res.end();
        })
        .on('error', () => {
          res.writeHead(404);
          res.end('Not found');
        })
        .pipe(res);
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function launchBrowser() {
  for (const channel of ['msedge', 'chrome']) {
    try {
      return await chromium.launch({ channel });
    } catch {
      // Try next installed browser channel.
    }
  }
  throw new Error('Neither Microsoft Edge nor Google Chrome could be launched.');
}

describe('Automated browser E2E suite', () => {
  let server;
  let baseUrl;
  let browser;

  before(async () => {
    const started = await startStaticServer();
    server = started.server;
    baseUrl = started.baseUrl;
    browser = await launchBrowser();
  });

  after(async () => {
    await browser?.close();
    await new Promise((resolve) => server?.close(resolve));
  });

  it('loads homepage without runtime errors or horizontal overflow on desktop and mobile', async () => {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));

    for (const width of [1366, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded' });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      assert.equal(overflow, false, `Horizontal overflow detected at width ${width}`);
    }

    assert.deepEqual(errors, []);
    await page.close();
  });

  it('supports hero tech badge interaction and animation pause control', async () => {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded' });

    const geminiMark = page.locator('[data-tech="Google Gemini"]');
    await geminiMark.click();
    await page.getByText('AI & Future').waitFor({ state: 'visible', timeout: 3000 });

    await page.getByLabel('Pause hero animation').click();
    const paused = await page.locator('[data-paused="true"]').count();
    assert.equal(paused, 1);

    await page.close();
  });

  it('opens and closes mobile navigation menu cleanly', async () => {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded' });

    const menuToggle = page.getByRole('button', { name: /menu/i });
    await menuToggle.click();
    await page.getByRole('link', { name: 'Our Work' }).first().waitFor({ state: 'visible' });
    await menuToggle.click();

    await page.close();
  });

  it('filters portfolio by Apps, Websites, category and resets back to all 6 projects', async () => {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    await page.goto(baseUrl + '/portfolio/', { waitUntil: 'domcontentloaded' });

    assert.equal(await page.locator('.project-entry').count(), 6);

    await page.getByRole('button', { name: /Apps/i }).click();
    await page.waitForFunction(() => document.querySelectorAll('.project-entry').length === 3);

    await page.getByRole('button', { name: /Websites/i }).click();
    await page.waitForFunction(() => document.querySelectorAll('.project-entry').length === 3);

    await page.getByRole('button', { name: /All work/i }).click();
    await page.waitForFunction(() => document.querySelectorAll('.project-entry').length === 6);

    await page.goto(baseUrl + '/portfolio/?category=Real+Estate', { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.querySelectorAll('.project-entry').length === 2);

    const ludoHref = await (async () => {
      await page.goto(baseUrl + '/portfolio/', { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.querySelectorAll('.project-entry').length === 6);
      return page.getByRole('link', { name: /LudoLion/i }).first().getAttribute('href');
    })();
    assert.ok(ludoHref?.includes('play.google.com'), `Expected Play Store link, got ${ludoHref}`);

    await page.close();
  });

  it('navigates from About Core Team to individual team profile with accessible label', async () => {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    await page.goto(baseUrl + '/about/', { waitUntil: 'domcontentloaded' });

    const profileLink = page.getByRole('link', {
      name: /View Rajesh Chaudhary, CEO & Founder profile/i,
    });
    await profileLink.click();
    await page.waitForURL(/\/team\/rajesh-chaudhary\/?$/);
    assert.match(await page.locator('h1').innerText(), /Rajesh\s*Chaudhary/i);

    await page.close();
  });

  it('handles website assistant question, Escape key, and compact button consistency', async () => {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    await page.goto(baseUrl + '/portfolio/', { waitUntil: 'domcontentloaded' });

    const trigger = page.getByRole('button', { name: 'Ask the studio' });
    assert.ok(await trigger.evaluate((el) => el.classList.contains('studio-chat')));
    await trigger.click();

    await page.getByLabel('Question').fill('How can I play LudoLion?');
    await page.getByRole('button', { name: 'Send' }).click();

    const status = page.locator('.assistant [role="status"]');
    await page.waitForFunction(
      () => /LudoLion/i.test(document.querySelector('.assistant [role="status"]')?.textContent || ''),
    );
    assert.match(await status.textContent(), /LudoLion/i);

    await page.keyboard.press('Escape');
    await page.waitForFunction(() => !document.querySelector('.assistant-panel'));

    await page.close();
  });

  it('rejects past dates in booking form and points privacy policy to original page', async () => {
    const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
    await page.goto(baseUrl + '/booking/', { waitUntil: 'domcontentloaded' });

    const dateInput = page.locator('input[type="datetime-local"]');
    await page.waitForFunction(() =>
      Boolean(document.querySelector('input[type="datetime-local"]')?.getAttribute('min')),
    );
    const minDate = await dateInput.getAttribute('min');
    assert.ok(minDate && minDate >= '2026-01-01', `Expected future min date, got ${minDate}`);
    await dateInput.fill('2020-01-01T10:00');
    const isValid = await dateInput.evaluate((el) => el.checkValidity());
    assert.equal(isValid, false);

    const privacyHref = await page
      .locator('footer')
      .getByRole('link', { name: /Privacy Policy/i })
      .getAttribute('href');
    assert.equal(privacyHref, '/play/privacy-policy/');

    await page.close();
  });

  it('generates sitemap.xml and robots.txt without private IPs or localhost', () => {
    const sitemap = readFileSync(join(outDir, 'sitemap.xml'), 'utf8');
    const robots = readFileSync(join(outDir, 'robots.txt'), 'utf8');
    assert.doesNotMatch(sitemap, /192\.168\.|localhost|127\.0\.0\.1/);
    assert.doesNotMatch(robots, /192\.168\.|localhost|127\.0\.0\.1/);
    assert.match(sitemap, /https:\/\/investaplay\.com\//);
  });
});

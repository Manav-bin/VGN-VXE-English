const { chromium } = require('playwright-core');
const fs = require('node:fs/promises');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.join(__dirname, '../build/renderer-qa');
const origin = 'https://vhub-ui.test';
const mime = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html',
  '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

(async () => {
  await fs.mkdir(path.join(__dirname, '../build'), { recursive: true });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium', headless: true,
    args: ['--disable-background-networking', '--disable-component-update', '--no-first-run'] });
  try {
    const context = await browser.newContext({ locale: 'zh-CN', viewport: { width: 1250, height: 820 },
      serviceWorkers: 'block' });
    const external = [], errors = [], calls = [];
    await context.route('**/*', async req => {
      const url = new URL(req.request().url());
      if (url.origin !== origin) {
        external.push(url.origin + url.pathname);
        await req.abort();
        return;
      }
      const relative = decodeURIComponent(url.pathname).slice(1) || 'index.html';
      assert(relative.split('/').every(p => p !== '..'));
      try {
        await req.fulfill({ contentType: mime[path.extname(relative)] || 'application/octet-stream',
          body: await fs.readFile(path.join(root, relative)) });
      } catch {
        await req.fulfill({ status: 404, body: 'missing resource' });
      }
    });
    await context.exposeBinding('recordVHubIpc', (_source, channel) => calls.push(channel));
    await context.addInitScript(() => {
      const handlers = new Map();
      window.ipcRenderer = {
        async invoke(channel) {
          await window.recordVHubIpc(channel);
          if (channel === 'app-language') return 'zh-CN';
          if (channel === 'getAutoLaunch') return false;
          if (['getDevice','getDeviceData'].includes(channel)) return [];
          return null;
        },
        on(channel, fn) {
          if (!handlers.has(channel)) handlers.set(channel, new Set());
          handlers.get(channel).add(fn);
        },
        once(channel, fn) { this.on(channel, fn); },
        removeListener(channel, fn) { handlers.get(channel)?.delete(fn); },
        removeAllListeners(channel) { handlers.delete(channel); },
        send() {}, sendSync() { return null; }
      };
      window.dispatchVHubEvent = name => { for (const fn of handlers.get(name) || []) fn({}); };
      window.electronHID = { getDevices: async () => [], requestDevice: async () => [] };
      window.systemInfo = { platform: 'win32', release: '10.0', arch: 'x64' };
    });
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(origin + '/index.html');
    await page.waitForFunction(() => document.querySelector('#app')?.innerText.trim().length > 8);
    await page.waitForTimeout(1200);
    const home = await page.locator('#app').innerText();
    console.log('Home:', home.slice(0, 530));
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert(!/\p{Script=Han}/u.test(home), 'Unexpected Chinese on the default home screen');
    await page.evaluate(() => window.dispatchVHubEvent('show-setting'));
    await page.getByText('Launch at startup', { exact: true }).waitFor();
    const settings = await page.locator('.settingContainer').innerText();
    console.log('Settings:', settings.slice(0, 480));
    assert(!/\p{Script=Han}/u.test(settings), 'Unexpected Chinese in Settings');
    await page.goto(origin + '/index.html#/trayMenu');
    await page.getByText('Settings', { exact: true }).waitFor();
    await page.getByText('Exit', { exact: true }).waitFor();
    assert.equal(await page.locator('.advertising, .carouselItem').count(), 0);
    console.log('External requests:', external, 'Renderer errors:', errors, 'Native calls:', [...new Set(calls)]);
    assert.deepEqual(external, []);
    assert.deepEqual(errors, []);
    await fs.writeFile(path.join(__dirname, '../build/renderer-test.json'), JSON.stringify({
      simulatedOSLocale: 'zh-CN', home, settings, tray: ['Settings', 'Exit'], external, errors,
      nativeCalls: [...new Set(calls)] }, null, 2));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

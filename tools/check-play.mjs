// pixel-belt 저장소에서 실행한다. 화면과 링크를 로컬 파일만으로 검증한다.
import { strict as assert } from 'node:assert';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(process.cwd() + '/')('playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(readFileSync(root + 'puzzles.json', 'utf8'));
const browser = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'chrome' });
const errors = [];
try {
  for (const [path, device, height] of [['/', 'Android', 640], ['/en/', 'iPhone', 844]]) {
    const p = await browser.newPage({ userAgent: device, viewport: { width: 360, height }, reducedMotion: 'reduce' });
    p.setDefaultTimeout(5000);
    p.on('pageerror', e => errors.push(e.message));
    await p.route('**/*', route => {
      const { origin, pathname } = new URL(route.request().url());
      if (origin !== 'http://localhost') return route.abort();
      return route.fulfill({ path: root + pathname.slice(1) + (pathname.endsWith('/') ? 'index.html' : '') });
    });
    const click = s => p.locator(s).first().click();
    for (const page of ['', 'pixel-belt/']) {
      await p.goto('http://localhost' + path + page);
      const primary = p.locator('.install .primary');
      assert.equal(await primary.getAttribute('data-store'), device === 'Android' ? 'android' : 'ios');
      await click('.more-stores');
      for (const [store, dest] of Object.entries({
        ios: 'https://apps.apple.com/app/id6832396570',
        android: 'https://play.google.com/store/apps/details?id=com.dohyplate.pixelbelt',
        one: 'https://m.onestore.co.kr/v2/ko-kr/app/0001012041',
      })) {
        const a = p.locator(`[data-store="${store}"]`);
        assert.equal(await a.getAttribute('href'), dest);
        assert(await a.isVisible());
      }
      await click('[data-toss]');
      await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => window.copy = text } }));
      await click('[data-copy]');
      assert.equal(await p.evaluate(() => window.copy), '픽셀 벨트');
      await click('.more-stores');
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    await p.waitForSelector('.trial.ready');
    assert(await p.locator('.nav a[lang]').evaluate(a => a.getBoundingClientRect().right <= innerWidth));
    assert.equal(await p.locator('.residents li').count(), 77);
    assert(await p.locator('.trial-picks').evaluate(e => e.getBoundingClientRect().bottom <= innerHeight));
    for (const key of ['seagull', 'last-slot-v1']) {
      if (key !== 'seagull') {
        await click('[data-switch]');
        await p.waitForSelector('[data-move="slot"]');
        assert((await p.locator('.nav a[lang]').getAttribute('href')).endsWith('#last-slot-v1'));
        assert.match(await p.locator('[data-trial] canvas').getAttribute('aria-label'), path === '/' ? /갈색.*빨강.*파랑/ : /brown.*red.*blue/i);
      }
      for (const [pair, expected] of Object.entries(data[key].results)) {
        for (const move of pair.split('-')) await click(`[data-move="${move}"]`);
        assert.equal(await p.locator('.trial-status.solved').count(), +expected.success);
        assert.deepEqual((await p.locator('.trial-status').innerText()).match(/\d+/g).map(Number), [expected.cleared, expected.returned]);
        assert.match(await p.locator('.trial-picks').innerText(), new RegExp(`${expected.empty}/${data[key].slots}`));
        await click('[data-change]');
      }
    }
    await click('.nav a[lang]');
    await p.waitForSelector('[data-move="slot"]');
    assert.equal(new URL(p.url()).hash, '#last-slot-v1');
    await p.route('**/art.json', route => route.abort(), { times: 1 });
    await p.reload();
    assert((await p.locator('.nav a[lang]').getAttribute('href')).endsWith('#last-slot-v1'));
    await p.emulateMedia({ reducedMotion: 'no-preference' });
    await p.reload();
    await click('[data-move="slot"]');
    await click('[data-move="0"]');
    await p.locator('.nav a[lang]').focus();
    await p.waitForSelector('.trial-status.solved');
    assert(await p.locator('.nav a[lang]').evaluate(a => document.activeElement === a));
    await p.close();
    console.log(`${device} ${path} · 설치 경로와 23개 순서 통과`);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}

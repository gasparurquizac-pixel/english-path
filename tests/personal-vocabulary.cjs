const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const key = 'klevy-personal-vocabulary-v1';
    await page.addInitScript(key => {
      if (localStorage.getItem(key)) return;
      const cards = Array.from({ length: 13 }, (_, id) => ({
        id, term: 'English ' + id, translation: 'Español ' + id,
        example: 'Example ' + id, due: id === 12 ? 1 : 0, review: ['', ''],
      }));
      localStorage.setItem(key, JSON.stringify({ file: 'test-only', cards }));
    }, key);
    await page.goto(process.env.KLEVY_TEST_URL || 'http://127.0.0.1:8000/ingles.html');
    async function openVocabulary() {
      await page.click('#nav-learning');
      await page.click('#learning-vocabulary');
    }
    await openVocabulary();
    await page.getByRole('button', { name: 'Practicar 10 expresiones' }).click();
    assert.equal(await page.locator('#pv-prompt').textContent(), 'Español 12');
    for (let i = 0; i < 10; i++) {
      assert.equal(await page.locator('#pv-answer').count(), 0);
      await page.getByRole('button', { name: 'Ver expresión en inglés' }).click();
      assert.equal(await page.locator('#pv-answer').textContent(), 'English ' + (i === 0 ? 12 : i - 1));
      await page.getByRole('button', { name: i === 0 ? 'Me costó' : 'La recordé' }).click();
    }
    assert.match(await page.locator('#pv-practice').textContent(), /Recordaste 9 de 10/);
    assert.match(await page.locator('#pv-practice li').textContent(), /English 12/);
    await page.reload();
    await openVocabulary();
    assert.match(await page.locator('#pv-count').textContent(), /3 para practicar.*10 repasos sin enviar/);
    const pending = await page.evaluate(key => JSON.parse(localStorage.getItem(key)).cards.find(card => card.id === 12).pending, key);
    assert.equal(pending.after[0], '🔁 Repasar');
    await page.getByRole('button', { name: 'Inglés a español' }).click();
    assert.equal(await page.locator('#pv-prompt').textContent(), 'English 9');
    console.log('PASS personal vocabulary session size, order, both directions and persisted pending reviews.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

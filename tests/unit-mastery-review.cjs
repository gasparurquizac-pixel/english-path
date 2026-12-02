const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const url = process.env.KLEVY_TEST_URL || 'http://127.0.0.1:8000/ingles.html';

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    await page.goto(url);
    await page.waitForFunction(() => window.klevyBackup);
    const topic = await page.evaluate(() => {
      const unit = englishLessons.B1.find(item => item.id === 'compare');
      const rows = englishStudy.recordsFor('B1', unit);
      const first = rows[0];
      const sameBlock = rows.filter(row => row.type === first.type && row.q[5]?.topic === first.q[5]?.topic);
      if (sameBlock.length < 5) throw new Error('Expected five exercises in the review fixture');
      sameBlock.slice(0, 5).forEach(({ type, index }, i) => {
        state.practice['B1:' + type + ':' + index] = { correct: i < 3, attempts: 1 };
      });
      state.study.read['B1:compare'] = true;
      state.study.checks['B1:compare'] = unit.check[2];
      if (!save()) throw new Error('Could not save test progress');
      return first.q[5].topic;
    });

    async function openPracticeStep() {
      await page.click('#nav-explore');
      await page.click('details:has(#explore-route) summary');
      await page.click('#explore-route');
      await page.click('details:has(.study-grid) summary');
      await page.click('[data-unit="compare"]');
      await page.click('.simple-next');
      await page.click('.simple-next');
    }

    await openPracticeStep();
    assert.match(await page.locator('#study-unit-feedback').textContent(), /3 de 5.*60 %/);
    await page.click('#study-review-errors');
    assert.equal(await page.inputValue('#ep-mode'), 'errors');
    assert.equal(await page.inputValue('#ep-topic'), topic);
    await page.click('#ep-start');
    const choice = await page.evaluate(() => {
      const index = session.ids[session.index];
      if (state.practice['B1:' + session.type + ':' + index]?.correct !== false) {
        throw new Error('Review selected an exercise without a pending error');
      }
      return data.B1[session.type][index][2];
    });
    await page.click('[data-answer="' + choice + '"]');
    await openPracticeStep();
    assert.match(await page.locator('#study-unit-feedback').textContent(), /4 de 5.*80 %.*Dominio demostrado/);
    await page.reload();
    await openPracticeStep();
    assert.match(await page.locator('#study-unit-feedback').textContent(), /4 de 5.*80 %.*Dominio demostrado/);
    console.log('PASS unit error review, mastery threshold and reload persistence on mobile.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });

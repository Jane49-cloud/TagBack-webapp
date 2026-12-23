import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  await mkdir('out', { recursive:true });
  for (const width of [320,390,768,1280]) {
    const page = await browser.newPage({ viewport:{width,height:width === 1280 ? 720 : 820} });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('request', req => { if (req.url().startsWith('http')) errors.push(req.url()); });
    await page.goto(pathToFileURL('out/Homuway.html').href);
    const button = page.locator('button');
    await page.locator('input').fill('  ');
    assert.ok(await button.isDisabled());
    await page.locator('input').fill('Green travel bag');
    for (const [i,title] of ['Create a digital tag','Your bag is missing','You found a bag','A finder wrote to you','Back where it belongs'].entries()) {
      await page.getByRole('heading',{name:title}).waitFor();
      if (i > 0) assert.ok(await page.locator('h1').evaluate(el => el === document.activeElement));
      assert.equal(await page.locator('.journey-scene strong').innerText(), 'Green travel bag');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Overflow at '+width);
      if (i===2) {
        await page.locator('textarea').fill(' ');
        assert.ok(await button.isDisabled());
        await page.locator('textarea').fill('Your bag is safe at the station information desk.');
      }
      if (i===3) assert.equal(await page.locator('blockquote').innerText(),'Your bag is safe at the station information desk.');
      await page.screenshot({path:'out/demo-'+width+'-'+i+'.png',fullPage:true});
      if (width === 768) {
        await page.keyboard.press('Tab');
        assert.ok(await button.evaluate(el => el === document.activeElement));
        await page.keyboard.press('Enter');
      } else await button.click();
    }
    await page.getByRole('heading',{name:'Create a digital tag'}).waitFor();
    assert.equal(await page.locator('input').inputValue(), 'Blue backpack');
    assert.deepEqual(errors, []);
    console.log('Recovery, reset, offline and width checks passed at',width);
    await page.close();
  }
} finally { await browser.close(); }

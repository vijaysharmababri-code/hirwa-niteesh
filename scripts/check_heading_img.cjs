const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 600, height: 800 });
  
  await page.goto('http://localhost:4173/?opened=true', { waitUntil: 'networkidle0' });
  await page.waitForSelector('#love-story-title');
  
  const el = await page.$('#love-story-title');
  const box = await el.boundingBox();
  console.log('Bounding box:', box);
  
  const outDir = path.join(__dirname, '..', 'screenshots_recreated');
  await el.screenshot({ path: path.join(outDir, 'heading_actual.png') });
  console.log('Saved heading_actual.png');
  
  await browser.close();
})();

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testFontRendering() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 932 });

  await page.goto('http://localhost:4173/?opened=true', { waitUntil: 'networkidle0' });

  await page.waitForSelector('section');
  await new Promise(r => setTimeout(r, 1200));

  // Check computed font-family
  const fontInfo = await page.evaluate(() => {
    const heading = document.getElementById('love-story-title');
    const normalText = document.querySelector('section[aria-labelledby="love-story-title"] p');
    return {
      headingFont: heading ? window.getComputedStyle(heading).fontFamily : null,
      normalTextFont: normalText ? window.getComputedStyle(normalText).fontFamily : null,
    };
  });

  console.log('Computed Font Info:', fontInfo);

  // Scroll to Love Story
  await page.evaluate(() => {
    const section = document.querySelector('section[aria-labelledby="love-story-title"]');
    if (section) section.scrollIntoView({ behavior: 'instant', block: 'start' });
  });

  await new Promise(r => setTimeout(r, 1000));

  const outDir = path.join(__dirname, '..', 'screenshots_recreated');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  await page.screenshot({ path: path.join(outDir, 'new_fonts_preview.png') });
  console.log('Saved new_fonts_preview.png');

  await browser.close();
}

testFontRendering().catch(err => {
  console.error(err);
  process.exit(1);
});

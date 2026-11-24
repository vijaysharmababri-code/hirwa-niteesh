const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testSunsetHeartSlide() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 932 });

  await page.goto('http://localhost:4173/?opened=true', { waitUntil: 'networkidle0' });

  await page.waitForSelector('section');
  await new Promise(r => setTimeout(r, 1000));

  await page.evaluate(() => {
    const section = document.querySelector('section[aria-labelledby="love-story-title"]');
    if (section) section.scrollIntoView({ behavior: 'instant', block: 'start' });
  });

  await new Promise(r => setTimeout(r, 500));

  // Click next button 4 times to show slide 5 (sunset heart)
  await page.evaluate(() => {
    const nextBtn = document.querySelector('button[aria-label="Next photo"]');
    if (nextBtn) {
      for (let i = 0; i < 4; i++) {
        setTimeout(() => nextBtn.click(), i * 180);
      }
    }
  });

  await new Promise(r => setTimeout(r, 1500));

  const outDir = path.join(__dirname, '..', 'screenshots_recreated');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  await page.screenshot({ path: path.join(outDir, 'polaroid_slide5_sunset_heart.png') });
  console.log('Saved polaroid_slide5_sunset_heart.png');

  await browser.close();
}

testSunsetHeartSlide().catch(err => {
  console.error(err);
  process.exit(1);
});

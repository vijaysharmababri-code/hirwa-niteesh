const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testHeartRevealContent() {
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

  // Find the CountdownSection
  await page.evaluate(() => {
    const el = document.querySelector('h2');
    const sections = Array.from(document.querySelectorAll('section'));
    const countdownSec = sections.find(s => s.textContent.includes('A Special Reveal'));
    if (countdownSec) countdownSec.scrollIntoView({ behavior: 'instant', block: 'start' });
  });

  await new Promise(r => setTimeout(r, 600));

  // Click on the heart canvas or trigger scratch reveal
  await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const pointerDown = new PointerEvent('pointerdown', {
        clientX: rect.left + rect.width / 2,
        clientY: rect.top + rect.height / 2,
        bubbles: true,
        button: 0
      });
      canvas.dispatchEvent(pointerDown);
      
      // Also scratch several points across the heart
      for (let i = 0; i < 20; i++) {
        const move = new PointerEvent('pointermove', {
          clientX: rect.left + rect.width * (0.2 + (i / 25)),
          clientY: rect.top + rect.height * (0.3 + ((i % 5) * 0.1)),
          bubbles: true
        });
        canvas.dispatchEvent(move);
      }
      
      const pointerUp = new PointerEvent('pointerup', { bubbles: true });
      canvas.dispatchEvent(pointerUp);
    }
  });

  await new Promise(r => setTimeout(r, 1200));

  const outDir = path.join(__dirname, '..', 'screenshots_recreated');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  await page.screenshot({ path: path.join(outDir, 'heart_revealed_date_only.png') });
  console.log('Saved heart_revealed_date_only.png');

  await browser.close();
}

testHeartRevealContent().catch(err => {
  console.error(err);
  process.exit(1);
});

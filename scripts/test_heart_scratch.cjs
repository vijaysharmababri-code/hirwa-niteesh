const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

async function testHeartScratch() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 430, height: 932 }); // Mobile viewport like user screenshot

  // Navigate to site bypassing opening screen
  await page.goto('http://localhost:4173/?opened=true', { waitUntil: 'networkidle0' });

  // Wait for countdown section
  await page.waitForSelector('section');
  await new Promise(r => setTimeout(r, 1500));

  // Scroll to CountdownSection
  await page.evaluate(() => {
    const el = document.querySelector('section');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });

  await new Promise(r => setTimeout(r, 800));

  // Take screenshot of pink glitz heart card (before scratch)
  const outDir = path.join(__dirname, '..', 'screenshots_recreated');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  await page.screenshot({ path: path.join(outDir, 'heart_scratch_before.png') });
  console.log('Saved heart_scratch_before.png');

  // Trigger scratch or tap reveal
  await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const rect = canvas.getBoundingClientRect();
      const pointerDown = new PointerEvent('pointerdown', {
        clientX: rect.left + rect.width / 2,
        clientY: rect.top + rect.height / 2,
        bubbles: true
      });
      canvas.dispatchEvent(pointerDown);
    }
    // Also click the instant reveal button to trigger full reveal & confetti
    const btn = Array.from(document.querySelectorAll('button')).find(b => b.textContent.includes('reveal instantly'));
    if (btn) btn.click();
  });

  await new Promise(r => setTimeout(r, 1200));

  await page.screenshot({ path: path.join(outDir, 'heart_scratch_revealed.png') });
  console.log('Saved heart_scratch_revealed.png');

  await browser.close();
}

testHeartScratch().catch(err => {
  console.error(err);
  process.exit(1);
});

const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: 'new' });
  const page = await browser.newPage();
  await page.setViewport({ width: 800, height: 600 });
  
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        @font-face {
          font-family: 'Australian Mirages';
          src: url('http://localhost:4173/fonts/AustralianMirages.ttf') format('truetype');
        }
        @font-face {
          font-family: 'Kurale';
          src: url('http://localhost:4173/fonts/Kurale-Regular.ttf') format('truetype');
        }
        body { background: #fff; padding: 40px; }
        .row { margin-bottom: 30px; }
        .label { font-family: sans-serif; font-size: 14px; color: #888; margin-bottom: 5px; }
        .text-mirages { font-family: 'Australian Mirages', cursive; font-size: 48px; color: #831843; }
        .text-vibes { font-family: 'Great Vibes', cursive; font-size: 48px; color: #831843; }
        .text-kurale { font-family: 'Kurale', serif; font-size: 24px; color: #222; }
        .text-garamond { font-family: 'Cormorant Garamond', serif; font-size: 24px; color: #222; }
      </style>
      <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond&display=swap" rel="stylesheet">
    </head>
    <body>
      <div class="row">
        <div class="label">Australian Mirages (Custom Font):</div>
        <div class="text-mirages">From Little Moments to a Lifetime of Love</div>
      </div>
      <div class="row">
        <div class="label">Great Vibes (Old Font):</div>
        <div class="text-vibes">From Little Moments to a Lifetime of Love</div>
      </div>
      <div class="row">
        <div class="label">Kurale (Custom Font):</div>
        <div class="text-kurale">“A little laughter, a little adventure, countless memories, and a love that was always meant to be.”</div>
      </div>
      <div class="row">
        <div class="label">Cormorant Garamond (Old Font):</div>
        <div class="text-garamond">“A little laughter, a little adventure, countless memories, and a love that was always meant to be.”</div>
      </div>
    </body>
    </html>
  `, { waitUntil: 'networkidle0' });

  await new Promise(r => setTimeout(r, 1000));

  const outDir = path.join(__dirname, '..', 'screenshots_recreated');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  await page.screenshot({ path: path.join(outDir, 'font_comparison.png') });
  console.log('Saved font_comparison.png');

  await browser.close();
})();

const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: 'new' });
  const page = await browser.newPage();
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        @font-face {
          font-family: 'Australian Mirages';
          src: url('http://localhost:5173/fonts/AustralianMirages.ttf') format('truetype');
          font-weight: normal;
        }
        @font-face {
          font-family: 'Australian Mirages AllWeights';
          src: url('http://localhost:5173/fonts/AustralianMirages.ttf') format('truetype');
          font-weight: 100 900;
        }
        h2.fallback-bold {
          font-family: 'Australian Mirages', 'Great Vibes', cursive;
          font-weight: bold;
        }
        h2.allweights-bold {
          font-family: 'Australian Mirages AllWeights', 'Great Vibes', cursive;
          font-weight: bold;
        }
        h2.great-vibes {
          font-family: 'Great Vibes', cursive;
          font-weight: bold;
        }
      </style>
      <link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
    </head>
    <body>
      <h2 id="t1" class="fallback-bold">From Little Moments</h2>
      <h2 id="t2" class="allweights-bold">From Little Moments</h2>
      <h2 id="t3" class="great-vibes">From Little Moments</h2>
    </body>
    </html>
  `, { waitUntil: 'networkidle0' });

  const result = await page.evaluate(async () => {
    await document.fonts.ready;
    const t1 = document.getElementById('t1').offsetWidth;
    const t2 = document.getElementById('t2').offsetWidth;
    const t3 = document.getElementById('t3').offsetWidth;
    return {
      fallbackBoldWidth: t1,
      allweightsBoldWidth: t2,
      greatVibesWidth: t3,
      matchesGreatVibes: t1 === t3,
      allweightsMatchesGreatVibes: t2 === t3
    };
  });
  console.log('Result:', result);
  await browser.close();
})();

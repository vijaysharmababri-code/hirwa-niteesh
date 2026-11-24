const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: 'new' });
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.text()));
  
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        @font-face {
          font-family: 'Australian Mirages';
          src: url('http://localhost:5173/fonts/AustralianMirages.ttf') format('truetype');
        }
        h2 {
          font-family: 'Australian Mirages';
          font-size: 32px;
        }
      </style>
    </head>
    <body>
      <h2 id="t">From Little Moments</h2>
    </body>
    </html>
  `, { waitUntil: 'networkidle0' });

  const result = await page.evaluate(async () => {
    try {
      const f = new FontFace('TestMirages', "url('http://localhost:5173/fonts/AustralianMirages.ttf')");
      await f.load();
      document.fonts.add(f);
      console.log('FontFace loaded successfully! Status:', f.status);
    } catch (err) {
      console.log('FontFace load error:', err.message);
    }
    const t = document.getElementById('t');
    return {
      offsetWidth: t.offsetWidth,
      fontFamily: getComputedStyle(t).fontFamily
    };
  });
  console.log('Result:', result);
  await browser.close();
})();

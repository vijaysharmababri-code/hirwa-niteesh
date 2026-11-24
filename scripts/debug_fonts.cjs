const puppeteer = require('puppeteer-core');
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

(async () => {
  const browser = await puppeteer.launch({ executablePath: CHROME_PATH, headless: 'new' });
  const page = await browser.newPage();
  
  const failedRequests = [];
  page.on('requestfailed', req => failedRequests.push(req.url()));
  
  await page.goto('http://localhost:4173/?opened=true', { waitUntil: 'networkidle0' });
  
  const fontStatus = await page.evaluate(async () => {
    await document.fonts.ready;
    const fonts = [];
    document.fonts.forEach(f => {
      fonts.push({ family: f.family, status: f.status });
    });
    const checkMirages = document.fonts.check('24px "Australian Mirages"');
    const checkKurale = document.fonts.check('16px "Kurale"');
    
    let loadMiragesErr = null;
    let loadKuraleErr = null;
    try { await document.fonts.load('24px "Australian Mirages"'); } catch(e) { loadMiragesErr = e.message; }
    try { await document.fonts.load('16px "Kurale"'); } catch(e) { loadKuraleErr = e.message; }
    
    // Check computed styles on elements
    const heading = document.getElementById('love-story-title');
    const headingComputed = heading ? getComputedStyle(heading).fontFamily : null;

    const caption = document.querySelector('figcaption p');
    const captionComputed = caption ? getComputedStyle(caption).fontFamily : null;

    return { fonts, checkMirages, checkKurale, loadMiragesErr, loadKuraleErr, headingComputed, captionComputed };
  });
  
  console.log('Font Status:', JSON.stringify(fontStatus, null, 2));
  console.log('Failed Requests:', failedRequests);
  await browser.close();
})();

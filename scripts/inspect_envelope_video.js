import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.resolve('screenshots/envelope_frames');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function run() {
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1080, height: 1920 });

  await page.setContent(`
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body, html { margin: 0; padding: 0; background: #000; overflow: hidden; }
          video { width: 100vw; height: 100vh; object-fit: contain; }
        </style>
      </head>
      <body>
        <video id="vid" src="http://localhost:4173/assets/evalope%20intro-final.mp4" playsinline muted></video>
      </body>
    </html>
  `);

  const info = await page.evaluate(async () => {
    const v = document.getElementById('vid');
    await new Promise((resolve) => {
      v.onloadedmetadata = resolve;
    });
    return {
      duration: v.duration,
      width: v.videoWidth,
      height: v.videoHeight,
    };
  });

  console.log('Video Metadata:', info);

  // Capture frames at different timestamps
  const timestamps = [0, info.duration * 0.25, info.duration * 0.5, info.duration * 0.75, Math.max(0, info.duration - 0.2)];
  for (let i = 0; i < timestamps.length; i++) {
    const t = timestamps[i];
    await page.evaluate(async (time) => {
      const v = document.getElementById('vid');
      v.currentTime = time;
      await new Promise((resolve) => {
        v.onseeked = resolve;
      });
    }, t);

    const framePath = path.join(outDir, `frame_${i}_t${t.toFixed(1)}s.png`);
    await page.screenshot({ path: framePath });
    console.log(`Saved frame at ${t.toFixed(1)}s -> ${framePath}`);
  }

  await browser.close();
}

run().catch(console.error);

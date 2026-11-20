import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.resolve('screenshots_recreated');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

async function run() {
  console.log('Launching Chrome via Puppeteer-core...');
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--hide-scrollbars'],
  });

  const page = await browser.newPage();

  // 1. DESKTOP VIEWPORT
  await page.setViewport({ width: 1440, height: 900 });
  console.log('Navigating to http://localhost:4173/ ...');
  await page.goto('http://localhost:4173/', { waitUntil: 'networkidle0' });

  // Capture opening screen
  await page.screenshot({ path: path.join(outDir, '01_desktop_opening.png') });
  console.log('Saved 01_desktop_opening.png');

  // Click logo to open
  const logoBtn = await page.$('button[aria-label="Open invitation"]');
  if (logoBtn) {
    await logoBtn.click();
    console.log('Clicked open invitation button...');
  }
  await new Promise((r) => setTimeout(r, 2600));

  // Capture Hero section
  await page.screenshot({ path: path.join(outDir, '02_desktop_hero.png') });
  console.log('Saved 02_desktop_hero.png');

  // Scroll to Countdown / Scratch Card section
  await page.evaluate(() => {
    window.scrollTo({ top: 900, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '03_desktop_scratch_card.png') });
  console.log('Saved 03_desktop_scratch_card.png');

  // Scratch the scratch card
  const canvas = await page.$('canvas');
  if (canvas) {
    const box = await canvas.boundingBox();
    if (box) {
      console.log('Scratching card on canvas...');
      for (let y = box.y + 20; y < box.y + box.height - 20; y += 15) {
        await page.mouse.move(box.x + 20, y);
        await page.mouse.down();
        await page.mouse.move(box.x + box.width - 20, y, { steps: 10 });
        await page.mouse.up();
      }
      await new Promise((r) => setTimeout(r, 800));
    }
  }
  await page.screenshot({ path: path.join(outDir, '04_desktop_countdown_revealed.png') });
  console.log('Saved 04_desktop_countdown_revealed.png');

  // Scroll to Events Section
  await page.evaluate(() => {
    window.scrollTo({ top: 1600, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '05_desktop_events_part1.png') });
  console.log('Saved 05_desktop_events_part1.png');

  await page.evaluate(() => {
    window.scrollTo({ top: 2500, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '06_desktop_events_part2.png') });
  console.log('Saved 06_desktop_events_part2.png');

  // Scroll to Family Section
  await page.evaluate(() => {
    window.scrollTo({ top: 3400, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '07_desktop_family_blessings.png') });
  console.log('Saved 07_desktop_family_blessings.png');

  // Scroll to Venue Section
  await page.evaluate(() => {
    window.scrollTo({ top: 4100, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '08_desktop_venue_map.png') });
  console.log('Saved 08_desktop_venue_map.png');

  // Scroll to RSVP Section
  await page.evaluate(() => {
    window.scrollTo({ top: 4800, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '09_desktop_rsvp_form.png') });
  console.log('Saved 09_desktop_rsvp_form.png');

  // Fill and submit RSVP
  const nameInput = await page.$('input[placeholder="e.g. Ananya Sharma"]');
  if (nameInput) await nameInput.type('Rajesh & Sunita Mehra');
  const phoneInput = await page.$('input[placeholder="+91 98765 43210"]');
  if (phoneInput) await phoneInput.type('+91 98111 22334');
  const rsvpSubmitBtn = await page.$('button[type="submit"]');
  if (rsvpSubmitBtn) {
    await rsvpSubmitBtn.click();
    console.log('Submitted RSVP form...');
    await new Promise((r) => setTimeout(r, 1000));
  }
  await page.screenshot({ path: path.join(outDir, '10_desktop_rsvp_submitted.png') });
  console.log('Saved 10_desktop_rsvp_submitted.png');

  // Scroll to Footer
  await page.evaluate(() => {
    window.scrollTo({ top: 5800, behavior: 'instant' });
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '11_desktop_footer.png') });
  console.log('Saved 11_desktop_footer.png');

  // 2. MOBILE VIEWPORT (390x844)
  console.log('Testing Mobile Viewport (390x844)...');
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.goto('http://localhost:4173/?opened=true', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 800));

  await page.screenshot({ path: path.join(outDir, '12_mobile_hero.png') });
  console.log('Saved 12_mobile_hero.png');

  await page.evaluate(() => window.scrollTo({ top: 850, behavior: 'instant' }));
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '13_mobile_countdown.png') });
  console.log('Saved 13_mobile_countdown.png');

  await page.evaluate(() => window.scrollTo({ top: 1500, behavior: 'instant' }));
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '14_mobile_event_haldi.png') });
  console.log('Saved 14_mobile_event_haldi.png');

  await page.evaluate(() => window.scrollTo({ top: 3800, behavior: 'instant' }));
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '15_mobile_venue.png') });
  console.log('Saved 15_mobile_venue.png');

  await page.evaluate(() => window.scrollTo({ top: 4800, behavior: 'instant' }));
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: path.join(outDir, '16_mobile_rsvp.png') });
  console.log('Saved 16_mobile_rsvp.png');

  await browser.close();
  console.log('All views successfully captured!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

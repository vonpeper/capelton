import http from 'http';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';

async function captureFooter() {
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9222',
    '--user-data-dir=/tmp/chrome-foot-' + Date.now(),
    '--window-size=1440,900',
    'about:blank'
  ]);

  let versionData = null;
  for (let i = 0; i < 20; i++) {
    try {
      versionData = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9222/json/version', res => {
          let d = '';
          res.on('data', c => d += c);
          res.on('end', () => resolve(JSON.parse(d)));
        });
        req.on('error', reject);
      });
      if (versionData) break;
    } catch (e) {
      await new Promise(r => setTimeout(r, 400));
    }
  }

  const browser = await puppeteer.connect({
    browserWSEndpoint: versionData.webSocketDebuggerUrl,
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();
  await page.goto('https://capelton.us', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 2000));

  const allFooters = await page.$$('footer');
  console.log('Total footers found on page:', allFooters.length);

  const footer = await page.$('footer');
  if (footer) {
    await footer.screenshot({ path: '/tmp/capelton-us-footer-element.png' });
    console.log('Footer element screenshot saved');
  }

  await browser.close();
  chrome.kill();
}
captureFooter();

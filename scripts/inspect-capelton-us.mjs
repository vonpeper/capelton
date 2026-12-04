import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';

async function main() {
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9222',
    '--user-data-dir=/tmp/chrome-test-' + Date.now(),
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
  console.log("Navigating to https://capelton.us...");
  await page.goto("https://capelton.us", { waitUntil: "networkidle2" });
  await new Promise(r => setTimeout(r, 2000));

  const pageInfo = await page.evaluate(() => {
    const headers = Array.from(document.querySelectorAll("header")).map(h => ({
      text: h.innerText.slice(0, 150),
      className: h.className,
      rect: h.getBoundingClientRect()
    }));
    const footers = Array.from(document.querySelectorAll("footer")).map(f => ({
      text: f.innerText.slice(0, 150),
      className: f.className,
      rect: f.getBoundingClientRect()
    }));
    const whatsapp = Array.from(document.querySelectorAll('a[href*="whatsapp"], a[href*="wa.link"], [aria-label*="WhatsApp"], [title*="WhatsApp"]')).map(el => ({
      href: el.getAttribute('href'),
      text: el.innerText
    }));
    const buttons = Array.from(document.querySelectorAll("header button, header a")).map(b => ({
      text: b.innerText.trim().replace(/\n+/g, ' '),
      tag: b.tagName,
      rect: { width: b.offsetWidth, height: b.offsetHeight }
    }));
    return {
      title: document.title,
      headerCount: headers.length,
      headers,
      footerCount: footers.length,
      footers,
      whatsappCount: whatsapp.length,
      whatsapp,
      headerButtons: buttons
    };
  });

  console.log("Page Info:", JSON.stringify(pageInfo, null, 2));

  await page.screenshot({ path: '/tmp/capelton-us-live.png', fullPage: false });
  console.log("Screenshot saved to /tmp/capelton-us-live.png");

  await browser.close();
  chrome.kill();
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

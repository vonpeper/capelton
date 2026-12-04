import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';

const PORT = 4699;
const OUT_DIR = path.resolve('out');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath.endsWith('/')) reqPath += 'index.html';
  let filePath = path.join(OUT_DIR, reqPath);

  if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath += '.html';
  } else if (!fs.existsSync(filePath) && fs.existsSync(path.join(filePath, 'index.html'))) {
    filePath = path.join(filePath, 'index.html');
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(PORT, async () => {
  console.log(`Static server running at http://127.0.0.1:${PORT}`);

  const debugPort = 9244;
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new',
    '--disable-gpu',
    `--remote-debugging-port=${debugPort}`,
    '--user-data-dir=/tmp/chrome-wa-audit-' + Date.now(),
    '--window-size=1440,900',
    'about:blank'
  ]);

  let versionData = null;
  for (let i = 0; i < 25; i++) {
    try {
      versionData = await new Promise((resolve, reject) => {
        const req = http.get(`http://127.0.0.1:${debugPort}/json/version`, r => {
          let d = '';
          r.on('data', c => d += c);
          r.on('end', () => resolve(JSON.parse(d)));
        });
        req.on('error', reject);
      });
      if (versionData) break;
    } catch (e) {
      await new Promise(r => setTimeout(r, 300));
    }
  }

  if (!versionData) {
    console.error('Failed to connect to Chrome debugging port');
    chrome.kill();
    server.close();
    process.exit(1);
  }

  const browser = await puppeteer.connect({ browserWSEndpoint: versionData.webSocketDebuggerUrl });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleLogs = [];
  page.on('console', msg => consoleLogs.push({ type: msg.type(), text: msg.text() }));

  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'domcontentloaded' });

  // 1. Verify GTM script in head
  const headGTM = await page.evaluate(() => {
    const s = document.querySelector('head script#gtm-script');
    return {
      exists: !!s,
      snippet: s ? s.textContent.slice(0, 100) : null
    };
  });
  console.log('1. GTM Script in <head>:', headGTM.exists ? 'PASS ✓' : 'FAIL ✗', headGTM.snippet);

  // 2. Verify GTM noscript iframe in body
  const bodyNoscript = await page.evaluate(() => {
    const ns = document.querySelector('body noscript');
    return {
      exists: !!ns,
      hasIframe: ns ? (ns.textContent || '').includes('googletagmanager.com/ns.html?id=GTM-PLPC86J') : false,
      content: ns ? ns.textContent : null
    };
  });
  console.log('2. GTM Noscript in <body>:', (bodyNoscript.exists && bodyNoscript.hasIframe) ? 'PASS ✓' : 'FAIL ✗', bodyNoscript.content);

  // 3. Verify dataLayer initialized
  const dlCheck = await page.evaluate(() => {
    return {
      isArray: Array.isArray(window.dataLayer),
      length: window.dataLayer ? window.dataLayer.length : 0,
      events: window.dataLayer ? window.dataLayer.map(e => e.event).filter(Boolean) : []
    };
  });
  console.log('3. window.dataLayer initialized:', dlCheck.isArray ? 'PASS ✓' : 'FAIL ✗', dlCheck.events);

  // 4. Audit all WhatsApp links on home page
  const waAudit = await page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a'));
    const results = [];
    for (const a of anchors) {
      const href = a.getAttribute('href') || '';
      if (href.includes('wa.link') || href.includes('wa.me') || href.includes('whatsapp.com')) {
        results.push({
          href,
          target: a.getAttribute('target'),
          rel: a.getAttribute('rel'),
          text: a.textContent.trim().slice(0, 40),
          isWaLink: href.includes('wa.link'),
          isWaMe: href.includes('wa.me'),
          isApiWa: href.includes('api.whatsapp.com')
        });
      }
    }
    return results;
  });

  console.log(`4. WhatsApp links found in DOM: ${waAudit.length}`);
  const invalidUrls = waAudit.filter(l => !l.isWaLink);
  console.log(`   Links using wa.link: ${waAudit.filter(l => l.isWaLink).length}/${waAudit.length}`);
  console.log(`   Links using api.whatsapp.com: ${waAudit.filter(l => l.isApiWa).length} (MUST BE 0)`);
  console.log(`   Links using wa.me: ${waAudit.filter(l => l.isWaMe).length} (MUST BE 0)`);

  // 5. Test clicking a WhatsApp link and check dataLayer push
  const clickResult = await page.evaluate(() => {
    const targetLink = document.querySelector('a[href*="wa.link"]');
    if (!targetLink) return { error: 'No wa.link found' };

    // Intercept navigation by temporarily replacing href
    const savedHref = targetLink.getAttribute('href');
    targetLink.setAttribute('href', '#');
    targetLink.click();
    targetLink.setAttribute('href', savedHref);

    const waEvents = (window.dataLayer || []).filter(e => e.event === 'whatsapp_click');
    return {
      clicked: true,
      waEventsCount: waEvents.length,
      lastEvent: waEvents[waEvents.length - 1]
    };
  });

  console.log('5. Clicking a WhatsApp CTA:');
  console.log(`   Dispatched 'whatsapp_click': ${clickResult.waEventsCount > 0 ? 'PASS ✓' : 'FAIL ✗'}`);
  console.log('   DataLayer event object:', JSON.stringify(clickResult.lastEvent, null, 2));

  await browser.close();
  chrome.kill();
  server.close();

  const success = headGTM.exists && bodyNoscript.hasIframe && dlCheck.isArray && invalidUrls.length === 0 && clickResult.waEventsCount > 0;
  if (success) {
    console.log('\n=============================================');
    console.log('>>> ALL 5 AUDIT REQUIREMENTS VERIFIED! <<<');
    console.log('=============================================\n');
    process.exit(0);
  } else {
    console.error('Audit failed!');
    process.exit(1);
  }
});

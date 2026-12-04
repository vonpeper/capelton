import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';

const PORT = 4567;
const OUT_DIR = path.resolve('out');
const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683';

// Simple static server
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

  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9223',
    '--user-data-dir=/tmp/chrome-fase6-' + Date.now(),
    '--window-size=1440,900',
    'about:blank'
  ]);

  let versionData = null;
  for (let i = 0; i < 25; i++) {
    try {
      versionData = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9223/json/version', r => {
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

  const browser = await puppeteer.connect({
    browserWSEndpoint: versionData.webSocketDebuggerUrl,
    defaultViewport: { width: 1440, height: 900 }
  });

  const page = await browser.newPage();

  // 1. Home page Hero & Category grid
  console.log('Navigating to Home...');
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase6_live_hero.png') });
  console.log('Saved fase6_live_hero.png');

  // Comparador
  console.log('Scrolling to Comparador...');
  const comparador = await page.$('#comparador');
  if (comparador) {
    await comparador.scrollIntoView();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase6_live_comparador.png') });
    console.log('Saved fase6_live_comparador.png');
  }

  // Modalidades (Venta / Renta)
  console.log('Scrolling to Modalidades...');
  const modalidades = await page.$('#modalidades');
  if (modalidades) {
    await modalidades.scrollIntoView();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase6_live_modalidades.png') });
    console.log('Saved fase6_live_modalidades.png');
  }

  // Asesoría / Chat simulator
  console.log('Scrolling to Asesoría...');
  const asesoria = await page.$('#asesoria');
  if (asesoria) {
    await asesoria.scrollIntoView();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase6_live_chat_simulator.png') });
    console.log('Saved fase6_live_chat_simulator.png');
  }

  // 2. Nosotros page
  console.log('Navigating to Nosotros...');
  await page.goto(`http://127.0.0.1:${PORT}/nosotros`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase6_live_nosotros_hero.png') });
  console.log('Saved fase6_live_nosotros_hero.png');

  const porQue = await page.$('#por-que-capelton');
  if (porQue) {
    await porQue.scrollIntoView();
    await new Promise(r => setTimeout(r, 1000));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase6_live_nosotros_distingue.png') });
    console.log('Saved fase6_live_nosotros_distingue.png');
  }

  await browser.close();
  chrome.kill();
  server.close();
  console.log('Verification completed successfully!');
  process.exit(0);
});

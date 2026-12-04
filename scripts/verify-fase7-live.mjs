import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import puppeteer from 'puppeteer-core';

const PORT = 4568;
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
  let reqPath = decodeURIComponent(req.url.split('?')[0]);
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
    '--remote-debugging-port=9224',
    '--user-data-dir=/tmp/chrome-fase7-' + Date.now(),
    '--window-size=1440,900',
    'about:blank'
  ]);

  let versionData = null;
  for (let i = 0; i < 25; i++) {
    try {
      versionData = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9224/json/version', r => {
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

  // 1. Home page - Proyectos y Clientes
  console.log('Navigating to Home...');
  await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));

  // Proyectos section
  console.log('Scrolling to Proyectos...');
  const proyectos = await page.$('#proyectos');
  if (proyectos) {
    await proyectos.scrollIntoView();
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase7_live_proyectos_section.png') });
    console.log('Saved fase7_live_proyectos_section.png');
  }

  // Click first project card to open modal
  console.log('Clicking first project card...');
  const firstProject = await page.$('[data-project-card="true"]');
  if (firstProject) {
    await firstProject.click();
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase7_live_project_modal.png') });
    console.log('Saved fase7_live_project_modal.png');

    // Close modal
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 500));
  }

  // Alianzas / Distribuidores (VEXON)
  console.log('Scrolling to Alianzas / Distribuidores...');
  const alianzas = await page.$('#alianzas');
  if (alianzas) {
    await alianzas.scrollIntoView();
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase7_live_distribuidores_vexon.png') });
    console.log('Saved fase7_live_distribuidores_vexon.png');
  }

  // Capelton en Acción (Reels)
  console.log('Scrolling to Capelton en Acción...');
  const enAccion = await page.$('#en-accion');
  if (enAccion) {
    await enAccion.scrollIntoView();
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase7_live_reels_en_accion.png') });
    console.log('Saved fase7_live_reels_en_accion.png');
  }

  // 2. Nosotros page
  console.log('Navigating to Nosotros...');
  await page.goto(`http://127.0.0.1:${PORT}/nosotros`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));

  await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h2'));
    const target = headings.find(h => h.textContent && h.textContent.includes('Presencia comprobada'));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 3200);
  });
  await new Promise(r => setTimeout(r, 800));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase7_live_nosotros_proyectos.png') });
  console.log('Saved fase7_live_nosotros_proyectos.png');

  // 3. Model detail page /modelos/cm8m
  console.log('Navigating to Model detail /modelos/cm8m...');
  await page.goto(`http://127.0.0.1:${PORT}/modelos/cm8m`, { waitUntil: 'networkidle0', timeout: 30000 });
  await new Promise(r => setTimeout(r, 1500));

  const pageTitle = await page.title();
  console.log('Model cm8m page title:', pageTitle);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'fase7_live_model_cm8m.png') });
  console.log('Saved fase7_live_model_cm8m.png');

  await browser.close();
  chrome.kill();
  server.close();
  console.log('Verification completed successfully!');
  process.exit(0);
});

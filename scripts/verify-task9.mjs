import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683';

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-profile-' + Date.now(),
  '--window-size=1280,1200',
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
    await new Promise(r => setTimeout(r, 500));
  }
}

if (!versionData) {
  console.error("Could not connect to Chrome debugger");
  process.exit(1);
}

const wsUrl = versionData.webSocketDebuggerUrl;
const ws = new WebSocket(wsUrl);

let msgId = 1;
const pending = new Map();

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.id && pending.has(data.id)) {
    const { resolve, reject } = pending.get(data.id);
    pending.delete(data.id);
    if (data.error) reject(data.error);
    else resolve(data.result);
  }
};

function send(method, params = {}) {
  const id = msgId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

await new Promise(r => ws.onopen = r);

const { targetId } = await send('Target.createTarget', { url: 'https://prev.capeltonmexico.com/?lang=es' });
const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });

function sendSession(method, params = {}) {
  const id = msgId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, sessionId, method, params }));
  });
}

await sendSession('Page.enable');
await sendSession('Runtime.enable');

console.log('Navigating to Spanish preview...');
await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/?lang=es' });
await new Promise(r => setTimeout(r, 4000));

// 1. Capture VentaRentaSection in Spanish
console.log('Capturing Venta / Renta in Spanish...');
await sendSession('Runtime.evaluate', {
  expression: `
    const el = document.getElementById('adquisicion');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top, behavior: 'instant' });
    }
  `
});
await new Promise(r => setTimeout(r, 1200));
const ssVentaRentaEs = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_ventarenta_es_prominent.png`, Buffer.from(ssVentaRentaEs.data, 'base64'));
console.log('Saved live_ventarenta_es_prominent.png');

// 2. Capture WhatsApp above Videos order
console.log('Capturing WhatsApp above Videos...');
await sendSession('Runtime.evaluate', {
  expression: `
    const el = document.getElementById('whatsapp-simulator');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top - 50, behavior: 'instant' });
    }
  `
});
await new Promise(r => setTimeout(r, 1200));
const ssWhatsApp = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_order_whatsapp_videos.png`, Buffer.from(ssWhatsApp.data, 'base64'));
console.log('Saved live_order_whatsapp_videos.png');

// 3. Capture Videos (Capelton en Acción) and connection to Footer
console.log('Capturing Videos to Footer connection...');
await sendSession('Runtime.evaluate', {
  expression: `
    const el = document.getElementById('experiencia-en-campo');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top, behavior: 'instant' });
    }
  `
});
await new Promise(r => setTimeout(r, 1200));
const ssVideos = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_videos_capelton_en_accion.png`, Buffer.from(ssVideos.data, 'base64'));
console.log('Saved live_videos_capelton_en_accion.png');

// Scroll down to show transition from Videos to Footer directly
await sendSession('Runtime.evaluate', {
  expression: `
    window.scrollBy({ top: 600, behavior: 'instant' });
  `
});
await new Promise(r => setTimeout(r, 1000));
const ssVideosToFooter = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_videos_to_footer.png`, Buffer.from(ssVideosToFooter.data, 'base64'));
console.log('Saved live_videos_to_footer.png');

// 4. Navigate to English preview
console.log('Navigating to English preview...');
await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/?lang=en' });
await new Promise(r => setTimeout(r, 4000));

// Capture VentaRentaSection in English (Sale Only)
console.log('Capturing Venta / Renta in English (Sale Only)...');
await sendSession('Runtime.evaluate', {
  expression: `
    const el = document.getElementById('adquisicion');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top, behavior: 'instant' });
    }
  `
});
await new Promise(r => setTimeout(r, 1200));
const ssVentaRentaEn = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_ventarenta_en_sale_only.png`, Buffer.from(ssVentaRentaEn.data, 'base64'));
console.log('Saved live_ventarenta_en_sale_only.png');

// Capture Videos in English (Capelton in Action)
console.log('Capturing Videos in English (Capelton in Action)...');
await sendSession('Runtime.evaluate', {
  expression: `
    const el = document.getElementById('experiencia-en-campo');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top, behavior: 'instant' });
    }
  `
});
await new Promise(r => setTimeout(r, 1200));
const ssVideosEn = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_videos_en_action.png`, Buffer.from(ssVideosEn.data, 'base64'));
console.log('Saved live_videos_en_action.png');

chrome.kill();
console.log('All screenshots captured successfully!');

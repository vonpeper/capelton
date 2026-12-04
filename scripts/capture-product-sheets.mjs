import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/9b546d9f-e90f-4e22-997a-7de82d4bea5d';

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-profile-' + Date.now(),
  '--window-size=1440,1100',
  'about:blank'
]);

let versionData = null;
for (let i = 0; i < 25; i++) {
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

if (!versionData) {
  console.error("Could not connect to Chrome");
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

const { targetId } = await send('Target.createTarget', { url: 'https://capelton.us/models/cm8m' });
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

console.log('1. Navigating to US CM-8M Product Spec Page...');
await sendSession('Page.navigate', { url: 'https://capelton.us/models/cm8m' });
await new Promise(r => setTimeout(r, 4000));

// Capture Hero & Gallery
const ssHero8m = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/capelton-us-model-cm8m-hero.png`, Buffer.from(ssHero8m.data, 'base64'));
console.log('Saved capelton-us-model-cm8m-hero.png');

// Scroll down to technical specs table & blueprint
await sendSession('Runtime.evaluate', {
  expression: `window.scrollBy({ top: 900, behavior: 'instant' });`
});
await new Promise(r => setTimeout(r, 1000));
const ssSpecs8m = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/capelton-us-model-cm8m-specs.png`, Buffer.from(ssSpecs8m.data, 'base64'));
console.log('Saved capelton-us-model-cm8m-specs.png');

// Scroll down to RFQ & Footer
await sendSession('Runtime.evaluate', {
  expression: `window.scrollBy({ top: 1200, behavior: 'instant' });`
});
await new Promise(r => setTimeout(r, 1000));
const ssFooter8m = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/capelton-us-model-cm8m-rfq-footer.png`, Buffer.from(ssFooter8m.data, 'base64'));
console.log('Saved capelton-us-model-cm8m-rfq-footer.png');

console.log('2. Navigating to US CM-6M Product Spec Page...');
await sendSession('Page.navigate', { url: 'https://capelton.us/models/cm6m' });
await new Promise(r => setTimeout(r, 3500));
const ssHero6m = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/capelton-us-model-cm6m-hero.png`, Buffer.from(ssHero6m.data, 'base64'));
console.log('Saved capelton-us-model-cm6m-hero.png');

console.log('3. Navigating to US Catalog (#models)...');
await sendSession('Page.navigate', { url: 'https://capelton.us#models' });
await new Promise(r => setTimeout(r, 3500));
await sendSession('Runtime.evaluate', {
  expression: `
    const el = document.getElementById('models');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: top, behavior: 'instant' });
    }
  `
});
await new Promise(r => setTimeout(r, 1200));
const ssCatalog = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/capelton-us-catalog-specsheet-links.png`, Buffer.from(ssCatalog.data, 'base64'));
console.log('Saved capelton-us-catalog-specsheet-links.png');

console.log('4. Navigating to Mexico Model Page (capeltonmexico.com/modelos/cm6m)...');
await sendSession('Page.navigate', { url: 'https://capeltonmexico.com/modelos/cm6m' });
await new Promise(r => setTimeout(r, 3500));
const ssMxModel = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/capelton-mx-model-cm6m-intact.png`, Buffer.from(ssMxModel.data, 'base64'));
console.log('Saved capelton-mx-model-cm6m-intact.png');

chrome.kill();
console.log('All screenshots captured successfully!');
process.exit(0);

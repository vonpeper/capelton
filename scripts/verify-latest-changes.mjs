import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683';

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--disable-gpu',
  '--remote-debugging-port=9222',
  '--user-data-dir=/tmp/chrome-profile-' + Date.now(),
  '--window-size=1440,960',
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

const { targetId } = await send('Target.createTarget', { url: 'https://prev.capeltonmexico.com/' });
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

console.log('Navigating to Home page...');
await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/' });
await new Promise(r => setTimeout(r, 3500));

// 1. Capture Desktop Navbar with "Comparador" link
console.log('Capturing Desktop Navbar with Comparador anchor...');
const ssNav = await sendSession('Page.captureScreenshot', {
  clip: { x: 0, y: 0, width: 1440, height: 120, scale: 1 }
});
fs.writeFileSync(`${ARTIFACT_DIR}/live_nav_with_comparador.png`, Buffer.from(ssNav.data, 'base64'));
console.log('Saved live_nav_with_comparador.png');

// 2. Capture Top 6 models grid (no Ficha PDF button)
console.log('Capturing Top 6 models grid without Ficha PDF button...');
await sendSession('Runtime.evaluate', {
  expression: `
    const el = document.getElementById('modelos');
    if (el) {
      el.scrollIntoView({ behavior: 'instant', block: 'start' });
    }
  `
});
await new Promise(r => setTimeout(r, 1500));
const ssTop6 = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_top6_no_fichapdf.png`, Buffer.from(ssTop6.data, 'base64'));
console.log('Saved live_top6_no_fichapdf.png');

// 3. Test Clicking "Comparador" anchor link to verify it scrolls to comparator
console.log('Clicking Comparador anchor in navbar...');
await sendSession('Runtime.evaluate', {
  expression: `
    const link = Array.from(document.querySelectorAll('a')).find(a => a.textContent.trim() === 'Comparador');
    if (link) link.click();
  `
});
await new Promise(r => setTimeout(r, 1500));
const ssComparator = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_nav_scrolled_to_comparator.png`, Buffer.from(ssComparator.data, 'base64'));
console.log('Saved live_nav_scrolled_to_comparator.png');

// 4. Navigate to CM-12M model detail page
console.log('Navigating to CM-12M model page...');
await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/modelos/cm12m' });
await new Promise(r => setTimeout(r, 3500));

// Capture CM-12M page showing subheader (no buttons) and CTAs (no phone numbers)
const ssDetail = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_model_detail_clean_ctas.png`, Buffer.from(ssDetail.data, 'base64'));
console.log('Saved live_model_detail_clean_ctas.png');

// 5. Test Mobile Viewport
console.log('Testing Mobile Viewport...');
await sendSession('Emulation.setDeviceMetricsOverride', {
  width: 390,
  height: 844,
  deviceScaleFactor: 2,
  mobile: true
});
await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/modelos/cm12m' });
await new Promise(r => setTimeout(r, 3000));

// Scroll to CTA buttons on mobile
await sendSession('Runtime.evaluate', {
  expression: `
    window.scrollBy({ top: 600, behavior: 'instant' });
  `
});
await new Promise(r => setTimeout(r, 1000));
const ssMobileDetail = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_model_detail_mobile_clean.png`, Buffer.from(ssMobileDetail.data, 'base64'));
console.log('Saved live_model_detail_mobile_clean.png');

chrome.kill();
console.log('Verification script completed successfully.');

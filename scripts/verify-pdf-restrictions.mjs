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

const { targetId } = await send('Target.createTarget', { url: 'https://prev.capeltonmexico.com/modelos/cm10m' });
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

console.log('Navigating to CM-10M model page...');
await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/modelos/cm10m' });
await new Promise(r => setTimeout(r, 4000));

// 1. Locate and click "Consultar Ficha Técnica"
console.log('Finding and clicking Consultar Ficha button on CM-10M...');
const clickResult = await sendSession('Runtime.evaluate', {
  expression: `
    (() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const btn = buttons.find(b => b.textContent && b.textContent.includes('Consultar Ficha'));
      if (btn) {
        btn.click();
        return { found: true, text: btn.textContent.trim() };
      }
      return { found: false };
    })()
  `,
  returnByValue: true
});
console.log('Button click result:', clickResult.result?.value);

await new Promise(r => setTimeout(r, 2000));

// Capture Modal Open screenshot
console.log('Capturing Modal Open screenshot...');
const ssModal = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_pdf_modal_consultation.png`, Buffer.from(ssModal.data, 'base64'));
console.log('Saved live_pdf_modal_consultation.png');

// 2. Trigger Blur (Simulate Screenshot Tool Opening)
console.log('Dispatching window blur event (anti-screenshot simulation)...');
await sendSession('Runtime.evaluate', {
  expression: `
    window.dispatchEvent(new Event('blur'));
  `
});
await new Promise(r => setTimeout(r, 600));

// Capture Shield screenshot
console.log('Capturing Anti-Screenshot Shield screenshot...');
const ssShield = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_pdf_modal_screenshot_blocked.png`, Buffer.from(ssShield.data, 'base64'));
console.log('Saved live_pdf_modal_screenshot_blocked.png');

// 3. Test Mobile Viewport
console.log('Testing mobile layout...');
await sendSession('Emulation.setDeviceMetricsOverride', {
  width: 390,
  height: 844,
  deviceScaleFactor: 2,
  mobile: true
});

// Click back to resume or close modal and re-open on home page
await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/' });
await new Promise(r => setTimeout(r, 4000));

console.log('Finding Consultar Ficha button on mobile home page...');
const clickMobileResult = await sendSession('Runtime.evaluate', {
  expression: `
    (() => {
      const buttons = Array.from(document.querySelectorAll('button'));
      const btn = buttons.find(b => b.textContent && b.textContent.includes('Consultar Ficha'));
      if (btn) {
        btn.scrollIntoView({ behavior: 'instant', block: 'center' });
        btn.click();
        return { found: true, text: btn.textContent.trim() };
      }
      return { found: false };
    })()
  `,
  returnByValue: true
});
console.log('Mobile click result:', clickMobileResult.result?.value);
await new Promise(r => setTimeout(r, 2000));

const ssMobile = await sendSession('Page.captureScreenshot', { format: 'png' });
fs.writeFileSync(`${ARTIFACT_DIR}/live_pdf_modal_mobile.png`, Buffer.from(ssMobile.data, 'base64'));
console.log('Saved live_pdf_modal_mobile.png');

chrome.kill();
console.log('All verification tasks finished successfully!');

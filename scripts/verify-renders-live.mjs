import http from 'http';
import https from 'https';
import fs from 'fs';
import { spawn } from 'child_process';

const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683';

// 1. Verify HTTP status of key 2027 images on prev.capeltonmexico.com
const testUrls = [
  'https://prev.capeltonmexico.com/images/models/cmvc3m2.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmv6m2.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cml6x16.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cms10m.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmb10m.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmd4ib.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmdbc6m.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmd10br.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmdc10m.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmd12m.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/hotel12x60.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmk6m.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmk8m.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cmm12co.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cm4-mm.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cm6-mm.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cm8-mm.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/cm10-mm.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/minibodega-contenedor.png?v=2027',
  'https://prev.capeltonmexico.com/images/models/minibodega-casa-seca.png?v=2027'
];

async function checkUrl(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      resolve({ url, status: res.statusCode, contentType: res.headers['content-type'] });
    }).on('error', (err) => resolve({ url, status: 500, error: err.message }));
  });
}

console.log("Checking live assets on prev.capeltonmexico.com...");
for (const u of testUrls) {
  const res = await checkUrl(u);
  console.log(`[${res.status}] ${res.url.split('/').pop()} (${res.contentType})`);
}

// 2. Launch Chrome Headless to capture live screenshots
console.log("\nLaunching Chrome to take visual screenshots...");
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

const ws = new WebSocket(versionData.webSocketDebuggerUrl);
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

const { targetId } = await send('Target.createTarget', { url: 'https://prev.capeltonmexico.com/modelos/cmdbc6m' });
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

const pagesToCapture = [
  { url: 'https://prev.capeltonmexico.com/modelos/cmdbc6m', name: 'live_dormitorio_cmdbc6m.png' },
  { url: 'https://prev.capeltonmexico.com/modelos/cml6x16', name: 'live_sanitario_cml6x16.png' },
  { url: 'https://prev.capeltonmexico.com/modelos/cm4-mm', name: 'live_consultorio_cm4mm.png' },
  { url: 'https://prev.capeltonmexico.com/modelos/cmk6m', name: 'live_comedor_cmk6m.png' },
  { url: 'https://prev.capeltonmexico.com/categorias/dormitorios', name: 'live_cat_dormitorios.png' }
];

for (const p of pagesToCapture) {
  console.log(`Capturing ${p.url}...`);
  await sendSession('Page.navigate', { url: p.url });
  await new Promise(r => setTimeout(r, 4000));
  const snap = await sendSession('Page.captureScreenshot', { format: 'png' });
  const outPath = `${ARTIFACT_DIR}/${p.name}`;
  fs.writeFileSync(outPath, Buffer.from(snap.data, 'base64'));
  console.log(`Saved screenshot to ${outPath}`);
}

chrome.kill();
ws.close();
console.log("All verifications complete!");
process.exit(0);

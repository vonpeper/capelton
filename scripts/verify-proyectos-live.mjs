import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683';

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--disable-gpu',
  '--remote-debugging-port=9223',
  '--user-data-dir=/tmp/chrome-profile-' + Date.now(),
  '--window-size=1280,1000',
  'about:blank'
]);

let versionData = null;
for (let i = 0; i < 20; i++) {
  try {
    versionData = await new Promise((resolve, reject) => {
      const req = http.get('http://127.0.0.1:9223/json/version', res => {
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
  console.error("Could not connect to Chrome");
  chrome.kill();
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

try {
  const { targetId } = await send('Target.createTarget', { url: 'https://prev.capeltonmexico.com/#proyectos' });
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

  console.log('Navigating to https://prev.capeltonmexico.com/#proyectos (Desktop)...');
  await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/#proyectos' });
  await new Promise(r => setTimeout(r, 4500));

  // Scroll to projects section
  await sendSession('Runtime.evaluate', {
    expression: `
      const el = document.getElementById('proyectos');
      if (el) {
        el.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    `
  });
  await new Promise(r => setTimeout(r, 1500));

  const ssDesktop = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_proyectos_desktop_verified.png`, Buffer.from(ssDesktop.data, 'base64'));
  console.log('Saved live_proyectos_desktop_verified.png');

  // Change to mobile viewport
  console.log('Setting mobile viewport (390x844)...');
  await sendSession('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise(r => setTimeout(r, 1000));
  await sendSession('Runtime.evaluate', {
    expression: `
      const el = document.getElementById('proyectos');
      if (el) {
        el.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    `
  });
  await new Promise(r => setTimeout(r, 1500));
  const ssMobile = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_proyectos_mobile_verified.png`, Buffer.from(ssMobile.data, 'base64'));
  console.log('Saved live_proyectos_mobile_verified.png');

  // Reset viewport and go to Nosotros
  await sendSession('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  console.log('Navigating to https://prev.capeltonmexico.com/nosotros...');
  await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/nosotros' });
  await new Promise(r => setTimeout(r, 4000));

  await sendSession('Runtime.evaluate', {
    expression: `
      const headers = Array.from(document.querySelectorAll('h2, h3'));
      const projHeader = headers.find(h => h.textContent.includes('Proyectos') || h.textContent.includes('Presencia') || h.textContent.includes('Casos'));
      if (projHeader) {
        projHeader.scrollIntoView({ behavior: 'instant', block: 'start' });
      } else {
        window.scrollTo({ top: 2200, behavior: 'instant' });
      }
    `
  });
  await new Promise(r => setTimeout(r, 1500));

  const ssNosotros = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_nosotros_proyectos_verified.png`, Buffer.from(ssNosotros.data, 'base64'));
  console.log('Saved live_nosotros_proyectos_verified.png');

} catch (err) {
  console.error("Error during capture:", err);
} finally {
  ws.close();
  chrome.kill();
}

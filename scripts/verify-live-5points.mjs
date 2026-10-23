import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683';

async function main() {
  const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
    '--headless=new',
    '--disable-gpu',
    '--remote-debugging-port=9224',
    '--user-data-dir=/tmp/chrome-profile-' + Date.now(),
    '--window-size=1280,1200',
    'about:blank'
  ]);

  let versionData = null;
  for (let i = 0; i < 20; i++) {
    try {
      versionData = await new Promise((resolve, reject) => {
        const req = http.get('http://127.0.0.1:9224/json/version', res => {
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

  const { targetId } = await send('Target.createTarget', { url: 'https://prev.capeltonmexico.com/?lang=en' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });

  function sendSession(method, params = {}) {
    const id = msgId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }

  await sendSession('Page.enable');
  await sendSession('Runtime.enable');
  await sendSession('DOM.enable');

  await new Promise(r => setTimeout(r, 4500));

  // Scroll to duo comparator and screenshot
  await sendSession('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('duo-comparator');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));
  const shotDuo = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_en_duo_comparator_verified.png`, Buffer.from(shotDuo.data, 'base64'));
  console.log("Captured live_en_duo_comparator_verified.png");

  // Scroll to client logos and projects
  await sendSession('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('clientes');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));
  const shotClients = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_en_clients_projects_verified.png`, Buffer.from(shotClients.data, 'base64'));
  console.log("Captured live_en_clients_projects_verified.png");

  // Scroll to VEXON card
  await sendSession('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('alianzas');
      if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
    })()`
  });
  await new Promise(r => setTimeout(r, 1000));
  const shotVexon = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_en_vexon_card_verified.png`, Buffer.from(shotVexon.data, 'base64'));
  console.log("Captured live_en_vexon_card_verified.png");

  chrome.kill();
  process.exit(0);
}

main().catch(err => {
  console.error("Error:", err);
  process.exit(1);
});

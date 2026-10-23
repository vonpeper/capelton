import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683';

const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new',
  '--disable-gpu',
  '--remote-debugging-port=9223',
  '--user-data-dir=/tmp/chrome-profile-' + Date.now(),
  '--window-size=1280,1200',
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

async function run() {
  await new Promise(r => ws.onopen = r);
  console.log("Connected to Chrome via CDP on port 9223");

  const targetRes = await send('Target.createTarget', { url: 'about:blank' });
  const targetId = targetRes.targetId;
  const attachRes = await send('Target.attachToTarget', { targetId, flatten: true });
  const sessionId = attachRes.sessionId;

  function sendSession(method, params = {}) {
    const id = msgId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, sessionId, method, params }));
    });
  }

  await sendSession('Page.enable');
  await sendSession('Runtime.enable');
  await sendSession('Network.setCacheDisabled', { cacheDisabled: true });

  // 1. Check Nosotros page
  console.log("Navigating to https://prev.capeltonmexico.com/nosotros...");
  await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/nosotros' });
  await new Promise(r => setTimeout(r, 3500));

  const nosotrosEval = await sendSession('Runtime.evaluate', {
    expression: `(() => {
      const text = document.body.innerText;
      return {
        has10Years: text.includes("10 Años de Experiencia") || text.includes("10 Años"),
        has300Clients: text.includes("+300 Clientes") || text.includes("+300"),
        hasMetepec: text.includes("Metepec"),
        hasPanel3In: text.includes("3”") || text.includes("3\""),
        hasSPC: text.includes("SPC"),
        hasAeroespacial: text.toLowerCase().includes("aeroespacial"),
        hasHospitalGrade: text.toLowerCase().includes("hospital-grade")
      };
    })()`,
    returnByValue: true
  });
  console.log("Nosotros checks:", nosotrosEval.result.value);

  const shotNosotros = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_nosotros_verified.png`, Buffer.from(shotNosotros.data, 'base64'));
  console.log("Saved live_nosotros_verified.png");

  // Scroll to projects in nosotros
  await sendSession('Runtime.evaluate', {
    expression: `window.scrollTo({ top: 1400, behavior: 'instant' });`
  });
  await new Promise(r => setTimeout(r, 1000));
  const shotNosotrosProjects = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_nosotros_projects.png`, Buffer.from(shotNosotrosProjects.data, 'base64'));
  console.log("Saved live_nosotros_projects.png");

  // 2. Check Home page (Why Capelton & Venta/Renta)
  console.log("Navigating to https://prev.capeltonmexico.com/...");
  await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/' });
  await new Promise(r => setTimeout(r, 3500));

  // Scroll to #modalidades (Venta / Renta)
  await sendSession('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('modalidades');
      if (el) el.scrollIntoView();
    })()`
  });
  await new Promise(r => setTimeout(r, 1500));
  const shotVentaRenta = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_venta_renta_verified.png`, Buffer.from(shotVentaRenta.data, 'base64'));
  console.log("Saved live_venta_renta_verified.png");

  // Scroll to #por-que-capelton
  await sendSession('Runtime.evaluate', {
    expression: `(() => {
      const el = document.getElementById('por-que-capelton');
      if (el) el.scrollIntoView();
    })()`
  });
  await new Promise(r => setTimeout(r, 1500));
  const shotWhyCapelton = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_why_capelton_verified.png`, Buffer.from(shotWhyCapelton.data, 'base64'));
  console.log("Saved live_why_capelton_verified.png");

  // Check categories page: Oficinas
  console.log("Navigating to https://prev.capeltonmexico.com/categorias/oficinas...");
  await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/categorias/oficinas' });
  await new Promise(r => setTimeout(r, 2500));

  const oficinasEval = await sendSession('Runtime.evaluate', {
    expression: `(() => {
      const text = document.body.innerText;
      return {
        hasBrochureTagline: text.includes("Espacios de trabajo diseñados para responder a la operación de tu empresa"),
        hasPanelSandwich: text.includes("panel sándwich de 3”") || text.includes("panel sándwich"),
        hasSPC: text.includes("SPC")
      };
    })()`,
    returnByValue: true
  });
  console.log("Oficinas category checks:", oficinasEval.result.value);

  const shotOficinas = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_cat_oficinas_verified.png`, Buffer.from(shotOficinas.data, 'base64'));
  console.log("Saved live_cat_oficinas_verified.png");

  // Check product page: CM-10M
  console.log("Navigating to https://prev.capeltonmexico.com/modelos/cm10m...");
  await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/modelos/cm10m' });
  await new Promise(r => setTimeout(r, 2500));

  const cm10mEval = await sendSession('Runtime.evaluate', {
    expression: `(() => {
      const text = document.body.innerText;
      return {
        hasPanelSandwich: text.includes("Muros de panel sándwich de 3” (ignífugo y termoacústico)"),
        hasSPC: text.includes("Piso laminado SPC (aleación mineral)"),
        hasMinisplit: text.includes("Sistema de aire acondicionado Minisplit")
      };
    })()`,
    returnByValue: true
  });
  console.log("CM-10M checks:", cm10mEval.result.value);

  const shotCM10M = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_product_cm10m_verified.png`, Buffer.from(shotCM10M.data, 'base64'));
  console.log("Saved live_product_cm10m_verified.png");

  console.log("All verifications completed successfully.");
  ws.close();
  chrome.kill();
  process.exit(0);
}

run().catch(err => {
  console.error("Error running verification:", err);
  chrome.kill();
  process.exit(1);
});

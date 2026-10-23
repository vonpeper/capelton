import http from 'http';
import fs from 'fs';
import { spawn } from 'child_process';

const ARTIFACT_DIR = '/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683';

async function main() {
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

  const { targetId } = await send('Target.createTarget', { url: 'https://prev.capeltonmexico.com/?lang=en' });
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

  console.log('Navigating to English live preview (https://prev.capeltonmexico.com/?lang=en)...');
  await sendSession('Page.navigate', { url: 'https://prev.capeltonmexico.com/?lang=en' });
  await new Promise(r => setTimeout(r, 5000));

  // --- CHECK 1 & 2: CATALOG & APPROVED MODELS ---
  console.log('\n--- VERIFYING POINT 2 & POINT 5: CATALOG & CONCEALED SPECS ---');
  const catalogCheck = await sendSession('Runtime.evaluate', {
    returnByValue: true,
    expression: `
      (() => {
        const modelsSec = document.getElementById('modelos');
        if (!modelsSec) return { error: 'Section #modelos not found' };
        
        // Find all model headings or titles
        const headings = Array.from(modelsSec.querySelectorAll('h3')).map(h => h.innerText.trim());
        
        // Check for cmv6m2 and cm8m details
        const text = modelsSec.innerText;
        const hasFullCatalogBtn = text.includes('Explorar el catálogo completo') || text.includes('31 modelos');
        const mentionsReview = text.includes('SPECS IN REVIEW') || text.includes('Specs in review');
        const mentionsPending = text.includes('Pending');
        
        return {
          headings,
          hasFullCatalogBtn,
          mentionsReview,
          mentionsPending,
          totalCards: headings.length
        };
      })()
    `
  });
  console.log('Catalog check result:', JSON.stringify(catalogCheck.result.value, null, 2));

  // Capture Catalog Screenshot
  await sendSession('Runtime.evaluate', {
    expression: `
      const el = document.getElementById('modelos');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top - 40, behavior: 'instant' });
      }
    `
  });
  await new Promise(r => setTimeout(r, 1200));
  const ssCatalog = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_en_catalog_models.png`, Buffer.from(ssCatalog.data, 'base64'));
  console.log('Saved live_en_catalog_models.png');

  // --- CHECK 3: 13 CLIENT LOGOS ---
  console.log('\n--- VERIFYING POINT 3: 13 CLIENT LOGOS IN CAROUSEL ---');
  const clientLogosCheck = await sendSession('Runtime.evaluate', {
    returnByValue: true,
    expression: `
      (() => {
        const clientesSec = document.getElementById('clientes');
        if (!clientesSec) return { error: 'Section #clientes not found' };
        
        const images = Array.from(clientesSec.querySelectorAll('.animate-marquee img')).map(img => img.alt);
        // Deduplicate marquee duplicated array
        const uniqueLogos = Array.from(new Set(images));
        
        const hasCFE = uniqueLogos.includes('CFE');
        const hasSEMAR = uniqueLogos.includes('SEMAR');
        const hasTrenMaya = uniqueLogos.includes('Tren Maya');
        const hasPoderJudicial = uniqueLogos.includes('Poder Judicial');
        
        return {
          totalUniqueLogos: uniqueLogos.length,
          uniqueLogos,
          hasMexicanPublicEntities: hasCFE || hasSEMAR || hasTrenMaya || hasPoderJudicial
        };
      })()
    `
  });
  console.log('Client logos check result:', JSON.stringify(clientLogosCheck.result.value, null, 2));

  // Capture Clients Screenshot
  await sendSession('Runtime.evaluate', {
    expression: `
      const el = document.getElementById('clientes');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top - 50, behavior: 'instant' });
      }
    `
  });
  await new Promise(r => setTimeout(r, 1200));
  const ssClients = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_en_clients_13logos.png`, Buffer.from(ssClients.data, 'base64'));
  console.log('Saved live_en_clients_13logos.png');

  // --- CHECK 4: VEXON AUTHORIZED DISTRIBUTOR CARD ---
  console.log('\n--- VERIFYING POINT 4: VEXON CARD (NO ZONES, NO RENT) ---');
  const vexonCheck = await sendSession('Runtime.evaluate', {
    returnByValue: true,
    expression: `
      (() => {
        const alianzasSec = document.getElementById('alianzas');
        if (!alianzasSec) return { error: 'Section #alianzas not found' };
        
        const text = alianzasSec.innerText;
        const lower = text.toLowerCase();
        
        const hasZones = lower.includes('occidente') || lower.includes('zona') || lower.includes('cobertura');
        const hasRent = lower.includes('renta') || lower.includes('rent') || lower.includes('rental') || lower.includes('arrendamiento');
        
        return {
          cardText: text,
          hasZones,
          hasRent
        };
      })()
    `
  });
  console.log('VEXON check result:', JSON.stringify(vexonCheck.result.value, null, 2));

  // Capture VEXON Screenshot
  await sendSession('Runtime.evaluate', {
    expression: `
      const el = document.getElementById('alianzas');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top - 50, behavior: 'instant' });
      }
    `
  });
  await new Promise(r => setTimeout(r, 1200));
  const ssVexon = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_en_vexon_card.png`, Buffer.from(ssVexon.data, 'base64'));
  console.log('Saved live_en_vexon_card.png');

  // --- CHECK DUO COMPARATOR ---
  console.log('\n--- VERIFYING DUO COMPARATOR IN EN ---');
  const duoCheck = await sendSession('Runtime.evaluate', {
    returnByValue: true,
    expression: `
      (() => {
        const duoSec = document.getElementById('duo-comparator');
        if (!duoSec) return { error: 'Section #duo-comparator not found' };
        
        // Check category pills
        const pills = Array.from(duoSec.querySelectorAll('button')).map(b => b.innerText.trim()).filter(t => t.length > 0 && t.length < 30);
        const text = duoSec.innerText;
        
        return {
          pills: pills.slice(0, 5),
          hasSpecsInReview: text.includes('Specs in review') || text.includes('review')
        };
      })()
    `
  });
  console.log('Duo comparator check result:', JSON.stringify(duoCheck.result.value, null, 2));

  // Capture Duo Comparator Screenshot
  await sendSession('Runtime.evaluate', {
    expression: `
      const el = document.getElementById('duo-comparator');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: top - 40, behavior: 'instant' });
      }
    `
  });
  await new Promise(r => setTimeout(r, 1200));
  const ssDuo = await sendSession('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(`${ARTIFACT_DIR}/live_en_duo_comparator.png`, Buffer.from(ssDuo.data, 'base64'));
  console.log('Saved live_en_duo_comparator.png');

  // --- CHECK 1: RESIDUAL SPANISH TEXTS ---
  console.log('\n--- VERIFYING POINT 1: RESIDUAL SPANISH SCAN ---');
  const residualScan = await sendSession('Runtime.evaluate', {
    returnByValue: true,
    expression: `
      (() => {
        // Collect visible text across main sections
        const bodyText = document.body.innerText;
        
        const spanishWords = [
          'Fabricamos espacios móviles',
          'Catálogo de Modelos',
          'Por qué Capelton',
          'Venta y Renta',
          'Cómo construimos nuestros espacios móviles',
          'Soluciones por Operación',
          'Explorar productos',
          'Solicitar cotización',
          'Dormitorios Móviles',
          'Comedores Móviles',
          'Sanitarios Móviles',
          'Consultorios Móviles',
          'Minibodegas'
        ];
        
        const found = [];
        for (const phrase of spanishWords) {
          if (bodyText.includes(phrase)) {
            found.push(phrase);
          }
        }
        
        return {
          foundSpanishPhrases: found
        };
      })()
    `
  });
  console.log('Residual scan result:', JSON.stringify(residualScan.result.value, null, 2));

  try {
    ws.close();
  } catch(e) {}
  chrome.kill();
  console.log('\nAll checks and screenshots completed cleanly!');
  process.exit(0);
}

main().catch(err => {
  console.error("Verification error:", err);
  process.exit(1);
});

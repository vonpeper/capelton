import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('--- VALIDATING GTM CENTRALIZATION & CLEANUP ---');

// 1. Read index.html from .next or out
const nextIndexPath = path.join(rootDir, '.next', 'server', 'app', 'index.html');
const outIndexPath = path.join(rootDir, 'out', 'index.html');
const indexPath = fs.existsSync(nextIndexPath) ? nextIndexPath : outIndexPath;

if (!fs.existsSync(indexPath)) {
  console.error('ERROR: index.html does not exist! Please run npm run build first.');
  process.exit(1);
}

const html = fs.readFileSync(indexPath, 'utf-8');

// Check GTM container presence
const hasGTMContainer = html.includes('GTM-PLPC86J');
console.log(`[1] Google Tag Manager container (GTM-PLPC86J): ${hasGTMContainer ? 'PASS ✓' : 'FAIL ✗'}`);

// Check GTM noscript iframe
const hasGTMNoscript = html.includes('https://www.googletagmanager.com/ns.html?id=GTM-PLPC86J');
console.log(`[2] Google Tag Manager <noscript> iframe in <body>: ${hasGTMNoscript ? 'PASS ✓' : 'FAIL ✗'}`);

// Check that NO direct gtag.js script tag exists in the HTML
const hasDirectGtag = html.includes('googletagmanager.com/gtag/js');
const noDirectGtag = !hasDirectGtag;
console.log(`[3] NO direct gtag.js external scripts in HTML: ${noDirectGtag ? 'PASS ✓' : 'FAIL ✗'}`);

// Check that NO direct gtag('config', ...) exists in HTML
const hasDirectGtagConfig = html.includes("gtag('config'");
const noDirectGtagConfig = !hasDirectGtagConfig;
console.log(`[4] NO direct gtag('config') inline calls in HTML: ${noDirectGtagConfig ? 'PASS ✓' : 'FAIL ✗'}`);

// Check src/lib/gtm.ts
const gtmHelperPath = path.join(rootDir, 'src', 'lib', 'gtm.ts');
const hasGtmHelper = fs.existsSync(gtmHelperPath);
const gtmHelperContent = hasGtmHelper ? fs.readFileSync(gtmHelperPath, 'utf-8') : '';
const hasSendGTMEvent = gtmHelperContent.includes('export const sendGTMEvent');
console.log(`[5] src/lib/gtm.ts helper with sendGTMEvent: ${hasSendGTMEvent ? 'PASS ✓' : 'FAIL ✗'}`);

// Check src/lib/analytics.ts forwards to GTM
const analyticsPath = path.join(rootDir, 'src', 'lib', 'analytics.ts');
const analyticsContent = fs.readFileSync(analyticsPath, 'utf-8');
const analyticsUsesGTM = analyticsContent.includes('from "./gtm"') && !analyticsContent.includes('window.gtag');
console.log(`[6] src/lib/analytics.ts delegates exclusively to GTM (no window.gtag): ${analyticsUsesGTM ? 'PASS ✓' : 'FAIL ✗'}`);

// Check robots.txt (.next or out)
const nextRobotsPath = path.join(rootDir, '.next', 'server', 'app', 'robots.txt.body');
const outRobotsPath = path.join(rootDir, 'out', 'robots.txt');
const robotsPath = fs.existsSync(nextRobotsPath) ? nextRobotsPath : outRobotsPath;
const hasRobots = fs.existsSync(robotsPath);
const robotsContent = hasRobots ? fs.readFileSync(robotsPath, 'utf-8') : '';
const robotsHasSitemap = robotsContent.includes('Sitemap:') && robotsContent.includes('sitemap.xml');
console.log(`[7] robots.txt exists with Sitemap reference: ${robotsHasSitemap ? 'PASS ✓' : 'FAIL ✗'}`);

// Check .env.example
const envExamplePath = path.join(rootDir, '.env.example');
const hasEnvExample = fs.existsSync(envExamplePath);
const envExampleContent = hasEnvExample ? fs.readFileSync(envExamplePath, 'utf-8') : '';
const hasGtmEnv = envExampleContent.includes('NEXT_PUBLIC_GTM_ID=GTM-PLPC86J');
console.log(`[8] .env.example with NEXT_PUBLIC_GTM_ID: ${hasGtmEnv ? 'PASS ✓' : 'FAIL ✗'}`);

if (hasGTMContainer && hasGTMNoscript && noDirectGtag && noDirectGtagConfig && hasSendGTMEvent && analyticsUsesGTM && robotsHasSitemap && hasGtmEnv) {
  console.log('\n>>> ALL GTM CENTRALIZATION CHECKS PASSED SUCCESSFULLY! <<<');
  process.exit(0);
} else {
  console.error('\n>>> SOME CHECKS FAILED! <<<');
  process.exit(1);
}

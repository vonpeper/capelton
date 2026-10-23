import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

console.log('--- VALIDATING GOOGLE SUITE INTEGRATION ---');

// 1. Read index.html from .next or out
const nextIndexPath = path.join(rootDir, '.next', 'server', 'app', 'index.html');
const outIndexPath = path.join(rootDir, 'out', 'index.html');
const indexPath = fs.existsSync(nextIndexPath) ? nextIndexPath : outIndexPath;

if (!fs.existsSync(indexPath)) {
  console.error('ERROR: index.html does not exist! Please run npm run build first.');
  process.exit(1);
}

const html = fs.readFileSync(indexPath, 'utf-8');

// Check GTM script
const hasGTMHead = html.includes('https://www.googletagmanager.com/gtm.js?id=') && html.includes('GTM-PLPC86J');
console.log(`[1] Google Tag Manager script in <head>: ${hasGTMHead ? 'PASS ✓' : 'FAIL ✗'}`);

// Check GTM noscript iframe
const hasGTMNoscript = html.includes('https://www.googletagmanager.com/ns.html?id=GTM-PLPC86J');
console.log(`[2] Google Tag Manager <noscript> iframe in <body>: ${hasGTMNoscript ? 'PASS ✓' : 'FAIL ✗'}`);

// Check Google Ads gtag script
const hasGoogleAdsScript = html.includes('https://www.googletagmanager.com/gtag/js?id=AW-5928991403');
console.log(`[3] Google Ads (gtag.js) script: ${hasGoogleAdsScript ? 'PASS ✓' : 'FAIL ✗'}`);

// Check gtag config for Google Ads
const hasGtagConfig = html.includes("gtag('config', 'AW-5928991403')");
console.log(`[4] gtag('config', 'AW-5928991403'): ${hasGtagConfig ? 'PASS ✓' : 'FAIL ✗'}`);

// Check robots.txt (.next or out)
const nextRobotsPath = path.join(rootDir, '.next', 'server', 'app', 'robots.txt.body');
const outRobotsPath = path.join(rootDir, 'out', 'robots.txt');
const robotsPath = fs.existsSync(nextRobotsPath) ? nextRobotsPath : outRobotsPath;
const hasRobots = fs.existsSync(robotsPath);
const robotsContent = hasRobots ? fs.readFileSync(robotsPath, 'utf-8') : '';
const robotsHasSitemap = robotsContent.includes('Sitemap:') && robotsContent.includes('sitemap.xml');
console.log(`[5] robots.txt exists with Sitemap reference (${path.relative(rootDir, robotsPath)}): ${robotsHasSitemap ? 'PASS ✓' : 'FAIL ✗'}`);

// Check sitemap.xml (.next or out)
const nextSitemapPath = path.join(rootDir, '.next', 'server', 'app', 'sitemap.xml.body');
const outSitemapPath = path.join(rootDir, 'out', 'sitemap.xml');
const sitemapPath = fs.existsSync(nextSitemapPath) ? nextSitemapPath : outSitemapPath;
const hasSitemap = fs.existsSync(sitemapPath);
const sitemapContent = hasSitemap ? fs.readFileSync(sitemapPath, 'utf-8') : '';
const sitemapValid = sitemapContent.includes('<urlset') && sitemapContent.includes('capeltonmexico.com');
console.log(`[6] sitemap.xml exists with valid XML and domain (${path.relative(rootDir, sitemapPath)}): ${sitemapValid ? 'PASS ✓' : 'FAIL ✗'}`);

// Check .env.example
const envExamplePath = path.join(rootDir, '.env.example');
const hasEnvExample = fs.existsSync(envExamplePath);
const envExampleContent = hasEnvExample ? fs.readFileSync(envExamplePath, 'utf-8') : '';
const hasGoogleKeys =
  envExampleContent.includes('NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION') &&
  envExampleContent.includes('NEXT_PUBLIC_GA_MEASUREMENT_ID') &&
  envExampleContent.includes('NEXT_PUBLIC_GTM_ID') &&
  envExampleContent.includes('NEXT_PUBLIC_GOOGLE_ADS_ID');
console.log(`[7] .env.example with all Google Suite variables: ${hasGoogleKeys ? 'PASS ✓' : 'FAIL ✗'}`);

// Check src/config/google.ts
const googleConfigPath = path.join(rootDir, 'src', 'config', 'google.ts');
const hasGoogleConfig = fs.existsSync(googleConfigPath);
console.log(`[8] src/config/google.ts centralized module exists: ${hasGoogleConfig ? 'PASS ✓' : 'FAIL ✗'}`);

if (hasGTMHead && hasGTMNoscript && hasGoogleAdsScript && hasGtagConfig && robotsHasSitemap && sitemapValid && hasGoogleKeys && hasGoogleConfig) {
  console.log('\n>>> ALL GOOGLE SUITE CHECKS PASSED SUCCESSFULLY! <<<');
  process.exit(0);
} else {
  console.error('\n>>> SOME CHECKS FAILED! <<<');
  process.exit(1);
}

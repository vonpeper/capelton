import fs from "fs";
import path from "path";

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");

console.log("==================================================================");
console.log("  🔍 VERIFYING CAPELTON US INTEGRAL UPGRADE & MEXICO INTEGRITY");
console.log("==================================================================");

let hasErrors = false;

function assert(condition, message) {
  if (!condition) {
    console.error(`  ❌ FAILED: ${message}`);
    hasErrors = true;
  } else {
    console.log(`  ✅ PASSED: ${message}`);
  }
}

function getVisibleHtml(html) {
  return html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
}

function extractScriptChunks(html) {
  const matches = [...html.matchAll(/src="(\/_next\/static\/chunks\/[^"]+\.js)"/g)];
  return Array.from(new Set(matches.map((m) => m[1])));
}

// 1. Static HTML artifacts existence
assert(fs.existsSync(path.join(outDir, "index.html")), "out/index.html (Mexico landing) exists");
assert(fs.existsSync(path.join(outDir, "us.html")), "out/us.html (US landing) exists");
assert(fs.existsSync(path.join(outDir, "us", "index.html")), "out/us/index.html exists");
assert(fs.existsSync(path.join(outDir, "privacy-policy.html")), "out/privacy-policy.html exists");
assert(fs.existsSync(path.join(outDir, "us", "privacy-policy.html")), "out/us/privacy-policy.html exists");

const mxHtml = fs.readFileSync(path.join(outDir, "index.html"), "utf-8");
const usHtml = fs.readFileSync(path.join(outDir, "us.html"), "utf-8");

// 2. Verify Mexico Site remains 100% intact
console.log("\n--- Checking Mexico Site (capeltonmexico.com) ---");
assert(mxHtml.includes("Capelton México"), "Mexico site has Capelton México branding");
assert(mxHtml.includes("Oficinas móviles"), "Mexico site has Spanish copy");
assert(mxHtml.includes("55 2964 0104") || mxHtml.includes("5529640104"), "Mexico site retains Mexican phone number");
assert(mxHtml.includes("WhatsApp Ventas") || mxHtml.includes("wa.link"), "Mexico site retains WhatsApp conversion");
assert(!mxHtml.includes("Texas · US"), "Mexico site does NOT show US Navbar badge");

// 3. Verify US Multi-Page Static Exports
console.log("\n--- Checking US Multi-Page Static Artifacts ---");
const usPages = [
  "products",
  "how-we-build",
  "custom-builds",
  "projects",
  "about",
  "contact",
  "privacy-policy",
];

usPages.forEach((p) => {
  const rootPath = path.join(outDir, `${p}.html`);
  const rootIndexPath = path.join(outDir, p, "index.html");
  assert(fs.existsSync(rootPath), `out/${p}.html exists`);
  assert(fs.existsSync(rootIndexPath), `out/${p}/index.html exists`);
});

// 4. Verify New US Product Slugs & Absence of Legacy Slugs
console.log("\n--- Checking New Clean US Product Slugs ---");
const newUsSlugs = [
  "8x20-mobile-office",
  "8x28-mobile-office",
  "8x8-portable-booth",
  "restroom-unit",
];
const legacySlugs = ["cm6m", "cm8m", "cmv6m2", "restroom"];

newUsSlugs.forEach((slug) => {
  const p1 = path.join(outDir, "models", `${slug}.html`);
  const p2 = path.join(outDir, "us", "models", `${slug}.html`);
  assert(fs.existsSync(p1), `out/models/${slug}.html exists`);
  assert(fs.existsSync(p2), `out/us/models/${slug}.html exists`);

  const content = fs.readFileSync(p1, "utf-8");
  assert(!content.includes('"@type":"Product"'), `${slug} has 0 @type:Product JSON-LD blocks`);
  assert(!content.includes("AggregateOffer"), `${slug} has 0 AggregateOffer JSON-LD blocks`);
  assert(content.includes('"@type":"BreadcrumbList"'), `${slug} includes BreadcrumbList JSON-LD`);
  assert(content.includes(`https://capelton.us/models/${slug}`), `${slug} has absolute canonical URL`);
});

legacySlugs.forEach((slug) => {
  assert(!fs.existsSync(path.join(outDir, "models", `${slug}.html`)), `Legacy slug out/models/${slug}.html is NOT emitted`);
});

// 5. Strict Zero-Leak Audit across ALL US HTML pages AND their referenced JS chunks
console.log("\n--- Auditing Zero Leaks (CM-*, Phones, Claims) in ALL US HTML & JS ---");
const allUsHtmlFiles = [
  path.join(outDir, "us.html"),
  ...usPages.map((p) => path.join(outDir, `${p}.html`)),
  ...newUsSlugs.map((s) => path.join(outDir, "models", `${s}.html`)),
];

const forbiddenHtmlPatterns = [
  { label: "CM- code", regex: /CM-/ },
  { label: "CMCV- code", regex: /CMCV-/ },
  { label: "CMV- code", regex: /CMV-/ },
  { label: "US phone (469) 515-6875", regex: /\(469\)\s*515-6875/ },
  { label: "US phone 4695156875", regex: /4695156875/ },
  { label: "US phone 469-515-6875", regex: /469-515-6875/ },
  { label: "tel: link", regex: /href="tel:/i },
  { label: "Call Us CTA", regex: /\bCall Us\b/ },
  { label: "Call Dallas CTA", regex: /\bCall Dallas\b/ },
  { label: "Direct Phone label", regex: /\bDirect Phone\b/ },
  { label: "Old LLC name", regex: /Capelton Modular Structures LLC/ },
  { label: "300+ Annual claim", regex: /300\+\s*Annual/i },
  { label: "Zero rain leaks claim", regex: /Zero rain leaks/i },
  { label: "70°F claim", regex: /70°F/ },
  { label: "No Broker Markups claim", regex: /No Broker Markups/i },
  { label: "48 continental claim", regex: /48 continental/i },
  { label: "What Makes Capelton Different", regex: /What Makes Capelton Different/i },
];

const referencedJsChunks = new Set();

allUsHtmlFiles.forEach((filePath) => {
  const rel = path.relative(rootDir, filePath);
  const rawHtml = fs.readFileSync(filePath, "utf-8");
  const visible = getVisibleHtml(rawHtml);

  extractScriptChunks(rawHtml).forEach((chunk) => referencedJsChunks.add(chunk));

  forbiddenHtmlPatterns.forEach(({ label, regex }) => {
    // Check both raw HTML (including JSON-LD & meta) for CM-/phones/old LLC, and visible HTML for copy
    const target = label.includes("code") || label.includes("phone") || label.includes("LLC") || label.includes("tel:")
      ? rawHtml
      : visible;
    assert(!regex.test(target), `${rel} has 0 occurrences of ${label}`);
  });

  // Ensure no capeltonmexico.com or +52 inside US JSON-LD blocks
  const jsonLdMatches = [...rawHtml.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  jsonLdMatches.forEach((m) => {
    const ld = m[1];
    assert(!ld.includes("capeltonmexico.com"), `${rel} JSON-LD has 0 capeltonmexico.com leaks`);
    assert(!ld.includes("+52"), `${rel} JSON-LD has 0 +52 leaks`);
  });
});

// Audit JS chunks loaded by US pages for CM- / CMCV- / US phone numbers
const forbiddenJsPatterns = [
  { label: "CM- code", regex: /CM-[0-9A-Z]/ },
  { label: "CMCV- code", regex: /CMCV-/ },
  { label: "CMV- code", regex: /CMV-/ },
  { label: "469-515-6875", regex: /469[- ]?515[- ]?6875/ },
  { label: "4695156875", regex: /4695156875/ },
];

for (const chunkUrl of referencedJsChunks) {
  const chunkFile = path.join(outDir, chunkUrl.replace(/^\//, ""));
  if (!fs.existsSync(chunkFile)) continue;
  const jsContent = fs.readFileSync(chunkFile, "utf-8");
  forbiddenJsPatterns.forEach(({ label, regex }) => {
    assert(!regex.test(jsContent), `US JS bundle ${path.basename(chunkFile)} has 0 occurrences of ${label}`);
  });
}

// 6. Certified PDF Specs, Custom Builds Hero, Consent Mode v2, Dual RFQ & Sitemap Checks
console.log("\n--- Checking Custom Builds Hero, Specs, Restroom, Privacy, Consent Mode v2 & Sitemap ---");
const customBuildsHtml = fs.readFileSync(path.join(outDir, "custom-builds.html"), "utf-8");
const howWeBuildHtml = fs.readFileSync(path.join(outDir, "how-we-build.html"), "utf-8");
const restroomHtml = fs.readFileSync(path.join(outDir, "models", "restroom-unit.html"), "utf-8");
const privacyHtml = fs.readFileSync(path.join(outDir, "privacy-policy.html"), "utf-8");

assert(usHtml.includes("CAPELTON LLC"), "US home displays CAPELTON LLC");
assert(usHtml.includes("sales@capelton.us"), "US home displays sales@capelton.us");
assert(usHtml.includes("Product Catalog"), "US home displays Product Catalog title");
assert(usHtml.includes("Custom Design. Without the Premium Price Tag."), "US home displays Custom Design slogan");
assert(usHtml.includes("Your operation is unique. Your workspace should be too."), "US home displays Custom Design complementary copy");
assert(usHtml.includes("Standardize what works. Customize what matters."), "US home displays Capelton philosophy");
assert(usHtml.includes("Discuss Your Custom Project"), "US home displays Discuss Your Custom Project CTA");
assert(customBuildsHtml.includes("Custom Design. Without the Premium Price Tag."), "/custom-builds displays Custom Design slogan");
assert(customBuildsHtml.includes("Standardize what works. Customize what matters."), "/custom-builds displays Capelton philosophy");
assert(customBuildsHtml.includes("Conceptual Render") && customBuildsHtml.includes("Real Custom Deployment"), "/custom-builds distinguishes conceptual renders vs real deployments");
assert(!howWeBuildHtml.includes("Certified Specs"), "/how-we-build has 0 'Certified Specs' references");
assert(!restroomHtml.includes("Verified directly against official Capelton US"), "/models/restroom-unit does NOT claim finalized/verified specs while in development");
assert(restroomHtml.includes("Currently in Development - Inquire About Availability"), "/models/restroom-unit displays development status banner");
assert(privacyHtml.includes("Google Calendar") && privacyHtml.includes("Google Meet"), "/privacy-policy documents Google Calendar & Google Meet");
assert(privacyHtml.includes("@capelton.us"), "/privacy-policy documents @capelton.us corporate mailboxes");
assert(usHtml.includes("Direct Manufacturer Warranty"), "US comparator displays homologated Direct Manufacturer Warranty");
assert(usHtml.includes("146 sq. ft."), "US home displays 8×20 ft net usable interior area (146 sq. ft.)");
assert(usHtml.includes("206 sq. ft."), "US home displays 8×28 ft net usable interior area (206 sq. ft.)");
assert(usHtml.includes("56 sq. ft."), "US home displays 8×8 ft net usable interior area (56 sq. ft.)");
assert(usHtml.includes("Currently in Development"), "US home marks Restroom Unit as Currently in Development");
assert(usHtml.includes("Inquire About Availability"), "US home uses Inquire About Availability CTA for Restroom Unit");
assert(usHtml.includes("Send via Email") && usHtml.includes("Schedule Video Meeting"), "US RFQ form offers Email & Video Meeting options");
assert(usHtml.includes("ad_user_data") && usHtml.includes("ad_personalization"), "US pages bootstrap Google Consent Mode v2");

// Sitemap check
const sitemapXml = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf-8");
assert(sitemapXml.includes("https://capelton.us/models/8x20-mobile-office"), "sitemap.xml includes /models/8x20-mobile-office");
assert(sitemapXml.includes("https://capelton.us/models/8x28-mobile-office"), "sitemap.xml includes /models/8x28-mobile-office");
assert(sitemapXml.includes("https://capelton.us/models/8x8-portable-booth"), "sitemap.xml includes /models/8x8-portable-booth");
assert(sitemapXml.includes("https://capelton.us/models/restroom-unit"), "sitemap.xml includes /models/restroom-unit");
assert(sitemapXml.includes("https://capelton.us/privacy-policy"), "sitemap.xml includes /privacy-policy");
assert(!sitemapXml.includes("capeltonmexico.com"), "sitemap.xml has 0 capeltonmexico.com URLs");
assert(!sitemapXml.includes("/us/models/"), "sitemap.xml has 0 duplicate /us/models/ URLs");
assert(!sitemapXml.includes("/modelos/"), "sitemap.xml has 0 /modelos/ URLs");
assert(!sitemapXml.includes("/models/cm6m"), "sitemap.xml has 0 legacy /models/cm6m URLs");

// Nginx 301 & API proxy checks
const nginxConf = fs.readFileSync(path.join(rootDir, "deploy/nginx-default.conf"), "utf-8");
assert(nginxConf.includes("location = /models/cm6m { return 301 https://capelton.us/models/8x20-mobile-office; }"), "Nginx has 301 redirect /models/cm6m -> 8x20-mobile-office");
assert(nginxConf.includes("location = /models/cm8m { return 301 https://capelton.us/models/8x28-mobile-office; }"), "Nginx has 301 redirect /models/cm8m -> 8x28-mobile-office");
assert(nginxConf.includes("location = /models/cmv6m2 { return 301 https://capelton.us/models/8x8-portable-booth; }"), "Nginx has 301 redirect /models/cmv6m2 -> 8x8-portable-booth");
assert(nginxConf.includes("location = /api/rfq"), "Nginx proxies /api/rfq to capelton-api");
assert(nginxConf.includes("location = /api/meetings"), "Nginx proxies /api/meetings to capelton-api");

// Env template verification (3 calendars + corporate mailboxes + disk fallback paths)
const envExample = fs.readFileSync(path.join(rootDir, "deploy/capelton-api.env.example"), "utf-8");
[
  "PAULINA_EMAIL=paulina@capelton.us",
  "MARCOS_EMAIL=marcos@capelton.us",
  "ANDREW_EMAIL=andrew@capelton.us",
  "SALES_EMAIL=sales@capelton.us",
  "GOOGLE_CALENDAR_ID_SALES=",
  "GOOGLE_CALENDAR_ID_DESIGN=",
  "GOOGLE_CALENDAR_ID_VISITS=",
  "GOOGLE_SERVICE_ACCOUNT_JSON=",
  "OUTBOX_LOG_PATH=",
  "RFQ_STORE_PATH=",
].forEach((needle) => {
  assert(envExample.includes(needle), `capelton-api.env.example includes ${needle}`);
});

// 7. Verify Mexican Models & PDFs Remain Intact
console.log("\n--- Checking Mexican Model Pages & Spec Sheets Remain Intact ---");
assert(fs.existsSync(path.join(outDir, "modelos", "cm6m.html")), "out/modelos/cm6m.html intact");
assert(fs.existsSync(path.join(outDir, "modelos", "cm10m.html")), "out/modelos/cm10m.html intact");
["CM-6M.pdf", "CM-8M.pdf", "CM-10M.pdf", "CMV-6M2.pdf"].forEach((mxPdf) => {
  assert(fs.existsSync(path.join(rootDir, "public", "fichas-tecnicas", mxPdf)), `public/fichas-tecnicas/${mxPdf} intact`);
});

console.log("\n==================================================================");
if (hasErrors) {
  console.error("  ❌ VERIFICATION COMPLETED WITH ERRORS");
  process.exit(1);
} else {
  console.log("  🎉 ALL VERIFICATION CHECKS PASSED FLAWLESSLY!");
  console.log("==================================================================");
}

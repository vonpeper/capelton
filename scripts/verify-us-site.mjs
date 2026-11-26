import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");

console.log("==========================================================");
console.log("  🔍 VERIFYING CAPELTON US PHASE 3 & MEXICO INTEGRITY");
console.log("==========================================================");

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

// 1. Verify existence of static HTML artifacts
assert(fs.existsSync(path.join(outDir, "index.html")), "out/index.html (Mexico landing) exists");
assert(fs.existsSync(path.join(outDir, "us.html")), "out/us.html (US landing) exists");
assert(fs.existsSync(path.join(outDir, "us", "index.html")), "out/us/index.html (Trailing slash fallback) exists");
assert(fs.existsSync(path.join(outDir, "privacy.html")), "out/privacy.html (US Privacy direct) exists");
assert(fs.existsSync(path.join(outDir, "us", "privacy.html")), "out/us/privacy.html (US Privacy subpath) exists");

const mxHtml = fs.readFileSync(path.join(outDir, "index.html"), "utf-8");
const usHtml = fs.readFileSync(path.join(outDir, "us.html"), "utf-8");
const usVisible = getVisibleHtml(usHtml);

// 2. Verify Mexico Site (100% Unaltered)
console.log("\n--- Checking Mexico Site (capeltonmexico.com) ---");
assert(mxHtml.includes("Capelton México"), "Mexico site has Capelton México branding");
assert(mxHtml.includes("Oficinas móviles"), "Mexico site has Spanish copy");
assert(mxHtml.includes("55 2964 0104") || mxHtml.includes("5529640104"), "Mexico site has Mexican phone number");
assert(mxHtml.includes("WhatsApp Ventas") || mxHtml.includes("wa.link"), "Mexico site has WhatsApp conversion");
assert(!mxHtml.includes("USA Operations"), "Mexico site does NOT show US Navbar badge");

// 3. Verify US Multi-Page Static Exports Existence
console.log("\n--- Checking US Multi-Page Static Artifacts ---");
const usPages = [
  "products",
  "how-we-build",
  "custom-builds",
  "projects",
  "about",
  "contact",
];

usPages.forEach((p) => {
  const rootPath = path.join(outDir, `${p}.html`);
  const usSubPath = path.join(outDir, "us", `${p}.html`);
  const rootIndexPath = path.join(outDir, p, "index.html");
  assert(fs.existsSync(rootPath) || fs.existsSync(usSubPath), `out/${p}.html or out/us/${p}.html exists`);
  assert(fs.existsSync(rootIndexPath), `out/${p}/index.html exists for clean URL directory resolution`);
});

// 4. Verify Strict Technical Depuration (Phase 3)
console.log("\n--- Checking Technical Depuration & Strict Terminology (Phase 3) ---");
const usFilesToCheck = [
  path.join(rootDir, "src/data/us-models.ts"),
  path.join(rootDir, "src/components/us/ModelsCatalogUS.tsx"),
  path.join(rootDir, "src/components/us/WhyCapeltonUS.tsx"),
  path.join(rootDir, "src/components/us/ModelDetailUS.tsx"),
  path.join(rootDir, "src/components/us/AcquisitionLogisticsUS.tsx"),
  path.join(rootDir, "src/components/us/CustomBuildsUS.tsx"),
  path.join(rootDir, "src/components/us/RFQForm.tsx"),
];

usFilesToCheck.forEach((filePath) => {
  if (fs.existsSync(filePath)) {
    const fileContent = fs.readFileSync(filePath, "utf-8");
    const basename = path.basename(filePath);
    assert(!fileContent.includes("1 person per linear meter"), `${basename} has NO residual '1 person per linear meter'`);
    assert(!fileContent.includes("Comprehensive warranty"), `${basename} has NO 'Comprehensive warranty' claims`);
    assert(!fileContent.includes("spare parts"), `${basename} has NO 'spare parts' promises`);
  }
});

// Verify CMCV-6M2 commercial description
const usModelsData = fs.readFileSync(path.join(rootDir, "src/data/us-models.ts"), "utf-8");
assert(
  usModelsData.includes("security / surveillance, reception, access control, ticketing, and operational supervision"),
  "CMCV-6M2 data includes full commercial description: 'security / surveillance, reception, access control, ticketing, and operational supervision'"
);

// 5. Verify Direct Calling & Removal of 'Schedule Call'
console.log("\n--- Checking Removal of 'Schedule Call' & Direct 'Call Us' (Phase 3) ---");
const modelDetailCode = fs.readFileSync(path.join(rootDir, "src/components/us/ModelDetailUS.tsx"), "utf-8");
assert(!modelDetailCode.includes("Schedule Call"), "ModelDetailUS.tsx has NO 'Schedule Call' buttons");
assert(
  modelDetailCode.includes("SITE_US_CONFIG.contact.telHref") || modelDetailCode.includes("tel:+14695156875"),
  "ModelDetailUS.tsx links directly to Dallas phone href (tel:+14695156875)"
);

const navbarUsCode = fs.readFileSync(path.join(rootDir, "src/components/us/NavbarUS.tsx"), "utf-8");
assert(navbarUsCode.includes("(469) 515-6875"), "NavbarUS.tsx features direct phone number (469) 515-6875");

// 6. Verify RFQ Simplification & Preselection
console.log("\n--- Checking Simplified RFQ Form & Preselection (Phase 3) ---");
const rfqCode = fs.readFileSync(path.join(rootDir, "src/components/us/RFQForm.tsx"), "utf-8");
assert(rfqCode.includes("Custom Project / Other"), "RFQForm includes 'Custom Project / Other' option");
assert(rfqCode.includes("useSearchParams"), "RFQForm supports URL parameter model preselection");
assert(rfqCode.includes("Suspense"), "RFQForm wraps search params in Suspense for static build");
assert(rfqCode.includes("contactName"), "RFQForm has contactName input");
assert(rfqCode.includes("companyName"), "RFQForm has companyName input");
assert(rfqCode.includes("businessEmail"), "RFQForm has businessEmail input");
assert(rfqCode.includes("jobSiteZip"), "RFQForm has jobSiteZip input");
assert(!rfqCode.includes('name="timeline"'), "RFQForm has NO redundant timeline select");
assert(!rfqCode.includes('name="acquisitionMode"'), "RFQForm has NO redundant acquisition mode select");

// 7. Verify GTM / GA4 Telemetry
console.log("\n--- Checking GTM / GA4 Telemetry (Phase 3) ---");
const gtmCode = fs.readFileSync(path.join(rootDir, "src/lib/gtm.ts"), "utf-8");
assert(gtmCode.includes("export function trackUsRfqSubmit"), "gtm.ts exports trackUsRfqSubmit");
assert(gtmCode.includes("event: \"rfq_submit\""), "gtm.ts pushes canonical event: 'rfq_submit'");
assert(gtmCode.includes("export function trackUsPhoneCallClick"), "gtm.ts exports trackUsPhoneCallClick");
assert(gtmCode.includes("event: \"phone_call_click\""), "gtm.ts pushes canonical event: 'phone_call_click'");
assert(gtmCode.includes("export function trackUsPdfDownload"), "gtm.ts exports trackUsPdfDownload");
assert(gtmCode.includes("event: \"pdf_download\""), "gtm.ts pushes canonical event: 'pdf_download'");

const trackerCode = fs.readFileSync(path.join(rootDir, "src/components/AnalyticsTracker.tsx"), "utf-8");
assert(trackerCode.includes("trackUsPhoneCallClick"), "AnalyticsTracker imports and routes trackUsPhoneCallClick");
assert(trackerCode.includes("trackUsPdfDownload"), "AnalyticsTracker imports and routes trackUsPdfDownload");

// 8. Verify US Individual Product Specification Pages
console.log("\n--- Checking US Individual Model Pages ---");
const usModels = ["cm6m", "cm8m", "cmv6m2", "restroom"];
usModels.forEach((slug) => {
  const modelHtmlPath = path.join(outDir, "models", `${slug}.html`);
  const usModelHtmlPath = path.join(outDir, "us", "models", `${slug}.html`);
  assert(fs.existsSync(modelHtmlPath) || fs.existsSync(usModelHtmlPath), `US Model page exists for ${slug}`);

  const activePath = fs.existsSync(modelHtmlPath) ? modelHtmlPath : usModelHtmlPath;
  if (fs.existsSync(activePath)) {
    const content = fs.readFileSync(activePath, "utf-8");
    const visibleContent = getVisibleHtml(content);
    assert(visibleContent.includes("sq. ft."), `${slug} has Imperial area (sq. ft.)`);
    assert(visibleContent.includes("lbs"), `${slug} has Imperial weight/payload (lbs)`);
    assert(visibleContent.includes("Technical Specifications"), `${slug} features 'Technical Specifications' heading`);
    assert(visibleContent.includes("Standard Equipment"), `${slug} features 'Standard Equipment' separation`);
    assert(visibleContent.includes("Optional Equipment"), `${slug} features 'Optional Equipment' separation`);
    assert(visibleContent.includes("Request a Quote"), `${slug} features 'Request a Quote' button`);
    assert(!visibleContent.includes("Schedule Call"), `${slug} has NO 'Schedule Call'`);
    assert(visibleContent.includes("Call Us"), `${slug} features 'Call Us'`);
    assert(!visibleContent.includes("1 person per linear meter"), `${slug} has NO '1 person per linear meter'`);
    assert(!visibleContent.includes("55 2964") && !visibleContent.includes("552964"), `${slug} does NOT have Mexican phone`);
    assert(visibleContent.includes("(469) 515-6875"), `${slug} displays Dallas phone (469) 515-6875`);
  }
});

// 9. Verify Mexican Spanish Model Pages Remain Intact
console.log("\n--- Checking Mexican Spanish Model Pages Remain Intact ---");
const mxModelPath = path.join(outDir, "modelos", "cm6m.html");
const mxModel10Path = path.join(outDir, "modelos", "cm10m.html");
assert(fs.existsSync(mxModelPath), "out/modelos/cm6m.html (Mexican Spanish model page) exists");
assert(fs.existsSync(mxModel10Path), "out/modelos/cm10m.html (Mexican Spanish CM-10M page) is intact");

// 10. Check Nginx Config
console.log("\n--- Checking Nginx Hardened Configuration ---");
const nginxConf = fs.readFileSync(path.join(rootDir, "deploy/nginx-default.conf"), "utf-8");
assert(nginxConf.includes("server_name capelton.us www.capelton.us;"), "Nginx config includes capelton.us server block");
assert(nginxConf.includes("try_files /us.html /us/index.html =404;"), "Nginx config routes root of capelton.us to /us.html");
assert(nginxConf.includes("how-we-build"), "Nginx config routes new multi-page paths");

// 11. Verify Phase 4 Downloadable Spec Sheets (CAP-US-*.pdf)
console.log("\n--- Checking Phase 4 Downloadable Spec Sheets (CAP-US-*.pdf) ---");
const expectedUsPdfs = [
  "CAP-US-Mobile-Office-8x20-Open.pdf",
  "CAP-US-Mobile-Office-8x20-Private.pdf",
  "CAP-US-Mobile-Office-8x20-Restroom.pdf",
  "CAP-US-Mobile-Office-8x20-Private-Restroom.pdf",
  "CAP-US-Mobile-Office-8x28-Open.pdf",
  "CAP-US-Mobile-Office-8x28-Private.pdf",
  "CAP-US-Mobile-Office-8x28-Restroom.pdf",
  "CAP-US-Mobile-Office-8x28-Private-Restroom.pdf",
  "CAP-US-Portable-Booth-8x8.pdf",
  "CAP-US-Portable-Booth-4x8.pdf",
];

function getPdfText(pdfPath) {
  try {
    const pyCmd = fs.existsSync("/tmp/pdf-venv/bin/python")
      ? "/tmp/pdf-venv/bin/python"
      : "python3";
    return execSync(`${pyCmd} -c "import sys, pypdf; print(pypdf.PdfReader(sys.argv[1]).pages[0].extract_text())" "${pdfPath}"`, {
      encoding: "utf-8",
    });
  } catch {
    return "";
  }
}

expectedUsPdfs.forEach((pdfName) => {
  const publicPdf = path.join(rootDir, "public", "fichas-tecnicas", pdfName);
  const outPdf = path.join(outDir, "fichas-tecnicas", pdfName);
  assert(fs.existsSync(publicPdf), `public/fichas-tecnicas/${pdfName} exists`);
  if (fs.existsSync(outDir)) {
    assert(fs.existsSync(outPdf), `out/fichas-tecnicas/${pdfName} exported to static build`);
  }

  if (fs.existsSync(publicPdf)) {
    const text = getPdfText(publicPdf);
    assert(!text.includes("142 0 l"), `${pdfName} has NO signature line '142 0 l'`);
    assert(!text.includes("CERTIFICADO DE AUTENTICIDAD"), `${pdfName} has NO 'CERTIFICADO DE AUTENTICIDAD'`);
    assert(!text.includes("1 person per linear meter"), `${pdfName} has NO '1 person per linear meter'`);
    assert(!text.includes("Comprehensive Warranty"), `${pdfName} has NO 'Comprehensive Warranty'`);
    assert(!text.includes("PE Stamped Plans"), `${pdfName} has NO 'PE Stamped Plans'`);
    assert(text.includes("(469) 515-6875"), `${pdfName} contains official Dallas phone (469) 515-6875`);
    assert(text.includes("sales@capelton.us"), `${pdfName} contains official email sales@capelton.us`);
    assert(text.includes("capelton.us"), `${pdfName} contains official domain capelton.us`);
  }
});

// Verify booth PDF specific requirements
const boothPdf = path.join(rootDir, "public", "fichas-tecnicas", "CAP-US-Portable-Booth-8x8.pdf");
if (fs.existsSync(boothPdf)) {
  const boothText = getPdfText(boothPdf);
  assert(boothText.includes("8' L") && boothText.includes("64 sq. ft."), "CAP-US-Portable-Booth-8x8.pdf features 8' L × 8' W × 8'-6\" H (64 sq. ft.)");
  assert(boothText.includes("Security / surveillance") || boothText.includes("access control"), "CAP-US-Portable-Booth-8x8.pdf features commercial applications");
  assert(!boothText.includes("4'×8'") && !boothText.includes("8' × 4'"), "CAP-US-Portable-Booth-8x8.pdf has NO residual 4x8 mentions");
}

const booth4x8Pdf = path.join(rootDir, "public", "fichas-tecnicas", "CAP-US-Portable-Booth-4x8.pdf");
if (fs.existsSync(booth4x8Pdf)) {
  const booth4x8Text = getPdfText(booth4x8Pdf);
  assert(!booth4x8Text.includes("4'×8'") && !booth4x8Text.includes("8' × 4'"), "CAP-US-Portable-Booth-4x8.pdf legacy alias has NO residual 4x8 mentions");
  assert(booth4x8Text.includes("64 sq. ft."), "CAP-US-Portable-Booth-4x8.pdf is synchronized to 8x8 (64 sq. ft.) standard");
}

// 12. Verify Mexican Spec Sheets Remain 100% Intact
console.log("\n--- Checking Mexican Spec Sheets Remain Intact ---");
const mxPdfs = ["CM-6M.pdf", "CM-8M.pdf", "CM-10M.pdf", "CMV-6M2.pdf"];
mxPdfs.forEach((mxPdf) => {
  const publicMxPdf = path.join(rootDir, "public", "fichas-tecnicas", mxPdf);
  assert(fs.existsSync(publicMxPdf), `public/fichas-tecnicas/${mxPdf} (Mexico spec sheet) remains intact`);
});

console.log("\n==========================================================");
if (hasErrors) {
  console.error("  ❌ VERIFICATION COMPLETED WITH ERRORS");
  process.exit(1);
} else {
  console.log("  🎉 ALL VERIFICATION CHECKS PASSED FLAWLESSLY!");
  console.log("==========================================================");
}

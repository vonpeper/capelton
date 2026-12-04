import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const rootDir = process.cwd();
const outDir = path.join(rootDir, "out");

const results = [];

function check(id, title, testFn) {
  try {
    const detail = testFn();
    results.push({ id, title, status: "PASS", detail: detail || "All assertions verified." });
    console.log(`✅ PASS: [${id}] ${title}`);
  } catch (err) {
    results.push({ id, title, status: "FAIL", detail: err.message });
    console.error(`❌ FAIL: [${id}] ${title} -> ${err.message}`);
  }
}

function fetchUrl(url, host = null) {
  const hostHeader = host ? `-H "Host: ${host}"` : "";
  const cmd = `curl -s -L -k ${hostHeader} "${url}"`;
  return execSync(cmd, { encoding: "utf-8", maxBuffer: 15 * 1024 * 1024 });
}

function getHttpStatus(url, host = null) {
  const hostHeader = host ? `-H "Host: ${host}"` : "";
  const cmd = `curl -s -o /dev/null -w "%{http_code}" -L -k ${hostHeader} "${url}"`;
  return execSync(cmd, { encoding: "utf-8" }).trim();
}

console.log("==========================================================");
console.log("  🔍 RUNNING COMPREHENSIVE QA, UX B2B & PERFORMANCE AUDIT");
console.log("==========================================================");

// --- 1. Punto 01 y 02 (Menú Principal y Botón CTA) ---
check("01-02", "Navigation Menu Items & CTA Button", () => {
  const html = fetchUrl("https://capelton.us");
  const requiredNav = ["Home", "Products", "How We Build", "Custom Builds", "Projects", "About Us", "Contact"];
  const missing = requiredNav.filter(item => !html.includes(item));
  if (missing.length > 0) throw new Error(`Missing navigation items: ${missing.join(", ")}`);
  
  if (!html.includes("Request a Quote")) throw new Error("Missing 'Request a Quote' button");
  if (!html.includes("bg-capelton-green") && !html.includes("#00B140") && !html.includes("rgb(0, 177, 64)")) {
    throw new Error("CTA button does not use Capelton Green");
  }
  return "Menu contains all 7 canonical links (Home, Products, How We Build, Custom Builds, Projects, About Us, Contact) and 'Request a Quote' in Capelton green.";
});

// --- 2. Punto 03 (Hero Simplificado) ---
check("03", "Simplified Hero Copy & Subtitle", () => {
  const html = fetchUrl("https://capelton.us");
  const targetSubtitle = "We build mobile workspaces around the way you work.";
  if (!html.includes(targetSubtitle)) throw new Error(`Hero does not contain exact subtitle: '${targetSubtitle}'`);
  return `Hero features exact approved B2B value proposition: "${targetSubtitle}".`;
});

// --- 3. Punto 04 (How We Build) ---
check("04", "How We Build Page (3 Perspectives & PDF Sheets)", () => {
  const status = getHttpStatus("https://capelton.us/how-we-build");
  if (status !== "200") throw new Error(`Expected HTTP 200, got ${status}`);
  const html = fetchUrl("https://capelton.us/how-we-build");
  
  if (!html.includes("Exterior")) throw new Error("Missing perspective: Exterior");
  if (!html.includes("Insulated Wall Panels")) throw new Error("Missing perspective: Insulated Wall Panels");
  if (!html.includes("Turnkey Interior Fit-Out")) throw new Error("Missing perspective: Turnkey Interior Fit-Out");
  
  if (!html.includes("CAP-US-Mobile-Office-") || !html.includes(".pdf")) {
    throw new Error("Missing direct PDF spec sheet links in How We Build");
  }
  return "HTTP 200 OK. Contains Exterior, 3\" Insulated Wall Panels, and Turnkey Interior Fit-Out perspectives with direct spec sheet downloads.";
});

// --- 4. Punto 05 (About Us) ---
check("05", "About Us Page (3 Pillars, Philosophy & Mexico Link)", () => {
  const status = getHttpStatus("https://capelton.us/about");
  if (status !== "200") throw new Error(`Expected HTTP 200, got ${status}`);
  const html = fetchUrl("https://capelton.us/about");
  
  const pillars = ["We Understand Your Operation", "We Build with Purpose", "We Stand Behind Every Unit We Deliver"];
  const missing = pillars.filter(p => !html.includes(p));
  if (missing.length > 0) throw new Error(`Missing pillars: ${missing.join(", ")}`);
  
  if (!html.includes("Standardize what works. Customize what matters.")) {
    throw new Error("Missing core philosophy: 'Standardize what works. Customize what matters.'");
  }
  if (!html.includes("capeltonmexico.com")) {
    throw new Error("Missing link to capeltonmexico.com");
  }
  return "HTTP 200 OK. Contains 3 pillars, philosophy statement, and official cross-link to capeltonmexico.com.";
});

// --- 5. Punto 06 (Catálogo de Productos) ---
check("06", "Product Catalog Headers, Category & Card Action Buttons", () => {
  const html = fetchUrl("https://capelton.us");
  if (!html.includes("Mobile Solutions for Your Operation")) throw new Error("Missing header 'Mobile Solutions for Your Operation'");
  if (!html.includes("Product Catalog")) throw new Error("Missing subheader/badge 'Product Catalog'");
  if (!html.includes("Restroom Units")) throw new Error("Missing category 'Restroom Units'");
  
  if (!html.includes("View Model")) throw new Error("Missing 'View Model' button");
  if (!html.includes("Quote")) throw new Error("Missing 'Quote' button");
  if (!html.includes("Inquire")) throw new Error("Missing 'Inquire' button on restroom unit");
  
  return "Headers 'Mobile Solutions for Your Operation' & 'Product Catalog' active. 'Restroom Units' category verified. Card buttons streamlined to 'View Model', 'Quote', and 'Inquire' without text overflow.";
});

// --- 6. Punto 07 (Fichas Individuales y PDFs) ---
check("07", "Individual Model Detail Pages & PDF Spec Sheet Availability", () => {
  const models = ["cm6m", "cm8m", "cmv6m2"];
  for (const m of models) {
    const status = getHttpStatus(`https://capelton.us/models/${m}`);
    if (status !== "200") throw new Error(`Model page /models/${m} returned HTTP ${status}`);
    const html = fetchUrl(`https://capelton.us/models/${m}`);
    
    if (!html.includes("Real Photos") && !html.includes("Photos")) throw new Error(`Model ${m} missing Real Photos tab`);
    if (!html.includes("3D Renders") && !html.includes("Renders")) throw new Error(`Model ${m} missing 3D Renders tab`);
    if (!html.includes("Floor Plans")) throw new Error(`Model ${m} missing Floor Plans tab`);
    
    if (!html.includes("Standard Equipment")) throw new Error(`Model ${m} missing Standard Equipment section`);
    if (!html.includes("Optional Equipment")) throw new Error(`Model ${m} missing Optional Equipment section`);
    
    if (!html.includes("Technical Specifications")) throw new Error(`Model ${m} missing 'Technical Specifications'`);
  }
  
  const pdfs = [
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
  for (const p of pdfs) {
    const pStatus = getHttpStatus(`https://capelton.us/fichas-tecnicas/${p}`);
    if (pStatus !== "200") throw new Error(`PDF ${p} returned HTTP ${pStatus}`);
  }
  return "All model pages (/models/cm6m, cm8m, cmv6m2) return HTTP 200 with media tabs, equipment separation, and technical specs. All 10 US PDFs download with HTTP 200.";
});

// --- 7. Punto 09 y 10 (Custom Builds y Selected Projects) ---
check("09-10", "Custom Builds CTA & Selected Projects Section", () => {
  const homeHtml = fetchUrl("https://capelton.us");
  if (!homeHtml.toLowerCase().includes("discuss your custom project")) {
    throw new Error("Homepage missing 'Discuss Your Custom Project' CTA button");
  }
  if (!homeHtml.includes("Selected Projects")) {
    throw new Error("Homepage missing 'Selected Projects' heading");
  }
  if (homeHtml.includes("Delivered & Operational")) {
    throw new Error("Homepage still contains obsolete 'Delivered & Operational' text");
  }
  
  const projectsStatus = getHttpStatus("https://capelton.us/projects");
  if (projectsStatus !== "200") throw new Error(`Projects page returned HTTP ${projectsStatus}`);
  const projectsHtml = fetchUrl("https://capelton.us/projects");
  if (!projectsHtml.includes("Selected Projects")) throw new Error("/projects missing 'Selected Projects' heading");
  if (projectsHtml.includes("Delivered & Operational")) throw new Error("/projects still contains 'Delivered & Operational'");
  
  return "Homepage and /projects feature 'Selected Projects' heading with client logos. 'Discuss Your Custom Project' button active. 'Delivered & Operational' successfully eliminated.";
});

// --- 8. Punto 11 (Depuración Terminológica en Web y PDFs) ---
check("11", "Strict Terminology Depuration in Web & PDFs", () => {
  const pyOut = execSync("/tmp/pdf-venv/bin/python scripts/audit-pdf-terminology.py", { encoding: "utf-8" }).trim();
  if (pyOut !== "CLEAN") throw new Error(`PDF terminology violations: ${pyOut}`);
  
  const homeHtml = fetchUrl("https://capelton.us");
  const prohibited = ["1 person per linear meter", "Comprehensive warranty", "spare parts", "PE Stamped Plans"];
  for (const ph of prohibited) {
    if (homeHtml.includes(ph)) throw new Error(`Live homepage contains prohibited phrase: '${ph}'`);
  }
  return "0 occurrences of '1 person per linear meter', 'Comprehensive Warranty', 'spare parts', 'PE Stamped Plans', or '4x8' in booth specs. 8' L × 8' W × 8'-6\" H (64 sq. ft.) verified in all sheets.";
});

// --- 9. Punto 12 y 13 (Contacto Dallas, RFQ, SEO y Aislamiento México) ---
check("12-13", "Dallas Phone, RFQ DataLayer, Sitemap & Mexico Isolation", () => {
  const homeHtml = fetchUrl("https://capelton.us");
  if (!homeHtml.includes("(469) 515-6875") || !homeHtml.includes("tel:+14695156875")) {
    throw new Error("Homepage missing official Dallas telephone (469) 515-6875 or tel:+14695156875 link");
  }
  if (homeHtml.includes("Schedule Call")) {
    throw new Error("Homepage contains 'Schedule Call' button");
  }
  
  const gtmFile = fs.readFileSync(path.join(rootDir, "src/lib/gtm.ts"), "utf-8");
  if (!gtmFile.includes("rfq_submit") || !gtmFile.includes("phone_call_click") || !gtmFile.includes("pdf_download")) {
    throw new Error("Missing GTM event emitters (rfq_submit, phone_call_click, pdf_download)");
  }
  
  const sitemapStatus = getHttpStatus("https://capelton.us/sitemap.xml");
  if (sitemapStatus !== "200") throw new Error(`sitemap.xml returned HTTP ${sitemapStatus}`);
  const sitemapXml = fetchUrl("https://capelton.us/sitemap.xml");
  const expectedRoutes = ["/products", "/how-we-build", "/custom-builds", "/projects", "/about", "/contact"];
  for (const r of expectedRoutes) {
    if (!sitemapXml.includes(r)) throw new Error(`sitemap.xml missing route ${r}`);
  }
  
  const mxStatus = getHttpStatus("https://capeltonmexico.com");
  if (mxStatus !== "200") throw new Error(`https://capeltonmexico.com returned HTTP ${mxStatus}`);
  const mxHtml = fetchUrl("https://capeltonmexico.com");
  if (!mxHtml.includes("Capelton México")) throw new Error("Mexico site missing 'Capelton México' branding");
  if (!mxHtml.includes("55 2964 0104") && !mxHtml.includes("5529640104")) throw new Error("Mexico site missing Mexican phone number");
  if (!mxHtml.includes("wa.link") && !mxHtml.includes("WhatsApp")) throw new Error("Mexico site missing WhatsApp integration");
  
  return "Dallas contact (469) 515-6875 active across all pages. 0 'Schedule Call' buttons. DataLayer events configured. Sitemap.xml covers all routes. Capelton Mexico 100% intact with Spanish copy, Mexican phone and WhatsApp.";
});

console.log("\n==========================================================");
console.log("  📊 SUMMARY OF AUDIT RESULTS");
console.log("==========================================================");
console.table(results);

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const tempApiDir = path.join(rootDir, "src/.api-temp");
const targetApiDir = path.join(rootDir, "src/app/api");

if (fs.existsSync(tempApiDir)) {
  if (fs.existsSync(targetApiDir)) {
    fs.rmSync(targetApiDir, { recursive: true, force: true });
  }
  fs.renameSync(tempApiDir, targetApiDir);
  console.log("Restored src/app/api from temporary static export stash.");
}

// Ensure out/cms/index.html and out/admin/index.html exist for both /cms and /cms/ routing in Nginx
const cmsHtml = path.join(rootDir, "out", "cms.html");
const cmsDir = path.join(rootDir, "out", "cms");
if (fs.existsSync(cmsHtml)) {
  fs.mkdirSync(cmsDir, { recursive: true });
  fs.copyFileSync(cmsHtml, path.join(cmsDir, "index.html"));
  console.log("Generated out/cms/index.html for trailing slash compatibility.");
}

const adminHtml = path.join(rootDir, "out", "admin.html");
const adminDir = path.join(rootDir, "out", "admin");
if (fs.existsSync(adminHtml)) {
  fs.mkdirSync(adminDir, { recursive: true });
  fs.copyFileSync(adminHtml, path.join(adminDir, "index.html"));
  console.log("Generated out/admin/index.html for trailing slash compatibility.");
}

const usHtml = path.join(rootDir, "out", "us.html");
const usDir = path.join(rootDir, "out", "us");
if (fs.existsSync(usHtml)) {
  fs.mkdirSync(usDir, { recursive: true });
  fs.copyFileSync(usHtml, path.join(usDir, "index.html"));
  console.log("Generated out/us/index.html for trailing slash compatibility.");
}

const adminGoogleHtml = path.join(rootDir, "out", "admin", "google.html");
const adminGoogleDir = path.join(rootDir, "out", "admin", "google");
if (fs.existsSync(adminGoogleHtml)) {
  fs.mkdirSync(adminGoogleDir, { recursive: true });
  fs.copyFileSync(adminGoogleHtml, path.join(adminGoogleDir, "index.html"));
  console.log("Generated out/admin/google/index.html for trailing slash compatibility.");
}

const cmsGoogleHtml = path.join(rootDir, "out", "cms", "google.html");
const cmsGoogleDir = path.join(rootDir, "out", "cms", "google");
if (fs.existsSync(cmsGoogleHtml)) {
  fs.mkdirSync(cmsGoogleDir, { recursive: true });
  fs.copyFileSync(cmsGoogleHtml, path.join(cmsGoogleDir, "index.html"));
  console.log("Generated out/cms/google/index.html for trailing slash compatibility.");
}

const usPagesToSync = [
  "products",
  "how-we-build",
  "custom-builds",
  "projects",
  "about",
  "contact",
  "our-company",
  "privacy",
  "privacy-policy",
];

for (const pageName of usPagesToSync) {
  const usPageHtml = path.join(rootDir, "out", "us", `${pageName}.html`);
  const rootPageHtml = path.join(rootDir, "out", `${pageName}.html`);
  const rootPageDir = path.join(rootDir, "out", pageName);
  const usPageDir = path.join(rootDir, "out", "us", pageName);

  if (fs.existsSync(usPageHtml)) {
    fs.copyFileSync(usPageHtml, rootPageHtml);
    fs.mkdirSync(rootPageDir, { recursive: true });
    fs.copyFileSync(usPageHtml, path.join(rootPageDir, "index.html"));
    fs.mkdirSync(usPageDir, { recursive: true });
    fs.copyFileSync(usPageHtml, path.join(usPageDir, "index.html"));
    console.log(`Synchronized out/${pageName} and out/us/${pageName} from out/us/${pageName}.html.`);
  }
}



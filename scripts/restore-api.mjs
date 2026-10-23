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


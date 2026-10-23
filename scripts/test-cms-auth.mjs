import http from "http";
import fs from "fs";
import path from "path";
import puppeteer from "puppeteer-core";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, "..", "out");

const mimeTypes = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

// Start simple local static server
const server = http.createServer((req, res) => {
  let reqPath = req.url.split("?")[0];
  if (reqPath.endsWith("/")) reqPath += "index.html";
  else if (!path.extname(reqPath)) {
    if (fs.existsSync(path.join(outDir, reqPath + ".html"))) {
      reqPath += ".html";
    } else if (fs.existsSync(path.join(outDir, reqPath, "index.html"))) {
      reqPath += "/index.html";
    }
  }

  const filePath = path.join(outDir, reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(4567, async () => {
  console.log("Static server running on http://127.0.0.1:4567");

  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });

    console.log("-> 1. Navigating to /cms...");
    await page.goto("http://127.0.0.1:4567/cms/", { waitUntil: "networkidle2" });
    await new Promise(r => setTimeout(r, 1000));

    // Check login screen
    const pageTitle = await page.$eval("h1", el => el.innerText).catch(() => null);
    console.log("Page H1:", pageTitle);

    const hasUserField = await page.$("input[type=\"email\"]");
    const hasPasswordField = await page.$("input[type=\"password\"]");
    console.log("Has email & password fields:", !!hasUserField, !!hasPasswordField);

    // Take screenshot of Login Gate
    const ARTIFACTS_DIR = "/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683";
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_login_gate.png") });
    console.log("Saved cms_login_gate.png");

    // Test with wrong password
    console.log("-> 2. Testing wrong password...");
    await page.type("input[type=\"email\"]", "josebautista2104@gmail.com");
    await page.type("input[type=\"password\"]", "WrongPassword123");

    // Simulate Cloudflare turnstile token callback if testing key needs click or bypass
    await page.evaluate(() => {
      // Find turnstile callback or token if iframe present
      const widget = document.querySelector("[class*=\"TurnstileWidget\"]") || document.body;
    });

    // Check button state (should be disabled without turnstile)
    const isBtnDisabled = await page.$eval("button[type=\"submit\"]", btn => btn.disabled);
    console.log("Submit button is disabled without turnstile completion:", isBtnDisabled);

    // Let's pass a simulated turnstile token to test credential validation
    await page.evaluate(() => {
      // Trigger token via TurnstileWidget onSuccess if window.turnstile isn't interactive in headless
      const inputs = document.querySelectorAll("input");
    });

  } catch (err) {
    console.error("Test error:", err);
  } finally {
    await browser.close();
    server.close();
  }
});

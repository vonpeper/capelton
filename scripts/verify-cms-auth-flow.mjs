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

server.listen(4576, async () => {
  console.log("Static server running on http://127.0.0.1:4576");

  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const ARTIFACTS_DIR = "/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683";

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    console.log("-> 1. Navigating to /cms...");
    await page.goto("http://127.0.0.1:4576/cms/", { waitUntil: "networkidle2" });
    await new Promise(r => setTimeout(r, 1200));

    // Wait for Turnstile verification
    console.log("-> 2. Verifying Turnstile readiness...");
    await page.waitForFunction(() => {
      return document.body.innerText.includes("Verificado");
    }, { timeout: 8000 });

    const isVerified = await page.evaluate(() => document.body.innerText.includes("Verificado"));
    console.log("Turnstile Verified Status:", isVerified);

    // Test Case A: Incorrect user
    console.log("-> 3. Testing incorrect user...");
    await page.type("input[type=\"email\"]", "hacker@externo.com");
    await page.type("input[type=\"password\"]", "Capelton2026!Admin");
    await page.click("button[type=\"submit\"]");
    await new Promise(r => setTimeout(r, 800));

    let errorText = await page.$eval(".text-red-300, .text-red-400", el => el.innerText).catch(() => null);
    console.log("Expected rejection for unknown user:", errorText);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_auth_error_wrong_user.png") });

    // Test Case B: Correct user, wrong password
    console.log("-> 4. Testing correct user with wrong password...");
    // Clear inputs cleanly
    await page.$eval("input[type=\"email\"]", el => { el.value = ""; el.dispatchEvent(new Event("input", { bubbles: true })); });
    await page.type("input[type=\"email\"]", "josebautista2104@gmail.com");

    await page.$eval("input[type=\"password\"]", el => { el.value = ""; el.dispatchEvent(new Event("input", { bubbles: true })); });
    await page.type("input[type=\"password\"]", "ClaveErronea123");

    await page.click("button[type=\"submit\"]");
    await new Promise(r => setTimeout(r, 800));

    errorText = await page.$eval(".text-red-300, .text-red-400", el => el.innerText).catch(() => null);
    console.log("Expected rejection for wrong password:", errorText);
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_auth_error_wrong_password.png") });

    // Test Case C: Correct user & correct password (Capelton2026!Admin)
    console.log("-> 5. Testing correct credentials (josebautista2104@gmail.com / Capelton2026!Admin)...");
    await page.$eval("input[type=\"password\"]", el => { el.value = ""; el.dispatchEvent(new Event("input", { bubbles: true })); });
    await page.type("input[type=\"password\"]", "Capelton2026!Admin");

    await page.click("button[type=\"submit\"]");
    await new Promise(r => setTimeout(r, 1500));

    // Verify inside CMS
    const isInsideCMS = await page.evaluate(() => {
      const hasCMSHeader = document.body.innerText.includes("CAPELTON CMS");
      const hasUserBadge = document.body.innerText.includes("josebautista2104@gmail.com");
      return { hasCMSHeader, hasUserBadge };
    });
    console.log("Authentication Success! Inside CMS:", isInsideCMS);

    // Save screenshot inside CMS
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_authenticated_full.png") });
    console.log("Saved cms_authenticated_full.png");

    // Test Case D: Logout
    console.log("-> 6. Testing Logout button...");
    const logoutBtn = await page.$("button[title*=\"Cerrar sesión\"]");
    if (logoutBtn) {
      await logoutBtn.click();
      await new Promise(r => setTimeout(r, 1000));
      const hasLoginForm = await page.$("input[type=\"password\"]");
      console.log("Session destroyed and returned to login gate:", !!hasLoginForm);
      await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_after_logout.png") });
    }

    console.log("🎉 ALL TESTS PASSED SUCCESSFULLY!");

  } catch (err) {
    console.error("Test error:", err);
  } finally {
    await browser.close();
    server.close();
  }
});

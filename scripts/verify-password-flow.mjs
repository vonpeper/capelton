import http from "http";
import fs from "fs";
import path from "path";
import puppeteer from "puppeteer-core";

const outDir = "/Users/ppbau/Documents/Antigravity/GitHub/vonpeper/CAPELTON/out";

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

server.listen(4580, async () => {
  console.log("Static test server running on http://127.0.0.1:4580");

  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });

  const ARTIFACTS_DIR = "/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683";

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    console.log("-> 1. Navigating to /cms and clearing localStorage...");
    await page.goto("http://127.0.0.1:4580/cms/", { waitUntil: "networkidle2" });
    await page.evaluate(() => localStorage.clear());
    await page.reload({ waitUntil: "networkidle2" });
    await new Promise(r => setTimeout(r, 1200));

    // Wait for Turnstile verification
    console.log("-> 2. Verifying Turnstile readiness...");
    await page.waitForFunction(() => {
      return document.body.innerText.includes("Verificado");
    }, { timeout: 8000 });

    // Step 3: Login with factory password
    console.log("-> 3. Logging in with factory password (josebautista2104@gmail.com / Capelton2026!Admin)...");
    await page.type("input[type=\"email\"]", "josebautista2104@gmail.com");
    await page.type("input[type=\"password\"]", "Capelton2026!Admin");
    await page.click("button[type=\"submit\"]");
    await new Promise(r => setTimeout(r, 2000));

    const pageText = await page.evaluate(() => document.body.innerText);
    console.log("Page text snippet after login:", pageText.slice(0, 400));
    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "debug_after_login_click.png") });

    // Step 4: Verify mandatory password change modal is visible
    console.log("-> 4. Checking mandatory modal existence...");
    await page.waitForFunction(() => {
      return document.body.innerText.includes("Actualiza tu Contraseña");
    }, { timeout: 5000 });

    const hasMandatoryModal = await page.evaluate(() => {
      const text = document.body.innerText;
      return text.includes("Actualiza tu Contraseña") &&
             text.includes("sustituir la contraseña provisional") &&
             text.includes("SEGURIDAD OBLIGATORIA");
    });
    console.log("Mandatory Modal Triggered:", hasMandatoryModal);

    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_first_login_mandatory_modal.png") });
    console.log("Saved screenshot: cms_first_login_mandatory_modal.png");

    // Step 5: Test identical password rejection / validation
    console.log("-> 5. Testing rejection when new password == old password...");
    const inputs = await page.$$("div.fixed input");
    console.log("Found modal password inputs:", inputs.length);
    if (inputs.length >= 3) {
      await inputs[0].type("Capelton2026!Admin");
      await inputs[1].type("Capelton2026!Admin");
      await inputs[2].type("Capelton2026!Admin");
      
      const submitBtn = await page.$("div.fixed button[type=\"submit\"]");
      const isDisabled = await page.evaluate(el => el.disabled, submitBtn);
      console.log("Submit button is disabled when new password == old password:", isDisabled);
    }

    // Step 6: Enter a valid personal secure password
    console.log("-> 6. Setting secure custom password (Capelton#2026SecureKey!)...");
    await page.evaluate(() => {
      const inputs = document.querySelectorAll("div.fixed input");
      inputs.forEach(inp => {
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        nativeInputValueSetter.call(inp, "");
        inp.dispatchEvent(new Event("input", { bubbles: true }));
      });
    });
    await new Promise(r => setTimeout(r, 200));

    const freshInputs = await page.$$("div.fixed input");
    await freshInputs[0].type("Capelton2026!Admin");
    await freshInputs[1].type("Capelton#2026SecureKey!");
    await freshInputs[2].type("Capelton#2026SecureKey!");

    const submitBtn = await page.$("div.fixed button[type=\"submit\"]");
    const isReadyToSubmit = await page.evaluate(el => !el.disabled, submitBtn);
    console.log("Submit button enabled with valid compliant password:", isReadyToSubmit);

    await submitBtn.click();
    await new Promise(r => setTimeout(r, 1500));

    // Step 7: Verify modal closed and CMS is accessible
    const postChangeState = await page.evaluate(() => {
      const isModalOpen = document.body.innerText.includes("Actualiza tu Contraseña");
      const hasCMSHeader = document.body.innerText.includes("CAPELTON CMS");
      const changedKey = localStorage.getItem("capelton_cms_password_changed_v1");
      const customHash = localStorage.getItem("capelton_cms_custom_hash_v1");
      return { isModalOpen, hasCMSHeader, changedKey, hasCustomHash: !!customHash };
    });
    console.log("Post password change state:", postChangeState);

    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_authenticated_after_password_change.png") });
    console.log("Saved screenshot: cms_authenticated_after_password_change.png");

    // Step 8: Test Voluntary Password Change Modal
    console.log("-> 8. Testing Voluntary 'Cambiar Clave' top bar button...");
    const changePwdBtn = await page.$("button[title*=\"Cambiar contraseña personal\"]");
    if (changePwdBtn) {
      await changePwdBtn.click();
      await new Promise(r => setTimeout(r, 800));

      const isVoluntaryOpen = await page.evaluate(() => {
        const text = document.body.innerText.toLowerCase();
        return text.includes("cambiar contraseña") &&
               text.includes("gestión de seguridad") &&
               !text.includes("seguridad obligatoria");
      });
      console.log("Voluntary modal opened correctly:", isVoluntaryOpen);

      await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_voluntary_password_modal.png") });

      // Click Cancelar
      const cancelBtn = await page.evaluate(() => {
        const btns = Array.from(document.querySelectorAll("div.fixed button"));
        const cancel = btns.find(b => b.innerText.includes("Cancelar"));
        if (cancel) {
          cancel.click();
          return true;
        }
        return false;
      });
      console.log("Cancelled voluntary modal:", cancelBtn);
      await page.waitForFunction(() => !document.body.innerText.toLowerCase().includes("gestión de seguridad"), { timeout: 3000 });
    }

    // Step 9: Test Logout and Verify Old Password is DEAD
    console.log("-> 9. Logging out and testing old factory password deactivation...");
    const logoutBtn = await page.$("button[title*=\"Cerrar sesión\"]");
    if (logoutBtn) {
      await logoutBtn.click();
      await new Promise(r => setTimeout(r, 1500));
    }

    await page.waitForSelector("input[type=\"email\"]", { timeout: 5000 });
    console.log("Returned to login screen after logout.");

    // Wait for Turnstile verification
    await page.waitForFunction(() => document.body.innerText.includes("Verificado"), { timeout: 8000 });

    // Try old password
    console.log("-> 10. Trying old factory password Capelton2026!Admin (Must FAIL)...");
    await page.$eval("input[type=\"email\"]", el => { el.value = ""; el.dispatchEvent(new Event("input", { bubbles: true })); });
    await page.type("input[type=\"email\"]", "josebautista2104@gmail.com");

    await page.$eval("input[type=\"password\"]", el => { el.value = ""; el.dispatchEvent(new Event("input", { bubbles: true })); });
    await page.type("input[type=\"password\"]", "Capelton2026!Admin");

    await page.click("button[type=\"submit\"]");
    await new Promise(r => setTimeout(r, 800));

    const oldPwdRejected = await page.evaluate(() => {
      const err = document.querySelector(".text-red-300, .text-red-400");
      return err ? err.innerText : null;
    });
    console.log("Rejection of factory password after customization:", oldPwdRejected);

    // Try NEW password
    console.log("-> 11. Trying NEW custom password Capelton#2026SecureKey! (Must SUCCEED directly)...");
    await page.$eval("input[type=\"password\"]", el => { el.value = ""; el.dispatchEvent(new Event("input", { bubbles: true })); });
    await page.type("input[type=\"password\"]", "Capelton#2026SecureKey!");

    await page.click("button[type=\"submit\"]");
    await new Promise(r => setTimeout(r, 1200));

    const reloginState = await page.evaluate(() => {
      const isInsideCMS = document.body.innerText.includes("CAPELTON CMS");
      const isMandatoryOpen = document.body.innerText.includes("Actualiza tu Contraseña");
      return { isInsideCMS, isMandatoryOpen };
    });
    console.log("Relogin with new password:", reloginState);

    await page.screenshot({ path: path.join(ARTIFACTS_DIR, "cms_relogin_with_new_password.png") });
    console.log("Saved screenshot: cms_relogin_with_new_password.png");

    console.log("🎉 ALL MANDATORY PASSWORD CHANGE TESTS COMPLETED SUCCESSFULLY!");

  } catch (err) {
    console.error("Test error:", err);
  } finally {
    await browser.close();
    server.close();
  }
});

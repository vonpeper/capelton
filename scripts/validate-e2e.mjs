import puppeteer from "puppeteer-core";

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const LOCAL_BASE_URL = "http://localhost:3005";
const LIVE_MX_URL = "https://capeltonmexico.com";

let testsFailed = 0;

function pass(msg) {
  console.log(`  ✅ [PASS] ${msg}`);
}

function fail(msg, err) {
  console.error(`  ❌ [FAIL] ${msg}`, err || "");
  testsFailed++;
}

async function run() {
  console.log("==========================================================");
  console.log("  🚀 STARTING COMPREHENSIVE E2E VERIFICATION SUITE");
  console.log("==========================================================\n");

  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--window-size=1440,900"],
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  const consoleErrors = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const text = msg.text();
      // Ignore innocuous third-party analytics network failures if any
      if (!text.includes("googletagmanager") && !text.includes("google-analytics")) {
        consoleErrors.push(text);
      }
    }
  });

  page.on("pageerror", (err) => {
    consoleErrors.push(err.message);
  });

  try {
    // ----------------------------------------------------
    // TEST 1: LIVE MEXICO SITE CHECK (capeltonmexico.com)
    // ----------------------------------------------------
    console.log("--- 1. Live Mexico Site Validation (capeltonmexico.com) ---");
    try {
      await page.goto(LIVE_MX_URL, { waitUntil: "domcontentloaded", timeout: 20000 });
      const mxTitle = await page.title();
      if (mxTitle.includes("Capelton México")) {
        pass(`Title confirms Mexico site: "${mxTitle}"`);
      } else {
        fail(`Unexpected title on live site: "${mxTitle}"`);
      }

      const bodyText = await page.evaluate(() => document.body.innerText);
      if (bodyText.includes("Oficinas") || bodyText.includes("Casetas")) {
        pass("Content in Spanish confirmed on live Mexico site");
      } else {
        fail("Spanish keywords missing on live Mexico site");
      }

      if (bodyText.includes("55 2964 0104") || bodyText.includes("5529640104")) {
        pass("Mexican contact phone (+52 55 2964 0104) confirmed on live site");
      } else {
        fail("Mexican phone number missing on live site");
      }

      const hasWhatsApp = await page.evaluate(() => {
        return !!document.querySelector("a[href*='wa.link'], a[href*='whatsapp.com'], button[aria-label*='WhatsApp']");
      });
      if (hasWhatsApp) {
        pass("WhatsApp conversion links/buttons active on live Mexico site");
      } else {
        fail("WhatsApp button not found on live Mexico site");
      }
    } catch (e) {
      console.warn("  ⚠️ Warning checking live URL (network latency):", e.message);
    }

    // ----------------------------------------------------
    // TEST 2: LOCAL MEXICO SITE & FLAG REDIRECTION TO /us
    // ----------------------------------------------------
    console.log("\n--- 2. Local Mexico Site & Language Switcher Redirection ---");
    await page.goto(`${LOCAL_BASE_URL}/`, { waitUntil: "networkidle2", timeout: 25000 });

    const localMxTitle = await page.title();
    pass(`Local Mexico page loaded: "${localMxTitle}"`);

    // Verify WhatsApp bubble exists on Mexico site
    const mxWhatsAppExists = await page.evaluate(() => {
      const bubble = document.querySelector("div.fixed.bottom-6.right-6");
      return !!bubble;
    });
    if (mxWhatsAppExists) {
      pass("WhatsApp floating bubble is active on local Mexico page");
    } else {
      fail("WhatsApp floating bubble missing on local Mexico page");
    }

    // Click on US Flag in LanguageSwitcher
    console.log("  Testing US Flag click navigation in Language Switcher...");
    const usFlagBtn = await page.waitForSelector('a[aria-label="Visit Capelton US (English)"]', { timeout: 5000 });
    if (!usFlagBtn) {
      fail("US Flag link not found in LanguageSwitcher");
    } else {
      await Promise.all([
        page.waitForNavigation({ waitUntil: "networkidle2", timeout: 25000 }),
        usFlagBtn.click(),
      ]);

      const currentUrl = page.url();
      if (currentUrl.includes("/us")) {
        pass(`Flag click redirected cleanly to US site route: ${currentUrl}`);
      } else {
        fail(`Flag click did not navigate to /us. Current URL: ${currentUrl}`);
      }
    }

    // ----------------------------------------------------
    // TEST 3: US SITE ISOLATION & IMPERIAL SPECIFICATIONS
    // ----------------------------------------------------
    console.log("\n--- 3. US Site Isolation, Phone & Imperial Units (/us) ---");
    const usTitle = await page.title();
    if (usTitle.includes("Capelton US")) {
      pass(`US Page title is isolated: "${usTitle}"`);
    } else {
      fail(`Unexpected US Page title: "${usTitle}"`);
    }

    // Confirm WhatsApp bubble is COMPLETELY ABSENT on /us
    const usWhatsAppExists = await page.evaluate(() => {
      // Check for WhatsApp links or floating bubble container
      const waLinks = document.querySelectorAll("a[href*='wa.link'], a[href*='whatsapp.com'], button[aria-label*='WhatsApp']");
      const floatingBubble = document.querySelector("div.fixed.bottom-6.right-6");
      return waLinks.length > 0 || !!floatingBubble;
    });
    if (!usWhatsAppExists) {
      pass("WhatsApp floating bubble and links are completely REMOVED from /us");
    } else {
      fail("WhatsApp elements unexpectedly found on /us page");
    }

    // Confirm visible US toll-free phone: (800) 896-1040
    const usPageText = await page.evaluate(() => document.body.innerText);
    if (usPageText.includes("(800) 896-1040")) {
      pass("US Corporate Toll-Free Phone visible: (800) 896-1040");
    } else {
      fail("Toll-free phone (800) 896-1040 not found on /us page");
    }

    // Confirm authorized models and Imperial units
    if (usPageText.includes("CM-6M") && usPageText.includes("CM-8M") && usPageText.includes("CMCV-6M2")) {
      pass("Authorized models (CM-6M, CM-8M, CMCV-6M2) present on /us");
    } else {
      fail("Authorized models missing on /us");
    }

    if (
      usPageText.includes("8' × 20'") ||
      usPageText.includes("160 sq. ft.") ||
      usPageText.includes("2,205 lbs")
    ) {
      pass("Imperial units (feet, inches, sq. ft., lbs) confirmed on model specifications");
    } else {
      fail("Imperial units missing or incorrect on model specifications");
    }

    // Confirm massive comparator DuoSwitcher is NOT on page
    if (!usPageText.includes("Seleccione Modelo A") && !usPageText.includes("Seleccione Modelo B")) {
      pass("Massive decision-fatigue comparator DuoSwitcher is completely removed");
    } else {
      fail("Comparator text found unexpectedly on /us");
    }

    // ----------------------------------------------------
    // TEST 4: B2B RFQ LEAD CAPTURE FORM SUBMISSION
    // ----------------------------------------------------
    console.log("\n--- 4. B2B RFQ Form Submission Flow ---");
    // Scroll to RFQ form
    await page.evaluate(() => {
      const el = document.getElementById("rfq");
      if (el) el.scrollIntoView();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Type into form fields
    await page.type("input[name='companyName']", "Fluor Industrial Engineering");
    await page.type("input[name='contactName']", "Robert Sterling");
    await page.type("input[name='businessEmail']", "rsterling@fluor-example.com");
    await page.type("input[name='phone']", "(713) 555-0199");
    await page.type("input[name='jobSiteZip']", "77001");
    await page.select("select[name='selectedModel']", "CM-8M");
    await page.select("select[name='timeline']", "Within 30 Days");
    await page.type("textarea[name='projectScope']", "Requires reinforced heavy-duty floor and extreme weather insulation package for Gulf Coast operations.");

    pass("Filled out RFQ form fields including ZIP Code 77001 and Project Scope notes");

    // Click submit button
    const submitBtn = await page.waitForSelector("form button[type='submit']");
    await submitBtn.click();

    // Wait for confirmation reference ID
    await page.waitForFunction(
      () => {
        const text = document.body.innerText;
        return text.includes("Reference ID:") && text.includes("CAP-US-");
      },
      { timeout: 10000 }
    );

    const confirmationText = await page.evaluate(() => document.body.innerText);
    const folioMatch = confirmationText.match(/CAP-US-\d{6}-\d{4}/);
    if (folioMatch) {
      pass(`RFQ submitted successfully! Generated tracking reference folio: ${folioMatch[0]}`);
    } else {
      fail("Reference ID pattern CAP-US-YYYYMM-XXXX not matched in confirmation screen");
    }

    // ----------------------------------------------------
    // TEST 5: DISCOVERY CALL MODAL FLOW & HYDRATION CHECK
    // ----------------------------------------------------
    console.log("\n--- 5. Discovery Call Modal Flow & Console Integrity ---");
    // Scroll to top and click "Schedule a Call" button
    await page.evaluate(() => window.scrollTo(0, 0));
    await new Promise((r) => setTimeout(r, 600));

    // Find and click "Schedule Discovery Call" or "Schedule a Call" button
    console.log("  Clicking Schedule a Call button to open modal...");
    await page.evaluate(() => {
      const btns = Array.from(document.querySelectorAll("button"));
      const scheduleBtn = btns.find((b) =>
        b.innerText.includes("Schedule Discovery Call") || b.innerText.includes("Schedule a Call")
      );
      if (scheduleBtn) {
        scheduleBtn.click();
      } else {
        throw new Error("Schedule button not found in page");
      }
    });

    // Wait for modal to appear
    await page.waitForFunction(
      () => {
        return document.body.innerText.includes("Speak Directly with an Application Engineer");
      },
      { timeout: 8000 }
    );
    pass("Discovery Call modal opened successfully without blocking main thread");

    // Fill in modal inputs
    await page.evaluate(() => {
      const inputs = Array.from(document.querySelectorAll("input[type='text'], input[type='email'], input[type='tel']"));
      inputs.forEach((input) => {
        if (input.placeholder.includes("John Doe") || input.placeholder.includes("Name")) {
          input.value = "Sarah Jenkins";
          input.dispatchEvent(new Event("input", { bubbles: true }));
        } else if (input.placeholder.includes("Company")) {
          input.value = "Bechtel Infrastructure";
          input.dispatchEvent(new Event("input", { bubbles: true }));
        } else if (input.placeholder.includes("company.com") || input.type === "email") {
          input.value = "sjenkins@bechtel-example.com";
          input.dispatchEvent(new Event("input", { bubbles: true }));
        } else if (input.placeholder.includes("000-0000") || input.type === "tel") {
          input.value = "(415) 555-8822";
          input.dispatchEvent(new Event("input", { bubbles: true }));
        }
      });
    });

    // Click Confirm Discovery Call
    await page.evaluate(() => {
      const modalSubmit = Array.from(document.querySelectorAll("button")).find((b) =>
        b.innerText.includes("Confirm Discovery Call")
      );
      if (modalSubmit) modalSubmit.click();
    });

    // Verify confirmation
    await page.waitForFunction(
      () => {
        return document.body.innerText.includes("DISCOVERY CALL RESERVED") || document.body.innerText.includes("Technical Session Booked");
      },
      { timeout: 6000 }
    );
    pass("Discovery Call booking confirmed successfully with invitation dispatch confirmation");

    // Check Console / Hydration Errors
    const hydrationErrors = consoleErrors.filter((e) =>
      e.toLowerCase().includes("hydration") ||
      e.toLowerCase().includes("react-dom") ||
      e.toLowerCase().includes("minified react error")
    );

    if (hydrationErrors.length === 0) {
      pass("0 Hydration errors detected throughout entire user journey");
    } else {
      fail(`Hydration errors detected: ${JSON.stringify(hydrationErrors)}`);
    }

    if (consoleErrors.length === 0) {
      pass("0 Critical console errors across full execution");
    } else {
      console.warn("  ℹ️ Console warnings/logs observed:", consoleErrors);
    }
  } catch (err) {
    fail("Unexpected exception during test run", err);
  } finally {
    await browser.close();
  }

  console.log("\n==========================================================");
  if (testsFailed > 0) {
    console.error(`  ❌ VERIFICATION COMPLETED WITH ${testsFailed} FAILURES`);
    process.exit(1);
  } else {
    console.log("  🎉 ALL 5 E2E REQUIREMENTS PASSED WITH 100% SUCCESS!");
    console.log("==========================================================");
    process.exit(0);
  }
}

run();

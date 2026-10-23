import puppeteer from "puppeteer-core";
import path from "path";

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ARTIFACTS_DIR = "/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683";
const PREV_URL = "https://prev.capeltonmexico.com/";

async function runVerification() {
  console.log("Launching headless browser...");
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    defaultViewport: { width: 1440, height: 1000 }
  });

  try {
    const page = await browser.newPage();
    console.log(`Navigating to ${PREV_URL}...`);
    await page.goto(PREV_URL, { waitUntil: "networkidle2", timeout: 45000 });

    // Scroll to #duo-comparator
    await page.evaluate(() => {
      const section = document.querySelector("#duo-comparator");
      if (section) section.scrollIntoView({ behavior: "instant" });
    });
    await new Promise(r => setTimeout(r, 1200));

    // Verify text of the dropdown button
    const triggerData = await page.evaluate(() => {
      const section = document.querySelector("#duo-comparator");
      const button = section ? section.querySelector("button[type='button']") : null;
      return {
        buttonText: button ? button.innerText : null,
        hasCerradura: document.body.innerText.includes("CERRADURA"),
        hasSec01: document.body.innerText.includes("SEC-01"),
        hasComparador: document.body.innerText.includes("COMPARADOR")
      };
    });
    console.log("Trigger evaluation:", triggerData);

    // Capture screenshot of the closed dropdown
    const closedScreenshotPath = path.join(ARTIFACTS_DIR, "live_comparator_dropdown_closed.png");
    await page.screenshot({ path: closedScreenshotPath });
    console.log("Saved closed dropdown screenshot:", closedScreenshotPath);

    // Click the dropdown trigger button to open it
    await page.evaluate(() => {
      const section = document.querySelector("#duo-comparator");
      // Find the button with the ArrowLeftRight icon
      const button = section.querySelector("button");
      if (button) button.click();
    });
    await new Promise(r => setTimeout(r, 800));

    // Capture screenshot of the opened dropdown
    const openScreenshotPath = path.join(ARTIFACTS_DIR, "live_comparator_dropdown_open.png");
    await page.screenshot({ path: openScreenshotPath });
    console.log("Saved open dropdown screenshot:", openScreenshotPath);

    // Also test mobile viewport 390x844
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto(PREV_URL, { waitUntil: "networkidle2", timeout: 45000 });

    await page.evaluate(() => {
      const section = document.querySelector("#duo-comparator");
      if (section) section.scrollIntoView({ behavior: "instant" });
    });
    await new Promise(r => setTimeout(r, 1200));

    const mobileClosedScreenshotPath = path.join(ARTIFACTS_DIR, "live_mobile_comparator_closed.png");
    await page.screenshot({ path: mobileClosedScreenshotPath });
    console.log("Saved mobile closed screenshot:", mobileClosedScreenshotPath);

    // Open dropdown on mobile
    await page.evaluate(() => {
      const section = document.querySelector("#duo-comparator");
      const button = section.querySelector("button");
      if (button) button.click();
    });
    await new Promise(r => setTimeout(r, 800));

    const mobileOpenScreenshotPath = path.join(ARTIFACTS_DIR, "live_mobile_comparator_open.png");
    await page.screenshot({ path: mobileOpenScreenshotPath });
    console.log("Saved mobile open screenshot:", mobileOpenScreenshotPath);

    console.log("All comparator verification screenshots captured successfully!");
  } catch (e) {
    console.error("Verification failed:", e);
  } finally {
    await browser.close();
  }
}

runVerification();

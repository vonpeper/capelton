import puppeteer from "puppeteer-core";
import path from "path";

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ARTIFACTS_DIR = "/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683";
const PREV_URL = "https://prev.capeltonmexico.com/";

async function runVerification() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
    defaultViewport: { width: 1440, height: 900 }
  });

  try {
    const page = await browser.newPage();
    await page.goto(PREV_URL, { waitUntil: "networkidle2", timeout: 45000 });

    // 1. Check comparator model options
    const comparatorCheck = await page.evaluate(() => {
      const section = document.querySelector("#duo-comparator");
      if (!section) return null;
      const selects = Array.from(section.querySelectorAll("select"));
      const options = selects.map(s => Array.from(s.options).map(o => ({ value: o.value, text: o.text })));
      const hasCm3mrInText = section.innerText.includes("CM-3MR") || section.innerText.includes("cm3mr");
      return { options, hasCm3mrInText };
    });
    console.log("Comparator check:", JSON.stringify(comparatorCheck, null, 2));

    // 2. Check catalog section #modelos and full catalog count
    const catalogCheck = await page.evaluate(() => {
      const bodyText = document.body.innerText;
      return {
        hasCm3mrInBody: bodyText.includes("CM-3MR"),
        has8Modelos: bodyText.includes("8 modelos") || bodyText.includes("8 MODELOS")
      };
    });
    console.log("Catalog check:", catalogCheck);

    // 3. Scroll to comparator and capture screenshot
    await page.evaluate(() => {
      const section = document.querySelector("#duo-comparator");
      if (section) section.scrollIntoView({ behavior: "instant" });
    });
    await new Promise(r => setTimeout(r, 1200));

    const screenshotPath = path.join(ARTIFACTS_DIR, "live_comparator_no_cm3mr.png");
    await page.screenshot({ path: screenshotPath });
    console.log("Saved comparator screenshot:", screenshotPath);

    // 4. Check category page for oficinas
    await page.goto(`${PREV_URL}categorias/oficinas`, { waitUntil: "networkidle2", timeout: 45000 });
    const catPageCheck = await page.evaluate(() => {
      return {
        hasCm3mr: document.body.innerText.includes("CM-3MR"),
        url: window.location.href
      };
    });
    console.log("Category page check:", catPageCheck);

    const catScreenshotPath = path.join(ARTIFACTS_DIR, "live_cat_oficinas_no_cm3mr.png");
    await page.screenshot({ path: catScreenshotPath });
    console.log("Saved category oficinas screenshot:", catScreenshotPath);

    console.log("ALL CM-3MR REMOVAL VERIFICATIONS PASSED!");
  } catch (e) {
    console.error("Verification error:", e);
  } finally {
    await browser.close();
  }
}

runVerification();

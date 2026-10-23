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
    defaultViewport: { width: 1440, height: 1100 }
  });

  try {
    const page = await browser.newPage();
    await page.goto(PREV_URL, { waitUntil: "networkidle2", timeout: 45000 });

    // Scroll to #modelos
    await page.evaluate(() => {
      const section = document.querySelector("#modelos");
      if (section) section.scrollIntoView({ behavior: "instant" });
    });
    await new Promise(r => setTimeout(r, 1200));

    // Expand the second card (CM-6M) so we see it unfolded nicely
    await page.evaluate(() => {
      const buttons = document.querySelectorAll("#modelos button[aria-expanded]");
      if (buttons.length > 1) {
        buttons[1].click();
      }
    });
    await new Promise(r => setTimeout(r, 1000));

    // Capture full desktop view of the expanded card
    const desktopExpandedPath = path.join(ARTIFACTS_DIR, "live_top6_card_unfolded_desktop.png");
    await page.screenshot({ path: desktopExpandedPath });
    console.log("Saved desktop unfolded card screenshot:", desktopExpandedPath);

    // Now test mobile
    await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await page.goto(PREV_URL, { waitUntil: "networkidle2", timeout: 45000 });

    // Open mobile menu by clicking directly with page.evaluate or selector
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll("header button"));
      // The toggle button is the one with Menu or X
      const toggle = buttons.find(b => b.getAttribute("aria-label")?.includes("Toggle"));
      if (toggle) toggle.click();
    });
    await new Promise(r => setTimeout(r, 800));

    const mobileMenuPath = path.join(ARTIFACTS_DIR, "live_mobile_menu_top6_ordered.png");
    await page.screenshot({ path: mobileMenuPath });
    console.log("Saved mobile menu screenshot:", mobileMenuPath);

    // Scroll to #modelos on mobile
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll("header button"));
      const toggle = buttons.find(b => b.getAttribute("aria-label")?.includes("Toggle"));
      if (toggle) toggle.click(); // close menu
    });
    await new Promise(r => setTimeout(r, 500));

    await page.evaluate(() => {
      const section = document.querySelector("#modelos");
      if (section) section.scrollIntoView({ behavior: "instant" });
    });
    await new Promise(r => setTimeout(r, 1000));

    // Capture mobile collapsed cards
    const mobileCollapsedPath = path.join(ARTIFACTS_DIR, "live_mobile_top6_cards_collapsed.png");
    await page.screenshot({ path: mobileCollapsedPath });
    console.log("Saved mobile collapsed screenshot:", mobileCollapsedPath);

    // Expand first card on mobile
    await page.evaluate(() => {
      const btn = document.querySelector("#modelos button[aria-expanded]");
      if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 800));

    // Scroll slightly to frame the expanded content
    await page.evaluate(() => {
      window.scrollBy({ top: 150, behavior: "instant" });
    });
    await new Promise(r => setTimeout(r, 500));

    const mobileExpandedPath = path.join(ARTIFACTS_DIR, "live_mobile_top6_cards_expanded.png");
    await page.screenshot({ path: mobileExpandedPath });
    console.log("Saved mobile expanded screenshot:", mobileExpandedPath);

    console.log("Mobile & Desktop screenshots completed!");
  } catch (e) {
    console.error("Error:", e);
  } finally {
    await browser.close();
  }
}

runVerification();

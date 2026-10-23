import puppeteer from "puppeteer-core";

const CHROME_PATH = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const ARTIFACTS_DIR = "/Users/ppbau/.gemini/antigravity/brain/241efc7d-a93e-4e5f-a23b-ff2a2cbc9683";

async function run() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const page = await browser.newPage();

    // Mobile viewport (iPhone 13/14)
    await page.setViewport({
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });

    console.log("Navigating to https://prev.capeltonmexico.com/ ...");
    await page.goto("https://prev.capeltonmexico.com/?ts=" + Date.now(), {
      waitUntil: "networkidle2",
      timeout: 30000,
    });

    // Scroll to #como-construimos
    await page.evaluate(() => {
      const el = document.getElementById("como-construimos");
      if (el) el.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await new Promise((r) => setTimeout(r, 800));

    // Tap on Stage 1 pill: "Muros Aislados"
    console.log("Switching to Muros Aislados (Stage 1)...");
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll("#como-construimos button"));
      const stageBtn = buttons.find((b) => b.textContent.includes("Muros Aislados"));
      if (stageBtn) stageBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Verify hotspot name text is "Aire Acondicionado"
    const hotspotTexts = await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll("#como-construimos button"));
      return buttons.map((b) => b.innerText.trim()).filter(Boolean);
    });
    console.log("Stage 1 buttons/hotspots found:", hotspotTexts);

    // Tap on "Aire Acondicionado"
    console.log("Tapping on Aire Acondicionado hotspot...");
    await page.evaluate(() => {
      const buttons = Array.from(document.querySelectorAll("#como-construimos button"));
      const acBtn = buttons.find((b) => b.innerText.includes("Aire Acondicionado") || b.getAttribute("aria-label") === "Aire Acondicionado");
      if (acBtn) acBtn.click();
    });
    await new Promise((r) => setTimeout(r, 800));

    // Capture screenshot
    await page.screenshot({
      path: `${ARTIFACTS_DIR}/live_hotspots_mobile_aire_acondicionado.png`,
    });
    console.log("Captured live_hotspots_mobile_aire_acondicionado.png!");

  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});

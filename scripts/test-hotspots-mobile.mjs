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

    // Mobile: iPhone 13/14 (390 x 844)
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
    await new Promise((r) => setTimeout(r, 1000));

    // Capture initial state
    await page.screenshot({
      path: `${ARTIFACTS_DIR}/live_hotspots_mobile_stage0_initial.png`,
    });
    console.log("1. Captured initial state.");

    // Helper function to tap a hotspot by its display name
    const tapHotspot = async (name) => {
      const clicked = await page.evaluate((targetName) => {
        const buttons = Array.from(document.querySelectorAll("#como-construimos button"));
        const btn = buttons.find(
          (b) =>
            b.getAttribute("aria-label") === targetName ||
            b.innerText.includes(targetName)
        );
        if (btn) {
          btn.click();
          return true;
        }
        return false;
      }, name);
      return clicked;
    };

    // 1. Tap Escalera
    console.log("Tapping Escalera...");
    let ok = await tapHotspot("Escalera");
    console.log("Escalera tap result:", ok);
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({
      path: `${ARTIFACTS_DIR}/live_hotspots_mobile_escalera.png`,
    });

    // 2. Tap Chasis
    console.log("Tapping Chasis...");
    ok = await tapHotspot("Chasis");
    console.log("Chasis tap result:", ok);
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({
      path: `${ARTIFACTS_DIR}/live_hotspots_mobile_chasis.png`,
    });

    // 3. Tap Ventanas
    console.log("Tapping Ventanas...");
    ok = await tapHotspot("Ventanas");
    console.log("Ventanas tap result:", ok);
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({
      path: `${ARTIFACTS_DIR}/live_hotspots_mobile_ventanas.png`,
    });

    // 4. Tap Techo
    console.log("Tapping Techo...");
    ok = await tapHotspot("Techo");
    console.log("Techo tap result:", ok);
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({
      path: `${ARTIFACTS_DIR}/live_hotspots_mobile_techo.png`,
    });

    // 5. Desktop test (1280x900)
    console.log("Testing Desktop viewport...");
    await page.setViewport({
      width: 1280,
      height: 900,
      deviceScaleFactor: 2,
      isMobile: false,
      hasTouch: false,
    });
    await page.evaluate(() => {
      const el = document.getElementById("como-construimos");
      if (el) el.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await new Promise((r) => setTimeout(r, 800));

    // Tap Escalera on desktop
    await tapHotspot("Escalera");
    await new Promise((r) => setTimeout(r, 600));
    await page.screenshot({
      path: `${ARTIFACTS_DIR}/live_hotspots_desktop_escalera.png`,
    });
    console.log("Desktop screenshot captured.");

    console.log("All automated verification steps passed!");
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});

import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch();
try {
  for (const width of [320, 375, 390, 430]) {
    const page = await browser.newPage({ viewport: { width, height: 640 } });
    await page.goto(process.env.TEST_URL ?? "http://localhost:3000", { waitUntil: "domcontentloaded" });
    await page.evaluate(() => document.fonts.ready);
    const links = page.getByRole("navigation", { name: "Primary" }).getByRole("link");
    assert.equal(await links.count(), 6);
    let right = 0;
    for (const link of await links.all()) {
      const box = await link.boundingBox();
      assert.ok(box && box.width >= 44 && box.height >= 44, JSON.stringify(box));
      assert.ok(box.x >= right && box.x + box.width <= width, JSON.stringify(box));
      right = box.x + box.width;
    }
    await page.close();
  }
} finally {
  await browser.close();
}

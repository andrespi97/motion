import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const sites = [
  { url: "https://sygna.es", out: "public/assets/projects/sygna-preview.png" },
  { url: "https://bassoon.pages.dev", out: "public/assets/projects/bassoon-preview.png" },
];

await mkdir("public/assets/projects", { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const site of sites) {
  await page.goto(site.url, { waitUntil: "networkidle", timeout: 60000 });
  await page.waitForTimeout(2500);

  const dismissSelectors = [
    'button:has-text("Rechazar cookies")',
    'button:has-text("Rechazar")',
    'button:has-text("Reject")',
    'button:has-text("Aceptar")',
    '[aria-label="Close"]',
    '[aria-label="Cerrar"]',
    'button:has(svg)',
  ];

  for (const selector of dismissSelectors) {
    const button = page.locator(selector).first();
    if (await button.isVisible({ timeout: 500 }).catch(() => false)) {
      await button.click().catch(() => undefined);
      await page.waitForTimeout(800);
    }
  }

  // Sygna promo modal close button (top-right X)
  const sygnaClose = page.locator('button').filter({ has: page.locator('svg') }).last();
  if (site.url.includes("sygna") && (await sygnaClose.isVisible({ timeout: 500 }).catch(() => false))) {
    await sygnaClose.click().catch(() => undefined);
    await page.waitForTimeout(800);
  }

  // Press Escape as fallback for overlays
  await page.keyboard.press("Escape").catch(() => undefined);
  await page.waitForTimeout(500);

  await page.screenshot({ path: site.out, fullPage: false });
  console.log(`Saved ${site.out}`);
}

await browser.close();

import { expect, test } from "@playwright/test";

test("the Payment entry point is in the first desktop viewport", async ({ page }) => {
  await page.setViewportSize({ width: 1363, height: 936 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Explore Payment & Ledger" })).toBeInViewport({ ratio: 1 });
  const featured = page.locator(".home-project-grid").getByRole("link");
  await expect(featured.nth(1)).toHaveAttribute("href", "/projects/ai-task-execution-platform");
  await expect(featured.nth(2)).toHaveAttribute("href", "/projects/event-driven-order-processing");
});

for (const width of [320, 390]) {
  test(`home → Payment → CV on a ${width}px touch viewport`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
    try {
      await page.goto("/");
      await expect(page.getByRole("heading", { name: /Systems that\s*hold\./ })).toBeVisible();
      await page.getByRole("link", { name: "Explore Payment & Ledger" }).tap();
      await expect(page).toHaveURL(/\/projects\/payment-ledger-system$/);
      await expect(page.getByRole("heading", { level: 1, name: /Payment &\s*Ledger System\./ })).toBeVisible();
      const nav = page.getByRole("navigation", { name: "Main navigation" });
      for (const link of await nav.getByRole("link").all()) {
        const bounds = await link.boundingBox();
        expect(bounds?.width).toBeGreaterThanOrEqual(44);
        expect(bounds?.height).toBeGreaterThanOrEqual(44);
      }
      const cv = nav.getByRole("link", { name: "CV", exact: true });
      await cv.tap();
      await expect(page).toHaveURL(/\/cv$/);
      await expect(page.getByRole("heading", { name: "Curriculum vitae" })).toBeVisible();
      await expect(page.getByRole("link", { name: "English CV PDF" })).toBeVisible();
      await expect(page.getByRole("link", { name: "CV français PDF" })).toBeVisible();
    } finally {
      await page.close();
    }
  });
}

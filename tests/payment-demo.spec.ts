import { expect, test } from "@playwright/test";

const testLink = "https://github.com/WYLLLY/payment-ledger-system/blob/d7c1a228acb4001e546a6be0bbbce2864761776e/tests/integration/test_transfers.py#L355-L393";

for (const width of [320, 1363]) {
  test(`recruiter can replay the payment fixture without login or backend calls at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    if (width === 1363) {
      await page.goto("/#projects");
      await page.locator('#projects .home-project-grid > a[href="/projects/payment-ledger-system"]').click();
      await page.getByRole("link", { name: /90-second demo/ }).click();
    } else {
      await page.goto("/projects/payment-ledger-system#demo");
    }
    await expect(page).toHaveURL(/\/projects\/payment-ledger-system#demo$/);
    const demo = page.getByRole("region", { name: "Two calls. One transfer." });
    await expect(demo.getByRole("link", { name: /Open the PostgreSQL integration test/ })).toHaveAttribute("href", testLink);

    const backendRequests: string[] = [];
    page.on("request", (request) => {
      const url = new URL(request.url());
      const isStaticCvPrefetch = url.origin === new URL(page.url()).origin
        && url.pathname === "/cv" && url.searchParams.has("_rsc")
        && request.method() === "GET" && request.headers().rsc === "1";
      if (!isStaticCvPrefetch && ["fetch", "xhr", "websocket"].includes(request.resourceType())) {
        backendRequests.push(request.url());
      }
    });
    const control = demo.getByRole("button", { name: "Start replay" });
    await control.focus();
    await page.keyboard.press("Enter");
    await expect(demo.getByText("60,000 EUR minor units", { exact: true })).toBeVisible();
    await expect(demo.getByRole("button", { name: "Next step" })).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(demo.getByText("One unique slot", { exact: true })).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(demo.getByText("201", { exact: true })).toHaveCount(2);
    await expect(demo.getByRole("list", { name: "Database row counts" }).getByRole("listitem")).toHaveCount(4);
    await expect(demo.getByText("Same stored response body", { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    expect(backendRequests).toEqual([]);

    await demo.getByRole("button", { name: "Replay from start" }).click();
    await expect(demo.getByText("60,000 EUR minor units", { exact: true })).toBeVisible();
    await expect(demo.getByText("201", { exact: true })).toHaveCount(0);
  });
}

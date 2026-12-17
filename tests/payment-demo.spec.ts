import { expect, test } from "@playwright/test";

const testLink = "https://github.com/WYLLLY/payment-ledger-system/blob/d7c1a228acb4001e546a6be0bbbce2864761776e/tests/integration/test_transfers.py#L355-L393";

function isStaticNavigationPrefetch(url: URL, origin: string, method: string, rsc: string | undefined) {
  // Next can omit its dedicated prefetch header for full RSC prefetches.
  // Limit the exception to the two static destinations linked by the demo shell.
  return url.origin === origin
    && (url.pathname === "/" || url.pathname === "/cv")
    && url.searchParams.size === 1 && Boolean(url.searchParams.get("_rsc"))
    && method === "GET" && rsc === "1";
}

test("only known static same-origin RSC requests are exempt from backend detection", () => {
  const origin = "https://portfolio.example";
  const exempt = (target: string, method = "GET", rsc: string | undefined = "1") =>
    isStaticNavigationPrefetch(new URL(target, origin), origin, method, rsc);

  expect(exempt("/?_rsc=abc")).toBe(true);
  expect(exempt("/cv?_rsc=abc")).toBe(true);
  expect(exempt("/api/payments?_rsc=abc")).toBe(false);
  expect(exempt("https://external.example/?_rsc=abc")).toBe(false);
  expect(exempt("/?_rsc=abc", "POST")).toBe(false);
  expect(exempt("/?_rsc=abc", "GET", "")).toBe(false);
  expect(exempt("/")).toBe(false);
  expect(exempt("/?_rsc=")).toBe(false);
  expect(exempt("/?_rsc=abc&action=transfer")).toBe(false);
});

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
      const isPrefetch = isStaticNavigationPrefetch(
        url, new URL(page.url()).origin, request.method(), request.headers().rsc,
      );
      if (!isPrefetch && ["fetch", "xhr", "websocket"].includes(request.resourceType())) {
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

import { expect, test } from "@playwright/test";
import { projects } from "../src/content/projects";

for (const width of [320, 390, 1363]) {
  const size = { width, height: 936 };
  test(`all project maps render and link to their matching pages at ${width}px`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto("/");
    const cards = page.getByTestId("project-card-diagram");
    await expect(cards).toHaveCount(projects.length);
    for (const project of projects) {
      const href = `/projects/${project.slug}`;
      const card = page.locator(`a[href="${href}"]`).filter({ has: cards });
      await expect(card).toHaveCount(1);
      await card.click();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      const diagram = page.getByTestId("project-case-diagram");
      await expect(diagram).toBeVisible();
      await expect(diagram).toHaveAttribute("data-diagram-status", project.status);
      const design = await diagram.locator(".project-map-wire").first().evaluate((element) => getComputedStyle(element).strokeDasharray);
      expect(design === "none").toBe(project.status === "completed");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await page.goto("/");
    }
  });
}

test("all internal links and fragments resolve across the portfolio", async ({ page, baseURL }) => {
  const paths = ["/", "/cv", "/workflow", "/maintenance", ...projects.map((p) => `/projects/${p.slug}`)];
  const pages = new Map<string, Set<string>>();
  const internal = new Set<string>();
  for (const path of paths) {
    const response = await page.goto(path);
    expect(response?.ok(), path).toBeTruthy();
    await expect(page.locator("main")).toHaveCount(1);
    pages.set(path, new Set(await page.locator("[id]").evaluateAll((nodes) => nodes.map((node) => node.id))));
    for (const href of await page.locator("a[href]").evaluateAll((nodes) => nodes.map((node) => (node as HTMLAnchorElement).href))) {
      if (new URL(href).origin === baseURL) internal.add(href);
    }
  }
  for (const href of internal) {
    const { pathname, hash } = new URL(href);
    if (!pages.has(pathname)) {
      expect((await page.request.get(href)).ok(), href).toBeTruthy();
    }
    if (hash) expect(pages.get(pathname)?.has(decodeURIComponent(hash.slice(1))), href).toBeTruthy();
  }
  await page.goto("/cv");
  for (const lang of ["EN", "FR"]) {
    const current = `/cv/William_Decatoire_CV_Software_Engineer_${lang}.pdf`;
    const legacy = `/cv/William_Decatoire_CV_${lang}.pdf`;
    await expect(page.locator(`a[href="${current}"][download]`)).toHaveCount(1);
    const [download, oldLink] = await Promise.all([page.request.get(current), page.request.get(legacy)]);
    expect(download.ok()).toBeTruthy();
    expect((await download.body()).equals(await oldLink.body())).toBeTruthy();
  }
  expect(await page.locator('a[href*="CV_AI_Engineer"]').count()).toBe(0);
  for (const link of ["/cv/William_Decatoire_CV_EN.pdf", "/cv/William_Decatoire_CV_FR.pdf"]) {
    const response = await page.request.get(link);
    expect(response.ok(), link).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
  expect((await page.request.get("/favicon.svg")).ok()).toBeTruthy();
  expect((await page.request.get("/robots.txt")).ok()).toBeTruthy();
  expect((await page.request.get("/sitemap.xml")).ok()).toBeTruthy();
  const missing = await page.goto("/projects/nonexistent-portfolio-project");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("link", { name: /Return to homepage/ })).toHaveAttribute("href", "/");
});

test("original Payment, AI and backup scenarios remain interactive", async ({ page }) => {
  const scenarios = [
    ["payment-ledger-system", "Timeout", "Funds remain reserved · pending or needs_review"],
    ["ai-task-execution-platform", "Timeout", "Call unknown · task suspended · provision retained"],
    ["snapshot-backup-engine", "Interrupted", "No partial snapshot · previous versions retained"],
  ];
  for (const [slug, button, outcome] of scenarios) {
    await page.goto(`/projects/${slug}`);
    const control = page.getByRole("button", { name: button, exact: true });
    await control.focus();
    await page.keyboard.press("Space");
    await expect(control).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText(outcome, { exact: true })).toBeVisible();
  }
});

test("the completed reliability lab is discoverable with its evidence and workflow", async ({ page }) => {
  await page.goto("/");
  const card = page.locator('a[href="/projects/distributed-systems-reliability-testing"]').filter({ has: page.getByTestId("project-card-diagram") });
  await expect(card).toContainText("Completed");
  await card.click();
  await expect(page.getByRole("heading", { name: "Distributed Systems Reliability Testing", exact: true })).toBeVisible();
  await expect(page.getByText("94 tests passed:", { exact: false })).toBeVisible();
  await expect(page.getByText("My development loop starts with tests.", { exact: false })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/distributed-reliability-lab-public");
});

test("the completed infrastructure lab shows release and restore evidence", async ({ page }) => {
  await page.goto("/");
  const card = page.locator('a[href="/projects/automated-infrastructure-cicd"]').filter({ has: page.getByTestId("project-card-diagram") });
  await expect(card).toContainText("Completed");
  await card.click();
  await expect(page.getByRole("heading", { name: "Automated Infrastructure & CI/CD", exact: true })).toBeVisible();
  await expect(page.getByText("The public repository CI passes 37 tests, including a Buildx compatibility regression.", { exact: false })).toBeVisible();
  await expect(page.getByText("17.87 seconds", { exact: false })).toBeVisible();
  await expect(page.getByText("not a production recovery target or an SLO", { exact: false })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/automated-infrastructure-cicd");
});

test("the seventh engineering card links the migration lab and Payment case studies", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#projects .home-project-grid > a");
  await expect(cards).toHaveCount(18);
  const lab = cards.nth(6);
  await expect(lab).toHaveAttribute("href", "/projects/postgresql-migration-lab");
  await expect(lab).toHaveClass(/home-ai-project/);
  await expect(lab.getByTestId("project-card-diagram").locator(".project-map-wire")).toHaveCount(2);
  await lab.click();
  await expect(page.getByRole("heading", { name: "PostgreSQL Migration Lab", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Migrate without losing the source.", exact: true })).toBeVisible();
  await expect(page.getByText("No shared datastore", { exact: false })).toBeVisible();
  await expect(page.locator("main .status-badge")).toHaveText("Completed");
  await expect(page.getByText(/600\/600 successful HTTP responses/)).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/postgresql-migration-lab");
  await page.getByRole("link", { name: "Payment & Ledger System", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/payment-ledger-system$/);
  await page.getByRole("link", { name: "PostgreSQL Migration Lab", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/postgresql-migration-lab$/);
});

for (const lab of [
  {
    slug: "agent-evaluation-lab",
    group: "Agent evaluation scenarios",
    nodes: 5,
    node: /Effect journal/,
    detail: "append-only SQLite journal",
    scenarios: [
      ["Guarded run", "Expected state and effects match"],
      ["False completion", "Regression gate blocks the candidate"],
      ["Lost response", "One persisted report effect"],
    ],
  },
  {
    slug: "matching-engine-java",
    group: "Matching engine scenarios",
    nodes: 5,
    node: /Command journal/,
    detail: "commits each new command before applying it",
    scenarios: [
      ["Partial fill", "The residual remains available"],
      ["Diagnostic fault", "The cancellation is stored once"],
      ["Restart", "Replay restores the same book"],
    ],
  },
  {
    slug: "trading-simulator-java",
    group: "Trading simulator scenarios",
    nodes: 5,
    node: /Settlement and journal/,
    detail: "PostgreSQL row lock",
    scenarios: [
      ["Settle a fill", "The portfolio reflects the fill"],
      ["Journal limit", "The reservation is released"],
      ["Lost response", "One order outcome is reflected"],
    ],
  },
  {
    slug: "postgresql-migration-lab",
    group: "Migration scenarios",
    nodes: 5,
    node: /Parity check/,
    detail: "every row has cents",
    scenarios: [
      ["Read cutover", "V2 reads integer cents"],
      ["Read rollback", "V1 reads decimal EUR again"],
      ["Interrupted backfill", "Backfill resumes from committed progress"],
    ],
  },
]) {
  for (const width of [320, 1363]) {
    test(`${lab.slug} has a usable architecture grid at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 936 });
      await page.goto("/#projects");
      await page.locator(`#projects .home-project-grid > a[href="/projects/${lab.slug}"]`).click();
      await expect(page.getByTestId("project-case-diagram")).toBeVisible();

      const grid = page.getByRole("group", { name: /Architecture components/ });
      await expect(grid.getByRole("button")).toHaveCount(lab.nodes);
      const node = grid.getByRole("button", { name: lab.node });
      await node.focus();
      await page.keyboard.press("Space");
      await expect(node).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator(".ledger-node-detail")).toContainText(lab.detail);

      const controls = page.getByRole("group", { name: lab.group });
      for (const [label, outcome] of lab.scenarios) {
        const button = controls.getByRole("button", { name: label, exact: true });
        await button.click();
        await expect(button).toHaveAttribute("aria-pressed", "true");
        await expect(page.getByText(outcome, { exact: true })).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      }
    });
  }
}

test("every project uses the shared case-study frame on a narrow screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/");
  const paths = await page.locator("#projects .home-project-grid > a")
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).pathname));
  expect(paths).toHaveLength(18);
  for (const path of paths) {
    await page.goto(path);
    await expect(page.locator("main.ledger-page > .ledger-wrap > .ledger-hero h1")).toBeVisible();
    await expect(page.getByRole("complementary", { name: "Project details" })).toContainText("PROJECT STATUS");
    await expect(page.getByTestId("project-case-diagram")).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBe(320);
  }
});

test("the two FinTech case studies link to each other", async ({ page }) => {
  await page.goto("/projects/matching-engine-java");
  await page.getByRole("link", { name: "Trading Simulator", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/trading-simulator-java$/);
  await page.getByRole("link", { name: "Matching Engine", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/matching-engine-java$/);
});

for (const width of [320, 1363]) {
  test(`all 18 project fiches have interactive architecture grids at ${width}px`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const cards = page.locator('#projects .home-project-grid > a');
    await expect(cards).toHaveCount(18);
    await expect(cards.getByTestId('project-card-diagram')).toHaveCount(18);
    for (const project of projects) {
      await page.goto(`/projects/${project.slug}`);
      const explorer = page.locator('.ledger-explorer');
      await expect(explorer, project.slug).toHaveCount(1);
      await expect(explorer).toBeVisible();
      const nodes = explorer.locator('.ledger-architecture-nodes button');
      await expect(nodes).toHaveCount(5);
      for (const node of await nodes.all()) {
        await node.click();
        await expect(node).toHaveAttribute('aria-pressed', 'true');
        await expect(explorer.locator('.ledger-node-detail p')).not.toBeEmpty();
      }
      const outcomes = new Set<string>();
      const controls = explorer.locator('.ledger-scenario-buttons button');
      await expect(controls).toHaveCount(3);
      for (const button of await controls.all()) {
        await button.click();
        await expect(button).toHaveAttribute('aria-pressed', 'true');
        outcomes.add((await explorer.locator('.ledger-demo-state strong').innerText()).trim());
      }
      expect(outcomes.size, project.slug).toBe(3);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), project.slug).toBe(width);
      if (project.status !== 'completed') await expect(explorer.locator('.ledger-explorer-topline')).toContainText('TARGET');
    }
  });
}

test("Event-Driven Order Processing is the completed fifth illustrated project with verified evidence", async ({ page }) => {
  for (const width of [1363, 390, 320]) {
    await page.setViewportSize({ width, height: 936 });
    await page.goto("/#projects");
    const cards = page.locator("#projects .home-project-grid > a");
    await expect(cards).toHaveCount(18);
    const order = cards.nth(4);
    await expect(order).toHaveAttribute("href", "/projects/event-driven-order-processing");
    await expect(order).toContainText("Completed");
    await expect(order.getByTestId("project-card-diagram")).toHaveAttribute("data-diagram-status", "completed");
    await order.click();
    await expect(page).toHaveURL(/\/projects\/event-driven-order-processing$/);
    await expect(page.getByRole("heading", { name: "Event-Driven Order Processing", exact: true, level: 1 })).toBeVisible();
    await expect(page.locator(".case-meta .status-badge")).toHaveText("Completed");
    await expect(page.getByText(/56 Java tests and 2 Python delivery regression tests/)).toBeVisible();
    await expect(page.getByText(/nine fulfilled and seven rejected/)).toBeVisible();
    await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/event-driven-order-processing-java");
    await expect(page.locator('a[href="https://github.com/WYLLLY/event-driven-order-processing-java/actions/runs/53296615265"]')).toBeVisible();
    await expect(page.locator('a[href="https://github.com/WYLLLY/event-driven-order-processing-java/releases/tag/v1.0.0"]')).toBeVisible();
    await expect(page.getByTestId("project-case-diagram")).toHaveAttribute("data-diagram-status", "completed");
    const control = page.getByRole("button", { name: "Compensation", exact: true });
    await control.click();
    await expect(control).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("Refund confirmed · stock released · CANCELLED", { exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  }
});

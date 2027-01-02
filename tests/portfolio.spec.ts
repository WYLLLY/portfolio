import { expect, test } from "@playwright/test";

test("the full-screen identity precedes the 18-project grid on desktop", async ({ page }) => {
  await page.setViewportSize({ width: 1363, height: 936 });
  await page.goto("/");
  const cover = page.locator(".wd-cover");
  await expect(cover.getByRole("heading", { name: "William Decatoire", level: 1 })).toBeInViewport();
  await expect(cover.getByText("Software Engineer / Python Backend")).toBeInViewport();
  await expect(cover.getByText("Also working with JavaScript and Java")).toBeInViewport();
  await expect(cover.getByRole("list", { name: "Languages" }).getByRole("listitem")).toHaveText([
    "French Native", "English C1", "German B1", "Spanish Basic",
  ]);
  await expect(cover.getByRole("link", { name: "View CV" })).toBeInViewport({ ratio: 1 });
  await expect(cover.locator(".project-card-diagram, a[href*='/projects/']")).toHaveCount(0);
  await expect(page.locator("#projects .home-project-grid > a").first()).not.toBeInViewport();
  await cover.getByRole("link", { name: "Explore the 18 projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  const featured = page.locator(".home-project-grid > a:not(.home-additional-project)");
  await expect(featured).toHaveCount(4);
  for (const [index, slug] of [
    "payment-ledger-system",
    "matching-engine-java",
    "trading-simulator-java",
    "ai-task-execution-platform",
  ].entries()) {
    await expect(featured.nth(index)).toHaveAttribute("href", `/projects/${slug}`);
    await expect(featured.nth(index)).toContainText("Completed");
  }
});

for (const width of [320, 390]) {
  test(`home → Payment → CV on a ${width}px touch viewport`, async ({ browser, baseURL }) => {
    const page = await browser.newPage({ baseURL, viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
    try {
      await page.goto("/");
      await expect(page.getByRole("heading", { name: "William Decatoire", level: 1 })).toBeVisible();
      const heroLink = page.getByRole("link", { name: "Explore the 18 projects" });
      await expect(heroLink).toBeInViewport({ ratio: 1 });
      await expect(page.locator("#projects .home-project-grid > a").first()).not.toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      await heroLink.tap();
      await expect(page).toHaveURL(/#projects$/);
      await page.locator("#projects .home-featured-project").tap();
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
      await expect(page.getByRole("link", { name: "Software Engineer CV (English) PDF" })).toBeVisible();
      await expect(page.getByRole("link", { name: "CV Software Engineer (français) PDF" })).toBeVisible();
    } finally {
      await page.close();
    }
  });
}


test("the workflow link reaches the agentic development section", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Engineering" }).click();
  await expect(page).toHaveURL(/#engineering$/);
  const workflow = page.locator("#agentic-development");
  await expect(workflow.getByRole("heading", { name: "Agentic development." })).toBeInViewport();
  await expect(workflow.getByRole("listitem")).toHaveCount(4);
  await expect(workflow.getByRole("link", { name: "See the decisions in Payment" })).toHaveAttribute("href", "/projects/payment-ledger-system");
});

test("the CV shows the flagship project proofs without changing the downloads", async ({ page }) => {
  await page.goto("/cv");
  const featured = page.getByRole("region", { name: "Start with the evidence" });
  for (const slug of [
    "payment-ledger-system",
    "distributed-systems-reliability-testing",
    "ai-task-execution-platform",
    "automated-infrastructure-cicd",
    "postgresql-migration-lab",
    "agent-evaluation-lab",
  ]) {
    await expect(featured.locator(`a[href="/projects/${slug}"]`)).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "Software Engineer CV (English) PDF" })).toBeVisible();
  await expect(page.getByRole("link", { name: "CV Software Engineer (français) PDF" })).toBeVisible();
});

test("CV and cover letter downloads expose mobility without a residence location", async ({ page, request }) => {
  await page.goto("/cv");
  const header = page.locator("main > header");
  await expect(header).toContainText("French citizen (EU)");
  await expect(header).toContainText("Available immediately");
  await expect(header).toContainText("Open to international relocation at my own expense");
  await expect(header).not.toContainText(/Paris|France/);
  for (const [label, filename] of [
    ["Software Engineer CV (English) PDF", "William_Decatoire_CV_Software_Engineer_EN.pdf"],
    ["CV Software Engineer (français) PDF", "William_Decatoire_CV_Software_Engineer_FR.pdf"],
    ["Cover letter (English) PDF", "William_Decatoire_Cover_Letter_EN.pdf"],
    ["Lettre de motivation (français) PDF", "William_Decatoire_Cover_Letter_FR.pdf"],
  ]) {
    const link = page.getByRole("link", { name: label });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", `/cv/${filename}`);
    await expect(link).toHaveAttribute("download", "");
    const response = await request.get(`/cv/${filename}`);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  }
});

test("the completed local SaaS case study keeps its evidence and access scope clear", async ({ page }) => {
  await page.goto("/projects/typescript-multi-tenant-saas");
  await expect(page.locator(".case-meta")).toContainText("Completed");
  await expect(page.locator(".development-note")).toContainText("Billing was simulated locally");
  await expect(page.getByRole("heading", { name: "Implemented Scope" })).toBeVisible();
  await expect(page.getByText("167 unit tests and 156 real PostgreSQL integration tests", { exact: false })).toBeVisible();
  await expect(page.getByText("9 real-network journeys and 72 checks with selected responses mocked", { exact: false })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/typescript-multi-tenant-saas");
  await expect(page.getByRole("heading", { name: "Proposed Architecture" })).toHaveCount(0);
});

test("the completed Python API QA lab shows verified local evidence", async ({ page }) => {
  await page.goto("/projects/api-testing-framework");
  await expect(page.locator(".case-meta")).toContainText("Completed");
  await expect(page.getByText("135 tests passed", { exact: false })).toBeVisible();
  await expect(page.getByText("96.38% core branch coverage", { exact: false })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/api-qa-framework-public");
});

test("the Java and Fraud case studies link their verified public sources", async ({ page }) => {
  await page.goto("/projects/multi-tenant-saas-platform");
  await expect(page.getByRole("heading", { name: "Workspace: Multi-Tenant SaaS (Java)" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/multi-tenant-saas-platform-public");
  await page.goto("/projects/fraud-detection-ml-service");
  await expect(page.getByRole("heading", { name: "Fraud Detection ML Service" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/fraud-detection-ml-service");
});

test("the bespoke Payment and AI case studies surface their audited GitHub runs", async ({ page }) => {
  for (const [slug, run] of [
    ["payment-ledger-system", "50092496239"],
    ["ai-task-execution-platform", "50090736764"],
  ]) {
    await page.goto(`/projects/${slug}`);
    await expect(page.getByRole("link", { name: "Main branch CI" })).toHaveAttribute("href", `https://github.com/WYLLLY/${slug}/actions/runs/${run}`);
  }
});

test("the illustrated home grid follows recruiter priority without changing its layout", async ({ page }) => {
  const ordered = [
    "/projects/payment-ledger-system",
    "/projects/matching-engine-java",
    "/projects/trading-simulator-java",
    "/projects/ai-task-execution-platform",
    "/projects/typescript-multi-tenant-saas",
    "/projects/postgresql-migration-lab",
    "/projects/distributed-systems-reliability-testing",
    "/projects/agent-evaluation-lab",
    "/projects/multi-tenant-saas-platform",
    "/projects/production-platform",
    "/projects/automated-infrastructure-cicd",
    "/projects/snapshot-backup-engine",
    "/projects/python-code-analyzer",
    "/projects/api-testing-framework",
    "/projects/fraud-detection-ml-service",
    "/projects/security-log-analyzer",
    "/projects/event-driven-order-processing",
    "/projects/python-dsa",
  ];
  for (const width of [1363, 390, 320]) {
    await page.setViewportSize({ width, height: 936 });
    await page.goto("/#projects");
    const cards = page.locator("#projects .home-project-grid > a");
    await expect(cards).toHaveCount(ordered.length);
    await expect(page.locator("#projects .home-project-grid .project-card-diagram")).toHaveCount(ordered.length);
    const hrefs = await cards.evaluateAll((items) => items.map((item) => item.getAttribute("href")));
    expect(hrefs).toEqual(ordered);
    for (let index = 0; index < ordered.length; index++) {
      await expect(cards.nth(index)).toContainText(new RegExp(`^${String(index + 1).padStart(2, "0")} /`));
    }
    expect(new Set(hrefs).size).toBe(ordered.length);
    await expect(page.locator("#dsa")).toHaveAttribute("href", "/projects/python-dsa");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    const positions = await cards.evaluateAll((items) => items.map((item) => {
      const { x, y, width } = item.getBoundingClientRect();
      return { x, y, width };
    }));
    if (width === 1363) {
      expect(positions[1].y).toBe(positions[2].y);
      expect(positions[1].width).toBeGreaterThan(positions[2].width);
      expect(positions[4].y).toBe(positions[5].y);
      expect(positions[4].width).toBeGreaterThan(positions[5].width);
      expect(positions[6].y).toBe(positions[7].y);
      expect(positions[6].width).toBeLessThan(positions[7].width);
      for (let index = 4; index < ordered.length; index += 2) {
        expect(positions[index].y).toBe(positions[index + 1].y);
        expect(positions[index].width).toBeLessThan(positions[0].width);
        expect(positions[index + 1].width).toBeLessThan(positions[0].width);
      }
    } else {
      expect(new Set(positions.map(({ x, width }) => `${x}:${width}`)).size).toBe(1);
    }
  }
});

test("the production platform case records measured local rollout and recovery", async ({ page }) => {
  await page.goto("/projects/production-platform");
  await expect(page.locator("main .status-badge")).toHaveText("Completed");
  await expect(page.getByText(/zero failed probes across 15 fresh observations/)).toBeVisible();
  await expect(page.getByText(/one synthetic wallet/)).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/production-platform");
  await page.getByRole("link", { name: /See the completed Automated Infrastructure/ }).click();
  await expect(page).toHaveURL(/\/projects\/automated-infrastructure-cicd$/);
});

test("the two operations case studies explain different problems and link both ways", async ({ page }) => {
  await page.goto("/projects/automated-infrastructure-cicd");
  await expect(page.getByRole("heading", { name: "Why this delivery lab exists" })).toBeVisible();
  await expect(page.getByText(/build and verify one release archive/i)).toBeVisible();
  await page.getByRole("link", { name: /See how the Production Platform/ }).click();
  await expect(page).toHaveURL(/\/projects\/production-platform$/);
  await expect(page.getByRole("heading", { name: "Why this platform exists" })).toBeVisible();
  await expect(page.getByText(/each API has its own data network and database/i)).toBeVisible();
  await page.getByRole("link", { name: /See the completed Automated Infrastructure/ }).click();
  await expect(page).toHaveURL(/\/projects\/automated-infrastructure-cicd$/);
});

test("the Java case study records the verified December dependency update", async ({ page }) => {
  await page.goto("/projects/multi-tenant-saas-platform");
  await expect(page.getByRole("heading", { name: /December dependency maintenance/ })).toBeVisible();
  await expect(page.getByText("both npm audit scopes reported zero advisories", { exact: false })).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/multi-tenant-saas-platform-public");
});

test("the completed Agent Evaluation Lab ranks eighth and connects to AI Task Execution", async ({ page }) => {
  await page.goto("/#projects");
  const cards = page.locator("#projects .home-project-grid > a");
  const lab = cards.nth(7);
  await expect(lab).toHaveAttribute("href", "/projects/agent-evaluation-lab");
  await expect(lab).toContainText("Completed");
  await expect(lab.getByTestId("project-card-diagram")).toBeVisible();
  await lab.click();
  await expect(page.getByRole("heading", { name: "Agent Evaluation Lab", exact: true })).toBeVisible();
  await expect(page.getByTestId("project-case-diagram")).toBeVisible();
  await expect(page.getByText(/baseline passed 4\/14.*guarded strategy passed 14\/14.*no-op passed 1\/14/)).toBeVisible();
  await expect(page.getByText(/13 regressions/)).toBeVisible();
  await expect(page.getByText(/exactly one persisted report/)).toBeVisible();
  await expect(page.getByText(/not a benchmark of language models/)).toBeVisible();
  await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", "https://github.com/WYLLLY/agent-evaluation-lab");
  await page.getByRole("link", { name: /See the AI Task Execution Platform/ }).click();
  await expect(page).toHaveURL(/\/projects\/ai-task-execution-platform$/);
  await page.getByRole("link", { name: /See the Agent Evaluation Lab/ }).click();
  await expect(page).toHaveURL(/\/projects\/agent-evaluation-lab$/);
});

test("the verified public backup source is visible on its case study", async ({ page }) => {
  await page.goto("/projects/snapshot-backup-engine");
  await expect(page.getByRole("link", { name: /View source on GitHub/ })).toHaveAttribute("href", "https://github.com/WYLLLY/snapshot-backup-engine");
});

test("both analyzer pages link the clean public snapshots", async ({ page }) => {
  for (const slug of ["python-code-analyzer", "security-log-analyzer"]) {
    await page.goto(`/projects/${slug}`);
    await expect(page.getByRole("link", { name: "View project repository" })).toHaveAttribute("href", `https://github.com/WYLLLY/${slug}-public`);
  }
});

test("site responses include conservative browser security headers", async ({ request }) => {
  for (const path of ["/", "/cv", "/projects/payment-ledger-system"]) {
    const response = await request.get(path);
    expect(response.ok()).toBeTruthy();
    const headers = response.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toBe("camera=(), microphone=(), geolocation=()");
  }
});

for (const [slug, repo, revision, date, run] of [
  ["payment-ledger-system", "payment-ledger-system", "444a5e4", "2026-12-17", "50092496239"],
  ["ai-task-execution-platform", "ai-task-execution-platform", "19aa9d8", "2026-12-17", "50090736764"],
  ["postgresql-migration-lab", "postgresql-migration-lab", "d1d54cc", "2026-12-17", "50090917664"],
  ["agent-evaluation-lab", "agent-evaluation-lab", "6db5e8f", "2026-12-17", "50090853579"],
  ["distributed-systems-reliability-testing", "distributed-reliability-lab-public", "a0d96f5", "2026-12-17", "50090819950"],
  ["payment-ledger-system", "payment-ledger-system", "e5a49cb", "2026-12-02", "46996712487"],
  ["ai-task-execution-platform", "ai-task-execution-platform", "3b29635", "2026-11-15", "43727193561"],
  ["fraud-detection-ml-service", "fraud-detection-ml-service", "820441e", "2026-11-15", "43726225789"],
]) {
  test(`CI evidence on ${slug} identifies the tested revision ${revision}`, async ({ page }) => {
    await page.goto(`/projects/${slug}`);
    const url = `https://github.com/WYLLLY/${repo}/actions/runs/${run}`;
    const evidence = page.locator(`a[href="${url}"]`);
    await expect(evidence).toBeVisible();
    await expect(page.getByText(`GitHub Actions passed on ${date} at ${revision}.`, { exact: false })).toBeVisible();
  });
}

test("Agent Evaluation exposes the checked-in comparison at the verified revision", async ({ page }) => {
  await page.goto("/projects/agent-evaluation-lab");
  await expect(page.getByRole("link", { name: "View artifact" })).toHaveAttribute(
    "href",
    "https://github.com/WYLLLY/agent-evaluation-lab/blob/6db5e8f20238fcf0dc64d4a1b8766b50b328fef6/examples/comparison.json",
  );
});

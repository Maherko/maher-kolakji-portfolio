import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("navigates from home to every case study", async ({ page }) => {
  await page.goto("/en");
  for (const slug of ["teamflow", "signalguard", "souqsync"]) {
    await page.goto("/en");
    await page.getByRole("link", { name: "Read case study" }).nth(["teamflow", "signalguard", "souqsync"].indexOf(slug)).click();
    await expect(page).toHaveURL(new RegExp(`/en/projects/${slug}$`));
  }
});

test("switches to Arabic on the same page", async ({ page }) => {
  await page.goto("/en/projects/teamflow");
  await page.getByRole("button", { name: "Switch language to Arabic" }).click();
  await expect(page).toHaveURL(/\/ar\/projects\/teamflow$/);
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});

test("filters projects and preserves filter in URL", async ({ page }) => {
  await page.goto("/en/projects");
  await page.getByRole("button", { name: "Offline First" }).first().click();
  await expect(page).toHaveURL(/tech=Offline\+First/);
  await expect(page.getByRole("status")).toContainText(/project/);
});

test("unconfigured project links are hidden and the real CV is available", async ({ page }) => {
  await page.goto("/en/projects/teamflow");
  await expect(page.getByRole("link", { name: /live demo/i })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /repository/i })).toHaveCount(0);
  await page.goto("/en/resume");
  await expect(page.getByRole("link", { name: /download pdf/i })).toHaveAttribute(
    "href",
    "/resume/maher-kolakji-cv.pdf",
  );
});

test("resume exposes a real print action", async ({ page }) => {
  await page.goto("/en/resume");
  await expect(page.getByRole("button", { name: "Print resume" })).toBeVisible();
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".resume-sheet")).toBeVisible();
});

for (const route of ["/en", "/en/projects", "/en/projects/teamflow", "/en/contact"]) {
  test(`has no serious axe violations: ${route}`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).disableRules(["color-contrast"]).analyze();
    expect(results.violations.filter((violation) => ["serious", "critical"].includes(violation.impact ?? ""))).toEqual([]);
  });
}

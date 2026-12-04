import { expect, test } from "@playwright/test";

test("root redirects to /fr and renders JIGIYA COULIBALY GROUP", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/fr$/);
  await expect(page.locator("body")).toContainText("JIGIYA COULIBALY GROUP");
  await expect(page.locator("body")).toContainText("Vous avez un besoin");
});

test("all French and English public pages return HTTP 200", async ({ page }) => {
  const urls = [
    "/fr",
    "/fr/a-propos",
    "/fr/activites",
    "/fr/services",
    "/fr/clients-partenaires",
    "/fr/contact",
    "/fr/mentions-legales",
    "/en",
    "/en/about",
    "/en/activities",
    "/en/services",
    "/en/clients-partners",
    "/en/contact",
    "/en/legal",
  ];

  for (const url of urls) {
    const res = await page.goto(url);
    expect(res?.status(), `Expected 200 for ${url}`).toBe(200);
    await expect(page.locator("main")).toBeVisible();
  }
});

test("contact form submission and admin verification", async ({ page }) => {
  await page.goto("/fr/contact");
  await page.fill("#fullName", "Amadou Diallo");
  await page.fill("#organization", "ONG Espoir Mali");
  await page.fill("#phone", "+223 70 00 00 01");
  await page.fill("#email", "amadou@example.ml");
  await page.fill(
    "#description",
    "Besoin de 15 ordinateurs portables et fournitures de bureau pour notre antenne."
  );
  await page.click('button[type="submit"]');

  await expect(page.locator("body")).toContainText("JCG-");

  // Verify in Admin
  const adminEmail = process.env.SEED_ADMIN_EMAIL;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    test.info().annotations.push({
      type: "note",
      description:
        "Admin verification skipped; set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD to enable it.",
    });
    return;
  }

  await page.goto("/admin/login");
  await page.fill("#admin-email", adminEmail);
  await page.fill("#admin-password", adminPassword);
  await page.click('button[type="submit"]');

  await expect(page).toHaveURL(/\/admin$/);
  await expect(page.locator("body")).toContainText("Amadou Diallo");
});

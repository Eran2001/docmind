import { expect, test } from "@playwright/test";

test("settings uses two equal columns, and the chat's source panel can be hidden and shown", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Full name").fill("Layout Tester");
  await page.getByLabel("Work email").fill(`layout-${Date.now()}@test.com`);
  await page.getByLabel("Password", { exact: true }).fill("password123");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/collections$/);

  // Settings: the two columns are the same width and side by side
  await page.goto("/settings");
  const left = await page.getByRole("heading", { name: "Appearance" }).boundingBox();
  const right = await page.getByRole("heading", { name: "Password" }).boundingBox();
  expect(right!.x).toBeGreaterThan(left!.x + 300);
  expect(Math.abs(right!.y - left!.y)).toBeLessThan(40);

  // Chat: the source panel is there, goes away, and comes back
  await page.goto("/collections");
  await page.getByRole("button", { name: "New collection" }).first().click();
  await page.getByLabel("Name").fill("Layout");
  await page.getByRole("button", { name: "Create collection" }).click();
  await expect(page.getByRole("region", { name: "Layout documents" })).toBeVisible();
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Chat" }).click();
  const source = page.getByRole("complementary", { name: "Source" });
  await expect(source).toBeVisible();
  await source.getByRole("button", { name: "Hide source" }).click();
  await expect(source).toBeHidden();
  await page.getByRole("button", { name: "Show source" }).click();
  await expect(source).toBeVisible();

  // The name at the foot of the sidebar opens a menu: Profile goes to settings, Log out leaves
  await page.getByRole("button", { name: /Account menu for/ }).click();
  await page.getByRole("menuitem", { name: "Profile" }).click();
  await expect(page).toHaveURL(/\/settings$/);
  await page.getByRole("button", { name: /Account menu for/ }).click();
  await page.getByRole("menuitem", { name: "Log out" }).click();
  await expect(page).toHaveURL(/\/sign-in/);
});

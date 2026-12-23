import { expect, test } from "@playwright/test";

test("a new account sees the empty cards, Chat leads somewhere, and toasts stay on one line", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Full name").fill("Empty Tester");
  await page.getByLabel("Work email").fill(`empty-${Date.now()}@test.com`);
  await page.getByLabel("Password", { exact: true }).fill("password123");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/collections$/);

  // No collections: the same card as the other lists, with the way forward in it
  await expect(page.getByRole("heading", { name: "No collections yet" })).toBeVisible();

  // Chat is a link that goes somewhere, and says what to create
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Chat" }).click();
  await expect(page).toHaveURL(/\/chat$/);
  await expect(page.getByRole("heading", { name: "Nothing to chat with yet" })).toBeVisible();

  // Creating one from there shows a toast of one line, with a large icon
  await page.getByRole("button", { name: "New collection" }).first().click();
  await page.getByLabel("Name").fill("A collection with quite a long name to test");
  await page.getByRole("button", { name: "Create collection" }).click();
  const title = page.locator("[data-toast-title]").first();
  await expect(title).toContainText("is ready for documents");
  const box = await title.boundingBox();
  expect(box?.height ?? 99).toBeLessThan(30);
  const icon = await page.locator("[data-toast-icon]").first().boundingBox();
  expect(icon?.width ?? 0).toBeGreaterThanOrEqual(23);

  // With a collection, Chat opens it
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Chat" }).click();
  await expect(page).toHaveURL(/\/collections\/[^/]+\/chat/);
  // ...and with no documents in it yet, the chat says what to do in the same card
  await expect(page.getByRole("heading", { name: "Add a document to start asking" })).toBeVisible();
});

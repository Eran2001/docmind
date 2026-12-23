import { expect, test, type Page } from "@playwright/test";

const createCollection = async (page: Page, name: string) => {
  await page.getByRole("button", { name: "New collection" }).first().click();
  await page.getByLabel("Name").fill(name);
  await page.getByRole("button", { name: "Create collection" }).click();
  await expect(page.getByRole("region", { name: `${name} documents` })).toBeVisible();
};

const folder = (page: Page, name: string) => page.locator("[data-folder-id]").filter({ hasText: name });

test("tick folders, delete them, take it back, then delete them for good", async ({ page }) => {
  await page.goto("/register");
  await page.getByLabel("Full name").fill("Folder Tester");
  await page.getByLabel("Work email").fill(`folders-${Date.now()}@test.com`);
  await page.getByLabel("Password", { exact: true }).fill("password123");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/collections$/);

  for (const name of ["Alpha", "Beta", "Gamma"]) await createCollection(page, name);
  await expect(page.locator("[data-folder-id]")).toHaveCount(3);

  // Ticking shows the bar with a count
  await page.getByRole("button", { name: "Select Alpha" }).click();
  await page.getByRole("button", { name: "Select Beta" }).click();
  const bar = page.getByRole("region", { name: "Selected collections" });
  await expect(bar).toContainText("2 selected");

  // Delete leaves the list at once, and Undo brings both back untouched
  await bar.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByRole("status")).toContainText("2 collections deleted");
  await expect(folder(page, "Alpha")).toHaveCount(0);
  await expect(folder(page, "Gamma")).toHaveCount(1);
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(folder(page, "Alpha")).toHaveCount(1);
  await expect(folder(page, "Beta")).toHaveCount(1);

  // Left alone for the whole window, the delete goes through
  await page.getByRole("button", { name: "Select Alpha" }).click();
  await page.getByRole("button", { name: "Delete" }).click();
  await expect(page.getByRole("status")).toBeHidden({ timeout: 10_000 });
  await page.reload();
  await expect(folder(page, "Beta")).toHaveCount(1);
  await expect(folder(page, "Alpha")).toHaveCount(0);

  // A box dragged over the empty space picks every folder it touches
  const grid = await page.locator(".fold-grid").boundingBox();
  if (!grid) throw new Error("The folders did not render.");
  await page.mouse.move(grid.x + grid.width - 4, grid.y + grid.height + 4);
  await page.mouse.down();
  await page.mouse.move(grid.x + 8, grid.y + 8, { steps: 8 });
  await page.mouse.up();
  await expect(page.getByRole("region", { name: "Selected collections" })).toContainText("2 selected");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("region", { name: "Selected collections" })).toHaveCount(0);
});

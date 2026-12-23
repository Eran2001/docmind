import path from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";

const fixture = path.join(path.dirname(fileURLToPath(import.meta.url)), "fixtures", "handbook.md");

test("register, create a collection, upload a document, ask a question and open the citation", async ({ page }) => {
  const email = `journey-${Date.now()}@test.com`;

  // Register
  await page.goto("/register");
  await page.getByLabel("Full name").fill("Journey Tester");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("password123");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/collections$/);

  // Create a collection
  await page.getByRole("button", { name: "New collection" }).first().click();
  await page.getByLabel("Name").fill("Handbook");
  await page.getByRole("button", { name: "Create collection" }).click();
  // The new collection is selected, and its documents panel opens beside the folders
  await expect(page.getByRole("region", { name: "Handbook documents" })).toBeVisible();

  // Upload the fixture and wait for the worker to index it
  await page.locator('input[type="file"]').setInputFiles(fixture);
  await expect(page.getByRole("table").getByText("handbook.md")).toBeVisible();
  await expect(page.getByText("Ready", { exact: true })).toBeVisible({ timeout: 60_000 });

  // Ask a question: the answer streams in with a citation
  await page.getByRole("link", { name: "Ask this collection" }).click();
  await expect(page).toHaveURL(/\/chat/);
  await page.getByLabel("Ask a question").fill("How many days of paid time off do employees get?");
  await page.keyboard.press("Enter");
  await expect(page.getByText(/25 days of paid time off/).first()).toBeVisible();
  const citation = page.getByRole("button", { name: /Source 1/ });
  await expect(citation).toBeVisible();

  // Clicking the citation opens the source passage
  await citation.click();
  await expect(page.getByText(/Unused days up to 5 carry over/)).toBeVisible();
});

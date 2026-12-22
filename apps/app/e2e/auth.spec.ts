import { expect, test, type Page } from "@playwright/test";

const password = "password123";

const register = async (page: Page, email: string) => {
  await page.goto("/register");
  await page.getByLabel("Full name").fill("Auth Tester");
  await page.getByLabel("Work email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page).toHaveURL(/\/collections$/);
};

const signOut = async (page: Page) => {
  await page.getByRole("button", { name: "Account menu" }).click();
  await page.getByRole("menuitem", { name: /Sign out/ }).click();
  await expect(page).toHaveURL(/\/sign-in/);
};

test("a signed-out visitor is sent to the sign-in page and back after signing in", async ({ page }) => {
  const email = `auth-${Date.now()}@test.com`;
  await register(page, email);
  await signOut(page);

  await page.goto("/collections");
  await expect(page).toHaveURL(/\/sign-in\?next=/);

  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/collections$/);
});

test("a wrong password shows an error and stays on the sign-in page", async ({ page }) => {
  const email = `auth-wrong-${Date.now()}@test.com`;
  await register(page, email);
  await signOut(page);

  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password", { exact: true }).fill("not-the-password");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page.getByText(/Invalid email or password/)).toBeVisible();
  await expect(page).toHaveURL(/\/sign-in/);
});

import test, { expect } from "@playwright/test";

test.describe("Testes de cadastramento", () => {
  test.beforeEach(({ page }) => {
    page.goto("https://parabank.parasoft.com/parabank/index.html");
  });

  test("Navigate to the registration page", async ({ page }) => {
    await page.getByRole("link", { name: "Register" }).click();
    await expect(page.url()).toContain("register.htm");
    await expect(
      page.getByRole("heading", { name: "Signing up is easy!" }),
    ).toBeVisible();

    await page.locator("id=customer.firstName").fill("Juliana");
    await page.locator("id=customer.lastName").fill("Chacon");
    await page
      .locator("id=customer.address.street")
      .fill("Av. Epitacio Pessoa");
    await page.locator("id=customer.address.city").fill("João Pessoa");
    await page.locator("id=customer.address.state").fill("PB");
    await page.locator("id=customer.address.zipCode").fill("58030-000");
    await page.locator("id=customer.phoneNumber").fill("83999999999");
    await page.locator("id=customer.ssn").fill("123456789");
    await page.locator("id=customer.username").fill("julianachacon");
    await page.locator("id=customer.password").fill("teste123");
    await page.locator("id=repeatedPassword").fill("teste123");

    await page.getByRole("button", { name: "Register" }).click();
    await expect(
      page.getByRole("heading", { name: "Wellcome julianachacon" }),
    ).toBeVisible();
  });
});

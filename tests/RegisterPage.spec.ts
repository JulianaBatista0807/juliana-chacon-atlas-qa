import test, { expect } from "@playwright/test";
import { RegisterPage } from "../pages/RegisterPage";
import { Account, generateUniqueAccount } from "../pages/UserHelpers";

test.describe("Testes de cadastramento", () => {
  let registerPage: RegisterPage;
  let account: Account;

  test.beforeEach(({ page }) => {
    account = generateUniqueAccount();
    registerPage = new RegisterPage(page, account);
    registerPage.navigateToRegisterPage();
  });

  test("Deve cadastrar um novo usuário com sucesso", async ({ page }) => {
    await expect(
      page.getByRole("heading", { name: "Signing up is easy!" }),
    ).toBeVisible();

    await registerPage.fillRegistrationForm();
    await registerPage.register();

    await expect(
      page.getByRole("heading", { name: `Welcome ${account.username}` }),
    ).toBeVisible();
  });

  test("Deve falhar ao tentar cadastrar um usuario sem nome", async ({
    page,
  }) => {
    await expect(
      page.getByRole("heading", { name: "Signing up is easy!" }),
    ).toBeVisible();

    await registerPage.fillRegistrationForm();
    await page.locator("id=customer.firstName").fill("");
    await registerPage.register();

    await expect(page.getByText("First name is required.")).toBeVisible();
  });
});

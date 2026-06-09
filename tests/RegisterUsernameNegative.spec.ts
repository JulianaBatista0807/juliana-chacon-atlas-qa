import test, { expect } from "@playwright/test";
import { RegisterPage } from "../pages/RegisterPage";
import { Account, generateUniqueAccount } from "../pages/UserHelpers";

test.describe("Testes de erro de username já existente", () => {
  let registerPage: RegisterPage;
  let account: Account;

  test.beforeEach(({ page }) => {
    account = generateUniqueAccount();
    registerPage = new RegisterPage(page, account);
  });

  test("Deve exibir erro ao tentar cadastrar um username que já existe", async ({ page }) => {
    await registerPage.navigateToRegisterPage();
    await registerPage.fillRegistrationForm();
    await registerPage.register();
    
    await expect(page.getByRole("heading", { name: `Welcome ${account.username}` })).toBeVisible();

    await page.getByRole('link', { name: 'Log Out' }).click();

    await registerPage.navigateToRegisterPage();
    await registerPage.fillRegistrationForm(); 
    await registerPage.register();

    await expect(page.locator("id=customer.username.errors")).toHaveText("This username already exists.");
  });

});
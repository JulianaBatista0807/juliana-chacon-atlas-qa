import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';
import { Account, generateUniqueAccount } from '../pages/UserHelpers';

test.describe('Realizar o fluxo de cadastro e login de um usuário', () => {
  let registerPage: RegisterPage;
  let loginPage: LoginPage;
  let account: Account;

  test.beforeEach(({ page }) => {
    account = generateUniqueAccount();
    
    registerPage = new RegisterPage(page, account);
    loginPage = new LoginPage(page);
  });

  test('Deve criar uma conta, fazer logout e logar novamente com sucesso', async ({ page }) => {
    await registerPage.navigateToRegisterPage();
    await registerPage.fillRegistrationForm();
    await registerPage.register();

    await expect(page.getByRole('heading', { name: `Welcome ${account.username}` })).toBeVisible({ timeout: 15000 });
    await page.getByRole('link', { name: 'Log Out' }).click();
    await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();

    await loginPage.login(account.username, account.password);

    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
  });
});
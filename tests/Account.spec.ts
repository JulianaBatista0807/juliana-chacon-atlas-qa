import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { Account, generateUniqueAccount } from '../pages/UserHelpers';

test.describe('Testes de Serviços de Conta - ParaBank', () => {
  let registerPage: RegisterPage;
  let account: Account;

  test.beforeEach(async ({ page }) => {
    account = generateUniqueAccount();
    registerPage = new RegisterPage(page, account);

    await registerPage.navigateToRegisterPage();
    await registerPage.fillRegistrationForm();
    await registerPage.register();
    await expect(page.getByRole('heading', { name: `Welcome ${account.username}` })).toBeVisible();
  });

  test('Deve abrir uma nova conta do tipo poupança (Savings) com sucesso', async ({ page }) => {
    await page.getByRole('link', { name: 'Open New Account' }).click();

    await page.locator('select#type').selectOption({ label: 'SAVINGS' });
    await page.waitForLoadState('networkidle');

    await page.getByRole('button', { name: 'Open New Account' }).click();

    await expect(page.getByRole('heading', { name: 'Account Opened!' })).toBeVisible();
    await expect(page.locator('text=Your new account number:')).toBeVisible();
    
    await expect(page.locator('id=newAccountId')).toBeVisible();
  });
});
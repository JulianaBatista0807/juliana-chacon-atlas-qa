import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { TransferPage } from '../pages/TransferPage';
import { Account, generateUniqueAccount } from '../pages/UserHelpers';

test.describe('Testes de Transferência Bancária', () => {
  let registerPage: RegisterPage;
  let transferPage: TransferPage;
  let account: Account;

  test.beforeEach(async ({ page }) => {
    account = generateUniqueAccount();
    registerPage = new RegisterPage(page, account);
    transferPage = new TransferPage(page);

    await registerPage.navigateToRegisterPage();
    await registerPage.fillRegistrationForm();
    await registerPage.register();
    await expect(page.getByRole('heading', { name: `Welcome ${account.username}` })).toBeVisible();
  });

  test('Deve realizar uma transferência e validar o reflexo no histórico de transações', async ({ page }) => {
    await transferPage.navigate();
    await transferPage.transferir('150');

    await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).toBeVisible();
    await expect(page.locator('text=has been transferred from account')).toBeVisible();

    await page.getByRole('link', { name: 'Accounts Overview' }).click();
    await page.locator('table#accountTable tbody tr a').first().click();

    await expect(page.locator('id=accountId')).not.toBeEmpty();
    await page.getByRole('button', { name: 'Go' }).click();

    await expect(page.locator('table#transactionTable')).toBeVisible();
    await expect(page.locator('table#transactionTable')).toContainText('$150.00');
  });
});
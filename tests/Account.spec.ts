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

  test('Deve listar a conta inicial e o saldo total corretamente na Visão Geral', async ({ page }) => {
    await page.getByRole('link', { name: 'Accounts Overview' }).click();

    await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();

    await expect(page.locator('table#accountTable')).toContainText('Total');
    await expect(page.locator('table#accountTable tbody tr').first()).toBeVisible();
  });

  test('Deve exibir os detalhes da conta ao clicar no número dela através do Overview', async ({ page }) => {
    await page.getByRole('link', { name: 'Accounts Overview' }).click();

    const accountLink = page.locator('table#accountTable tbody tr a').first();
    const accountNumber = await accountLink.innerText();
    await accountLink.click();

    await expect(page.getByRole('heading', { name: 'Account Details' })).toBeVisible();
    await expect(page.locator('id=accountType')).toBeVisible();
    await expect(page.locator('id=accountId')).toHaveText(accountNumber);
  });

  test('Deve filtrar o histórico de transações com sucesso na página de detalhes', async ({ page }) => {
    await page.getByRole('link', { name: 'Accounts Overview' }).click();
    await page.locator('table#accountTable tbody tr a').first().click();

    await expect(page.locator('id=accountId')).not.toBeEmpty();

    await page.locator('table').locator('select').first().selectOption('All');
    await page.locator('table').locator('select').last().selectOption('All');
    
    await page.getByRole('button', { name: 'Go' }).click();

    await expect(page.locator('text=No transactions found.')).toBeVisible();
  });
});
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

  test('Deve realizar uma transferência simples com sucesso', async ({ page }) => {
    await transferPage.navigate();

    await transferPage.transferir('115');

    await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).toBeVisible();
    await expect(page.locator('text=has been transferred from account')).toBeVisible();
  });

  test('Deve permitir transferência com valor zerado (Comportamento Atual / Bug)', async ({ page }) => {
    await transferPage.navigate();

    await transferPage.transferir('0'); 

    await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).toBeVisible();
    await expect(page.locator('text=$0.00 has been transferred')).toBeVisible();
  });


  test('Deve permitir transferência mesmo com saldo insuficiente (Comportamento Atual / Bug)', async ({ page }) => {
    await transferPage.navigate();

    await transferPage.transferir('9999999'); 

    await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).toBeVisible();
    await expect(page.locator('text=$9999999.00 has been transferred')).toBeVisible();
  });

  test('Deve exibir erro interno ao tentar transferir com campo de valor vazio', async ({ page }) => {
    await transferPage.navigate();

    await transferPage.transferir(''); 

    await expect(page.getByRole('heading', { name: 'Error!' })).toBeVisible();
    await expect(page.locator('text=An internal error has occurred and has been logged.')).toBeVisible();
    
    await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).not.toBeVisible();
  });

  test('Deve exibir erro interno ao tentar transferir com caracteres alfabéticos)', async ({ page }) => {
    await transferPage.navigate();

    await transferPage.transferir('textoInvalido'); 

    await expect(page.getByRole('heading', { name: 'Error!' })).toBeVisible();
    await expect(page.locator('text=An internal error has occurred and has been logged.')).toBeVisible();
    
    await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).not.toBeVisible();
  });
});
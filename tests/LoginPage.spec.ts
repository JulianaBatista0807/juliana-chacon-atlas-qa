import { test, expect,  } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Testes de login', () => {
  let loginPage: LoginPage;

  test.beforeEach(({page}) => {
    loginPage = new LoginPage(page);
    loginPage.navegar()
  })

  test('Realizar login com sucesso', async ({ page }) => {
   await expect(page.getByRole('heading', { name: 'Customer Login' })).toBeVisible();
   
    await loginPage.login('julianachacon', 'teste123'); 
    await expect(page.locator('h1.title')).toHaveText('Accounts Overview');
  });

  test('Erro ao logar com usuario invalido', async ({ page }) => {
    await loginPage.login('usuario123', 'teste123');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('The username and password could not be verified.');
  });

  test('Erro ao logar com senha invalida', async ({ page }) => {
    await loginPage.login('julianachacon', 'senha123');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('The username and password could not be verified.');
  });

  test('Erro ao tentar logar sem preencher o usuario', async ({ page }) => {
    await loginPage.login('', 'teste123');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Please enter a username and password.');
  });

  test('Erro ao logar sem preencher a senha', async ({ page }) => {
    await loginPage.login('julianachacon', '');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Please enter a username and password.');
  });

  test('Erro ao tentar logar sem preencher nenhum campo', async ({ page }) => {
    await loginPage.login('', '');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Please enter a username and password.');
  });

test('Erro ao tentar logar com diferença de maiúsculas/minúsculas na senha - testar case sensitive', async ({ page }) => {
    await loginPage.login('julianachacon', 'TESTE123');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('The username and password could not be verified.');
  });

    test('Login com espaços em branco antes e depois do usuário - testar trim', async ({ page }) => {
    await loginPage.login('  julianachacon ', 'teste123'); 
    
    await expect(page.locator('h1.title')).toHaveText('Accounts Overview');
  });
});
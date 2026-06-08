import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/paginaLogin';

test.describe('Testes de login', () => {
  test('Realizar login com sucesso', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('julianachacon', 'teste123'); 
    
    await expect(page.locator('h1.title')).toHaveText('Accounts Overview');
  });

  test('Erro ao logar com usuario invalido', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('usuario123', 'teste123');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('The username and password could not be verified.');
  });

  test('Erro ao logar com senha invalida', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('julianachacon', 'senha123');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toContainText('The username and password could not be verified.');
  });

  test('Erro ao tentar logar sem preencher o usuario', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    
    // Usuário vazio e senha preenchida
    await loginPage.login('', 'teste123');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Please enter a username and password.');
  });

  test('Erro ao logar sem preencher a senha', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    
    // Usuário preenchido e senha vazia
    await loginPage.login('julianachacon', '');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Please enter a username and password.');
  });

  test('Erro ao tentar logar sem preencher nenhum campo', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    
    // Ambos os campos vazios
    await loginPage.login('', '');
    
    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText('Please enter a username and password.');
  });




});
import { test, expect,  } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Testes de login', () => {
  let loginPage: LoginPage;

  test.beforeEach(({page}) => {
    loginPage = new LoginPage(page);
    loginPage.navegar()
  })

  test('Erro ao logar com usuario invalido', async ({ page }) => {
    await loginPage.login('usuario123fdfdafasadsa', 'teste123');
    
    await expect(page.getByText('The username and password could not be verified.')).toBeVisible()
  });

  test('Erro ao logar com senha invalida', async ({ page }) => {
    await loginPage.login('julianachacon', 'senha123jdskjdkjahdkas');
    
    await expect(page.getByText('The username and password could not be verified.')).toBeVisible()
  });

  test('Erro ao tentar logar sem preencher o usuario', async ({ page }) => {
    await loginPage.login('', 'teste123OI34olkiok');
    
    await expect(page.getByText('Please enter a username and password.')).toBeVisible()
  });

  test('Erro ao logar sem preencher a senha', async ({ page }) => {
    await loginPage.login('julianachacon', '');
    
    await expect(page.getByText('Please enter a username and password.')).toBeVisible()
  });

  test('Erro ao tentar logar sem preencher nenhum campo', async ({ page }) => {
    await loginPage.login('', '');
    
    await expect(page.getByText('Please enter a username and password.')).toBeVisible()
  });

test('Erro ao tentar logar com diferença de maiúsculas/minúsculas na senha - testar case sensitive', async ({ page }) => {
    await loginPage.login('julianachacon', 'TESTE123');
    
    await expect(page.getByText('The username and password could not be verified.')).toBeVisible()
  });

});
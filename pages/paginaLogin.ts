import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly inputEmail: Locator;
  readonly inputSenha: Locator;
  readonly botaoEntrar: Locator;
  readonly mensagemErro: Locator;

  constructor(page: Page) {
    this.page = page;
    this.inputEmail = page.locator('input[name="email"]');
    this.inputSenha = page.locator('input[name="password"]');
    this.botaoEntrar = page.locator('button[type="submit"]');
    this.mensagemErro = page.locator('.alert-danger');
  }

  async navegar() {
    await this.page.goto('https://parabank.parasoft.com/parabank/index.htm');
  }

  async realizarLogin(email: string, senha: string) {
    await this.inputEmail.fill(email);
    await this.inputSenha.fill(senha);
    await this.botaoEntrar.click();
  }
}

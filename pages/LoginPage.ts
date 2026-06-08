import { Page, Locator } from "@playwright/test";

export class LoginPage {
  readonly inputUsername: Locator;
  readonly inputSenha: Locator;
  readonly botaoEntrar: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.inputUsername = page.locator('input[name="username"]');
    this.inputSenha = page.locator('input[name="password"]');
    this.botaoEntrar = page.getByRole('button', { name: 'Log In' });
    this.errorMessage = page.locator(".alert-danger");
  }

  async navegar() {
    await this.page.goto("https://parabank.parasoft.com/parabank/index.html");
  }

  async login(email: string, senha: string) {
    await this.inputUsername.fill(email);
    await this.inputSenha.fill(senha);
    await this.botaoEntrar.click();
  }
}

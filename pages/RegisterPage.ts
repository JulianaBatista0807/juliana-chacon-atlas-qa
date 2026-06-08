import { Page } from "@playwright/test";
import { Account } from "./UserHelpers";

export class RegisterPage {
  constructor(
    private readonly page: Page,
    private readonly account: Account,
  ) {}
  async navigateToRegisterPage() {
    await this.page.goto("https://parabank.parasoft.com/parabank/register.htm");
  }
  async fillRegistrationForm() {
    await this.page
      .locator("id=customer.firstName")
      .fill(this.account.firstName);
    await this.page.locator("id=customer.lastName").fill(this.account.lastName);
    await this.page
      .locator("id=customer.address.street")
      .fill(this.account.address);
    await this.page.locator("id=customer.address.city").fill(this.account.city);
    await this.page
      .locator("id=customer.address.state")
      .fill(this.account.state);
    await this.page
      .locator("id=customer.address.zipCode")
      .fill(this.account.zipCode);
    await this.page
      .locator("id=customer.phoneNumber")
      .fill(this.account.phoneNumber);
    await this.page.locator("id=customer.ssn").fill(this.account.ssn);
    await this.page.locator("id=customer.username").fill(this.account.username);
    await this.page.locator("id=customer.password").fill(this.account.password);
    await this.page.locator("id=repeatedPassword").fill(this.account.password);
  }
  async register() {
    await this.page.getByRole("button", { name: "Register" }).click();
  }
}

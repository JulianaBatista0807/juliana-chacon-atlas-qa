import { Page } from "@playwright/test";
import { Account } from "../pages/UserHelpers";


export class RegisterPage {
  constructor(
    private readonly page: Page,
    private readonly account: Account,
  ) {}

  async navigateToRegisterPage() {
    await this.page.goto("https://parabank.parasoft.com/parabank/register.htm");
  }

  async fillRegistrationForm() {
    const fields = [
      { id: "id=customer.firstName", value: this.account.firstName },
      { id: "id=customer.lastName", value: this.account.lastName },
      { id: "id=customer.address.street", value: this.account.address },
      { id: "id=customer.address.city", value: this.account.city },
      { id: "id=customer.address.state", value: this.account.state },
      { id: "id=customer.address.zipCode", value: this.account.zipCode },
      { id: "id=customer.phoneNumber", value: this.account.phoneNumber },
      { id: "id=customer.ssn", value: this.account.ssn },
      { id: "id=customer.username", value: this.account.username },
      { id: "id=customer.password", value: this.account.password },
      { id: "id=repeatedPassword", value: this.account.password },
    ];

    for (const field of fields) {
      await this.page.locator(field.id).clear();
      await this.page.locator(field.id).fill(field.value);
      await this.page.locator(field.id).press('Tab');
    }
  }

  async register() {
    await this.page.getByRole("button", { name: "Register" }).click();
  }
}
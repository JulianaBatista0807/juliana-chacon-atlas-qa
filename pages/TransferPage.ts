import { Page, Locator } from "@playwright/test";

export class TransferPage {
  readonly linkTransfer: Locator;
  readonly inputAmount: Locator;
  readonly buttonTransfer: Locator;

  constructor(private readonly page: Page) {
    this.linkTransfer = page.getByRole('link', { name: 'Transfer Funds' });
    this.inputAmount = page.locator('id=amount'); 
    this.buttonTransfer = page.getByRole('button', { name: 'Transfer' });
  }

  async navigate() {
    await this.linkTransfer.click();
    
    await this.page.waitForResponse(response => response.url().includes('/accounts') && response.status() === 200);
  }

  async transferir(valor: string) {
    await this.inputAmount.fill(valor);
    await this.buttonTransfer.click();
  }
}
export class CartPage {
  constructor(page) {
    this.page = page;
    this.productName = page.locator('.inventory_item_name');
  }

  async verifyProductAdded(productName) {
    await this.productName.waitFor();
    await this.productName.isVisible();
  }
}

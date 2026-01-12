export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.title = page.locator('.title');
    this.addBackpackBtn = page.locator('#add-to-cart-sauce-labs-backpack');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartLink = page.locator('.shopping_cart_link');
  }

  async verifyOnInventoryPage() {
    await this.page.waitForURL(/inventory/);
    await this.title.waitFor();
  }

  async addBackpackToCart() {
    await this.addBackpackBtn.click();
  }

  async openCart() {
    await this.cartLink.click();
  }
}

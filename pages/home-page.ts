import {Page, Locator} from '@playwright/test';
export  class Homepage {
    readonly page: Page;
    readonly productNames: Locator;
    readonly filterCompleted: Locator;

    constructor(page: Page) {
    this.page = page;
    this.productNames = page.getByRole('heading', { level: 5 });
    this.filterCompleted = page.locator('[data-test="filter_completed"]');
  }
  async goto(){
    await this.page.goto('/');
  } 
  categoryCheckbox(name: string): Locator {
    return this.page.getByRole('checkbox', { name: name, exact: true });
  }
  async filterByCategory(name: string) {
    await this.categoryCheckbox(name).check();
    await this.filterCompleted.waitFor();
  }
}   
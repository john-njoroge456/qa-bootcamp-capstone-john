import { Page, Locator } from '@playwright/test';
export class Homepage {
  readonly page: Page;
  readonly productNames: Locator;
  readonly filterCompleted: Locator;
  readonly searchBox: Locator;
  readonly searchButton: Locator;
  readonly searchCompleted: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productNames = page.getByRole('heading', { level: 5 });
    this.filterCompleted = page.locator('[data-test="filter_completed"]');
    this.searchBox = page.getByRole('textbox', { name: 'Search' });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.searchCompleted = page.locator('[data-test="search_completed"]');
  }
  async goto() {
    await this.page.goto('/');
  }
  categoryCheckbox(name: string): Locator {
    return this.page.getByRole('checkbox', { name: name, exact: true });
  }
  async filterByCategory(name: string) {
    await this.categoryCheckbox(name).check();
    await this.filterCompleted.waitFor();
  }
  async search(term: string) {
    await this.searchBox.fill(term);
    await this.searchButton.click();
    await this.searchCompleted.waitFor();
  }
}   
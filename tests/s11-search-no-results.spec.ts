import { test, expect } from '@playwright/test';
import { Homepage } from '../pages/home-page';

test('S11: a search with no match shows a clear message, not a blank page', async ({ page }) => {
    const searchWord = 'biscuits';

    // Actual: search for a word no product name contains
    const home = new Homepage(page);
    await home.goto();
    await home.search(searchWord);

    // Check: no products, and a message saying none were found
    // Source: product owner's answers (no results shows a clear message, never a blank page)
    await expect(home.productNames).toHaveCount(0);
    await expect(page.getByText(/no products/i)).toBeVisible();
});
import { test, expect } from '@playwright/test';
import { getAllPages } from '../helpers/api';

test('S12: sort by price, low to high, stays in order across all pages', async ({ request }) => {
  // Actual: every product sorted by price low to high, in page order (page 1, then page 2, ...)
  const sorted = await getAllPages(request, '/products?sort=price,asc');
  expect(sorted.length).toBeGreaterThan(1);

  // Check: each price is the same as or higher than the one before, including from one page to the next
  // Source: brief (shoppers sort by price); assumption 13 (equal prices may appear in either order)
  for (let i = 1; i < sorted.length; i++) {
    expect(sorted[i].price, `${sorted[i - 1].name} came before ${sorted[i].name}`).toBeGreaterThanOrEqual(sorted[i - 1].price);
  }
});
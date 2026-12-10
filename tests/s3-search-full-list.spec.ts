import { test, expect } from '@playwright/test';
import { getAllPages } from '../helpers/api';

test('S3: search returns every product whose name contains the search word', async ({ request }) => {
    // Known defect: searching "hammer" does not return Sledgehammer, although its name contains the word.
    // Goes against the product owner's answer that search matches anywhere in the name. See docs/defects.md.
  test.fail();
    const searchWord = 'hammer';

  // Expected: every product whose name contains the word, capitals ignored (product owner's answers)
  const allProducts = await getAllPages(request, '/products');
  const expectedNames: string[] = [];
  for (const product of allProducts) {
    if (product.name.toLowerCase().includes(searchWord)) {
      expectedNames.push(product.name);
    }
  }
  // Actual: every search result, all pages
  const results = await getAllPages(request, `/products/search?q=${searchWord}`);
  const resultNames: string[] = [];
  for (const product of results) {
    resultNames.push(product.name);
  }

  // Check: search returns exactly the expected products, none missing and none extra
  expect(expectedNames.length).toBeGreaterThan(0);
  expect(resultNames.sort()).toEqual(expectedNames.sort());
});
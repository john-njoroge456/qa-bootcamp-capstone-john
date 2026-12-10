import { test, expect } from '@playwright/test';
import { Homepage } from '../pages/home-page';

const API = process.env.TOOLSHOP_API_URL ?? 'https://api.practicesoftwaretesting.com';

test('S1: ticking only the Pliers subcategory shows only products in that subcategory',
     async ({ page, request }) => {
  // Expected: every product whose category is Pliers, from the full product list (assumption 4)
  const expectedNames: string[] = [];
  let pageNumber = 1;
  let lastPage = 1;

  while (pageNumber <= lastPage) {
    const response = await request.get(`${API}/products?page=${pageNumber}`);
    expect(response.status()).toBe(200);
    const body = await response.json();

    for (const product of body.data) {
      if (product.category.name === 'Pliers') {
        expectedNames.push(product.name);
      }
    }

    lastPage = body.last_page;
    pageNumber = pageNumber + 1;
  }
    // Actual: the product names shown after ticking only Pliers
  const home = new Homepage(page);
  await home.goto();
  await home.filterByCategory('Pliers');
  const shownNames = await home.productNames.allInnerTexts();

    // Check: the page shows exactly the Pliers products, none extra and none missing
  expect(expectedNames.length).toBeGreaterThan(0);
  expect(shownNames.sort()).toEqual(expectedNames.sort());
});

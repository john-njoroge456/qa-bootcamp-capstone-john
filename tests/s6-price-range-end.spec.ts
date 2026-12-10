    import { test, expect } from '@playwright/test';
    import { getAllPages } from '../helpers/api';

    test('S6: price range includes a product priced exactly at the top end', async ({ request }) => {
        const productName = 'Combination Pliers';

        // Find the product's price in the full product list, so the range ends exactly at it
        const allProducts = await getAllPages(request, '/products');
        let topEnd = 0;
        for (const product of allProducts) {
            if (product.name === productName) {
                topEnd = product.price;
            }
        }
        
        expect(topEnd).toBeGreaterThan(0);

        // Actual: every product in the range 1 to the product's exact price, all pages
        const inRange = await getAllPages(request, `/products?between=price,1,${topEnd}`);
        const inRangeNames: string[] = [];
        for (const product of inRange) {
            inRangeNames.push(product.name);
        }

        // Check: the product priced exactly at the top end is included (product owner's answers: both ends included)
        expect(inRangeNames).toContain(productName);

    });
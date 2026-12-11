# Defects

## Defect: Search for "hammer" leaves out Sledgehammer

- **Where:** product search on the home page; API endpoint `GET /products/search?q=hammer`
- **Environment:** Chrome on desktop, 10 Dec 2026, https://practicesoftwaretesting.com and https://api.practicesoftwaretesting.com
- **Steps to repeat:**
  1. Open https://practicesoftwaretesting.com
  2. Type `hammer` in the Search box and click Search
  3. Look through the results for Sledgehammer
  4. Repeat through the API: `GET https://api.practicesoftwaretesting.com/products/search?q=hammer`
- **Expected:** every product whose name contains "hammer" appears, including Sledgehammer (source: product owner's answers: search matches anywhere in the name, and capital letters don't matter)
- **Actual:** the site shows "6 products found for 'hammer'" and Sledgehammer is not among them. The API search response has `total: 6` and no Sledgehammer, although Sledgehammer is in the full product list from `GET /products`
- **Evidence:**
  - Screenshot: [Site search for hammer results](evidence/s2-site-search-hammer.png)
  - Test failure output (expected 7 products with "hammer" in the name, received 6; Sledgehammer missing): [S3 failure output](evidence/s3-search-test-failing-sledgehammer-missing.png)
  - Automated test: `tests/s3-search-full-list.spec.ts`. It compares the search results with every product in the full list whose name contains "hammer". It fails with Sledgehammer missing, and is marked `test.fail()` as a known defect
  - CI run: https://github.com/john-njoroge456/qa-bootcamp-capstone-john/actions/runs/48732997485
- **Severity:** high. A shopper searching for a hammer is not shown a hammer the shop sells, and nothing tells them it's missing, so they may think it isn't sold
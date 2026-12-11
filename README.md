# Toolshop release 2.4: product search, filter and sort tests

Playwright tests (UI and API) for the search, filter and sort feature of the Toolshop practice site, https://practicesoftwaretesting.com, standing in for release 2.4.

## How to run the tests

You need Node.js (current LTS) and Git.

```bash
npm ci
npx playwright install chromium
npm test
```

The tests use the public site and API by default. To point them somewhere else, copy `.env.example` to `.env` and change `TOOLSHOP_URL` or `TOOLSHOP_API_URL`.

## What the suite covers

| Scenario | What it checks | Type |
| --- | --- | --- |
| S1 | Ticking only Pliers shows exactly the products in the Pliers category | UI |
| S3 | Searching "hammer" returns every product whose name contains "hammer" | API |
| S6 | A price range that ends exactly at a product's price includes that product | API |
| S11 | A search with no match shows a "no products" message, not a blank page | UI |
| S12 | Sorting by price, low to high, stays in order across all pages | API |

S2 and S16 were tested by hand. Results and evidence are in [docs/test-plan.md](docs/test-plan.md). No tests are unfinished.

## What it doesn't cover

- The other scenarios in the test plan (S4, S5, S7 to S10, S13 to S15, S17, S18), which were not run
- Speed (excluded in the test plan), mobile and accessibility (not decided for this release), and browsers other than Chrome

## Known defects (expected failures)

| Test | Defect | Marked |
| --- | --- | --- |
| S3 | Searching "hammer" leaves out Sledgehammer | `test.fail()`; details in [docs/defects.md](docs/defects.md) |

S3 shows as an expected failure, so the run still passes. If the defect is fixed, S3 will report it, and the `test.fail()` mark should be removed.

## Project files

- `tests/`: the tests, named by scenario ID
- `pages/home-page.ts`: page object for the shop's home page
- `helpers/api.ts`: helper that collects every page of an API list
- `docs/`: test plan, defects, AI log and evidence
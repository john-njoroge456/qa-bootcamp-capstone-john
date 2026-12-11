# Release recommendation: Toolshop release 2.4, product search, filter and sort

**Recommendation: Hold.** One of my release criteria has failed: search leaves out a product whose name contains the search word. This means that shoppers can search for something the shop sells and not see it, and nothing tells them it's missing.

Tested on 10 Dec 2026 against the live Toolshop site and API, standing in for release 2.4. Latest green CI run: https://github.com/john-njoroge456/qa-bootcamp-capstone-john/actions/runs/48732997485

## Release criteria check

| Hold if this fails | Scenarios | Result | Met? |
| --- | --- | --- | --- |
| The Pliers subcategory shows products from another category, or leaves one out | S1 | Pass | Met |
| A search leaves out a product whose name contains the search word | S2, S3 | Both fail | **Not met** |
| The price range shows or leaves out products wrongly near its ends | S4, S5, S6 | S6 pass; S4, S5 not run | Partly tested |
| Sorting puts products in the wrong order | S12, S13 | S12 pass; S13 not run | Partly tested |
| Selecting two categories leaves out products from either one | S14 | Not run | No evidence |
| A result is missing its name, price, image or stock status | S15 | Not run | No evidence |

A Hold criterion has failed, so the plan's own rule gives Hold. "Ship" would need every scenario to pass.

## What I tested

I chose the areas where a wrong result would mislead a shopper without them noticing: search accuracy, category filter accuracy, price range ends and sort order. These were the top risks in my [test plan](test-plan.md).

- Automated: S1 and S11 (UI), S3, S6 and S12 (API)
- By hand: S2 and S16 (UI)

Each scenario's result and evidence is in the results table in the [test plan](test-plan.md).

## What I found

- **Defect: search for "hammer" leaves out Sledgehammer.** Searching "hammer" returns 6 products; Sledgehammer, whose name contains "hammer", is not among them. This goes against the product owner's answer that search matches anywhere in the name.
  - API: S3 compares the search results with the full product list and fails ([test](../tests/s3-search-full-list.spec.ts); [failure output](evidence/s3-search-test-failing-sledgehammer-missing.png); marked `test.fail()` as a known defect)
  - Site: S2, run by hand, shows the same 6 products ([screenshot](evidence/s2-site-search-hammer.png))
  - Defect report: [defects.md](defects.md)
- **Working as expected:**
  - S1: ticking only Pliers shows exactly the products in the Pliers category ([test](../tests/s1-pliers-subcategory.spec.ts))
  - S6: a price range ending exactly at a product's price includes it ([test](../tests/s6-price-range-end.spec.ts))
  - S12: sorting by price, low to high, stays in order across all pages ([test](../tests/s12-sort-price-low-high.spec.ts))
  - S11: a search with no match shows a clear message, not a blank page ([test](../tests/s11-search-no-results.spec.ts))
  - S16: "saw", "Saw" and "SAW" show the same products (run by hand; screenshots in the [test plan](test-plan.md))
- **Open question for the product owner:** Bolt Cutters is recorded in the Pliers category, so it appears when Pliers is ticked (S1 result in the [test plan](test-plan.md)). Is that intended? The filter follows the data correctly, so this is not a defect.

## What I didn't test

- **Hold criteria with no evidence:** S14 (two categories show products from both) and S15 (each result shows name, price, image and stock). If either fails, it is a second reason to hold.
- **Hold criteria only partly tested:** the price range was checked at the top end through the API only (S6); the UI slider (S4, S5) and the bottom end (S18) were not run. Sorting was checked by price only (S12), not by name (S13).
- **Ship-with-known-risks items not run:** S7 (X button resets filters), S8 (unclear names and images), S9 and S10 (short searches).
- **Out of scope:** speed (excluded in the test plan), mobile and accessibility (not decided for this release), and browsers other than Chrome.

## Biggest risk that remains

Search silently leaving out products. Shoppers who search for something the shop sells may leave thinking it isn't sold, and nothing on the page tells them a result is missing.

## What would change my mind

- Sledgehammer appears when searching "hammer", and S3 and S2 then pass.
- S14 and S15 are run and pass, so every Hold criterion has evidence.

If both happen, and the untested ship-with-known-risks items (S7 to S10) are run or accepted by the product owner, I would recommend **ship with known risks**.
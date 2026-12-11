## Test plan review (Day 18, 16:20)

**Prompt (as typed):** 

I am a QA tester. Below is my test plan for a product search, filter and sort feature on a practice online tool shop. I tested the live website and its API; I have no source code.

The product owner's brief:
- Shoppers can search for a product by name.
- Shoppers can narrow the results by category and by price range.
- Shoppers can sort the results by name and by price.
- Results should be accurate, quick and easy to understand.

Review my test plan for gaps. For each gap you find, give:
- which section it is in
- what is missing
- why it matters

Use a table. Do not rewrite my plan.

<details>
<summary>The test plan I pasted with the prompt (as it was on Day 18; click to open)</summary>

# Test plan: Toolshop release 2.4, product search, filter and sort

## 1. Scope

I will test risks 1–9: category filter accuracy, price range ends, the cancel(X) button reset, results with unclear names and images, short searches, sort order, two categories together, and results showing name, price, image and stock.

## 2. Exclusions

| Excluded | Reason |
| --- | --- |
| Risk 10: after filtering by price range without choosing a sort, the results are not sorted by name or by price | Low impact, since the shopper can pick a sort, and the expected order is unknown until the product owner answers my question on the default order |
| Risk 11: results take too long to appear | The brief did not specify a time limit, and speed on a shared live site varies with different users  |

## 3. Assumptions
| # | **Unclear point** | **Assumption** |
| --- | --- | --- |
| 1 | Does search give the same results whatever case the shopper types, e.g. "saw", "Saw" or "SAW"? | Yes. "saw", "Saw" and "SAW" all return the same products |
| 2 | Is there a minimum number of characters before a search runs, e.g. "PL" returned nothing? | A search of any length runs. If there is a minimum, a message tells the shopper how many characters to type |
| 3 | When a shopper ticks two categories, e.g. Hammer and Hand Saw, which products should appear? | All Hammer products and all Hand Saw products are listed together |
| 4 | When a shopper ticks only the Pliers subcategory, can products that aren't pliers appear, e.g. Bolt Cutters? | No. Only products in the Pliers subcategory appear |
| 5 | For a price range of 100–200, is a product priced exactly 100 or 200 shown? | Yes. Products priced at the boundary on either ends are shown |
| 6 | When no sort is chosen, what order should the results be in? | Any order is acceptable until the shopper chooses a sort |
| 7 | When a shopper clicks the X beside the search box, should the category and price filters change? | No. X clears only the search text; the category and price range stay as they were |
| 8 | What does accurate mean for the results? | Every product shown matches the search and filters, and no matching product is left out |
| 9 | How long can results take before they count as slow? | Results appear within 3 seconds of searching or changing a filter |
| 10 | What must each result show to be easy to understand? | Each result shows the product's name, price, image and stock status |
| 11 | Several products have names made of letters and numbers, e.g. "TDO 3def2e96", and all show the same pliers image. Is that how products should appear to shoppers? | Every product in the results has a name that tells the shopper what it is, and its own image |
| 12 | Should a search for "hammer" show products with "hammer" inside a longer name, e.g. Sledgehammer? | Yes. Every product whose name contains the search word appears |

## 4. Risks

| **Rank** | **Risk** | **Likelihood** | **Impact** | **Why** | **A test idea** |
| --- | --- | --- | --- | --- | --- |
| 1 | Category filter shows products from another category | High | High | Shopper sees wrong products and loses trust in the filter | Tick only Pliers; check every result is pliers |
| 2 | A search leaves out a product whose name contains the search word, e.g. "hammer" does not show Sledgehammer | High | High | Shopper thinks the product isn't sold, without knowing | Search "hammer"; compare with every product whose name contains "hammer" in GET /products; check none is missing |
| 3 | Price range shows or leaves out products wrongly near the ends (the slider on Toolshop uses whole numbers; prices include decimal points) | Medium | High | Shopper misses products they asked for, or sees ones they didn't, without knowing | Set the range 1–14; check Combination Pliers ($14.15) is left out, then set 1–15 and check it appears |
| 4 | Clicking the X button beside the search box also resets the price range and removes the category filters, without warning | High | Medium | Shopper's filters vanish; they may not notice | Tick a category, set a price range and search; click the yellow X; check whether the category and price range stay |
| 5 | Results show products with names like "TDO 3def2e96" and an image that doesn't match | High | Medium | Shopper can't tell what the product is, so won't buy it, and trusts the results less | Search or browse; check every result has a readable name and a matching image |
| 6 | A search with fewer than 3 characters, e.g. "PL", returns nothing and gives the shopper no message | Medium | Medium | Shopper thinks a product isn't sold | Search "PL"; check whether pliers appear, or a message explains why not |
| 7 | Sorting puts products in the wrong order | Low | High | Shopper can't find the cheapest or the item they want | Sort price low–high; check each price is not lower than the one before |
| 8 | Selecting two categories silently drops items from one category | Low | High | Shopper misses products, without knowing | Tick Hammer and Hand Saw; check the count equals both counts added |
| 9 | Results don't show what a shopper needs, e.g. price, image or stock | Low | High | Shopper won't buy a product with no price or image, so the sale is lost | Check every result shows a name, price, image and stock status |
| 10 | After filtering by price range without choosing a sort, the results are not sorted by name or by price | High | Low | Harder to compare products, but the shopper can pick a sort to fix it | Filter 100–200 with no sort chosen; check whether the results follow any order |
| 11 | Results take too long to appear | Low | Medium | Shopper gives up and leaves | Time a search to see how long it takes to return results |

## 5. Scenarios

## 5. Scenarios

| ID | Scenario | Steps | Expected result | Source | UI or API | Automate? |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | Ticking only the Pliers subcategory shows only products that are pliers(Positive) | Open the shop; tick only Pliers under Hand Tools | Every product shown is pliers | Assumption 4 | UI | Yes |
| S2 | Search finds a product with the search word inside a longer name(Positive) | Search "hammer" | Sledgehammer is in the results | Assumption 12 | UI | No |
| S3 | Search shows every product whose name contains the search word(Positve) | Call `GET /products` (all pages) and list every name containing "hammer"; call `GET /products/search?q=hammer` | Every name from the full list is in the search results | Assumption 12 | API | Yes |
| S4 | Price range includes a product just inside the top end (boundary) | Set the price range 1–15 | Combination Pliers ($14.15) is shown | Brief: products within the selected range | UI | Yes |
| S5 | Price range leaves out a product just above the top end (boundary) | Set the price range 1–14 | Combination Pliers ($14.15) is not shown | Brief: products within the selected range | UI | No |
| S6 | Price range includes a product priced exactly at the end | Call `GET /products?between=price,1,14.15` | Combination Pliers ($14.15) is in the results | Assumption 5 | API | Yes |
| S7 | Clicking X keeps the category and price filters (positive) | Tick Hammer; set the price range 1–30; search "hammer"; click the cancel (X)  | Hammer stays ticked and the price range stays 1–30 | Assumption 7 | UI | No |
| S8 | Every product has a readable name and its own image (positive) | Open the shop with no search or filter; look through every page | Every product name tells the shopper what it is, and each product has its own image | Assumption 11 | UI | No |
| S9 | Search with 2 characters (boundary) | Search "PL" | Pliers appear, or a message tells the shopper the minimum length | Assumption 2 | UI | No |
| S10 | Search with 3 characters (boundary) | Search "PLI" | Every product with "pli" in its name appears, e.g. Pliers | Brief: shoppers search by name | UI | No |
| S11 | Search for a product that isn't sold (negative) | Search "biscuits" | No products are shown, and a message says none were found | Brief: results are easy to understand | UI | Yes |
| S12 | Sort by price, low to high (positive) | Call `GET /products?sort=price,asc` | Each price is the same as or higher than the one before | Brief: shoppers sort by price | API | Yes |
| S13 | Sort by name, A to Z (positive) | Choose Name (A–Z) in the Sort box | Each name comes after the one before, alphabetically | Brief: shoppers sort by name | UI | No |
| S14 | Two categories show products from both (positive) | Tick Hammer and Hand Saw | Every Hammer product and every Hand Saw product is shown | Assumption 3 | UI | No |
| S15 | Each result shows what a shopper needs (positive) | Search "pliers" | Each result shows a name, price, image and stock status | Assumption 10 | UI | Yes |


## 6. Test data and environment

**Data I need:**

- Search words: "hammer", "PL", "PLI", "biscuits", "pliers"
- Categories: Pliers, Hammer and Hand Saw (under Hand Tools)
- Price ranges: 1–14, 1–15 and 1–30 in the UI; `between=price,1,14.15` in the API
- One product near a range end: Combination Pliers ($14.15)
- The full product list from `GET /products`, to compare against search results

**Where I will test:**

- UI: the live Toolshop site, https://practicesoftwaretesting.com, standing in for release 2.4, in Chrome on desktop
- API: https://api.practicesoftwaretesting.com

## 7. Release criteria

**Hold** if any of these fail:

- The Pliers subcategory shows products that aren't pliers (S1)
- A search leaves out a product whose name contains the search word, e.g. Sledgehammer (S2, S3)
- The price range shows or leaves out products wrongly near its ends (S4, S5, S6)
- Sorting puts products in the wrong order (S12, S13)
- Selecting two categories leaves out products from either one (S14)
- A result is missing its name, price, image or stock status (S15)

**Ship with known risks** if only these fail, and the product owner accepts them:

- Clicking the X also resets the filters (S7)
- Products with unclear names or images appear (S8)
- Short searches return nothing with no message (S9, S10)
- A search with no match shows no message (S11)

**Ship** if every scenario passes.

I tested the live site, not release 2.4 itself, so these results apply only if the release works the same way.

</details>

**Why I asked that way:**

 I gave the brief and my plan, asked for gaps in a table, and gave no hints, so the review was the AI's own.

**What I added from its review:** 

S16 (letter case), S17 (search, filters and sort together), S18 (lower price boundary); S3 now also checks for extra products; S14 also checks for duplicates; test data now says all pages are collected.

**What I left out, and why:** 

a speed test (excluded on purpose), other browsers and mobile (not in the brief), and checking that prices are correct (no source for the correct values).

**One thing it raised that I hadn't thought of:** 

checking that search results contain no extra products, not only that none are missing.

**One thing it got wrong:** 

it said my release criteria conflict. They don't: "ship" is when everything passes, "ship with known risks" is when only the listed scenarios fail.

## getAllPages helper (Day 19)

**What I used AI for:** planning a reusable helper, getAllPages in helpers/api.ts, that collects every item from a paged API list up to last_page, so S1, S3, S6 and S12 don't each repeat the page loop.

**What I did myself:** typed the code, checked that it keeps products in page order (S12 needs this to check order across pages), and replaced the page loop in S1 with it.

**How I checked it:** S1 still passed after switching to the helper, and S3 ran with it and found Sledgehammer missing.

## Hand-run evidence in the test plan (Day 19)

**What I used AI for:** how to record my hand-run results (S2 and S16) in docs/test-plan.md, and how to store the screenshots in the repo (docs/evidence) so they open as links from the results table on GitHub.

**What I did myself:** ran S2 and S16 by hand on the site, took the screenshots, created the docs/evidence folder, renamed the screenshots, and wrote the result rows.

**How I checked it:** opened docs/test-plan.md on GitHub and clicked each evidence link to confirm the screenshots open.

## Finish and tidy, release recommendation and handover prep (Day 20)

**What I used AI for:** checking my test plan against what I built (marking automated, by-hand and skipped scenarios), re-rating risk 1 after S1 passed, a first draft of the README and the release recommendation, adding the S3 failure output as evidence, and planning my handover.

**What I did myself:** chose the recommendation (Hold) from my own release criteria, decided the reasons and wording, edited the drafts, and checked every claim links to evidence.

**How I checked it:** compared each release criterion with my test results, and opened the README, test plan, recommendation and defect report in VS Code's preview to check the layout and links.
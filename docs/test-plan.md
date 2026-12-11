# Test plan: Toolshop release 2.4, product search, filter and sort

## 1. Scope

I will test risks 1–9: category filter accuracy, price range ends, the cancel(X) button reset, results with unclear names and images, short searches, sort order, two categories together, and results showing name, price, image and stock.

## 2. Exclusions

| Excluded | Reason |
| --- | --- |
| Risk 10: after setting by price range without choosing a sort, the results are not sorted by name or by price | Low impact, since the shopper can pick a sort, and the expected order is unknown until the product owner answers my question on the default order |
| Risk 11: results take too long to appear | The product owner gave a target of about 2 seconds under normal conditions, but speed on a shared live site varies with other users, so a timing check would not be reliable  |

## 3. Assumptions
| # | **Unclear point** | **Assumption** |
| --- | --- | --- |
| 1 | Does search give the same results whatever case the shopper types, e.g. "saw", "Saw" or "SAW"? | Settled by the product owner: capital letters don't matter. "saw", "Saw" and "SAW" all return the same products |
| 2 | Is there a minimum number of characters before a search runs, e.g. "PL" returned nothing? | A search of any length runs. If there is a minimum, a message tells the shopper how many characters to type |
| 3 | When a shopper ticks two categories, e.g. Hammer and Hand Saw, which products should appear? | All Hammer products and all Hand Saw products are listed together |
| 4 | When a shopper ticks only the Pliers subcategory, can products that aren't pliers appear, e.g. Bolt Cutters? | No. Only products in the Pliers subcategory appear |
| 5 | For a price range of 100–200, is a product priced exactly 100 or 200 shown? | Settled by the product owner: both ends are included. Products priced exactly at either end are shown |
| 6 | When no sort is chosen, what order should the results be in? | Any order is acceptable until the shopper chooses a sort |
| 7 | When a shopper clicks the X beside the search box, should the category and price filters change? | No. X clears only the search text; the category and price range stay as they were |
| 8 | What does accurate mean for the results? | Every product shown matches the search and filters, and no matching product is left out |
| 9 | How long can results take before they count as slow? | Settled by the product owner: results appear within about 2 seconds under normal conditions |
| 10 | What must each result show to be easy to understand? | Each result shows the product's name, price, image and stock status |
| 11 | Several products have names made of letters and numbers, e.g. "TDO 3def2e96", and all show the same pliers image. Is that how products should appear to shoppers? | Every product in the results has a name that tells the shopper what it is, and its own image |
| 12 | Should a search for "hammer" show products with "hammer" inside a longer name, e.g. Sledgehammer? | Settled by the product owner: search matches anywhere in the name. Every product whose name contains the search word appears |
| 13 | When two products have the same price, which comes first? | Either order is acceptable. Products with the same price may appear in any order |

## 4. Risks
| **Rank** | **Risk** | **Likelihood** | **Impact** | **Why** | **A test idea** |
| --- | --- | --- | --- | --- | --- |
| 1 | A search leaves out a product whose name contains the search word, e.g. "hammer" does not show Sledgehammer | High | High | Shopper thinks the product isn't sold, without knowing | Search "hammer"; compare with every product whose name contains "hammer" in GET /products; check none is missing |
| 2 | Price range shows or leaves out products wrongly near the ends (the slider on Toolshop uses whole numbers; prices include decimal points) | Medium | High | Shopper misses products they asked for, or sees ones they didn't, without knowing | Set the range 1–14; check Combination Pliers ($14.15) is left out, then set 1–15 and check it appears |
| 3 | Clicking the X button beside the search box also resets the price range and removes the category filters, without warning | High | Medium | Shopper's filters vanish; they may not notice | Tick a category, set a price range and search; click the cancel(X); check whether the category and price range stay |
| 4 | Results show products with names like "TDO 3def2e96" and an image that doesn't match | High | Medium | Shopper can't tell what the product is, so won't buy it, and trusts the results less | Search or browse; check every result has a readable name and a matching image |
| 5 | A search with fewer than 3 characters, e.g. "PL", returns nothing and gives the shopper no message | Medium | Medium | Shopper thinks a product isn't sold | Search "PL"; check whether pliers appear, or a message explains why not |
| 6 | Selecting two categories silently drops items from one category | Low | High | Shopper misses products, without knowing | Tick Hammer and Hand Saw; check the count equals both counts added |
| 7 | Category filter shows products from another category | Low | High | Shopper sees wrong products and loses trust in the filter | Tick only Pliers; check every result is in the Pliers category and none is missing |
| 8 | Sorting puts products in the wrong order | Low | High | Shopper can't find the cheapest or the item they want | Sort price low–high; check each price is not lower than the one before |
| 9 | Results don't show what a shopper needs, e.g. price, image or stock | Low | High | Shopper won't buy a product with no price or image, so the sale is lost | Check every result shows a name, price, image and stock status |
| 10 | After setting by price range without choosing a sort, the results are not sorted by name or by price | High | Low | Harder to compare products, but the shopper can pick a sort to fix it | set the price range 100–200 with no sort chosen; check whether the results follow any order |
| 11 | Results take too long to appear | Low | Medium | Shopper gives up and leaves | Time a search to see how long it takes to return results |

Re-rated on 10 Dec: the category filter risk (now rank 7) dropped from High to Low likelihood after S1 passed. The filter showed exactly the products recorded in the Pliers category. Bolt Cutters is recorded in Pliers, which is a question for the product owner, not a filter failure.


## 5. Scenarios

| ID | Scenario | Steps | Expected result | Source | UI or API | Automate? |
| --- | --- | --- | --- | --- | --- | --- |
| S1 | Ticking only the Pliers subcategory shows only products in that subcategory (Positive) | Open the shop; tick only Pliers under Hand Tools | Every product shown is in the Pliers subcategory, and none is left out | Assumption 4 | UI | Yes |
| S2 | Search finds a product with the search word inside a longer name(Positive) | Search "hammer" | Sledgehammer is in the results | Product owner's answers: search matches anywhere in the name | UI | No |
| S3 | Search shows every product whose name contains the search word(Positive) | Call `GET /products` (all pages) and list every name containing "hammer"; call `GET /products/search?q=hammer` (all pages) | Every name from the full list is in the search results | Product owner's answers: search matches anywhere in the name | API | Yes |
| S4 | Price range includes a product just inside the top end (boundary) | Set the price range 1–15 | Combination Pliers ($14.15) is shown | Brief: products within the selected range | UI | No |
| S5 | Price range leaves out a product just above the top end (boundary) | Set the price range 1–14 | Combination Pliers ($14.15) is not shown | Brief: products within the selected range | UI | No |
| S6 | Price range includes a product priced exactly at the end | Call `GET /products?between=price,1,14.15` | Combination Pliers ($14.15) is in the results | Product owner's answers: both ends are included | API | Yes |
| S7 | Clicking X keeps the category and price filters (positive) | Tick Hammer; set the price range 1–30; search "hammer"; click the cancel (X)  | Hammer stays ticked and the price range stays 1–30 | Assumption 7 | UI | No |
| S8 | Every product has a readable name and its own image (positive) | Open the shop with no search or filter; look through every page | Every product name tells the shopper what it is, and each product has its own image | Assumption 11 | UI | No |
| S9 | Search with 2 characters (boundary) | Search "PL" | Pliers appear, or a message tells the shopper the minimum length | Assumption 2 | UI | No |
| S10 | Search with 3 characters (boundary) | Search "PLI" | Every product with "pli" in its name appears, e.g. Pliers | Brief: shoppers search by name | UI | No |
| S11 | Search for a product that isn't sold (negative) | Search "biscuits" | No products are shown, and a message says none were found | Product owner's answers: no results shows a clear message, never a blank page | UI | Yes |
| S12 | Sort by price, low to high (positive) | Call `GET /products?sort=price,asc` | Each price is the same as or higher than the one before, including from the last product on one page to the first product on the next | Brief: shoppers sort by price | API | Yes |
| S13 | Sort by name, A to Z (positive) | Choose Name (A–Z) in the Sort box | Each name comes after the one before, alphabetically, including from one page to the next | Brief: shoppers sort by name | UI | No |
| S14 | Two categories show products from both (positive) | Tick Hammer and Hand Saw | Every Hammer product and every Hand Saw product is shown and no product appears twice | Assumption 3 | UI | No |
| S15 | Each result shows what a shopper needs (positive) | Search "pliers" | Each result shows a name, price, image and stock status | Assumption 10 | UI | No |
| S16 | Search gives the same results whatever the letter case (positive) | Search "saw", then "Saw", then "SAW" | All three searches show the same products | Product owner's answers: capital letters don't matter | UI | No |
| S17 | Search, category, price range and sort work together (positive) | Search "hammer"; tick Hammer; set the price range 1–30; choose Name (A–Z) | Every product has "hammer" in its name, is in the Hammer subcategory, costs $1–$30, and is listed A to Z | Product owner's answers: all filters apply together | UI | No |
| S18 | Price range leaves out a product just below the bottom end (boundary) | Set the price range 10–15 | Slip Joint Pliers ($9.17) is not shown; Pliers ($12.01) is shown | Brief: products within the selected range | UI | No |


### Results 

| ID | How run | Result | What I saw | Evidence |
| --- | --- | --- | --- | --- |
| S1 | Automated (UI) | Pass | Ticking Pliers shows the 5 products whose category is Pliers, including Bolt Cutters | tests/s1-pliers-subcategory.spec.ts |
| S2 | By hand (UI) | Fail | Searching "hammer" shows 6 products; Sledgehammer is not among them | [Screenshot: Site search for hammer results](evidence/s2-site-search-hammer.png) |
| S3 | Automated (API) | Fail (known defect) | Search for "hammer" returns 6 products; Sledgehammer is missing | tests/s3-search-full-list.spec.ts |
| S6 | Automated (API) | Pass | Range 1 to Combination Pliers' exact price includes it | tests/s6-price-range-end.spec.ts |
| S11 | Automated (UI) | Pass | "biscuits" shows no products and the message "There are no products found." | tests/s11-search-no-results.spec.ts |
| S12 | Automated (API) | Pass | Prices go up across every page | tests/s12-sort-price-low-high.spec.ts |
| S16 | By hand (UI) | Pass | "saw", "Saw" and "SAW" each show the same 2 products: Wood Saw and Circular Saw | [saw](evidence/s16-search-saw-lowercase.png), [Saw](evidence/s16-search-saw-capitalised.png), [SAW](evidence/s16-search-saw-uppercase.png) |
| S4 | Skipped | Not run | Slider is hard to set to an exact value; S6 checks the same boundary through the API | — |
| S5 | Skipped | Not run | Not reached in the time available | — |
| S7 | Skipped | Not run | Not reached in the time available | — |
| S8 | Skipped | Not run | Not reached in the time available | — |
| S9 | Skipped | Not run | Not reached in the time available | — |
| S10 | Skipped | Not run | Not reached in the time available | — |
| S13 | Skipped | Not run | Not reached in the time available | — |
| S14 | Skipped | Not run | Not reached in the time available | — |
| S15 | Skipped | Not run | Rests on an assumption and its risk is low; left out of automation | — |
| S17 | Skipped | Not run | Not reached in the time available | — |
| S18 | Skipped | Not run | Not reached in the time available | — |

## 6. Test data and environment

**Data I need:**

- Search words: "hammer", "PL", "PLI", "biscuits", "pliers"
- Categories: Pliers, Hammer and Hand Saw (under Hand Tools)
- Price ranges: 1–14, 1–15 and 1–30 in the UI; `between=price,1,14.15` in the API
- One product near a range end: Combination Pliers ($14.15)
-The full product list from GET /products, collected from every page up to last_page, to compare against search results

**Where I will test:**

- UI: the live Toolshop site, https://practicesoftwaretesting.com, standing in for release 2.4, in Chrome on desktop
- API: https://api.practicesoftwaretesting.com

## 7. Release criteria

**Hold** if any of these fail:

- The Pliers subcategory shows products from another category, or leaves one out (S1)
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
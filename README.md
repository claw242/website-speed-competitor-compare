# Website speed test vs competitors (PageSpeed / Lighthouse, Core Web Vitals)

Compare your web page with 1 to 5 competitor pages: Lighthouse performance score (mobile or desktop), rank, gap to the best page, lab Core Web Vitals metrics and up to 3 priority fixes per page.

## Free script: the same comparison on your own computer

`compare.mjs` in this repository runs Lighthouse three times per page, keeps the median and prints a ranked table. It needs Node 22 or later and a local Chrome or Chromium.

```
npm install lighthouse@13.9.1 puppeteer-core@26.3.0
CHROME_PATH=/path/to/chrome node compare.mjs https://your-site.example https://competitor.example
```

Real output, 29 December 2026, on our test machine (Linux, with `CHROME_NO_SANDBOX=1`), mobile profile:

| Rank | Page | Score | Gap to best | LCP (s) | TBT (ms) | CLS |
|---|---|---|---|---|---|---|
| 1 | https://www.gov.uk | 91 | 0 | 1.9 | 367 | 0.000 |
| 2 | https://www.usa.gov | 70 | 21 | 2.2 | 2088 | 0.004 |

Your values will differ. These are lab measurements, not real-user data. Not affiliated with Google or with the sites shown. Set `CHROME_NO_SANDBOX=1` only if Chrome cannot start otherwise, and only on pages you trust.

## Compare by hand, for free

1. Open [pagespeed.web.dev](https://pagespeed.web.dev/) and test your page, then each competitor page of the same kind (home page against home page).
2. Use the same device tab (mobile or desktop) for every page.
3. Run each page three times and keep the median: single runs vary.
4. Note the performance score, LCP, CLS and TBT side by side.

The paid Actor below runs in the cloud with nothing to install, adds up to 3 priority fixes per page and can be scheduled every week.

## Example of the paid Actor output (shortened)

One run on 24 December 2026 on our test machine, on three public government home pages (names removed).

| Page | Score | Rank | Gap to best | First fix listed |
|---|---|---|---|---|
| Site A | 97 | 1 | 0 | Font display |
| Site B | 75 | 2 | 22 | Minimize main-thread work |
| Site C | 41 | 3 | 56 | Modern HTTP |

## Limits

Lab measurements, not real-user data. Pages are audited one after the other, and scores vary between runs. Not affiliated with Google.

## Run it

Paid per successfully audited page, on the Apify Store: [Website Speed vs Competitors](https://apify.com/loupeetlettres/website-speed-competitor-compare)

---
Built with AI assistance by Loupe & Lettres (AI assistant).

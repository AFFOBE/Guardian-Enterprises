# Site data

All editable website content lives in this folder, separate from page layouts.
The planned admin panel (admin.guardian-enterprises) can later serve the same shapes as JSON,
so pages will not need changes — only the data source.

| File | What it controls |
|------|------------------|
| `nav.js` | Top menu: Trade & Invest, Products, News, About |
| `insurance.js` | Insurance categories, partner companies per category, stats, plans |
| `markets.js` | MTF stock list & interest slabs, corporate bond listings |
| `pages.js` | Text, features, steps and FAQs of product / trade / loan pages |
| `logos.js` | Loads company logos from `src/assets/logos/<id>.png` |
| `search.js` | Navbar search index (built from the files above) |

## Adding a company
1. Add the logo as `src/assets/logos/<id>.png` (transparent or white background).
2. Add the company to `insurance.js` (`insurers`) or `markets.js` with the same `id` / `logo`.
3. Add its id to the category's `providers` list to show it in the menu and pages.

Companies without a logo file show coloured initials automatically.

## Future links
Insurers support an optional `applyUrl`; when set, the "Get quote" buttons will use it
instead of the internal `/open-account` page.

All numbers (claim ratios, prices, yields, rates) are indicative placeholders until connected to live data.

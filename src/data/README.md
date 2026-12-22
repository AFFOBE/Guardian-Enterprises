# Site data

All editable website content lives in this folder, separate from page layouts.
The planned admin panel (admin.guardian-enterprises) can later serve the same shapes as JSON,
so pages will not need changes — only the data source.

| File | What it controls |
|------|------------------|
| `nav.js` | Top menu: Trade & Invest, Products, News, About |
| `insurance.js` | Insurance categories, partner companies per category, stats, plans |
| `markets.js` | Nifty top 10 (Stocks page), MTF stock list & interest slabs, corporate bond listings |
| `funds.js`, `homeFunds.js` | Mutual fund list, and the funds shown on the home page |
| `ipo.js` | IPO listings and categories |
| `leadSources.js` | What the common form page shows for each section, company, fund or IPO |
| `home.js` | Home page pricing boxes and counters (defaults; admin can change them) |
| `heroStats.js` | Highlight lines under the hero form of hub pages, and their 2–5 line layout |
| `pages.js` | Text, features, steps and bottom banner of product / trade / loan pages |
| `logos.js` | Loads company logos from `src/assets/logos/<id>.png` |
| `search.js` | Navbar search index (built from the files above) |

## Adding a company
1. Add the logo as `src/assets/logos/<id>.png` (transparent or white background).
2. Add the company to `insurance.js` (`insurers`) or `markets.js` with the same `id` / `logo`.
3. Add its id to the category's `providers` list to show it in the menu and pages.

Companies without a logo file show coloured initials automatically.

## Leads (common form page)
Every "Buy", "Invest" and "Apply" button opens `/apply?from=<section>&item=<id>`.
Build links with `leadUrl(from, item)` from `src/services/leads.js`.

Each lead is stored as:
`{ name, mobile, source, sourceLabel, itemId, itemName, page, createdAt }`

Leads are sent to `<API>/leads` (see "Admin panel" below).
**In a production build without `VITE_API_URL`, leads stay in the visitor's own browser and do not reach the team.**

## Connecting live data
- Stock prices: change `loadNiftyTop()` in `src/services/marketData.js`.
- Mutual funds and IPOs: return the same fields as `funds.js` and `ipo.js`.

All numbers (claim ratios, prices, yields, rates) are indicative placeholders until connected to live data.

## Admin panel

The sidebar mirrors the public website so a non-technical user finds things fast:

```
Dashboard · Leads
Pages
  Home Page
  Trade & Invest ▸  Stocks(Live) · US Stocks(Live) · Intraday · F&O · Commodities · Fixed Deposits · SIP
  Products       ▸  Mutual Funds(Live) · IPO · Corporate Bonds · MTF · Insurance · Loans · Pro Insights
  About Page · Gallery · Footer
Blogs & News (soon)
```

Each page opens the right editor:
- **Live (API)** pages — Stocks, US Stocks, Mutual Funds — show a "Live data, nothing to edit" note (only the hero highlight lines are editable). Data will come from the API; no manual list.
- **Manual data** pages — IPO, Fixed Deposits, Corporate Bonds, Insurance — open their add/remove editors.
- **Text** pages — Intraday, F&O, Commodities, SIP, Pro Insights, Loans, MTF — open a text editor (hero heading, bullets, features, banner) plus the hero highlight lines.
- Home, About, Gallery and Footer have their own editors.

The admin panel is part of this same project and repository. It opens on the `admin.` sub-domain:

| | Website | Admin |
|---|---|---|
| Development | http://localhost:5173 | http://admin.localhost:5173 |
| Live | https://your-domain | https://admin.your-domain (add the domain to the same hosting project + a DNS `CNAME` for `admin`) |

`src/Root.jsx` picks the app from the hostname; the admin code (`src/admin/`) is only downloaded on the admin domain.

What the admin can change today:
- **Home page**: pricing heading + 4 boxes, the 4 legacy counters
- **Page highlights**: the value + heading lines under every hero form (2 to 5 per page)
- **About page**: hero text, stats strip, mission/vision/values cards, milestones timeline, and the leadership team (each member can have an uploaded photo, otherwise initials)
- **Insurance partners**: add / remove partners per insurance type, and edit each partner's name, stat and 2–5 bullet points
- **IPO list**: add / edit / remove IPOs (name, category, board, status, dates, price band, lot, issue size, listing price) — shown on `/products/ipo`
- **FD rates**: add / edit / remove banks & NBFCs (type, general + senior rate, tenure, DICGC, tag) — shown on `/trade/fixed-deposits`
- **Corporate bonds**: add / edit / remove bonds (issuer, type, rating, coupon, YTM, maturity, payout, min) — shown on `/products/corporate-bonds`
- **Footer** (was “Site Settings”): phone, working hours, email, head-office address, ARN, footer tagline and social links — one source for the footer and the About contact section
- **Leads**: list, search, filter by section, export CSV

IPO, FD and Corporate Bonds have no free public API, so they are managed here by hand.
Each list is stored under one key (`data.ipos`, `data.fdRates`, `data.bonds`); the website
reads it with `getIpos()` / `getFdBanks()` / `getBonds()` (defaults in `ipo.js`, `fd.js`, `markets.js`).

How it is stored: every editable block calls `useContent(key, default)` (`src/services/content.js`).
Until the admin saves a value, the default from this folder is shown.

- `npm run dev`: a small local API (`dev-api.js`) saves admin changes and leads in `.data/*.json`
  (ignored by Git). The website and admin are different browser origins, so they share data through it.
- Production: set `VITE_API_URL` to the backend with the same routes (`GET/POST /content`, `GET/POST /leads`).

**There is no login yet. Do not put the admin domain online until sign-in is added.**

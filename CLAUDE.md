# CLAUDE.md

## What this is

A pitch/demo site that PitStop Digital is building for Pit-Stop, a motorsport performance-parts business; it may later become their real site (pitstop.co.il). Since 2026-12 the business is **online-only**: no workshop, installation, dyno service or address. Don't add workshop copy back. Static, pre-rendered, multi-page. **Hebrew and right-to-left** (`<html lang="he" dir="rtl">`): all user-facing copy is Hebrew; CSS must work RTL (prefer logical properties like `padding-inline`).

## Saving tokens (read first)

- **Never read these whole:** `src/assets/vehicles.json` (2.3 MB), `src/assets/kw/fit/`, `src/assets/app.js` (~60 KB), `src/assets/data.js`, `package-lock.json`, `dist/`, `src/assets/kw/`. Use `grep -n` to find the spot, then read only those lines (`sed -n 'A,Bp'`).
- Don't re-read files you just edited, and don't open screenshots or images unless the task is visual.
- Keep replies to the owner short: the result, the link, and any question.

## Working with the owner (Avi)

- Talk to him in Hebrew; git commit messages in Hebrew. Code, identifiers and this file stay in English.
- **Copy:** write and rewrite Hebrew site copy freely, no approval step. Natural Israeli Hebrew, direct and expert, a shop talking to car people. Brand/model names in Latin script (APR, KW, Golf R).
- **Product data:** realistic invented demo data is fine (real brands, plausible prices and power figures).
- **Design:** follows the PIT-STOP mock-up: Assistant font, signal-red accent, rounded cards, numbered category tiles, red promo bar. Light "premium" look is default; dark "motorsport" is `<html data-theme="dark">` (toggle saved as `pitstop-theme` in `localStorage`). Always-dark sections carry `.on-dark`. `logo-light.png` is for dark backgrounds, `logo-dark.png` for the light look. Change the tokens at the top of `style.css`, don't hard-code colors. **Corners/borders (owner rule, all current and future designs):** every box, button, field and badge uses the search-bar field look: `border-radius:var(--radius)` (6px), no chamfered/cut corners (`clip-path`), 2px border on buttons and fields.
- **Images:** demo products use SVG drawings in the `ART` map in `app.js` (draw one for any new invented product; shared gradients `gGlow`, `gHalo`, `gMetal`, `gChrome` are in `template.html`). Real manufacturer photos only for imported catalogues (KW, `src/assets/kw/`). No stock or AI images. `hero-loop.mp4` is a placeholder until real car footage arrives.
- **Check both screens:** desktop and mobile (~375px), no horizontal scroll, no clipped Hebrew.
- **Demo labels** (footer note, `noindex` meta in `template.html`) stay until the real Pit-Stop owner signs off. A `robots.txt` wouldn't work on a Pages project site.

## Leads, cart, admin

- **Leads ("לפרטים והזמנה"):** opens `#leadDlg` (leads section of `app.js`). Saves to Firestore `leads` (`Store.addLead`, status `pending`, shown in the admin "פניות" tab, deep link `admin.html#lead=<id>`), then POSTs JSON with `leadId` to `LEAD_ENDPOINT`, an Apps Script web app (`scripts/lead-notify.gs`, setup in `docs/leads-setup.md`) that logs to a Sheet, emails and WhatsApps the admin (Green-API). Admin contact details live in Apps Script properties, never in the repo. Empty `LEAD_ENDPOINT` = form shows success but sends nothing.
- **Cart/checkout/admin:** cart in `localStorage`. `checkout.html` runs a **test payment only**; opening it WhatsApps the admin numbers via `LEAD_ENDPOINT` (`notifyCheckout`, once per cart per tab). Customer details are remembered in `localStorage` (`pitstop-checkout`) and refilled; never store card data there. `admin.html` manages products, categories, orders, leads. Data goes through `src/assets/store.js` to Firebase (project `pitstop-automation`, `firebase-config.js`); `PITSTOP_FIREBASE = null` = browser demo mode. Access is enforced by `firestore.rules` (public read catalogue / create order; only the admin email reads orders or writes); after changing it, publish it in the Firebase Console. Keep the admin's email out of site code. No real payments unless asked.

## Commands

```bash
npm install; npm run dev   # serve dist/ at :3000 with rebuild on src/ change
npm run build              # write dist/ (fails loudly on render errors)
```

No tests or linter. Verify with `npm run build` and the dev server.

## Architecture

- `src/assets/data.js`: catalogue as top-level consts: `CARS` (fit keys), `CATS`, `DYNO`, `P` (products: `id`, `cat`, `brand`, `art`, `price`, `was`, `fit`, `dyno`, `desc`, `features`, `specs`…). The vehicle search uses `assets/vehicles.json`, fetched only when search opens.
- `src/assets/app.js`: views (`Home`, `Products`, `ProductPage`, `About`, `Contact`) return HTML strings; `render()` picks one from `body.dataset.page` (+ `data-cat`/`data-id`). Cart and car in `localStorage` (`pitstop-cart`, `pitstop-car`). Prices are integer shekels via `ils()`; wrap Latin/number runs in Hebrew with `bd()`; `.mono`/`.ltr` for phone numbers and SKUs.
- `src/template.html`: shared shell with `{{TITLE}}`, `{{DESC}}`, `{{BODY_ATTRS}}`, `{{CONTENT}}`.
- `scripts/build.mjs`: pre-renders each page in jsdom by `eval`-ing `data.js + app.js` as one script. So both stay classic scripts (no import/export), and load-time code must tolerate jsdom (no canvas; rAF/matchMedia stubbed). Static page titles live in its `pages` list; `product-<id>.html` and `category-<key>.html` are generated automatically, plus `checkout`, `admin`, `product.html?id=`, `category.html?cat=`.
- The build adds `?v=<hash>` to the JS/CSS links in `template.html`, so a deploy isn't hidden by the 10-minute Pages cache.
- **`dist/` is generated (git-ignored): never edit it.**

## News ("חדשות")

`news.html` (list, `?id=` for one post) and a homepage section show Firestore `news` docs with `status:'published'` (3 cards, "קראו עוד" adds 3). Weekly (Sunday 09:00 Israel) Claude takes the newest article from APR, KW (RSS `blog-de.kwautomotive.net/feed/`) and REMUS (`remus-exhausts.com/en/blog/`), rewrites it in Hebrew, saves the image to `src/assets/news/<id>.jpg` (max 1280px) and appends it to `src/assets/news/inbox.json`. The admin "חדשות" tab shows inbox items not yet in Firestore as drafts; nothing goes live until the owner clicks "פרסום". Owner rule: no source links or credits on the site (`srcUrl` is kept in the inbox only to skip duplicates). goapr.com returns 403 to the cloud: fetch APR from the owner's Mac.

## KW imports

Scripts in `scripts/kw/`; procedure in the `pitstop-kw-import` skill. Price = KW UK excl. VAT x 4.4 x 1.18, rounded up to the next 5 shekels. If the cloud is blocked from the KW host, fetch from the owner's Mac.

- `scrape.py` + `convert.py`: `vehicles.json`. `accessories.py`: suspension accessories (universal products with `variants`).
- **Suspension catalogue** (all of "Suspension technology" except accessories): `suspension_fetch.py <cache.sqlite>` (resumable, ~35 min, 80k light requests; keep the cache outside the repo) then `suspension_build.py <cache.sqlite>`. Hebrew copy and note translation: `suspension_he.py`.
  - One product per KW family in `data.js` (block `<kw-suspension-families>`, each with a `kw` field, `isKw(p)` in `app.js`). Part numbers, prices and attributes per car are in `src/assets/kw/fit/<make>.json`, loaded only for the visitor's make. Never read those files whole.
  - Lowering, axle loads and notes differ per car for the same part number, so always read them through the car, never from the family.
  - A KW cart line keeps its own `v:{sku,label,price}` snapshot.
- **Catalogue/results page** (`Products()`): layout after the KW store: grey overview panel with the category tree (`KW_TREE`) once a car is picked, then tree + filters beside a product grid. Open category is in the URL (`?g=low.coil`).

## Deploy

`.github/workflows/pages.yml` builds and publishes on every push to `main`. Repo https://github.com/PS-Digital-Heb/pitstop-site (must stay **public**: GitHub Free), live at https://ps-digital-heb.github.io/pitstop-site/. Old `avitheret/pitstop-site` is retired.

**Standing rule:** when a task works locally (build passes, page checks out), commit and push to `main` without asking, then confirm the "Deploy site" run passed (`gh api repos/PS-Digital-Heb/pitstop-site/actions/runs?per_page=3`). Never push broken work. If no run starts: `gh api -X POST repos/PS-Digital-Heb/pitstop-site/actions/workflows/pages.yml/dispatches -f ref=main`. Cloud sessions can't open `*.github.io`; use the built-in browser on the owner's Mac.

After a cloud push, update the owner's Mac copy (`~/Claude Projects/PitStop Digital/pitstop-site`) yourself with Remote Control: `git pull --ff-only origin main`, then `npm run build`.

**Owner rule: always deploy to live and local.** The owner tests on `http://localhost:3000` (dev server on the Mac), so a change is done only when both the live site and localhost:3000 serve it (`curl -s localhost:3000/assets/app.js | grep ...`).

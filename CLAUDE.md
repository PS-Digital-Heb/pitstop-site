# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A pitch/demo website that PitStop Digital is building for a client: Pit-Stop, a motorsport performance-parts business. Since 2026-12 it is **online-only**: no workshop, no installation or dyno service, no address. Customers install parts with their own mechanic; performance figures are manufacturer data. Don't add workshop copy back. It is meant to win the client and may later become their real site. It is a static, pre-rendered multi-page site. **The site is Hebrew and right-to-left** (`<html lang="he" dir="rtl">`). All user-facing copy is Hebrew; layout and CSS must work RTL (prefer logical properties such as `padding-inline`, `inset-inline-start`).

## Goals and how to work with the owner

- **Where this is heading:** rebuild pitstop.co.il with a better, modern design; add a real purchase option (see Cart below); and automate as much of the work as possible with Claude.
- **Language:** talk to the owner (Avi) in Hebrew, and write git commit messages in Hebrew. Code, identifiers and this file stay in English.
- **Demo labels** (footer note, noindex) stay until the real Pit-Stop owner signs off.

## Owner's working rules

- **Hebrew copy:** Claude may write and rewrite site copy freely, with no approval step. Write natural Israeli Hebrew in the existing voice: direct and expert, a shop talking to car people. Keep brand and model names in Latin script (APR, KW, Golf R).
- **Product data:** realistic invented demo data (products, prices, specs, compatible cars) is fine. Keep it plausible: real brands, sensible prices and power figures.
- **Design:** the current look (dark "night garage", red/ember glow, Karantina display font, specs set like a dyno sheet) is the starting point, not a lock. Visual improvements are welcome; keep the site consistent and change the tokens in `style.css` rather than hard-coding values.
- **Images:** keep the SVG drawings for now; draw a new SVG in the `ART` map for any new product. No photos, stock or AI images.
- **Check both screens:** verify every visual change on desktop and on mobile (~375px wide), with no horizontal scroll and no clipped Hebrew text.
- **Leads ("לפרטים והזמנה"):** the product-page button opens the `#leadDlg` form (leads section of `app.js`). It first saves the lead to Firestore `leads` (`Store.addLead`, status `pending`; shown as cards in the admin's "פניות" tab, deep link `admin.html#lead=<id>`), then POSTs JSON with `leadId` to `LEAD_ENDPOINT`, a Google Apps Script web app (`scripts/lead-notify.gs`, setup in `docs/leads-setup.md`) that logs to a Sheet, emails the admin and WhatsApps them via Green-API, each with a link to the lead's dashboard card. Admin email/phone/key live in Apps Script properties, never in the repo. Empty `LEAD_ENDPOINT` = the form shows success but sends nothing.
- **Cart, checkout and admin:** the cart lives in `localStorage`. `checkout.html` runs a **test payment only** (published test card numbers, no real charge) and saves the order. `admin.html` is the owner's dashboard for products, categories, orders and leads. Data goes through `src/assets/store.js` to Firebase (project `pitstop-automation`, config in `firebase-config.js`); with `PITSTOP_FIREBASE = null` it runs in demo mode in the browser. Access is enforced by `firestore.rules`: anyone may read the catalogue and create an order, only the admin email may read orders or write. If you change that file, publish it in the Firebase Console. Keep the admin's email out of site code: the admin signs in by typing it. Don't add real payments unless asked.

## Commands

```bash
npm install        # first time
npm run dev        # build + serve dist/ at http://localhost:3000, rebuild & reload on any src/ change
npm run build      # write the finished site to dist/
npm run preview    # build, then serve dist/ statically
```

No tests, linter or formatter are configured. Verify a change by running `npm run build` (it fails loudly on render errors) and checking the page in the dev server.

## Architecture

- **`src/assets/data.js`**: all products and prices live here. It holds the catalogue as plain top-level consts: `CARS` (compatible cars), `CATS` (categories), `DYNO` (dyno curve points) and `P` (products: `id`, `cat`, `brand`, `art`, `price`, `was`, `installPrice`, `fit` car keys, `dyno` key, `desc`, `features`, `specs`…).
- **`src/assets/app.js`**: all rendering and behaviour. View functions (`Home`, `Products`, `ProductPage`, `About`, `Contact`) return HTML strings. `render()` picks a view from `document.body.dataset.page` (plus `data-cat` / `data-id`) and writes it into `#app`. Cart and selected car persist in `localStorage` (`pitstop-cart`, `pitstop-car`).
- **`src/assets/store.js`** and **`firebase-config.js`**: data layer (catalogue, orders, admin login) over Firebase, loaded by `template.html` after `app.js`'s data. Pages `checkout.html`, `admin.html`, and the generic `product.html?id=` / `category.html?cat=` (for items added in the admin) are listed in `build.mjs`.
- **`src/template.html`**: shared shell (head, header, footer, cart drawer). It has placeholders `{{TITLE}}`, `{{DESC}}`, `{{BODY_ATTRS}}` and `{{CONTENT}}`.
- **`scripts/build.mjs`**: pre-renders every page by loading the template in jsdom and `eval`-ing `data.js + app.js` **as one script**, then saving `#app`'s HTML into `dist/<page>.html`. The browser later runs the same code again over that HTML.
  - Because of this, `data.js` and `app.js` must stay classic browser scripts (no `import`/`export`, no bundler); `app.js` relies on `data.js`'s top-level consts being in scope.
  - Code that runs at load must tolerate jsdom: there is no canvas, and `requestAnimationFrame`/`matchMedia` are stubbed.
  - Static page titles and meta descriptions (Hebrew) are hard-coded in the `pages` list in `build.mjs`. Every product gets `product-<id>.html` and every `CATS` key gets `category-<key>.html` automatically.
- **`dist/` is generated: never edit it.** Every build deletes and regenerates it (it is also git-ignored).

## Content notes

- Product images are still placeholder drawings: inline SVG illustrations in the `ART` map in `app.js`, chosen by each product's `art` key (`art()` adds the `v-glow` / `v-detail` variants). They use the shared gradients defined in `template.html` (`gGlow`, `gHalo`, `gMetal`, `gChrome`).
- Prices are integer shekels, formatted by `ils()`. Use `bd()` to wrap Latin/number runs inside Hebrew text in `<bdi>` so they don't flip in RTL. For inline LTR content (phone numbers, SKUs), use the `.mono` and `.ltr` classes.
- Design tokens (colors, fonts) are CSS custom properties at the top of `src/assets/style.css`.
- Search engines are blocked on purpose: `src/template.html` has `<meta name="robots" content="noindex, nofollow, noarchive">` on every page. Don't remove it unless the owner asks (e.g. when launching on the real domain). A `robots.txt` would not work here: on a GitHub Pages project site it would sit at `/pitstop-site/robots.txt`, and crawlers only read the root one.
- The footer marks the site as a demo: products, prices and performance figures are illustrative only.

## Deploy

GitHub Pages via `.github/workflows/pages.yml`: every push to `main` runs `npm ci && npm run build` and publishes `dist/`. Repo: https://github.com/PS-Digital-Heb/pitstop-site (org repo, push as `avi-pitstop`), live at https://ps-digital-heb.github.io/pitstop-site/. The repo must stay **public**: the org is on GitHub Free, which doesn't serve Pages from private repos (making it private stops deploys). The old repo `avitheret/pitstop-site` is retired; don't push there.

**Standing rule from the owner:** when a task is finished and works locally (`npm run build` passes and the page checks out in the dev server), commit and push to `main` without asking, which deploys it. Then confirm the "Deploy site" run passed (`gh run watch`). Don't push half-finished or broken work.

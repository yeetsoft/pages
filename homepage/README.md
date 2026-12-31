# Homepage

The YeetSoft front door: one page that features the products (Hatch, Aviary, Larkabout), introduces the free web apps, lists every one of them in six groups and takes ideas for the next tool. It lives under `projects/` because it deploys like a project, but it is not listed alongside the others; it is the one URL to give out.

## The page, top to bottom

1. **Header**: the wordmark, a button "Why we work this way" (opens the `#why` sheet), "Yeet the subscription.", two lines of copy and one link, "Browse the web apps". Three decorative bursts, the biggest carrying the badge's slingshot.
2. **Products**: hand-written cards for Hatch, Aviary and Larkabout.
3. **Free and clear web apps** (`#apps`): a short intro and three points with a soft button "How these apps work" (opens the `#free` sheet), then a box, "On your Home Screen", whose button "Get the app" is a plain link to `https://pages.yeetsoft.net/apps/` (the full address, because two hosts serve this page). The homepage itself links no manifest and registers no worker, so saving it makes a shortcut to the front door. Then:
   - **Featured**: generated cards, one per project whose manifest sets `featured: true`.
   - **All the web apps** (`#all`): generated, every listed project once, in six groups.
4. **Ideas band** (`#ideas`): "What should we yeet next?" and the form.
5. **Footer**: the wordmark and three links: "Why we work this way", "How the web apps work" and "Suggest a tool".

The page follows the system's light or dark setting. Every colour is a `light-dark()` pair; a browser without that function gets the light palette from an `@supports not` block. A round button in the header, right of "Why we work this way", pins the page to light or dark: its label says what a press would do ("Switch to dark mode" or "Switch to light mode") and follows the system while nothing is pinned. A press sets `data-theme` on `<html>`, which sets `color-scheme` for the `light-dark()` pairs, keeps the choice in `localStorage` as `yeetsoft.theme` (`light` or `dark`; the key names its owner because the mirror shares one origin with Binary Clock and Imprint, and any other value is ignored) and sets both `theme-color` metas to that theme's paper colour. A small script in `<head>` applies the choice before first paint. There are two states; a visitor who wants the system back clears the site's storage. A browser that refuses storage still switches, for that visit. A browser without `light-dark()` hides the button and stays on the light palette. The half turn on hover is off with reduced motion. The button has its own script, apart from the sheets' one, so a browser with no `<dialog>` still gets it.

## Files

- `index.html`: the whole page: markup, styles, the two sheets, their script, the wordmark and the product marks in one file. Fonts load from Google Fonts. The only other request is the ideas form's POST, sent only when someone submits it. No build step.
- `favicon.svg`: the icon.
- `projects.json`: the shipped pages as JSON, `{ v: 1, pages: [{ folder, name, blurb, group, url }] }`, one entry for every project "All the web apps" lists, sorted by folder. Generated, never edited by hand; served at `https://www.yeetsoft.net/projects.json` and read by the ideas screen.
- `catalogue.json`: what the pages take and give, gathered from each project's `contract.json`, with the kinds, the records and the pages that have no contract yet. Generated beside `projects.json` (and `docs/catalogue.md` for people), never edited by hand; served at `https://pages.yeetsoft.net/homepage/catalogue.json`. See `docs/composition.md`.
- `marks/`: one SVG per featured tool (`<folder>.svg`), shown on its card in Featured. Added by hand; the generator only checks the file is there.

Anything else in this folder is not part of the page.

## Run it

Open `index.html` in a browser.

## Where it is served

`https://www.yeetsoft.net/`, with `yeetsoft.net` redirecting to it, from the shared CloudFront distribution: `deploy-projects.yml` syncs this folder to `/projects/homepage/` in the bucket and a hostname rule in `infra/viewer-request.js` reads the root of `www` from there. It is also mirrored to `https://yeetsoft.github.io/pages/homepage/` by `.github/workflows/pages.yml`. See "The homepage host" in `docs/deploy.md`.

## Editing

The Products cards are hand-written in `index.html`: logo, name, a line of five words or fewer, and the link. Hatch's mark is copied from hatchships.com. Aviary's birdhouse is a placeholder until Aviary has a mark of its own. Larkabout's mark is the brand file `larkabout-mark.svg` (logo v1, 2026-12-20), pasted unchanged on its own tint `#E6E2D6`. The starburst is the badge's own outline (`SPLAT_PATH` in `projects/badge/badge.js`), pasted into the `burst` symbol.

### The two sheets

`#why` ("Small tools should be owned, not rented.") and `#free` ("Free, and yours.") are `<dialog class="sheet">` elements after the footer; their words are in `index.html` and nowhere else. A button or link to `#why` or `#free` opens one over the page, the page opened at `/#why` or `/#free` shows it at once, and Escape, Close, a click on the backdrop and Back close it and leave the address with no hash. Opening a sheet floods orange from where the visitor clicked (from the middle of the link for Enter, and not at all for a page opened on the hash); with `prefers-reduced-motion: reduce` a sheet opens and closes at once. The flood's origin is read from custom properties on the dialog by `::backdrop`, so a browser where `::backdrop` does not inherit them floods from the middle.

Without script, or a browser with no `<dialog>`, the page reads whole and the ideas form posts; the sheet links do nothing. The second script in `index.html` is the sheets' alone and returns at once where `showModal` is missing.

The `#free` fine print is a claim about every app, so change it only after checking the apps: no `document.cookie`, no analytics or beacon, and the only request that carries something of the visitor's is Homing's map tiles from OpenStreetMap, after "Show streets" is pressed.

The ideas band is live and posts to the intake at `https://www.yeetsoft.net/ideas`, the same site as the page, so the browser sends it with no CORS preflight. A no-script post gets a 303 back to `/?idea=sent#ideas`, which the page's inline script turns into "Got it". Open the page with `?preview` to fake the round trip and see the sent state with no backend.

### The generated regions

`.github/scripts/projects.js` writes two regions of `index.html` from every `projects/<name>/yeetsoft.json`, and `projects.json` beside it (the same listed projects, as JSON); `--check` fails when either is stale or the file is missing. Running it and committing the result is how a project joins or leaves; there is no provisional or upcoming state, a project is listed exactly when it is live.

- `<!-- featured:start -->`/`<!-- featured:end -->`, inside the Featured list: a card per `featured: true` project, with its mark, name and blurb. The script refuses a `featured: true` manifest that isn't listed, or whose `marks/<folder>.svg` doesn't exist, so a card never ships with an empty tile. A featured project is in "All the web apps" as well; Featured is a spotlight, not a move.
- `<!-- projects:start -->`/`<!-- projects:end -->`, inside "All the web apps": one section for each group that has a listed project.

### Groups

A listed project's manifest must name a `group`, one of these six (`GROUPS` in `projects.js`; the order below is the order on the page):

| `group` | Heading |
| --- | --- |
| `paperwork` | PDFs and paperwork |
| `money` | Money and time |
| `images` | Photos and images |
| `sound` | Sound and video |
| `home` | Home and family |
| `games` | Fun and games |

A group with no listed project is left out. The groups written take the colours blue, sage and orange in turn and sit on the left, then the right, alternately, counting only the groups written. Inside a group, apps run in name order. A project that is not listed needs no group. To add a group, add it to `GROUPS` and to the table above.

## Not checked by a person

Not checked by a person on a phone, in Safari or in Firefox. It was rendered in headless Edge (Chromium) at 390 and 1280 px wide, in light and dark, and the sheets were driven over the DevTools protocol: opening from a click, from Enter and from `/#why` and `/#free`; closing with Escape (also twice fast), Close, the backdrop and Back; a drag out of the sheet; sheet to sheet; "Suggest a tool" and "Browse the web apps"; reduced motion. Dark and reduced motion were set with `Emulation.setEmulatedMedia`, which this build honours. Screenshots are in `docs/screenshots/pyc-996/`. The theme button (PYC-997) was driven the same way: in a light and a dark system a press switches the page, the label, both metas and the background, and a reload keeps the choice with `data-theme` already set while the document is still loading; an unpinned system flip changes the label; a stored `x` is ignored; with `Storage.prototype.getItem` and `setItem` throwing a press still switches and the console is clean; with reduced motion hover leaves `rotate` at `none`. Header screenshots at 390 and 1280 px, light and dark, are in `docs/screenshots/pyc-997/`.

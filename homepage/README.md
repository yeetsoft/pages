# Homepage

The YeetSoft front door: one page that features the products (Hatch, Aviary), names the shipped projects and links to them, and takes ideas for the next tool. It lives under `projects/` because it deploys like a project, but it is not listed alongside the others; it is the one URL to give out.

## Files

- `index.html` — the whole page: markup, styles, the wordmark and the product marks in one file. Fonts load from Google Fonts. The only other request is the ideas form's POST, sent only when someone submits it. No build step.
- `favicon.svg` — the icon.
- `marks/` — one SVG per featured tool (`<folder>.svg`), shown on its card in the Featured band. Added by hand; the generator only checks the file is there.

Anything else in this folder is not part of the page.

## Run it

Open `index.html` in a browser.

## Where it is served

`https://www.yeetsoft.net/`, with `yeetsoft.net` redirecting to it, from the shared CloudFront distribution: `deploy-projects.yml` syncs this folder to `/projects/homepage/` in the bucket and a hostname rule in `infra/viewer-request.js` reads the root of `www` from there. It is also mirrored to `https://yeetsoft.github.io/pages/homepage/` by `.github/workflows/pages.yml`. See "The homepage host" in `docs/deploy.md`.

## Editing

The Products cards are hand-written in `index.html`: logo, name, a line of five words or fewer, and the link. Hatch's mark is copied from hatchships.com. Aviary's birdhouse is a placeholder until Aviary has a mark of its own.

The ideas band is live and posts to the intake at `https://www.yeetsoft.net/ideas`, the same site as the page, so the browser sends it with no CORS preflight. A no-script post gets a 303 back to `/?idea=sent#ideas`, which the page's inline script turns into "Got it". Open the page with `?preview` to fake the round trip and see the sent state with no backend.

The "Shipped so far" list is generated from every `projects/<name>/yeetsoft.json` by `.github/scripts/projects.js` into the region marked `<!-- projects:start -->`/`<!-- projects:end -->` in `index.html`. Running the script and committing the result is how a project joins or leaves the list; there is no provisional or upcoming state — a project is listed exactly when it is live.

The Featured band, between Products and "Shipped so far", is generated the same way: a project's `yeetsoft.json` sets `featured: true` and the script renders its card — mark, name and blurb — into the region marked `<!-- featured:start -->`/`<!-- featured:end -->`. The script refuses a `featured: true` manifest that isn't listed, or whose `marks/<folder>.svg` doesn't exist, so a card never ships with an empty tile. A featured project stays in the list below as well; the band is a spotlight, not a move.

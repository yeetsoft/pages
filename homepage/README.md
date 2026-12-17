# Homepage

The YeetSoft front door: one page that features the products (Hatch, Aviary), introduces the free web apps, lists every one of them in six groups and takes ideas for the next tool. It lives under `projects/` because it deploys like a project, but it is not listed alongside the others; it is the one URL to give out.

## The page, top to bottom

1. **Header**: the wordmark, "Yeet the subscription.", two lines of copy and one link, "Browse the web apps". Three decorative bursts, the biggest carrying the badge's slingshot.
2. **Products**: hand-written cards for Hatch and Aviary.
3. **Free and clear web apps** (`#apps`): a short intro and three points, then:
   - **Featured**: generated cards, one per project whose manifest sets `featured: true`.
   - **All the web apps** (`#all`): generated, every listed project once, in six groups.
4. **Ideas band** (`#ideas`): "What should we yeet next?" and the form.
5. **Footer**: the wordmark and one link, "Suggest a tool".

The page follows the system's light or dark setting. Every colour is a `light-dark()` pair; a browser without that function gets the light palette from an `@supports not` block. There is no theme button.

## Files

- `index.html`: the whole page: markup, styles, the wordmark and the product marks in one file. Fonts load from Google Fonts. The only other request is the ideas form's POST, sent only when someone submits it. No build step.
- `favicon.svg`: the icon.
- `marks/`: one SVG per featured tool (`<folder>.svg`), shown on its card in Featured. Added by hand; the generator only checks the file is there.

Anything else in this folder is not part of the page.

## Run it

Open `index.html` in a browser.

## Where it is served

`https://www.yeetsoft.net/`, with `yeetsoft.net` redirecting to it, from the shared CloudFront distribution: `deploy-projects.yml` syncs this folder to `/projects/homepage/` in the bucket and a hostname rule in `infra/viewer-request.js` reads the root of `www` from there. It is also mirrored to `https://yeetsoft.github.io/pages/homepage/` by `.github/workflows/pages.yml`. See "The homepage host" in `docs/deploy.md`.

## Editing

The Products cards are hand-written in `index.html`: logo, name, a line of five words or fewer, and the link. Hatch's mark is copied from hatchships.com. Aviary's birdhouse is a placeholder until Aviary has a mark of its own. The starburst is the badge's own outline (`SPLAT_PATH` in `projects/badge/badge.js`), pasted into the `burst` symbol.

The ideas band is live and posts to the intake at `https://www.yeetsoft.net/ideas`, the same site as the page, so the browser sends it with no CORS preflight. A no-script post gets a 303 back to `/?idea=sent#ideas`, which the page's inline script turns into "Got it". Open the page with `?preview` to fake the round trip and see the sent state with no backend.

### The generated regions

`.github/scripts/projects.js` writes two regions of `index.html` from every `projects/<name>/yeetsoft.json`. Running it and committing the result is how a project joins or leaves; there is no provisional or upcoming state, a project is listed exactly when it is live.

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

Not checked by a person on a phone, in Safari or in Firefox. It was rendered in headless Chromium at 390 and 1280 px wide, in light and dark. Dark was rendered with the colour scheme pinned in a copy of the page, because the headless build ignored the preferred-scheme switch; the `light-dark()` tokens are the same ones.

# Hex6Site

Personal website for Hex6, planned for `hexwarrior6.top`. Static HTML, CSS and JS with no build step. Buttons, the search field, segmented controls, tags, list rows and notes use [Cut Frost](https://www.npmjs.com/package/@hexwarrior6/web-ui) (`@hexwarrior6/web-ui` 0.2.0), loaded from `vendor/hex6-ui/`.

| Page | Purpose |
| --- | --- |
| `index.html` | Homepage. Pinned scroll scenes: hero, about, six sectors, selected work, latest, contact. |
| `go.html` | Link hub for every site I run. Search with `/`, Enter opens the first match, `?q=` pre-fills the search. |
| `site.css`, `site.js` | Shared nav, language switch (中 / EN, remembered across pages) and page transitions. |
| `ui.js` | Mounts Cut Frost on every `.hx` region, fills `data-icon` slots and refreshes the controls after a language switch. |
| `vendor/hex6-ui/` | Cut Frost runtime copied from `node_modules`. Committed, so the site still runs without `npm`. |

## Run locally

```sh
python3 -m http.server 8080
```

Open http://localhost:8080 and http://localhost:8080/go.html.

## Components

Cut Frost is pinned in `package.json` and `package-lock.json`. After installing or upgrading it, copy the runtime into `vendor/hex6-ui/` (Node.js 22.12+):

```sh
npm install
npm run sync:ui
```

Look up markup and behaviour for the installed version with `./node_modules/.bin/hex6-ui list` and `./node_modules/.bin/hex6-ui show <id> --static` (for example `show strip --static`). Wrap each control region in an element with class `hx` (add `dark` on dark surfaces) and avoid nesting them; `ui.js` mounts every top-level `.hx`. Cut Frost defines `--ink` inside `.hx`, so site colours use `--ink-1`. Pages that insert controls later call `Hex6.ui.refresh(element)`.

## Private links

`go.html` also loads `me/links.json` when it is reachable and shows those entries as a "My services" group. The `me/` directory is git-ignored. In production, serve it behind Cloudflare Access so only the signed-in owner sees it. File format:

```json
{
  "name": ["我的服务", "My services"],
  "note": ["中文说明", "English note"],
  "items": [
    { "name": "Service", "ic": "SV", "url": "https://example.hexwarrior6.top", "ds": ["中文描述", "English description"], "tags": "search keywords" }
  ]
}
```

## Screenshots and icons

`assets/shots/` holds 800×500 WebP first-screen captures and `assets/icons/` holds 64 px favicons, both taken from the live sites with headless Chrome. The `SHOTS` and `ICONS` lists in `go.html` name the files that exist; sites without one fall back to a pattern or two-letter mark.

## Visual system

Colors, wordmark and type follow [Hex6VI](https://github.com/hexwarrior6/Hex6VI). The selected-work scenes on the homepage reuse the captures in `assets/shots/`.

`fonts/SiteDisplay-Subset.woff2` only holds the characters the pages use. After adding display-font text, rebuild it from Smiley Sans (defaults to a sibling Hex6VI checkout; pass another TTF path as the argument). Characters that only arrive at runtime go in `fonts/display-extra.txt`.

```sh
uv run --no-project --with fonttools --with brotli python scripts/subset-display.py
```

## License

Code is released under the [MIT license](LICENSE). `vendor/hex6-ui/` is Cut Frost by Hex6, also MIT. The Hex6 wordmark is a brand asset and all rights are reserved. Screenshots show my own projects. Fonts keep their own licenses:

| File | Source | License |
| --- | --- | --- |
| `fonts/SiteDisplay-Subset.woff2` | Subset of Smiley Sans 2.0.1 by atelierAnchor, renamed as required by its Reserved Font Name | [SIL OFL 1.1](fonts/OFL-SiteDisplay.txt) |
| `fonts/Hex6Sans-Regular.woff2` | Hex6 Sans, with symbols adapted from Oxanium | [SIL OFL 1.1](fonts/OFL-Hex6Sans.txt) |

The sample photo `assets/mountain-road.jpg` is by Andrew Ridley on Unsplash.

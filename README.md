# Hex6Site

Personal website for Hex6, planned for `hexwarrior6.top`. Static HTML, CSS and JS with no build step.

| Page | Purpose |
| --- | --- |
| `index.html` | Homepage. Pinned scroll scenes: hero, about, six sectors, selected work, latest, contact. |
| `go.html` | Link hub for every site I run. Search with `/`, Enter opens the first match, `?q=` pre-fills the search. |
| `site.css`, `site.js` | Shared nav, language switch (中 / EN, remembered across pages) and page transitions. |

## Run locally

```sh
python3 -m http.server 8080
```

Open http://localhost:8080 and http://localhost:8080/go.html.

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

Colors, wordmark and type follow [Hex6VI](https://github.com/hexwarrior6/Hex6VI). Project screenshots on the homepage are geometric placeholders for now.

## License

Code is released under the [MIT license](LICENSE). The Hex6 wordmark is a brand asset and all rights are reserved. Screenshots show my own projects. Fonts keep their own licenses:

| File | Source | License |
| --- | --- | --- |
| `fonts/SiteDisplay-Subset.woff2` | Subset of Smiley Sans 2.0.1 by atelierAnchor, renamed as required by its Reserved Font Name | [SIL OFL 1.1](fonts/OFL-SiteDisplay.txt) |
| `fonts/Hex6Sans-Regular.woff2` | Hex6 Sans, with symbols adapted from Oxanium | [SIL OFL 1.1](fonts/OFL-Hex6Sans.txt) |

The sample photo `assets/mountain-road.jpg` is by Andrew Ridley on Unsplash.

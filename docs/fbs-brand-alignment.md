# FBS brand alignment

Reference inspected on 15 December 2026: the live [FBS homepage](https://fbs.com.sa/ar/) and its [English version](https://fbs.com.sa/en/). [About Us](https://fbs.com.sa/ar/about-us) is the secondary reference for inner pages.

Measurements came from computed styles and the served stylesheets, including `assets/index-DfM0eAJy.css` and `assets/Home-BqSY4WqO.css`. This is a visual adaptation; no main-site integration or content synchronization is introduced.

## Typography

The actual font files served under `https://fbs.com.sa/fonts/english/` and `https://fbs.com.sa/fonts/arabic/` are mirrored in `src/contracting/site/assets/fonts/fbs/`. `fonts.css` declares the same families and weights with `font-display: swap`; Vite resolves the local asset URLs. Runtime requests to the main website are unnecessary.

| Component | English | Arabic |
| --- | --- | --- |
| Navbar | PP Telegraf, 400 | PP Neue Montreal Arabic, 400 |
| Cinematic hero | PP Neue Montreal Arabic, 400 | PP Neue Montreal Arabic, 400 |
| Main body | PP Telegraf, 400 | PP Neue Montreal Arabic, 400 |
| Company, expertise and news editorial headings | 400 | 700 |
| Impact, project/map, sustainability and closing headings | 400 | 400 |
| Inner-page editorial headings | 400 | 400 |
| Footer group headings and team names | 500 | 500 |

Contracting navigation uses the approved language-specific font families; the cinematic hero retains the reference's measured family. The homepage's Arabic editorial emphasis intentionally differs from the lighter About Us headings. Weights are assigned by component; the base heading default does not override editorial emphasis. Original font variants retained: Telegraf 300/400/500; Neue Montreal Arabic 300/400/500/600/700.

## Surfaces and component treatments

- Existing FBS palette: Deep Blue `#082F4D`, Air Blue `#EEF4F6`, Sky `#649ABD`, Steel `#A1B4BF`, Mist `#DAE4EA`, Light Blue `#B9DAF2`, white.
- White navbar after scrolling, transparent navbar over the hero; the Contracting logo and approved shared-image menu composition remain intact.
- Hero CTA: square on desktop and 16px corners on mobile. Company CTA: pill with an inset circular arrow. Closing CTA: 4px corners. Form/utility buttons: 6px corners.
- Company introduction: Air Blue panel, 28px outer corners and a separate 20px image treatment. Project cards use 10px corners. Inner editorial sections remain square; image frames, team cards and form controls have their own smaller radii.
- Deep-blue closing section and directional image overlays retain Contracting's construction photographs and footage.

## CSS ownership

`styles.css` owns the shared font import and tokens. `expansive.css` owns the hero and company CTA, `visual.css` owns the current homepage compositions, `signature.css` owns project details and compact footer, `completion.css` owns the empty-news heading, `navigation-redesign.css` owns navigation, and `consolidated-pages.css` owns V3 inner pages. Existing rules are edited in those files; no extra override stylesheet is added.

The legacy build layout opts into the same font assets for linked Contact, Careers, Suppliers and Training pages. Its MUI typography changes are scoped to that layout; V2's shared theme and the build-language provider are unchanged.

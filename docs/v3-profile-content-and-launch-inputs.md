# V3 profile-backed content and launch inputs

Implemented from the supplied **Arabic and English FBS Contracting profiles, 2027**, and **FBS Brand Colors Digital**. Page numbers below are PDF page numbers, counted from the cover. The PDFs are source material, not deployment instructions. No database migration or change to the main FBS repository is included.

## Content ownership and provenance

- `profileContent.ts` owns bilingual company copy, shortened leadership messages, executive management, six values, Vision 2030 commitments, three undisputed company figures, six sectors, five services, four policy summaries, profile certificates, partners, clients and contact details. Records carry their internal source pages.
- `profileProjects.ts` updates the existing 35 slugs (12 residential and 23 commercial). It preserves `deliveryStatus: unspecified`; construction periods are not completion evidence. `profileProjectMeta()` supplies factual and image-page references. Matched CMS publication state, media and status remain separate from the local profile evidence.
- `useHomepageContent.ts` still calls the existing public-content and published-content adapters. V3 has an immediate profile-backed local view while CMS content loads or is unavailable. It no longer supplies demonstration news or demonstration leadership.
- Original embedded images were decoded from the supplied English PDF, visually matched against the actual rendered pages, then encoded as WebP without compositing new imagery. Assets are under `public/contracting/v3/profile/`. Management portraits come from pp.4, 5 and 10; sector illustrations p.16; ISO scans p.13; residential visualizations pp.24-35. The three matched Starbucks photographs appear on EN p.39 / AR p.38. Images without an unambiguous project match were not assigned to an existing project.
- Residential visuals are labelled as profile visualizations; they do not establish delivery status. Sector pictures are explicitly illustrative. Profile certificates are presented as reproduced documents, not as a live validity check. Targeted-client logos on p.23 are not presented as existing clients.

## Reconciliations and unresolved source conflicts

| Source | Finding | Public treatment |
| --- | --- | --- |
| AR/EN p.12 | Arabic states **82K+** built-up area; English states **820K+**. | Area headline withheld in both languages. Retained figures: 30+ projects, 3,100+ units and 150+ team members. Confirm both value and unit. |
| AR/EN p.16 | English repeats **Healthcare**; the corresponding Arabic sector is **entertainment**. | Six sectors include entertainment, supported by the Arabic label and illustration. |
| AR/EN p.32 | Malfa Al-Mokaymen period is **2020-2029** in Arabic and **2025-2029** in English. | Period set to `null`; no delivery status inferred. |
| Both p.33 | Malfa Jeddah lists **14,780 m²** built-up area for 602 villas. Both editions agree, but this figure needs confirmation. | Not silently amended. Built-up area withheld; other matching facts retained. |
| p.15 | Local-content certificate names a different real-estate entity and a different unified number from FBS Contracting's p.14 registration. | Excluded from Contracting certification claims pending proof of applicability. |
| pp.13-14 | Certificate dates and classification expiry require issuer confirmation. | ISO scans identified only as documents in the profile. No current grade or local-content certification claim. |
| EN p.10 / AR p.10 | Printed English name **Mashael Alraqaib** corresponds to **مشعل الرقيب**. | Arabic corrected to the visually verified name; printed English spelling retained pending preferred transliteration. No biographies or qualifications added. |
| pp.11-12 | Regional rounded amounts and the growth-chart series are not a project-by-project reconciliation. | Cities retained; no new totals, growth claims or inferred completion states calculated. |

Chairman and CEO message excerpts are faithful shortenings of pp.4-5. The six people in the p.10 management chart are displayed as **executive management**, separately from the Chairman's message. No wider Board roster is inferred.

## Satellite map

The V3 `SaudiProjectMap` now uses Leaflet 1.9.4. Both the homepage and project-directory page use the same component. Main-site `ProjectsMap.tsx` informed the satellite presentation, region chips, selected-project panel and reset/bounds patterns; Salesforce, unit inventory, availability, POIs and the main-site API were not copied.

- Profile projects currently have **no verified site coordinates**. Five explicitly labelled groups use the repository's existing Natural Earth city coordinates: Riyadh, Jeddah, Madinah, Taif and Tabuk. The four regional filters are Riyadh, Makkah, Madinah and Tabuk. Every record remains accessible in the project selector, including records without a matched image.
- Group marker selection, project selection, regional filtering and bounds share one filtered data set. A map marker does not claim a site or plot location. Coordinates from an unrelated main-site project or a place-name geocode are never substituted.
- The default imagery is the public Esri World Imagery tile service with visible attribution. Production must confirm provider terms, usage limits and permitted attribution. An alternative licensed HTTPS XYZ provider can be configured using `VITE_CONTRACTING_SATELLITE_URL` and `VITE_CONTRACTING_SATELLITE_ATTRIBUTION`. Browser-visible map keys must be appropriately restricted; no environment files or credentials are included.
- After repeated imagery errors, the component uses OpenStreetMap with attribution; if those tiles also fail, it keeps an interactive Natural Earth outline and city groups. If Leaflet cannot initialize, the project selector/sidebar remain functional. This fallback is not satellite imagery.

## News and footer movement

- `updatesModel.ts` is ready for real CMS news. With no genuine published Contracting news, the same card component shows eight existing profile project highlights, explicitly titled **Project Highlights / من مشاريعنا**, with valid project-detail links. No main-company announcements, fabricated events, dates or partnerships were added.
- The main-site references were read from `src/components/home/LatestNewsSection.tsx`, its CSS module, `src/components/layout/BrandSignatureStrip.tsx`, its CSS module, and the homepage styles. Adaptation is local to this repository.
- Both tracks have pause/resume, reduced-motion handling, offscreen/document-hidden suspension and decorative repeats hidden from assistive technology. News pauses on hover/focus and uses native manual scrolling on mobile. Footer navigation is stationary below the moving signature.
- Footer statements use the profile heading and mission (pp.2 and 7), not the main company's heritage claims. Footage remains the existing licensed illustrative construction footage; its poster is a profile visualization. The UI discloses that distinction.
- Contact: **info.cont@fbs.com.sa**, **920024010**, **Al-Taawun district, Riyadh**, from p.42. Existing Contracting LinkedIn is retained; no main-company social accounts were copied.

## Remaining launch inputs

1. Resolve the area and construction-period discrepancies above; confirm the p.33 area and current certificates/classification, and supply applicable local-content evidence if it is to be claimed.
2. Supply verified project-site coordinates or approved geographic boundaries, with project identity/provenance. Confirm current delivery status independently of planned/recorded years.
3. Supply genuine Contracting news, approved artwork, dates and article/post destinations. Profile highlights are not news.
4. Supply genuine company/project/team footage and any missing project photography. Existing illustrative footage, architectural renders and sector illustrations remain labelled. Confirm preferred management-name transliterations and provide Board membership/biographies only if required and approved.
5. Confirm production imagery-provider access/terms and any browser-key restrictions, the full public postal address, approved legal documents and the existing form/submission/administration launch integrations. Those integrations and production deployment are outside this patch.

The site is not represented as fully production-ready while these inputs remain unresolved.

## Public navigation and editorial refinement

- V3 main navigation now exposes Home, Projects, About Us, Community and Support. Projects links directly to the two directory categories; About links to the introduction, verified achievements and updates page. Services, careers, training and supplier registration remain in the footer and mobile resources.
- Governance offers three compact topic links: Code of Ethics, Privacy Policy and Data Protection Responsibilities. These reuse the existing topic page; they do not publish new legal documents or identify an officer. Previous topic anchors remain aliases. Approved legal documents are still a launch input.
- Internal source/page references and approval/demo wording are removed from public-facing copy. Factual source records, unresolved discrepancies, excluded certification and CMS publication metadata remain internal and unchanged. Architectural visualizations, illustrative footage/sector imagery and city-level map groups remain accurately identified.
- Linked build forms now explain that online submission is unavailable, without calling themselves demos or implying that information is submitted or saved. No submission integration changed.
- Header utilities use only the verified Contracting phone and email. No customer app, unsupported WhatsApp or unavailable login portal is offered.

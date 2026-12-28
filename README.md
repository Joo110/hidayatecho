# Hidaya Techo Center — corporate website

Corporate website for **Hidaya Techo Center for Communication & Information Technology**
(مركز الهداية التقني للاتصالات وتقنية المعلومات), Jeddah, in five languages: Arabic (default), English,
Simplified Chinese, German and French.

This is version 2 of the project delivered earlier. The content, pages, links and functions of version 1 are
all still here; the visual design, the photography, the capability list, the innovation showcase, the products
section and the number of languages changed. See [What changed in version 2](#what-changed-in-version-2).

> **Before publishing, read [`docs/CONTENT-GAPS.md`](docs/CONTENT-GAPS.md).**
> It lists every piece of company information that still has to be confirmed or supplied, including the texts
> drafted for the new capabilities and the three machine-prepared translations.
> Until then the pages show clearly marked "content notes" at those places (see [Content notes](#content-notes)).

## البدء السريع

```bash
npm install      # تثبيت الاعتماديات (مرة واحدة)
npm run dev      # تشغيل الموقع محليًا على http://localhost:5173
npm run build    # إنشاء نسخة النشر في المجلد dist
npm run preview  # معاينة نسخة النشر محليًا على http://localhost:4173
```

المحتوى كله في `src/data` و `src/translations`، والبنود التي تحتاج إلى تأكيد أو استكمال مجموعة في `docs/CONTENT-GAPS.md`،
ومصادر الصور وتراخيصها في `docs/IMAGE-CREDITS.md`.

---

## Contents

1. [What changed in version 2](#what-changed-in-version-2)
2. [Requirements and commands](#requirements-and-commands)
3. [Technology](#technology)
4. [Project structure](#project-structure)
5. [Pages and addresses](#pages-and-addresses)
6. [Home page](#home-page)
7. [Languages](#languages)
8. [Editing content](#editing-content)
9. [Content notes](#content-notes)
10. [Images and brand assets](#images-and-brand-assets)
11. [Design system](#design-system)
12. [Contact form](#contact-form)
13. [Search](#search)
14. [SEO](#seo)
15. [Accessibility](#accessibility)
16. [Deployment](#deployment)
17. [Environment variables](#environment-variables)
18. [Source code conventions](#source-code-conventions)
19. [What was tested](#what-was-tested)

---

## What changed in version 2

- **Imagery.** Every satellite, dish, globe and space illustration was removed, together with the icons of that
  kind. The site now uses photographs of circuit boards, processors, wafers, source code, network equipment,
  laboratories, training rooms and Jeddah, stored locally. Sources and licence: [`docs/IMAGE-CREDITS.md`](docs/IMAGE-CREDITS.md).
  The only dish left is the one inside the center's own logo, which was not altered.
- **Design.** Larger type, wider spacing, larger images, a two-level header that turns from transparent to white,
  and a different layout for each kind of content (tabbed pillars, a two-panel engineering block, a photo band,
  a mosaic, ruled lists) instead of rows of identical cards. Navy and gold are unchanged.
- **Capabilities.** Six were added to the sixteen of version 1, each with its own page, photograph, icon and text:
  hardware engineering, electronics engineering, prototyping and product engineering, enterprise software
  solutions, technology consulting and knowledge transfer. The twenty-two are grouped in five pillars;
  "Hardware and electronics" is the new one.
- **Innovation showcase.** Eight categories (inventions, research projects, technology prototypes, innovative
  products, engineering solutions, product development, innovation lifecycle, technology demonstrations) on the
  home page and on `/innovation`. It contains no entries yet and says so; entries are added in one list.
- **Our developed products.** Products now also carry technologies, a photo gallery and screenshots, and are
  shown with a designed nameplate until real product images are supplied.
- **Languages.** Chinese (Simplified), German and French were added to Arabic and English. Every page exists in
  all five.
- **Home page.** Rebuilt in the sixteen-part order of the brief (see [Home page](#home-page)).
- **Source code.** All comments were removed from the source and configuration files, as requested. What they
  explained is now in this README.

## Requirements and commands

- **Node.js 20.19 or newer** (22.12+ recommended). This is the requirement of Vite 8.
- npm (comes with Node.js).

| Command                      | What it does                                                                |
| ---------------------------- | --------------------------------------------------------------------------- |
| `npm install`                | Installs the dependencies.                                                  |
| `npm run dev`                | Starts the development server on <http://localhost:5173> with live reload.   |
| `npm run build`              | Type-checks the project, then writes the production site to `dist/`.        |
| `npm run preview`            | Serves `dist/` on <http://localhost:4173> to check the production build.     |
| `npm run typecheck`          | TypeScript check only.                                                      |
| `npm run lint`               | Runs the linter (oxlint, including React and accessibility rules).          |
| `npm run check:translations` | Lists content texts that have no Chinese, German or French translation yet. |

## Technology

| Purpose        | Package                                                            | Version |
| -------------- | ------------------------------------------------------------------ | ------- |
| UI             | React, React DOM                                                   | 19.3    |
| Language       | TypeScript (strict)                                                | 7.1     |
| Build          | Vite + `@vitejs/plugin-react`                                      | 8.4     |
| Styling        | Tailwind CSS (via `@tailwindcss/vite`)                             | 4.3     |
| Routing        | React Router (`react-router-dom`)                                  | 7.18    |
| Icons          | Lucide React                                                       | 1.96    |
| Motion         | Framer Motion                                                      | 15.0    |
| Fonts          | IBM Plex Sans Arabic, IBM Plex Sans, Noto Sans SC (`@fontsource`)  | 6.0     |

No Bootstrap, no jQuery, no UI kit. The fonts are bundled with the site, so nothing is requested from Google Fonts
or any other third party. The only external request the site can make is the Google map on the contact page,
and only after the visitor presses "Show map".

**Tailwind 4 has no `tailwind.config.js`.** The Tailwind configuration (colours, type scale, radii, shadows,
container width, animations) lives in [`src/styles/theme.css`](src/styles/theme.css) inside the `@theme` block,
which is Tailwind 4's standard, CSS-first way of configuring it.

**Browser support:** current Chrome, Edge, Firefox and Safari (Safari 16.4+, Chrome/Edge 111+, Firefox 128+),
which is what Tailwind 4 itself supports.

## Project structure

```
├── index.html                  Entry page (default Arabic meta tags, favicon links, language/direction script)
├── vite.config.ts              Build configuration; also writes sitemap.xml and robots.txt
├── scripts/
│   └── check-translations.mjs  The check behind `npm run check:translations`
├── public/                     Files copied as they are: favicon, app icons, og-image.jpg,
│                               site.webmanifest, .htaccess (Apache), _redirects (Netlify)
├── docs/
│   ├── CONTENT-GAPS.md         Information to confirm or supply before launch
│   ├── IMAGE-CREDITS.md        Every photograph: what it shows, photographer, source, licence
│   └── ORIGINAL-SITE-MAPPING.md  What the current website (hidayatecho.com) contains and where it went
└── src/
    ├── main.tsx, App.tsx       Application entry and providers
    ├── i18n/languages.ts       The list of languages: address prefix, direction, names, locales
    ├── routes/                 Route table (lazy-loaded pages, one set per language) and the sitemap path list
    ├── layouts/                SiteLayout: skip link, header, page area, footer, scroll handling
    ├── pages/                  One folder per page (Home, About, Capabilities, …)
    ├── components/
    │   ├── layout/             Header (utility bar, dropdown, mega menu), Footer
    │   ├── navigation/         Mobile drawer, language menu and language list, search dialog
    │   ├── sections/           Home page sections and blocks shared between pages
    │   ├── cards/              Capability, training, project, news and sector cards
    │   ├── common/             Page header + breadcrumbs, contact form, contact details, gallery, product plate
    │   └── ui/                 Design-system primitives: Button, Section, Badge, Dialog, Tabs, Field, Logo, …
    ├── data/                   ALL site content as typed TypeScript files, written in Arabic and English
    ├── translations/
    │   ├── ar, en              Interface text: common, home, pages, forms
    │   └── zh, de, fr          The same four files, plus content.ts: the translations of src/data
    ├── context/, hooks/        Language provider, useLanguage, useSeo, scroll helpers
    ├── services/contact.ts     Contact form delivery (endpoint or email application)
    ├── utils/                  Paths and URLs, image registry, formatting, search index, class names
    ├── styles/                 theme.css (design tokens) and index.css (base + component classes)
    ├── types/                  Shared TypeScript types for all content
    └── assets/                 logos/ and images/ (brand, partners, projects, photos)
```

## Pages and addresses

Arabic is the default language and has no prefix. The other languages use the same paths under
`/en`, `/zh`, `/de` and `/fr`. There are 59 pages per language.

| Page                              | Address (Arabic)           | Other languages                    |
| --------------------------------- | -------------------------- | ---------------------------------- |
| Home                              | `/`                        | `/en` · `/zh` · `/de` · `/fr`      |
| About us                          | `/about`                   | `/<language>/about`                |
| Our vision / mission / values     | `/about/vision` · `/about/mission` · `/about/values` | `/<language>/about/…` |
| Our capabilities (22)             | `/capabilities`            | `/<language>/capabilities`         |
| Capability detail                 | `/capabilities/<slug>`     | `/<language>/capabilities/<slug>`  |
| Services                          | `/services`                | `/<language>/services`             |
| Networks and infrastructure       | `/networks`                | `/<language>/networks`             |
| Research, inventions, innovation  | `/innovation`              | `/<language>/innovation`           |
| Training and knowledge transfer   | `/training`                | `/<language>/training`             |
| Training programme detail         | `/training/<slug>`         | `/<language>/training/<slug>`      |
| Our developed products            | `/products`                | `/<language>/products`             |
| Product detail                    | `/products/<slug>`         | `/<language>/products/<slug>`      |
| Projects                          | `/projects`                | `/<language>/projects`             |
| Project detail                    | `/projects/<slug>`         | `/<language>/projects/<slug>`      |
| Sectors (industries)              | `/industries`              | `/<language>/industries`           |
| Partnerships                      | `/partnerships`            | `/<language>/partnerships`         |
| News and events                   | `/news`                    | `/<language>/news`                 |
| News detail                       | `/news/<slug>`             | `/<language>/news/<slug>`          |
| Careers                           | `/careers`                 | `/<language>/careers`              |
| Contact us                        | `/contact`                 | `/<language>/contact`              |
| Privacy policy / Terms of use     | `/privacy` · `/terms`      | `/<language>/privacy` · `/<language>/terms` |
| Not found (404)                   | any unknown address        |                                    |

The capability pages are, by pillar:

| Pillar                         | Pages under `/capabilities/`                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------- |
| Software and platforms         | `software-development`, `enterprise-software-solutions`, `digital-platforms`, `enterprise-management-systems`   |
| Hardware and electronics       | `hardware-engineering`, `electronics-engineering`, `prototyping-and-product-engineering`, `technology-product-development`, `engineering-and-technical-services` |
| Infrastructure and networks    | `information-technology`, `network-infrastructure`, `network-solutions`, `technology-infrastructure`            |
| Transformation and integration | `digital-transformation`, `integrated-technology-solutions`, `technology-integration`, `technology-consulting`  |
| Knowledge and innovation       | `research-and-development`, `inventions-and-innovations`, `technical-training`, `knowledge-transfer`, `professional-consulting` |

Addresses of the current one-page website keep working: `/ar` forwards to `/`, and the old in-page anchors
`#about`, `#services`, `#portfolio` and `#contact` scroll to the matching section of the home page.

## Home page

The sections follow the order of the brief. Each is one component, so the order is changed in one file,
`src/pages/Home/HomePage.tsx`.

| #  | Section                                 | Component (in `src/components/`)            | Content comes from                              |
| -- | --------------------------------------- | ------------------------------------------- | ----------------------------------------------- |
| 1  | Header                                  | `layout/Header.tsx`                         | `data/navigation.ts`, `data/company.ts`         |
| 2  | Technology hero (five slides)           | `sections/Hero.tsx`                         | `data/home.ts`, `translations/*/home.ts`        |
| 3  | Company introduction, figures, expertise | `sections/HomeIntro.tsx`                   | `data/about.ts`, `data/company.ts`              |
| 4  | Our core capabilities (five pillars)    | `sections/HomeCapabilities.tsx`             | `data/capabilities.ts`                          |
| 5  | Software and hardware engineering       | `HomeEngineering` in the same file          | `data/home.ts` (`softwareTrack`, `hardwareTrack`) |
| 6  | Network infrastructure                  | `HomeNetworks` in the same file             | `data/networks.ts`                              |
| 7  | Research and innovation                 | `sections/HomeInnovation.tsx` (`HomeResearch`) | `data/innovation.ts` (`innovationAreas`)     |
| 8  | Inventions and technology development   | `HomeInventions` in the same file           | `data/innovation.ts` (`showcaseCategories`, `showcase`, `developmentLifecycle`) |
| 9  | Our developed products                  | `sections/HomeOffer.tsx` (`HomeProducts`)   | `data/products.ts`                              |
| 10 | Projects and portfolio                  | `sections/HomeWork.tsx` (`HomeProjects`)    | `data/projects.ts`                              |
| 11 | Training and knowledge transfer         | `sections/HomeOffer.tsx` (`HomeTraining`)   | `data/training.ts`                              |
| 12 | Industries we serve                     | `sections/HomeWork.tsx` (`HomeIndustries`)  | `data/industries.ts`                            |
| 13 | Strategic partnerships                  | `HomePartners` in the same file             | `data/partners.ts`                              |
| 14 | Why choose us, and how we work          | `HomeWhyUs` in the same file                | `data/method.ts`                                |
| —  | Latest news (one compact row)           | `HomeNews` in the same file                 | `data/news.ts`                                  |
| 15 | Contact and partnership opportunities   | `HomeContact` in the same file              | `data/company.ts`                               |
| 16 | Footer                                  | `layout/Footer.tsx`                         | `data/navigation.ts`, `data/company.ts`         |

The figures, the working method and the news row are content of version 1 that the brief's list does not name;
they were kept and placed inside sections 3 and 14 and before section 15.

## Languages

| Language             | Address prefix | Direction | Font                                              |
| -------------------- | -------------- | --------- | ------------------------------------------------- |
| Arabic (default)     | none           | right to left | IBM Plex Sans Arabic                          |
| English              | `/en`          | left to right | IBM Plex Sans                                 |
| Chinese (Simplified) | `/zh`          | left to right | The system Chinese font (PingFang SC, Microsoft YaHei, …); Noto Sans SC is bundled as the fallback |
| German               | `/de`          | left to right | IBM Plex Sans                                 |
| French               | `/fr`          | left to right | IBM Plex Sans                                 |

- The **address decides the language**. Every page exists in all five, so a link can be shared in any language.
- The **language menu** in the header (globe icon), and the language list in the mobile menu and the footer,
  open the *same page* in the chosen language and save the choice in the browser (`localStorage`, key
  `hidaya-techo.language`). A returning visitor who opens an Arabic address is taken once per visit to the same
  page in the saved language. Choosing Arabic again clears that behaviour.
- `<html lang>` and `dir` are set before the first paint by a short script in `index.html`, and the layout uses
  logical properties (`ms-`, `pe-`, `start-`, `end-` …), so the whole interface mirrors itself for Arabic.
  Direction-dependent icons (arrows, chevrons) are mirrored with `rtl:-scale-x-100`.
- Dates and numbers are formatted for each language (`src/utils/format.ts`).
- Arabic and English are part of the main bundle. Chinese, German and French are loaded only when a page in that
  language is opened, so they do not slow the Arabic site down. The Chinese font files (about 1.1 MB each) are
  downloaded only by a visitor whose device has no Chinese system font.

### Where the text lives

| Kind of text | Arabic and English | Chinese, German, French |
| ------------ | ------------------ | ----------------------- |
| **Interface**: menus, buttons, headings, form messages, page introductions | `src/translations/ar/*.ts`, `src/translations/en/*.ts` (`common`, `home`, `pages`, `forms`) | The same four files in `src/translations/zh`, `de`, `fr` |
| **Content**: capabilities, services, products, projects, programmes, sectors, news, legal texts | `src/data/*.ts`, each text written once as `{ ar: '…', en: '…' }` | `src/translations/<language>/content.ts`: a list of `'English text': 'translation'` pairs |

The interface files of every language are typed against the Arabic ones, so a missing or misspelled key is a
build error. The content translations are looked up by their English text. That keeps `src/data` simple (two
languages per text), but it means:

- **When an English text in `src/data` is changed or added, its translations must be added too**, with the new
  English text as the key, in `zh/content.ts`, `de/content.ts` and `fr/content.ts`. Until then the page shows the
  English text in those three languages.
- `npm run check:translations` lists exactly which texts are missing in which language, and which old entries
  are no longer used. `npm run dev` also prints a warning in the browser console for each missing text.
- Proper names (company names, product trade names, technologies) may be given the same value as the key.

**German word breaks.** German compounds can be longer than a narrow column. The German files therefore contain
soft hyphens (written `\u00AD`) at the joints of long compounds, for example `Unternehmens\u00ADmanagement\u00ADsysteme`.
They are invisible unless the word has to break. Add them the same way to new long German words. Page titles,
search and the prepared email remove them automatically.

**The Chinese, German and French texts were translated by an AI model for this delivery and have not been
reviewed by a native speaker.** Have each language read through before it is presented to a native audience;
see `docs/CONTENT-GAPS.md`.

### Adding a language

1. Add it to `LANGUAGES` in `src/i18n/languages.ts` (code, prefix, direction, names, locales) and to the
   `LanguageCode` type.
2. Create `src/translations/<code>/` with `common.ts`, `home.ts`, `pages.ts`, `forms.ts`, `content.ts` and
   `index.ts` (copy the German folder and translate), and add a loader in `src/translations/index.ts`.
3. Add the prefix to the small script in `index.html` and, for a script that needs its own font, a rule in
   `src/styles/index.css`.

Routes, the language menu, `hreflang` links and the sitemap are generated from the list.

## Editing content

Everything a content editor needs is in two places: `src/data` (facts and content) and
`src/translations` (labels, headings, introductions). No component has to be touched to add an item.

| To change …                                         | Edit …                               |
| --------------------------------------------------- | ------------------------------------ |
| Name, address, phones, email, webmail, map, social accounts, figures | `src/data/company.ts` |
| Vision, mission, values, strategic objectives, expertise             | `src/data/about.ts`   |
| The 22 capabilities and their 5 pillars                               | `src/data/capabilities.ts` |
| The 8 core services and the technology list                           | `src/data/services.ts` |
| Network services and the delivery approach                            | `src/data/networks.ts` |
| Innovation areas, development lifecycle, **showcase**, register of inventions | `src/data/innovation.ts` |
| Training programmes                                                    | `src/data/training.ts` |
| **Products**                                                           | `src/data/products.ts` |
| **Projects** (and their filter categories)                             | `src/data/projects.ts` |
| Sectors                                                                 | `src/data/industries.ts` |
| Group companies, clients, partners                                     | `src/data/partners.ts` |
| News                                                                    | `src/data/news.ts` |
| Careers (culture, areas, **open positions**)                           | `src/data/careers.ts` |
| Why us (10 points), methodology (10 stages)                            | `src/data/method.ts` |
| Privacy policy, terms of use                                           | `src/data/legal.ts` |
| Menus (header, mega-menu shortcuts, footer)                            | `src/data/navigation.ts` |
| Home hero slides, the software and hardware lists of section 5         | `src/data/home.ts` + `src/translations/*/home.ts` |
| Page titles, introductions, button labels, form messages               | `src/translations/<language>/` |

After any change to English text, run `npm run check:translations`.

### Adding a product

Add an object to the `products` array in `src/data/products.ts`. The home section, the products page,
the detail page, the site search and `sitemap.xml` pick it up automatically.

```ts
{
  slug: 'my-product',                      // becomes /products/my-product
  status: 'released',                      // 'released' | 'pilot' | 'in-development' | 'internal'
  icon: 'layers',                          // one of the icon names in src/components/ui/Icon.tsx
  logo: 'products/my-product-logo',        // optional: file under src/assets/images
  image: 'products/my-product',            // optional: main picture; without it a nameplate is drawn
  name: { ar: '…', en: '…' },
  tagline: { ar: '…', en: '…' },
  description: { ar: ['…', '…'], en: ['…', '…'] },
  features: { ar: ['…'], en: ['…'] },
  benefits: { ar: ['…'], en: ['…'] },
  industries: { ar: ['…'], en: ['…'] },
  technologies: ['Laravel', 'MySQL'],      // names, shown as they are in every language
  images: [{ key: 'products/my-product-photo', alt: { ar: '…', en: '…' } }],
  screenshots: [{ key: 'products/my-product-1', alt: { ar: '…', en: '…' } }],
  link: 'https://…',                       // optional official product page
}
```

(The `//` notes above are for this README only; the source files contain no comments.)

### Adding an invention, a research project or a prototype

Add an object to the `showcase` array in `src/data/innovation.ts`. It appears under its category on the home
page and on `/innovation`, and the "to be announced" label of that category is replaced by a count.

```ts
{
  slug: 'my-prototype',
  category: 'prototypes',   // 'inventions' | 'research-projects' | 'prototypes' | 'innovative-products'
                            // | 'engineering-solutions' | 'product-development' | 'innovation-lifecycle' | 'demonstrations'
  stage: 'prototype',       // 'research' | 'concept' | 'prototype' | 'pilot' | 'released'
  year: 2027,               // optional
  title: { ar: '…', en: '…' },
  summary: { ar: '…', en: '…' },
  image: 'photos/my-prototype',   // optional
  link: '/products/my-product',   // optional: a page of this site or an external address
}
```

The separate `inventions` array in the same file is the formal register (status such as filed or granted, and a
reference number). Use it only for inventions that have such a record. Enter only documented facts in both lists.

Projects (`projects.ts`), news (`news.ts`), job openings (`careers.ts`) and partners (`partners.ts`) work the
same way. The types in `src/types/index.ts` describe every field, so the editor and the build flag anything
missing. Optional project fields (`objectives`, `technologies`, `deliverables`, `outcomes`) appear on the page as
soon as they are filled in.

## Content notes

Where the supplied material did not contain a piece of company information, the site does **not** invent it.
Instead the page shows a dashed, amber "Content note" that says what is missing and which file to edit.
Empty lists (showcase, register of inventions, job openings, partnership categories) show a proper empty state.

- Notes are **visible by default**, so that nobody presents unconfirmed content by accident.
- To hide them, create a `.env` file (copy `.env.example`) with `VITE_SHOW_CONTENT_NOTES=false`
  and run `npm run build` again. Only the notes disappear; the page content stays as it is,
  so do this once the items in `docs/CONTENT-GAPS.md` have been dealt with.

## Images and brand assets

- **Logo** — `src/assets/logos/`. The emblem was vectorised from the supplied logo image (colour and reversed
  versions), so it stays sharp at any size. The company name beside it is live text. If the original vector
  artwork (AI / SVG) is available, replace the two SVG files with it.
- **From the current website** — the group-company logos (`images/partners`), the Vision 2030 and
  "كيف نكون قدوة؟" marks (`images/brand`) and the six project covers (`images/projects`, captured from the live sites).
- **Photographs** — `images/photos`, 36 stock photographs from Unsplash, each in two sizes. They are
  illustrative: they do **not** show the center's premises, staff, equipment, products or projects, and the
  footer says so. No photograph with an identifiable person or a visible third-party brand was used.
  [`docs/IMAGE-CREDITS.md`](docs/IMAGE-CREDITS.md) lists every file with its photographer, source and licence,
  and explains how to replace one.
- **Products** — no product photographs or screenshots were supplied, so each product is shown with a nameplate
  drawn by the site (`src/components/common/ProductPlate.tsx`). It is replaced by the product's own `image`,
  `images` and `screenshots` as soon as they are added.
- **Adding an image** — put a `.webp` (or `.jpg`, `.png`, `.svg`) file anywhere under `src/assets/images/` and
  refer to it by its path without the extension, for example `projects/my-project`. A second file named
  `my-image.sm.webp` (960 px wide) is used automatically on small screens. Recommended sizes: 1920 × 1080 for
  hero-size images, 1440 × 810 for the others, 1200 × 750 for project covers. All images are lazy-loaded except
  the first hero image and page headers.
- **Icons and sharing image** — `public/favicon.svg`, PNG icons, `og-image.jpg` (1200 × 630) and `site.webmanifest`.

## Design system

Tokens are defined once in `src/styles/theme.css` and used through Tailwind classes.

- **Colour** — taken from the logo: navy `#2B3D55` (scale `navy-50…950`), gold `#C8A95A` (`gold-50…800`),
  royal blue `#233762` (`royal-300…600`), a warm off-white `sand-50…200`, plus `ink`, `body`, `muted`, `line` and
  status colours. Sections are white, paper, sand, navy or deep navy (`tone` on `Section`). Inside dark sections
  the class `on-dark` switches the semantic variables (`--c-heading`, `--c-text`, `--c-link` …) so components need
  no dark variants; `on-light` switches them back inside a light panel placed on a dark area.
- **Type** — sizes `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-lead`, `text-figure`, fluid between
  phone and desktop, with line heights tuned separately for Arabic, Chinese and the Latin-script languages.
  Body text is 18 px.
- **Brand marks** — both drawn from the logo, in `src/components/ui/Brand.tsx`: the gold circuit trace with a 45° jog
  (`TraceMark`, `TraceLine`), which marks section labels, and the outline of the eight-point star (`StarMark`),
  used small on the loader, empty states, the 404 page and the vision, mission and values pages.
- **Layout** — container `container-site` (88rem), hairline rules instead of boxes (`.rule-grid`), full-width
  photo bands, and square corners with radii of 1–8 px.
- **Components** (`src/components/ui`) — `Button`/`ButtonLink`/`ArrowLink` (gold, navy, outline, outline-light,
  ghost; sm/md/lg), `Section` + `SectionHeading` (stacked or split) + `Kicker`, `Badge`, `Dialog` (native
  `<dialog>`: centre, top or drawer), `Tabs`, `FilterChips`, `TextField`/`TextArea`, `SmartImage`, `EmptyState`,
  `Spinner`, `PageLoader`, `ContentNote`, `Logo`; page-level blocks in `src/components/common` (`PageHeader` +
  `Breadcrumbs`, `CheckList`, `InfoCard`, `IconTile`, `CtaBand`, `DetailLayout`, `Gallery`, `ProductPlate`).
- **Motion** — short fades and rises when blocks enter the view, counters, the slow drift of the hero image, the
  hero cross-fade and menu/drawer transitions. Everything is disabled under the operating system's
  "reduce motion" setting, and the hero slider can be paused.
- **Class names** — `cn()` (`src/utils/cn.ts`) only joins class names. Components expose options
  (`tone`, `size`, `layout`, `fill` …) for their variants; do not try to override a component's own
  classes through `className` with a conflicting utility.

## Contact form

The form (`src/components/common/ContactForm.tsx`) validates in the browser (required fields, email format,
message length, consent), shows messages in the page language, moves focus to the first problem and contains
a hidden honeypot field against automated submissions. **Delivery is one of two real mechanisms**, chosen by
configuration in `src/services/contact.ts`:

1. **Email application (default, no server needed).** With `VITE_CONTACT_ENDPOINT` empty, pressing "Send"
   opens the visitor's own email application with the message already written and addressed to the company
   email (`mailto:`). The confirmation panel also offers "open again" and "copy the message" for visitors who
   use webmail. Nothing is sent by the website itself, and the form says so next to the button.
2. **Your own endpoint.** Set `VITE_CONTACT_ENDPOINT=https://…` and rebuild. The form then sends:

   ```
   POST <endpoint>
   Content-Type: application/json

   {
     "inquiry": "general" | "business" | "partnership" | "consultation" | "training" | "careers",
     "name": "…", "organization": "…", "email": "…", "phone": "…",
     "subject": "…", "message": "…",
     "lang": "ar" | "en" | "zh" | "de" | "fr",
     "page": "/contact"
   }
   ```

   Any `2xx` response is treated as success; anything else shows the failure message with the email address.
   The endpoint must: validate the fields again on the server, allow the site's origin (CORS) if it is on
   another domain, rate-limit and protect against spam, and deliver the message (email / CRM / ticketing).
   **This endpoint is not part of this project** — until it exists, keep mechanism 1.
   The center's own support ticketing system would be a natural target.

Links such as `/contact?type=training` preselect the enquiry type.

## Search

The search dialog (magnifier icon, or `Ctrl`/`⌘` + `K`) searches the same content the pages display:
pages, capabilities, services, training programmes, products, projects, sectors and news, in the current
language, with Arabic letter normalisation (أ/إ/آ → ا, ة → ه, ى → ي, diacritics ignored). It runs entirely
in the browser from `src/utils/search.ts`; there is no search server.

## SEO

- Each page sets its own title, description, canonical link, `hreflang` alternates (ar, en, zh-Hans, de, fr and
  x-default), Open Graph and Twitter tags through `useSeo()` (`src/hooks/useSeo.ts`).
- Structured data: `Organization` (home, contact), `BreadcrumbList` (every inner page), `NewsArticle` (news).
- `sitemap.xml` (all 295 addresses with their alternates) and `robots.txt` are written at build time from
  `src/routes/sitemap.ts`, so new products, projects, programmes and news are included automatically.
  Set `VITE_SITE_URL` to the real address before building.
- Semantic landmarks and one `<h1>` per page; images have fixed aspect ratios (no layout shift) and are lazy-loaded;
  pages are split into separate files and loaded on demand; fonts are self-hosted `woff2`.
- Unknown addresses render the 404 page with `noindex`.

**Limitation to be aware of:** this is a client-rendered single-page application, as the requested stack implies.
Search engines that run JavaScript (Google, Bing) see the per-page tags. Link previews in WhatsApp, X,
LinkedIn and similar do not run JavaScript, so a shared link to any page shows the site-wide Arabic title,
description and image from `index.html`. If per-page previews matter, add a prerendering step at build time
(the route list in `src/routes/sitemap.ts` is ready for it) or serve the site through a prerender service.

## Accessibility

Built to WCAG 2.2 AA: skip link, landmarks, logical heading order, visible focus, full keyboard operation
(menus, the language menu, tabs with arrow keys, dialogs with focus trap and `Esc`), form labels and error
messages tied to their fields, `aria-live` announcements, colour contrast of at least 4.5:1 for text, targets
of at least 24 px, reduced-motion support, a pausable slider, and correct `lang`/`dir` on every page. Each
entry of the language menu is written and marked up in its own language.

## Deployment

`npm run build` produces a static site in `dist/`. Upload the **contents** of `dist/` to any static host.
Because pages are routed in the browser, the server must answer unknown paths with `index.html`:

- **Apache / cPanel** (the current hosting): `dist/.htaccess` is included. Upload it together with the other
  files (it is a hidden file; enable "show hidden files"). Its blocks, in order:
  1. leave `/webmail`, `/cpanel`, `/whm` and `/.well-known` to the server;
  2. forward the old `/ar` addresses to the same page without the prefix;
  3. serve real files and folders as they are;
  4. answer every other address with `index.html` (this is what makes `/de/products` work on reload);
  5. cache fingerprinted files for a year, icons and the sharing image for a week, and never cache HTML,
     the sitemap, `robots.txt` or the manifest;
  6. set `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy`;
  7. compress text files and declare the content types of `.webmanifest`, `.woff2` and `.webp`.
- **nginx**

  ```nginx
  location / {
    try_files $uri $uri/ /index.html;
  }
  location /assets/ {
    add_header Cache-Control "public, max-age=31536000, immutable";
  }
  ```

- **Netlify / Cloudflare Pages**: `dist/_redirects` is included (one rule: every address → `index.html`).
- **Sub-folder** (for example `https://example.com/new/`): set `VITE_BASE_PATH=/new/` in `.env`, rebuild, and in
  `.htaccess` change `RewriteBase /` to `RewriteBase /new/` and `/index.html` to `/new/index.html`.

Files under `/assets/` have a fingerprint in their name and can be cached for a year; `index.html` must not be cached.

## Environment variables

Copy `.env.example` to `.env` and adjust. All are optional. Rebuild after a change.

| Variable                   | Default                   | Purpose                                                              |
| -------------------------- | ------------------------- | -------------------------------------------------------------------- |
| `VITE_SITE_URL`            | `https://hidayatecho.com` | Public address without a trailing slash. Used in canonical links, `hreflang` links, sharing tags and the sitemap. |
| `VITE_BASE_PATH`           | `/`                       | Folder the site is served from, with leading and trailing slash, for example `/new/`. |
| `VITE_CONTACT_ENDPOINT`    | *(empty)*                 | Address that receives the contact form as JSON. Empty: the form opens the visitor's email application. |
| `VITE_SHOW_CONTENT_NOTES`  | `true`                    | `false` hides the amber content notes.                               |

## Source code conventions

- **No comments.** The source and configuration files contain no comments, TODO markers or placeholder code, as
  the brief requires. Explanations are in this README and in `docs/`.
- **Lint exceptions** are listed per file in `.oxlintrc.json` instead of inline directives: pointer handlers on
  the header and hero containers (they pause menus and the slider; the same actions are available by keyboard),
  the backdrop click of `Dialog`, one scroll effect in `SiteLayout`, and the Google map frame on the contact page
  (Google's embed does not work inside a sandboxed frame; it is loaded only on request).
- **TypeScript** is strict, with `verbatimModuleSyntax`; `@/` points to `src/`.
- **Generated at build time**, not stored in the project: `sitemap.xml` and `robots.txt` (`vite.config.ts`).

## What was tested

On the production build (`npm run build`, served with `npm run preview`), with headless Chrome, before delivery:

- `npm run build` (TypeScript strict + Vite), `npm run lint` and `npm run check:translations`: no errors or warnings.
- **Every address** in `sitemap.xml` (59 pages × 5 languages = 295) plus eight not-found addresses, at 1440 px and
  390 px (606 page loads): no console errors or warnings, no failed requests, no broken images, one `<h1>` per page,
  no duplicate ids, no unnamed buttons or links, the right `lang` and `dir`, a title, description, canonical link
  and six `hreflang` links on every page, and every internal link, in-page anchor and language link resolves.
- **Layout** on all 295 pages at 320, 390, 768, 1024, 1280, 1440 and 1920 px: no horizontal overflow, no text wider
  than its box, no squeezed fixed-size elements and no content cut off by its container.
- **Translation completeness**: every visible text, label and attribute on the Chinese, German and French pages was
  compared with the English source. The only Latin-script text left on those pages is proper names (companies,
  organisations, technologies). All 907 content texts have a translation in each of the three languages.
- **axe-core** (WCAG 2.x A/AA and best-practice rules) on all 295 pages at 1440 px, and on the Arabic and German
  pages at 390 px: no violations.
- **Text over photographs.** axe cannot judge text placed on an image, so the contrast of every line of text was
  measured against the pixels actually behind it, on 28 pages at 1440 px and 14 pages at 390 px (the home page in
  four languages and one page of every kind): every line reaches 4.5:1, or 3:1 for large text.
- **84 interaction checks**: skip link, hero slider and pause, dropdown and mega menu (pointer and keyboard), search
  in all five languages, project filters and empty state, capability pillars (arrow keys, Home, End), counters,
  gallery dialog, contact form (messages in the page language, focus, prepared email, copy, reset), map on request,
  the language menu (open, Escape, outside click, each language keeps the current page, the choice is saved and
  applied on the next visit, choosing Arabic again sticks), deep links, 404, back to top, the old `/ar` address and
  old anchors, the mobile drawer and its language list.
- On the **development server** (`npm run dev`): the same interaction checks, and a load of every Arabic, German and
  Chinese page, with no React warning or other console message.
- A clean copy of the project taken from the ZIP (no `node_modules`) was installed with `npm install`, built, linted
  and run with `npm run dev`. A sub-folder build (`VITE_BASE_PATH=/new/`) with the content notes hidden was checked
  as well.
- No comment, `TODO` or placeholder marker in any source or configuration file.

What was **not** tested: the Chinese, German and French texts by native speakers; delivery of real email (it depends
on the visitor's email application and on the company mailbox); the Google map itself (the test environment has no
access to Google); real phones, tablets and screen readers; browsers other than Chrome; Chinese pages rendered with a
device's own Chinese font (the tests used the bundled Noto Sans SC); and the Apache configuration on the actual server.

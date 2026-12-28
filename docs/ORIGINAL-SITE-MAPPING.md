# The current website and where everything went

Analysis of `https://hidayatecho.com` (English) and `https://hidayatecho.com/ar` (Arabic), read on
26 December 2026. It is a single page with five anchors. Everything on it is accounted for below.

`hidayatech.com`, the domain used in the page's email address and WebMail link, no longer hosts the
company: it redirects to a domain-marketplace "for sale" page.

## Identity kept

| Element | Current website | New website |
|---------|-----------------|-------------|
| Logo | Eight-point star emblem with dish, "الهداية" | Same emblem, vectorised (`src/assets/logos`), colour and reversed versions |
| Navy | Header `#2b3f58` | `navy` scale built around `#2B3D55` (`src/styles/theme.css`) |
| Gold | Accents `#caae5a` | `gold` scale built around `#C8A95A` |
| Light band | `#f5fafe` | `navy-50` `#F3F6FA` |
| Dark footer | `#303030` | Deep navy `#0A1422`, so the footer belongs to the same palette |
| Tagline | "Tecnology Projects and more .." / "مشاريع تقنية وأكثر .." | Footer tagline, spelling corrected |
| Motifs | — | The circuit trace and the outline of the eight-point star, both drawn from the logo |

## Content and links

| Current website | New website |
|-----------------|-------------|
| **Menu → Home** (`#hero`) | Logo link and `/`. `#hero` scrolls to the top. |
| **Menu → About** (`#about`) | Home "About" section (`/#about`) and the page `/about` |
| **Menu → Services** (`#services`) | `/services` (the eight services) and `/capabilities`. `#services` scrolls to the capabilities section. |
| **Menu → Our Business** (`#portfolio`) | `/projects`. `#portfolio` scrolls to the projects section. |
| **Menu → Contact** (`#contact`) | Home contact section (`/#contact`) and `/contact` |
| **Menu → WebMail** (`hidayatech.com/webmail`, dead) | "Webmail / بريد الموظفين" in the header (wide screens), the About dropdown, the mobile menu and the footer → `hidayatecho.com/webmail` |
| **Menu → عربي** (`/ar`) | Language menu. Arabic is now the default at `/`, English at `/en`, Chinese at `/zh`, German at `/de`, French at `/fr`; `/ar` forwards to `/`. |
| Hero title (company name) and tagline | Header and footer lockup; hero headlines are new |
| Vision 2030 mark, "كيف نكون قدوة؟" mark | Card in the company introduction on the home page (`alignmentMarks` in `src/data/home.ts`) |
| Strip of six group-company logos | Home partnerships section, `/about`, `/partnerships` |
| About: "Our projects speak well of us" / "مشاريعنا تتحدث عنا" | Title of the company introduction on the home page |
| About: Web Development, Cloud Servers, Block Storage, Security | Four of the eight services on `/services` |
| Counters: 30 Websites, 18 Technical Projects, 1000 Employees | Figures row in the company introduction on the home page, and `/about` (to be confirmed) |
| Services: Apps, Lightning fast networking, Startup Software Development, Custom Web Application Development | The other four services on `/services` |
| Software: Laravel, MySQL, C# .Net, SQL Server, Angular, HTML, CSS, JavaScript | "Technologies we work with" on `/services` |
| Our Business: filters All / Al Hidaya / IFFHS / Football Family | Same client filter on `/projects`, plus a category filter; the home page shows the six projects together |
| — AL Hidaya Global Group → alhidaya.com | `/projects/al-hidaya-global-group` with the live link |
| — IFFHS → iffhs.com | `/projects/iffhs` |
| — Football Family → football-family.net | `/projects/football-family` |
| — Jeddah Rivage → jeddahrivage.com | `/projects/jeddah-rivage` |
| — ALHidaya Uzb. Airlines → alhidayauzairlines.com | `/projects/al-hidaya-uzbekistan-airlines` |
| — ALHidaya United Engineering Consulting → hidaya-eng.com | `/projects/hidaya-united-engineering-consulting` |
| Contact: Faisal Bin Fahd Street, Jeddah, Saudi Arabia | Contact page, home contact section, footer, structured data |
| Contact: +966 12 6589030, +966 12 6552309 | Same places, as click-to-call links |
| Contact: info@hidayatech.com | Same places (flagged: see `CONTENT-GAPS.md` 1.1) |
| Google map of the office | `/contact`, loaded when the visitor asks for it, with an "open in Google Maps" link |
| Footer: © Alhidaya Information Technology, "Designed by Alhidaya Information Technology" | Footer copyright and "designed and developed by" line |
| Footer: four social icons with empty links | Hidden until addresses are supplied (`company.ts` → `social`) |

## Supplied material

| Item | What it is | How it was used |
|------|------------|-----------------|
| Requirements document | The brief for this website | Page list, section list, capability / service / programme / sector names |
| Second requirements document | The brief for version 2 | Redesign, removal of satellite imagery, six added capabilities, innovation showcase categories, product fields, three added languages, order of the home page |
| Logo image | The center's logo | Vectorised emblem, palette, motifs |
| `hidayatech_ticketing` database dump | A Laravel help-desk application: tickets with categories, statuses and resolutions, a knowledge base, user roles, Arabic/English and light/dark settings. Test rows only. | Described as the product "Support ticketing system" (`src/data/products.ts`). No data from it is used. |
| `hidayatech_it` database dump | A Laravel live-chat application: conversations between customers and administrators with text, file and image messages, unread counters and read status. Test rows only. | Described as the product "Live chat system". No data from it is used. |

Neither database contains website content, so all content comes from the current website and the brief.

## Not carried over

See `CONTENT-GAPS.md`, section 4: unverifiable figures and specifications in the service texts, the dead
WebMail link, the stock server-room illustration (copy in `docs/original-site/`) and one spelling mistake.

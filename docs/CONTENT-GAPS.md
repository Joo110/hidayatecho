# Content to confirm or supply before launch

The website shows only information found on the current website (`hidayatecho.com`) or in the supplied
material (the two requirements documents, the logo and two database dumps). Nothing was invented to fill a gap:
no certifications, patents, awards, contracts, endorsements, partners, client names, project results or figures.

Items marked **(v2)** are new in the second version of the site (redesign, six added capabilities, innovation
showcase, five languages).

Where information was missing, one of three things was done, and each case is listed below:

- **Carried over, to be confirmed** — taken as it is from the current website, but it looks doubtful.
- **Drafted, to be approved** — wording written for the new site (for example the vision statement).
  It makes no factual claim about the past, but it speaks for the center and needs management approval.
- **Left empty** — the section exists and works, and shows an empty state until real entries are added.

On the pages themselves these places carry a dashed amber "Content note". The notes are hidden with
`VITE_SHOW_CONTENT_NOTES=false` (see the README).

---

## 1. Fix before anyone relies on the site

| # | Item | What the site shows now | What is needed | Where to change it |
|---|------|-------------------------|----------------|--------------------|
| 1.1 | **Email address** | `info@hidayatech.com`, as on the current website. The domain `hidayatech.com` is currently listed for sale on a domain marketplace, so messages to it may not be delivered. The contact form and every email link use this address. | The working address (presumably on `hidayatecho.com`). | `src/data/company.ts` → `email` |
| 1.2 | **The three figures** | 30 websites · 18 technical projects · 1,000 employees, as shown by the counters on the current website. | Confirmation of each figure, the employee count in particular. Delete a line to hide a figure; with an empty list the band shows only the descriptive highlights. | `src/data/company.ts` → `stats` |
| 1.3 | **Official name** | Follows the logo: مركز الهداية التقني للاتصالات وتقنية المعلومات / Hidaya Techo Center for Communication & Information Technology. The current website also uses "شركة الهداية التقنية للإتصالات وتكنولوجيا المعلومات" (Arabic page title) and "Alhidaya Information Technology" (footer). | The registered name in both languages. | `src/data/company.ts` → `name`, `shortName`, `descriptor`; `src/translations/*/common.ts` → `meta`; `index.html` |
| 1.4 | **Vision 2030 mark** and the "كيف نكون قدوة؟" mark | Shown in the band under the home hero, as on the current website. | Confirmation that the center may display the Vision 2030 identity (its use is governed by brand guidelines). Remove an entry to hide a mark. | `src/data/home.ts` → `alignmentMarks` |
| 1.5 | **Privacy policy and terms of use** | Drafted to match what the site actually does (contact form, language preference, map on request). | Legal review. | `src/data/legal.ts` |
| 1.6 | **Logo artwork** | The emblem was vectorised from the supplied image. In that image the small Arabic line under the emblem contains a spelling slip (it reads «الهحاية»), so the site sets the name as live text beside the emblem instead. | The original vector logo (AI / SVG / PDF) with the corrected line. | `src/assets/logos/` |
| 1.7 | **Hardware, electronics and prototyping capabilities** (v2) | Pages for hardware engineering, electronics engineering, and prototyping and product engineering, a "Hardware and electronics" pillar, a hero slide and a home section about hardware. They were added because the second requirements document lists them. The current website and the supplied material document software, web, hosting and network work only. The pages describe how such work is carried out; they name no laboratory, equipment, product, client or past project. | Confirmation that the center offers each of these services, before the site is shown to anyone who may rely on it. Remove what it does not offer: delete the entry in `capabilities`, and its slug from `hardwareTrack`. | `src/data/capabilities.ts`, `src/data/home.ts` |
| 1.8 | **Chinese, German and French texts** (v2) | Complete translations of every page, prepared by an AI model from the English text. They were checked for completeness and layout, not reviewed by native speakers. | A read-through by a native speaker of each language, legal pages included, before the site is presented in that language. | `src/translations/zh`, `de`, `fr` |
| 1.9 | **Photographs** (v2) | 36 stock photographs from Unsplash (circuit boards, code, network equipment, laboratories, training rooms, Jeddah). The footer states that photographs are illustrative. | (a) Open each source link in `docs/IMAGE-CREDITS.md` once and confirm the licence line; only one photo page was opened individually. (b) Replace them with photographs of the center's own work when available. | `src/assets/images/photos/`, `docs/IMAGE-CREDITS.md` |
| 1.10 | **The dish in the logo** (v2) | The second requirements document asks for all satellite imagery to be removed and also says not to change the brand identity. All illustrations and icons of that kind are gone; the logo, whose emblem contains a small dish, was left exactly as supplied. | A decision by the center. A logo without the dish needs new artwork from the brand owner. | `src/assets/logos/` |

## 2. Drafted wording that needs approval

| # | Item | Basis | Where |
|---|------|-------|-------|
| 2.1 | Vision, mission, six values, five strategic objectives, areas of expertise | Not present on the current website. Written as a proposal. | `src/data/about.ts` |
| 2.2 | Home hero headlines (five slides) and section introductions (v2: rewritten for the new sections) | New wording. The lines "مشاريعنا تتحدث عنا" and "مشاريع تقنية وأكثر" are from the current website. | `src/translations/*/home.ts` |
| 2.3 | The 22 capabilities: descriptions, scope, client outcomes. Six are new (v2): hardware engineering, electronics engineering, prototyping and product engineering, enterprise software solutions, technology consulting, knowledge transfer. | The capability names come from the two requirements documents; the descriptions are general statements of method. Remove any capability the center does not offer (see also 1.7). | `src/data/capabilities.ts` |
| 2.4 | Network services (9), innovation areas (9), training programmes (9), "why us" (10), methodology (10) | Same: names from the requirements document, descriptions drafted. | `src/data/networks.ts`, `innovation.ts`, `training.ts`, `method.ts` |
| 2.5 | Sectors (10) | The list comes from the requirements document, which says it depends on the center's actual experience. The pages describe what each sector needs and what is offered; they do not claim past work. Trim the list to real experience. | `src/data/industries.ts` |
| 2.6 | The eight core services | These are the services of the current website, reworded. See 4.1 for what was left out. | `src/data/services.ts` |
| 2.7 | News item "launch of the new website", dated 27 December 2026 | Written for the handover; it describes this website only. Adjust the date and wording, or remove it. | `src/data/news.ts` |
| 2.8 | Careers page: "working at the center" and specialisations of interest | Drafted. | `src/data/careers.ts` |
| 2.9 | Statement that the work is aligned with Vision 2030 goals (card in the company introduction) | Drafted to accompany the mark the current website displays. | `src/translations/*/home.ts` → `intro` |
| 2.10 | Innovation showcase (v2): the eight category names and their one-sentence descriptions, and the section introduction | Category names from the second requirements document; the descriptions define each category in general terms and state no achievement. | `src/data/innovation.ts` → `showcaseCategories`; `src/translations/*/home.ts` → `inventions` |
| 2.11 | "Partnership opportunities" panel in the home contact section (v2) | Drafted invitation to propose a partnership; it names no partner. | `src/translations/*/home.ts` → `contact` |

## 3. Information that was not available (left empty or marked)

| # | Item | What the site does | Where to add it |
|---|------|--------------------|-----------------|
| 3.1 | Year of establishment, history, milestones | "Our background" states only what the current website supports; a note asks for the rest. | `src/translations/*/pages.ts` → `about.historyText` |
| 3.2 | **Our developed products** | Two products are listed. They were derived from the two supplied databases (a support ticketing system and a live chat system): features come from the tables and fields, not from a product brief. Status is set to "in internal use". Technologies are given as Laravel, PHP and MySQL, which is what the database dumps show. No logo, photograph, screenshot or official link was supplied, so each product is shown with a drawn nameplate. | Confirm trade names, status and technologies; add logos, images, screenshots, official links and any other products in `src/data/products.ts` |
| 3.3 | Project details | Each of the six projects shows its client, type, what can be seen on the live website, and a link. Objectives, technologies, deliverables, outcomes and dates are not shown. | `src/data/projects.ts` (optional fields appear automatically) |
| 3.4 | Network, infrastructure, training or transformation projects | None documented; the networks page says so in a note. | `src/data/projects.ts` |
| 3.5 | Inventions, patents, research projects, prototypes, demonstrations | The showcase (eight categories) and the register of inventions are both empty and say so: every category reads "to be announced". | `src/data/innovation.ts` → `showcase` (anything to present) and `inventions` (formal register); see README → "Adding an invention" |
| 3.6 | Strategic, technology, academic and research partners | No names are listed; each category shows "none announced yet". Only the group companies and the six portfolio clients from the current website appear. | `src/data/partners.ts` |
| 3.7 | Social media accounts | The current website has four icons with empty links, so no icons are shown. | `src/data/company.ts` → `social` |
| 3.8 | Job openings | None; the page offers to send a CV by email. | `src/data/careers.ts` → `openings` |
| 3.9 | Training dates, durations, certificates | Not shown. | `src/data/training.ts` |
| 3.10 | Photography of premises, team, events, products | None was supplied. The site uses stock photographs of technology subjects (see 1.9); none of them shows, or is captioned as, the center's premises, staff, equipment, products or projects. | `src/assets/images/photos/` (see README → Images) |
| 3.11 | Working hours, P.O. box, commercial registration | Not on the current website; not shown. | `src/data/company.ts` and `ContactDetails` |
| 3.12 | A server endpoint for the contact form | Optional. Without it the form prepares the message in the visitor's email application. | README → Contact form |

## 4. Deliberately not carried over from the current website

| # | Item | Reason |
|---|------|--------|
| 4.1 | Specific figures and specifications in the service texts: years of experience, a count of several hundred projects, storage volume sizes, network speeds, and a product name belonging to a hosting company | Much of that text appears to match the published marketing copy of other companies, and the figures could not be verified as the center’s own. The services themselves are kept. Add verified figures in `src/data/services.ts`. |
| 4.2 | The link `hidayatech.com/webmail` | It no longer works (see 1.1). The site links to `hidayatecho.com/webmail`, which does answer. Confirm this is the mailbox staff should use. |
| 4.3 | The server-room illustration from the About section | A low-resolution stock illustration, not the center's facility. A copy is kept in `docs/original-site/`. |
| 4.4 | Spelling "Tecnology Projects and more .." | Corrected to "Technology projects and more". |
| 4.5 | The 3D illustrations of version 1 (dishes, globe, orbit lines, data hall and others) and the star-lattice background (v2) | Removed at the request of the second requirements document and replaced by photographs. |

## 5. Things to know that are outside the website

- **Database dump — passwords.** The `users` table in the supplied support-ticketing database dump stores
  account passwords as readable text, alongside staff email addresses and phone numbers. None of that data is
  used anywhere in this project. Those passwords should be changed, passwords should be stored hashed
  (Laravel's `Hash` does this), and the dump should not be circulated.
- **Project screenshots.** The covers were captured from the live websites. For IFFHS and Football Family they
  are cropped to the parts of the screen without photographs of players, to avoid third-party image rights.
  Replace them with approved screenshots if you prefer (`src/assets/images/projects/`).
- **Old addresses.** `/ar` and the anchors `#about`, `#services`, `#portfolio`, `#contact` of the current
  one-page site keep working on the new site.

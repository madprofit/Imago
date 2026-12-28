# IMAGO Marketing website — revisions v2

## What the app does and who uses it

A responsive one-page website for IMAGO Marketing. Prospective clients use it to understand the firm's services and contact the firm.

## Tech stack

- Language: TypeScript
- Framework: Next.js App Router
- Styling: CSS with the existing brand tokens and responsive layouts
- Database and authentication: None
- Hosting and preview: Vercel
- Animation: Existing butterfly canvas script for a time-driven loop; GSAP for the site's existing restrained entrance animations
- Contact delivery: Existing server-side Resend integration; form fields are not stored by the site

## Pages and user flows

- One public page with an overlaid navigation, hero, services section, Contact section, and footer.
- The navigation has About and Contact links. About scrolls to the services section.
- The hero has one Start a conversation button that scrolls to Contact.
- The contact form keeps its existing fields and behavior.

## Data models and storage

- No persistent data models or storage.
- Contact form fields are sent to the server only on submission and are not stored by the site.
- `RESEND_API_KEY` remains a private server environment variable.

## Third-party services

- Geist via Google Fonts for body text, navigation, buttons, forms, and service descriptions.
- GSAP with ScrollTrigger and `@gsap/react` for restrained page entrance motion, respecting reduced-motion preferences.
- The supplied `public/IMAGO_butterfly.svg` artwork is used by `public/butterfly-loop.js`.
- Resend sends contact form messages to hope@imagomarketing.com when configured.
- Vercel provides a preview deployment for the revision branch; these changes are not merged to production.

## Revision scope and acceptance criteria

- **R1:** Remove the hero eyebrow and close the resulting space above the wordmark.
- **R2:** Per client decision (Dec 28), the sole H1 is the official stacked wordmark artwork `public/imago-wordmark-vertical-white.svg` (IMAGO over MARKETING) with alt text “IMAGO MARKETING”, sized to fit the hero text column at every width with no horizontal overflow. This replaces the brief's one-line requirement. Live-text “IMAGO MARKETING” in Source Serif 4 Bold remains as a fallback if the file is missing.
- **R3:** Set the hero paragraph to: “Clear marketing and public relations direction and support, with guidance through every stage of your organization's growth.”
- **R4:** Change the navigation and hero primary CTA labels to “Start a conversation”; retain their Contact destination and styles.
- **R5:** Make the hero a normally scrolling, one-viewport section. Replace scroll-driven butterfly motion with a seamless, slow time-driven fold-and-open loop (roughly 10–14 seconds per cycle), gentle camera/light movement, off-screen and hidden-tab pausing, and a still frame for reduced motion. Preserve the existing artwork, color, crop, zoom, composition, scrim, and text readability.
- **R6:** Replace About content with the specified “What does IMAGO Marketing do?” H2 and the ten service cards exactly as listed in `imago-revisions-v2.md`, with no intro paragraph. Use white cards with a 1px light border, 3px brand-blue top border, about 12px corners, generous padding, no resting shadow, blue hover border, and a 3/2/1 responsive grid.
- **R7:** Use “IMAGO Marketing” in running text and metadata, except all-caps hero artwork/text and unchanged logo artwork. Before edits, list every affected “IMAGO” occurrence and wait for approval.
- **R8:** Search case-insensitively for “principal” and “principle”; after R1/R3/R4, report remaining matches and wait for approved replacement wording rather than inventing copy.
- **R9:** Per client decision, use the mark-only logo (`public/imago-flat-logol-blue.svg`, no words) in the nav and footer: white on the blue hero, brand blue on the solid nav and footer. ~36px tall on desktop/tablet, ~28px on phones (≤809px). Align its left edge with the hero wordmark. Hide the nav CTA at widths up to 480px.
- **R10:** Before adding structured data, show the proposed Organization/ProfessionalService JSON-LD with the exact description and ten R6 services, no address, and wait for approval. Update title to “IMAGO Marketing | Marketing & Public Relations Firm” and meta description to the exact string in `imago-revisions-v2.md`.
- **R11:** Remove the How we work link, hero secondary CTA, section, and unused anchors while preserving shared styles still needed elsewhere.
- **R12:** Use Source Serif 4 Bold (the logo-typeface stand-in) for section headings, service card titles, and Contact headings; retain Geist for all body, navigation, form, and button text.
- Preserve the contact form and footer except for the explicitly requested brand-name, terminology, and Contact heading type changes. Do not add location, testimonials, results, case studies, or new services.
- All ten services and hero copy are semantic HTML text in the initial response; exactly one H1; no broken anchors; text contrast remains accessible; reduced-motion users see a static butterfly and visible page content.
- Keep each requested item in order, show the proposed change before applying it, and wait for approval. Do not change anything beyond R1–R12; stop and ask if an item would require an out-of-scope change.
- Create/use branch `revisions-v2`, preserve any pre-existing uncommitted changes, push the branch for Vercel preview, and do not merge to production.
- Run the requested responsive, accessibility, runtime, build, lint, and preview checks. Report every item R1–R12 as done or skipped with a reason.

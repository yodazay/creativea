# talent.tn — Creator marketplace preview

A modular, responsive front-end MVP for a Tunisia-first creator discovery and collaboration marketplace. This rebuild replaces the previous single-file prototype with separate data, application logic, styles, a local brand asset and a dependency-free Node development server.

## Run locally

The application uses native JavaScript modules, so serve the folder over HTTP rather than opening the HTML file directly. Node.js 18 or newer is required.

```bash
cd talent-tn
pnpm install
pnpm dev
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). The project has no runtime dependencies or build step. If you do not use pnpm, `npm run dev` starts the same local server.

## Publish with GitHub Pages

The `.github/workflows/pages.yml` workflow builds and deploys the static files to GitHub Pages whenever a commit is pushed to `main`, or when the workflow is run manually. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The build creates route entry points for direct links and refreshes and supports project URLs such as `https://<owner>.github.io/Creativea/`.

GitHub Pages sites are publicly accessible, even when their source repository is private. Publishing from a private repository may require a GitHub plan that supports Pages for private repositories.

## Included in this rebuild

- Editorial landing page with distinct brand and creator journeys
- Responsive layout for mobile, tablet and desktop breakpoints
- Light and dark themes, with the preference saved locally
- English, French and Arabic interface controls, including RTL document direction
- Creator directory with search, filters, sorting and URL-synchronised filter state
- Shareable creator profile URLs using the `?creator=<slug>` query parameter
- Creator profiles with portfolio concept tiles, sample packages/rates and metric methodology notes
- Save/shortlist interactions, shareable shortlist links and side-by-side comparison for up to three creators
- Gifting opportunities board with detail and sample application flows
- Campaign brief wizard with three steps, validation, local draft autosave and resume
- Creator application form
- Distinct brand and creator process tabs, pricing proposal, trust principles and FAQ
- Accessible native dialogs, keyboard dismissal, visible focus styles, skip link and live result announcements
- No hotlinked portrait photography, invented client logos, live testimonials or unlabelled verification badges

## Important product limitations

This is still a **static front-end demonstration**, not a production marketplace. All eight creator profiles, handles, follower figures, engagement rates, indicative rates, portfolio concepts, gifting opportunities and brands are illustrative demo content. They are not real verified people, measured audience data, quotes or live opportunities.

Forms save to the current browser's `localStorage` only. They do not reach an inbox, CRM or backend. There is no authentication, database, file storage, messaging, moderation, payment processing, WhatsApp handoff, analytics pipeline or real social-account verification. The contact email is a placeholder and must be confirmed. Pricing is deliberately shown as unfinalised.

The locale switcher provides translated primary interface copy and RTL direction. Some detailed long-form descriptions and the demonstration creator data remain in English; native review and a complete translation pass are still required before launch.

## Files

```text
talent-tn/
├── index.html       Semantic page structure and dialog shells
├── styles.css       Design tokens, components, themes and responsive layouts
├── app.js           Search, URL filters, shortlist, compare, forms and interactions
├── data.js          Explicitly illustrative creator, work and gifting seed data
├── favicon.svg      Local brand mark
├── package.json     Dependency-free dev/start scripts
├── scripts/
│   └── serve.mjs    Small static development server
├── PROJECT_STATUS.md Implementation scope and next steps
└── README.md        Setup and scope notes
```

## Before launch

1. Replace demo creator information with creator-submitted, permissioned data.
2. Obtain and optimise licensed creator work and portraits; confirm all usage rights.
3. Confirm the legal entity, domain, contact email and WhatsApp Business number.
4. Decide the commercial model, pricing, VAT/invoicing and payment providers with local advice.
5. Build the production stack: authentication, Postgres, media storage, secure uploads, moderation, messaging and admin tooling.
6. Review privacy, cookies, creator terms, brand terms and disclosure policies with a Tunisian lawyer and relevant data-protection guidance.
7. Complete translation/native review, accessibility testing, Lighthouse measurements and automated end-to-end tests.

The page is marked `noindex,nofollow` by default while it contains demo content.

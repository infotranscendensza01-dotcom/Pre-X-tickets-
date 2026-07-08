# Pre-X-Tickets™ — Investor Demo (Web)

A production-ready, investor-facing prototype of a digital intercity bus
ticketing platform for Zambia. Built with **React + Vite + TypeScript +
Tailwind CSS**, deployed as a static site on **Firebase Hosting**.

> **This is a UI-only demo.** All data is dummy/simulated — there is no
> backend, no authentication, and no real payment processing. A slim
> banner reminds visitors of this on every screen.

---

## Quick start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`. The app boots with an animated splash
screen, then lands on the marketing page at `/`.

## Build & deploy to Firebase Hosting

```bash
npm run build          # outputs to dist/
firebase login         # first time only
firebase deploy --only hosting
```

Update the project ID in `.firebaserc` before deploying:

```json
{ "projects": { "default": "your-firebase-project-id" } }
```

`firebase.json` is already configured for a single-page app (SPA rewrite
to `index.html`), long-term caching on hashed JS/CSS assets, and runs
`npm run build` automatically as a `predeploy` hook.

---

## What's in the demo

### Passenger flow
| Screen | Route |
|---|---|
| Landing / marketing page | `/` |
| Book a trip (search) | `/book` |
| Route search results | `/search` |
| Seat selection | `/seats` |
| Passenger details | `/passenger` |
| Demo payment | `/payment` |
| Digital QR ticket | `/ticket` |

### Operator platform
| Screen | Route |
|---|---|
| Operator dashboard | `/operator` |
| Passenger manifest | `/operator/manifest/:tripId` |
| Journey tracker (Boarding → Departed → En Route → Arriving) | `/operator/journey/:tripId` |
| Performance dashboard (bookings, revenue, occupancy, on-time %, rating, safety score, route performance, AI-style insights, Bronze–Platinum score) | `/operator/performance` |
| QR ticket scanner (simulated) | `/scan` |
| Emergency reporting | `/emergency` |

### Support & utility
| Screen | Route |
|---|---|
| Settings / profile | `/settings` |
| Help & support (FAQ, contact) | `/help` |
| 404 not found | any unmatched route |

A **Coming Soon** transport mode selector (Train / Airline / Ferry / Taxi)
appears above the search widget on `/book`, signaling the product
roadmap without pretending those modes are built.

---

## Design system

- **Colors** — `ink` (#12131A), `paper` (#F7F5F1), `copper` (#B8632F,
  Zambian copper belt), `route` (#2B3A8F, primary brand indigo), `gold`
  (#E0A438), `signal` (#2F8F5B, success), `alert` (#C0392B).
- **Type** — Space Grotesk (display), Inter (body), IBM Plex Mono
  (ticket codes, times, seat IDs).
- **Signature element** — the **ticket-stub** card (`TicketStub.tsx`):
  a scalloped, perforated paper-ticket shape reused for the route
  preview, the boarding pass, and the digital ticket, so the same
  physical metaphor carries through the whole booking flow.

## Performance & Lighthouse notes

- Every route is code-split with `React.lazy()` (see `router.tsx`), so
  the initial JS payload only includes the app shell — each screen's
  code loads on first visit.
- Vite manual chunking (`vite.config.ts`) separates React/Router into a
  stable `vendor` chunk and QR code generation into its own chunk, so
  browsers cache framework code across deploys.
- All icons are inline SVG (`components/ui/Icon.tsx`) — no icon font or
  image requests. Charts (`RevenueBarChart`, `BookingTrendChart`) are
  hand-rolled SVG, not a charting library.
- Fonts load with `display=swap` and `preconnect` hints to avoid
  render-blocking web font requests.
- A `manifest.webmanifest` and `robots.txt` are included for PWA/SEO
  Lighthouse checks.
- No layout-shifting images — the only raster-free asset is the SVG
  ticket mark used as favicon/app icon.

## Accessibility & motion

- **Labels**: every text input, select, and textarea has a programmatically
  associated `<label htmlFor>` (see the `Field` helper in
  `PassengerDetails.tsx`, which auto-generates matching `id`s via
  `useId()`) or an explicit `aria-label` where a visible label isn't part
  of the design (search fields, the emergency location/description
  fields, icon-only buttons).
- **Roles & state**: toggle groups use correct ARIA — `role="radiogroup"`
  with `role="radio"`/`aria-checked` for single-select choices (payment
  method, incident type, severity), `aria-pressed` for independent
  toggles (sort/class filters, transport mode tabs), `role="switch"`
  with `aria-checked` for settings toggles, and `role="listbox"` /
  `role="option"` with `aria-selected` for the city picker.
- **Keyboard navigation**: every interactive element is a real `<button>`,
  `<a>`, or form control (no click handlers on bare `<div>`s), so the
  whole app is reachable via Tab/Shift+Tab. The city picker and mobile
  nav menu both close on `Escape`. A "Skip to content" link (visible on
  focus) lets keyboard users jump past the nav on every page.
- **Focus indicators**: a global `:focus-visible` style (2px solid route
  indigo, 2px offset) is applied app-wide; no component disables the
  outline without providing an equivalent visible replacement.
- **Landmarks**: the primary nav, mobile nav, and operator sub-nav each
  have distinct `aria-label`s so screen-reader users can tell them apart
  when navigating by landmark.
- **Contrast**: the `slate-light` text token was tuned to ~4.2–4.6:1
  against white/paper backgrounds (WCAG AA for normal text) rather than
  the ~2.5:1 of a purely decorative light gray.
- **Motion**: respects `prefers-reduced-motion` — the splash screen
  collapses to a near-instant reveal, and global CSS shortens all
  animation/transition durations for users who request reduced motion.

---

## Project structure

```
src/
  data/            Dummy JSON — operators, routes, trips, manifest,
                   performance metrics, journey stages, cities
  types/           Shared TypeScript interfaces
  lib/
    dummyData.ts   Data access layer (the ONLY file to swap for a real
                   backend — resolves JSON templates into runtime data,
                   computes badge tiers, generates AI-style insights)
    format.ts      Formatters (currency, time, percentages, etc.)
  context/
    BookingContext.tsx   In-progress booking state shared across the
                         passenger flow
  components/
    ui/            Reusable, presentation-only primitives (Button,
                   Card, TicketStub, charts, icons, etc.)
    layout/        Navbar, Footer, PageShell, DemoBanner,
                   OperatorLayout/Tabs, RouteProgressBar
    transport/      TransportModeTabs (multi-modal "Coming Soon" selector)
    SplashScreen.tsx
  pages/           One file per route
  router.tsx       Central, lazy-loaded route table
  App.tsx          Splash boot sequence + Suspense + providers
  main.tsx         Entry point
```

Every screen reads data through `src/lib/dummyData.ts` rather than
importing JSON directly. Swapping in a real backend later (Firestore,
a REST API) means changing that one file's function bodies — the
function signatures, and every screen that calls them, stay the same.

## Tech stack

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- React Router 6 (data router, lazy route elements)
- qrcode.react (QR code rendering for the digital ticket)
- Firebase Hosting (static hosting only — no Cloud Functions, no
  Firestore, no Auth in this build)

## Known limitations (by design)

- No real backend, auth, or payments — everything is dummy data held
  in React state for the duration of a session.
- Refreshing mid-flow (e.g. on the seat selection page) resets the
  in-progress booking, since state lives in memory only.
- Train/Airline/Ferry/Taxi are intentionally non-functional "Coming
  Soon" placeholders.

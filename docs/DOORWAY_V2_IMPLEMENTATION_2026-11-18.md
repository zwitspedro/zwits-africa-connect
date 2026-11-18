# ZWITS Doorway Landing Page V2 — Implementation report

Date: 18 November 2026

## Result
**PASS:** `/` and `/home` now show only the existing Zwits logo/wordmark, TRUST. DELIVERED., Welcome to Zwits., the requested question, two role-selection buttons with supporting text, and WE MOVE WITH EACH OTHER.

**PASS:** Customer and provider entry options are separate. Delivery drivers remain under the provider choice. No dashboard redesign, schema change, account creation, financial write or payment-rail change was performed.

## Audit and reuse
The previous `/home` imported the full marketing catalogue, featured-provider queries and the shared site navigation. `/` already avoided data imports but exposed booking, delivery, provider and multiple sign-in choices simultaneously. The existing `/provider` hub combined recruitment, sign-in, app information and marketing claims.

The existing logo, semantic design tokens, self-hosted Archivo Black/Manrope fonts, Button control, login/signup pages, role resolver and protected portal destinations were reused. Marketing component source and all other public/product destinations remain available; their content is no longer loaded or displayed on the doorway.

## Components and routes
- `src/components/doorway.tsx`: shared centered, static two-choice experience; no auth or data imports.
- `src/components/role-entry.tsx`: shared customer/provider entry layout, with existing session and role resolution after navigation.
- `src/lib/entry-metadata.ts`: unique page titles/descriptions and social metadata without unrelated screenshot images.
- `src/routes/index.tsx` and `src/routes/home.tsx`: share the doorway; `/` remains the canonical homepage.
- `src/routes/customer.tsx`: new public customer entry, linking to `/signup`, `/login`, `/services`, `/delivery`, `/book`.
- `src/routes/provider.index.tsx`: simplified existing provider entry, linking to `/provider-signup`, `/provider-login`, `/driver`, `/provider/dashboard`.
- `AGENTS.md`, `roadmap.md`: documented the entry boundary and acceptance work. Generated route tree updated automatically.

## Authentication and permissions
**PASS (preservation/source and signed-out tests):** No authentication implementation, OAuth settings, OTP endpoints, account records, role grants, server authorization, or protected-route logic changed. Existing Google authentication remains in the existing login experience. Existing phone OTP remains “coming soon” under the established SMS policy; this redesign does not enable it.

Returning authenticated visitors are resolved at the customer/provider entry, using existing `resolveLanding` (stored roles and remembered authorized workspace), rather than trusting the chosen button to grant a role. The initial doorway intentionally does not request a session. Protected driver and provider-hub links were clicked signed-out and both redirected to the existing `/login`.

**NOT VERIFIED:** Actual authenticated returning-user redirect and Google/OTP exchanges. The existing-account verification session could not be minted because the hosted auth verification service reported the database inaccessible. No new accounts were created as a workaround. Source preservation does not prove hosted provider configuration or successful sign-in.

## Data sensitivity
**PASS:** Removed the `/home` marketing/data imports. No provider listings, customer-record calls, auth requests, dashboard statistics, map tiles, autoplay, photographs, animation libraries, or external font requests originate from the doorway. Existing compact logo is the only visible bitmap. Explicit `preload={false}` prevents role-entry/next-page preloading, including while pointing at the buttons. Session and role reads start only on the selected entry page.

**PARTIAL (preview overhead):** The development preview injects a shared MapLibre stylesheet even when no map module runs; the existing map hook imports this stylesheet dynamically and no map component mounts on the doorway. This shared preview request was observed, not concealed or attributed to a zero-request production result. Production byte totals and slow-network/custom-domain performance were not measured; no manual production build was run. Framework scripts, shared CSS, self-hosted fonts, existing toast/PWA infrastructure and preview tooling remain. No unrelated global loading architecture was rebuilt.

## Browser acceptance
Playwright/Chromium against the running preview:

| Width | `/` | `/home` | `/customer` | `/provider` |
|---|---|---|---|---|
| 360 | PASS | PASS | PASS | PASS |
| 390 | PASS | PASS | PASS | PASS |
| 430 | PASS | PASS | PASS | PASS |
| 768 | PASS | PASS | PASS | PASS |
| 1024 | PASS | PASS | PASS | PASS |
| 1440 | PASS | PASS | PASS | PASS |

- 24 page/viewport checks: no horizontal overflow, no page errors, minimum 48px entry controls (doorway buttons 56px), exact two doorway actions, and footer visible without scrolling at the tested heights.
- All nine entry actions clicked and resolved without a missing-page screen; protected destinations redirected to login when signed-out.
- Both doorway selections clicked successfully. Keyboard Tab reached the link controls; native links have readable accessible names, icons are hidden from assistive technology, main/nav/footer landmarks are present, and focus styling is inherited from the design system.
- Hovering the choice links did not start role-entry/auth/data requests.
- Screenshots reviewed at 360px and 1440px, including the provider entry.
- Screen-reader software and physical-device/slow-mobile-network testing: NOT VERIFIED.

## Build and tests
- Automatic preview compiler: **PASS**, latest build OK after the new customer route was generated; the transient missing-route error during file creation cleared.
- Existing payment-policy regression suite: **PASS**, 8/8 tests; no payment logic changed.
- Browser acceptance: **PASS**, 24 responsive checks plus 9 destination journeys.
- Reproducible public-browser check: `tests/doorway-v2-browser.py`; screenshots/results are temporary under `/tmp/browser/doorway-v2`.

## Deployment and limits
Changes are implemented in the preview and saved to source. This request did not publish the app; the custom domain will show the new doorway after publication. No live-account signed-in journey or production bandwidth result is claimed. Earlier financial, payout and historical-record acceptance blockers are unrelated and unchanged.

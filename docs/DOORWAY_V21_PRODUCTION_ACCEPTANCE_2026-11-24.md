# ZWITS Doorway V2.1 — Production deployment and acceptance

Date: 24 November 2026. No redesign, features, schema, authentication or financial changes.

| Item | Result | Evidence |
|---|---|---|
| Deployment | PASS | Approved Doorway V2 source (commit 5e5a689) published; https://www.zwits.co.zw/ returns 200 with "Welcome to Zwits." and exactly two choices. |
| Custom domain | PASS | zwits.co.zw and www.zwits.co.zw connected; zwits.co.zw redirects to primary www.zwits.co.zw. |
| Routes /, /home, /customer, /provider | PASS | All returned 200 on the custom domain at 360/390/430px. |
| Signed-out protected redirects | PASS | /dashboard, /provider/dashboard and /driver redirected to /login. |
| Existing customer/provider/driver login | NOT VERIFIED | Lovable Cloud is paused; hosted auth requests fail with a connection error. No accounts created, no security bypassed. |
| Google authentication | PARTIAL | "Continue with Google" is shown on /login and /provider-login; the sign-in exchange was not run (backend paused). |
| Returning-user role resolution | NOT VERIFIED | Requires a hosted session; blocked by paused backend. |
| Data performance | PARTIAL | Measured below; background caching downloads add to the visible page total. |
| Mobile 360/390/430 | PASS | 12/12 checks: no horizontal overflow, no page errors, logo loaded, controls ≥48px, footer visible on doorway. |
| Security scan | NOT VERIFIED | Basic scan did not complete (backend paused); deep scan not run. |

## Network measurements (production, cache disabled, 200 KB/s, 150 ms latency, 4× CPU slowdown, 390px)
| Stage | Requests | Total | JS | CSS | Images | API/fetch | Third-party |
|---|---|---|---|---|---|---|---|
| Initial doorway | 13 | 336.6 KB | 255.1 KB | 21.3 KB | 1 (10.6 KB) | 1 (hosting analytics) | 0 |
| Customer selection | 11 | 4.3 KB | 4.2 KB | 0 | cached | 1 (hosting analytics) | 0 |
| Provider selection | 10 | 4.0 KB | 3.9 KB | 0 | cached | 1 (hosting analytics) | 0 |

Initial HTML transfer: about 3.96 KB. Fonts: 43.6 KB self-hosted. A separate run including the offline-support worker recorded 10 further background requests (about 212 KB: icons 512/maskable, fonts, MapLibre stylesheet), so a first visit totals about 549 KB across 23 requests. No customer-data, map tile or external requests from the doorway. Zero-request or zero-data claims are not made.

## Outstanding issues
- Resume Lovable Cloud (credits required), then verify existing-account logins, Google exchange and role redirects.
- Optional future optimisation: background caching of large icons and the map stylesheet on first visit (not changed; outside this scope).
- Physical-device testing not performed.

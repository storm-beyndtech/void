# VŒID Dashboard Pass — 2026-05-05

## Direction

- `voeid-brand-specimen.jsx` is the active visual source until replaced.
- Dashboards should feel compact, operational, smoked-glass, and quiet.
- Dither/ASCII motion should be subtle and eerie, used as signal texture rather than decoration.

## Implemented Choices

- `/platform` redirects to `/platform/operator`; there is no overview dashboard tab.
- Platform pages can render as signed-out previews so design validation is not blocked by auth.
- Dashboard cards use glass primitives from `globals.css`: `glass-panel`, `glass-card`, `metric-value`, `status-dot`, `dashboard-chip`, and `ascii-panel`.
- Doto is reserved for short dashboard metric values; long market rates use Geist Mono tabular numbers.
- The home hero moved away from editorial serif into the specimen-inspired heavy sans display.

## Runtime Notes

- Next dev should run from `site/` on `localhost:3000`.
- `allowedDevOrigins` includes `127.0.0.1` for Playwright/HMR compatibility.
- The route worker lives in `../worker/route-worker` and defaults to `http://127.0.0.1:8787`.
- `ROUTE_WORKER_URL` enables `/api/platform/snapshot` to report live route telemetry; the UI falls back to mock data when the worker is down.

## Screenshot Targets

- `void-2026-05-05-home-mobile.png`, `void-2026-05-05-home-tablet.png`, `void-2026-05-05-home-desktop.png`
- `void-2026-05-05-docs-mobile.png`, `void-2026-05-05-docs-tablet.png`, `void-2026-05-05-docs-desktop.png`
- `void-2026-05-05-operator-mobile.png`, `void-2026-05-05-operator-tablet.png`, `void-2026-05-05-operator-desktop.png`
- `void-2026-05-05-builder-mobile.png`, `void-2026-05-05-builder-tablet.png`, `void-2026-05-05-builder-desktop.png`

## Verification

- `npm run lint`
- `npm run build`
- `go test ./...` in `../worker/route-worker`
- Playwright matrix returned `200` for all four routes at `375`, `768`, and `1280`.
- Playwright console reported no warnings or errors after the canvas dither replacement.

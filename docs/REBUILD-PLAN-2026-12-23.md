# Executive Overview Dashboard - rebuild plan (2026-12-23)

## Decision
Summer approved exploring a clean browser-based web dashboard, starting with Remake, rather than adding more overlays to the legacy Apps Script dashboard. This is a planning checkpoint, not a release authorization. No desktop application installation is required. Summer subsequently selected existing Google Apps Script hosting; the earlier separate Node.js hosting proposal is superseded. Develop the frontend and backend in TypeScript outside Apps Script, compile, and deploy the generated files only.

## Historical baseline
- Legacy dashboard development and tab development were canceled on 2026-12-22; preserve the history, deployment and source.
- Accepted historical development checkpoint: v6.628, commit 5cd592e6e6ad74713bf1cb06ef00fc88408b5d5b.
- GitHub working branch at review: v6.645, commit f4ae658d26f1eb62ed9d36296aedb1a07e88f631.
- Source audit: 75 root HTML/JS files, 3,549,323 bytes; DashboardMainScript.html is 26,458 lines, with five versioned implementations/assignments of applyRemakeFactorFilters. DashboardBaseStyles.html contains 2,843 occurrences of !important. The active include chain reaches SharedComponentFoundation through SharedFooter; Remake is still decorate-mode over legacy construction.
- Current Apps Script HEAD and production version were not independently verified.

## Proposed stack
- Frontend: React + TypeScript; one CSS design system; TanStack Table; Apache ECharts.
- Backend: Apps Script-compatible TypeScript compiled to JavaScript; authorized MagicTouch Bridge API, server-side normalization and caching. No new BigQuery workflow.
- Hosting/authentication: existing Apps Script web app and Workspace domain access controls; verify the exact access settings. No secrets or direct private source access in the browser.
- GitHub owns the organized source, with Vite for frontend compilation; Apps Script hosts compiled HTML/JS and runs the compiled server functions. Do not edit generated output manually.

## Architecture and scope
Separate the data access, business calculations, application state and presentation. Build one canonical owner for each shared responsibility (filtering, selection, card/table/chart rendering, layout, export and persistence); tab-specific configuration should remain thin. Do not build on top of legacy DOM, add corrective CSS overrides, duplicate renderers, or introduce polling/observers as a repair layer. Preserve approved product-line remake detection, classification, source definitions and prior decisions. Unresolved manual attribution remains unresolved; data reconciliation comes before release. Use compact professional layouts; retain only explicitly approved functionality.

## Rebuild checklist
- [ ] Inventory and approve existing features, calculations and business rules (keep / simplify / replace / retire)
- [ ] Verify existing Apps Script hosting, domain access and authorized MagicTouch Bridge access
- [ ] Design React + TypeScript frontend, Apps Script-compatible TypeScript backend, and Vite build boundaries
- [x] Prove Vite + TypeScript produces Apps Script-compatible output with a local build before changing live source
- [ ] Create isolated Apps Script TypeScript POC; verify paired Git/clasp or approved GitHub Actions source and live React-to-server round trip (no production changes)
- [ ] Build one shared state, filter, table, chart and design-system foundation
- [ ] Implement the Remake dashboard first; preserve legacy source and existing data definitions
- [ ] Validate remake and adjustment classification and attribution against real MagicTouch records
- [ ] Reconcile KPI totals, filters, tables, charts and exports against the verified source
- [ ] Verify performance, responsive behavior, persistence and absence of duplicate runtime owners
- [ ] Review the working Remake dashboard before expanding to TAT or other tabs
- [ ] Approve and verify compiled dashboard deployment through Apps Script; retain legacy fallback

## Related records
- [Master project](https://app.clickup.com/t/86e190c0d)
- [Remake Factor](https://app.clickup.com/t/86e2a3hfy)
- [Remake Analysis](https://app.clickup.com/t/86e059c2p)
- [Last Remake stop point](handoffs/Remake_Factor_Stop_Point_2026-08-20.md)
- [Legacy feature catalog](OVERVIEW-DASHBOARD-FEATURE-CATALOG-v6.628.md)

## Release boundary
The isolated POC is under `rebuild/typescript-poc/` on this branch. The new general-purpose GitHub Actions workflow is pending; no Apps Script project ID or live release has been verified.

Do not modify the legacy dashboard, merge to main, change Apps Script HEAD, run data jobs, change triggers, or deploy production without separate authorization. Keep the old implementation and new build separate until acceptance.

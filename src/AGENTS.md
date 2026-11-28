# Central Search source instructions

- Read ../AGENTS.md, ../doc/MADA_CENTRAL_SEARCH_PLAN.md, ../doc/SEARCH_SCHEMA_REGISTER.md and ../doc/SHAREPOINT_SEARCH_POC.md before relevant changes. Verify current configuration and installed public shared APIs.
- Separate React presentation, transport, search orchestration, configuration and business mapping. Use approved MADA_Common search infrastructure; keep investor business logic in CentralSearch.
- Require validated repository scope and structured allowlisted filters. Never interpolate untrusted raw KQL or silently broaden a query. Validate query-string IDs, dates and choices. Apply IsDocument:True only to document repositories; future Global Search must support list items.
- Safely render nullable metadata, Unicode, Arabic and highlighted summaries; never inject raw HTML. Validate result URLs and preserve current-user authorization. Handle loading, empty, partial, error, retry and disabled states; guard against stale responses.
- Include New and Registered investors. Source InvestorId does not establish indexed exact identity. Distinguish original email date from modified date and use the agreed timezone and verified column configuration; no unapproved fallback.

## Shared theme
- Inspect ../SiteAssets/MADA-Style/MADA-Theme-Usage.md, mada-theme.css and mada-pastel-extension.css before styling. Reuse verified classes and variables; do not modify shared themes, invent tokens, introduce independent palettes or affect SharePoint global styles.
- The planned ../SiteAssets/MADA-Style/mada-search.css must start with an import of the adjacent mada-theme.css. Scope search rules under .mada-app.mada-search and preserve the common theme dependency chain.
- Both web parts load only current-site /SiteAssets/MADA-Style/mada-search.css in guarded web part initialization, not React components. Deduplicate loads, handle failures gracefully and do not separately load the common theme. The Search stylesheet exists as a local SiteAssets reference; live upload remains owner-managed.
- The owner uploads the Search stylesheet and common dependencies with matching DEV and PROD paths. Do not automatically provision assets; maintain a deployment checklist.

## Maintenance
- Maintain useful JSDoc for changed functions and classes covering purpose, inputs, outputs, validation, errors and side effects as applicable. Keep relevant architecture and handoff documentation current; do not invent reference paths.
- Avoid sensitive logs and fixtures. Preserve existing component identities and behavior; use meaningful tests and distinguish offline checks from tenant validation. Do not build, deploy, change dependencies or versions unless authorized.

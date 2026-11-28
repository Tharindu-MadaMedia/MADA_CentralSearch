# Phase 1 implementation handover

## Communication Search V1 DEV milestone

The owner reports solution 1.0.0.4 deployed successfully to SharePoint DEV and the supplied search scenarios working as expected. The application version is 0.0.1 and MADA_Common is 2.0.0. Communication Search V1 functional development is complete and frozen; future changes are limited to identified defects or separately approved enhancements. Preserve this implementation as the working reference for the upcoming Global Search phase.

The report does not confirm security trimming, separate-repository exclusion, IT dependency-integrity approval or other unconfirmed acceptance checks. Production approval remains pending. Historical entries below describe their status at the time and are superseded by this milestone where applicable.

## MADA_Common 2.0.0 migration - 2026-11-28

Local build 1.0.0.4 completed on 2026-11-28 09:53 +04:00 after owner-approved recovery of the 1.0.0.3 development baseline. Package SHA-256 `6643e901ec4c3bc9503648343859beda2c9b86422c5143c6d9cfc701a0174ee7`; 37 application tests, package fixtures, TypeScript, ESLint and package validation passed. Heft Jest found zero tests. See SOLUTION_VERSION_HISTORY.md for both 1.0.0.3 checksums and the evidence; DEV and IT acceptance remain pending.

The installed dependency is now 2.0.0; prior entries below are historical. Advanced subject (terms or phrase), sender and recipient (terms) use only the configured property aliases and the shared structured propertyText builder, combined with existing filters. Matching is tokenized, not substring or exact address identity. New and Registered investors load into a single paged dropdown; duplicate-name checks remain. Advanced criteria are deliberately kept in component state rather than URL history; browser navigation resets them. Search errors remain errors, partial results are identified, and unknown completeness is disclosed. Diagnostic values are parsed only by MADA_Common; logs contain no raw search criteria or responses.

The administrator reported 20 native POC passes, zero failures and two inconclusive cases, with the separate-repository control not executed. Separately, the owner now reports that the deployed consumer's supplied search scenarios work in DEV. The IT dependency integrity gate remains open.

2026-11-27 21:12:52 +04:00. The working implementation uses the public mada-common 1.6.0 configuration, transport, search and logging APIs. The configured library GUID is the scope allowlist; document-only filtering is enabled for Communication Search. New and Registered investors are available; filtering uses display-name equality and rejects duplicate names in the loaded reference data. Subject, sender and recipient text-specific matching remain deferred.

Search state is encoded in the page URL, including q, investorId, date and allowed filters. Search terms can appear in browser history; page and refinement state are not preserved. Displayed metadata and highlight segments are React text nodes and navigation requires same-origin HTTPS. Email dates are interpreted using Asia/Dubai calendar bounds; actual SharePoint column semantics require live validation.

Offline verification: synthetic tests, TypeScript and ESLint are recorded in the activity tracker. They do not establish tenant behavior. SiteAssets uploads and owner tests are described in DEV_DEPLOYMENT_CHECKLIST.md. Config-load failures cannot safely use Search.LogEnabled when configuration itself is unavailable. Exact investor identity, custom refiners, sorting and security trimming remain live validation gates.

Offline run: 16 service/state tests and 3 DOM tests passed. TypeScript noEmit and ESLint over src completed with no warnings or errors. These tests do not cover the entire requested matrix. Investor lookup now uses an explicit server-side prefix query limited to 51 rows; the UI shows 50 and tells users when more may exist. Selected identity is retained independently and duplicate display names are checked before search. Page and refiner selections are not retained in shared URLs. Source-library navigation resolves the root URL from the configured library GUID and validates a same-site HTTPS URL. Initialization diagnostics cannot be persisted when Search.LogEnabled cannot be read. These limitations remain relevant to production acceptance.

2026-11-27 22:54:31 +04:00: bounded investor lookup and GUID-based source-library navigation added. The reference-version workflow and release prompts are documented in SOLUTION_VERSION_HISTORY.md; release automation is not yet implemented. Run the final tests before claiming offline verification.

2026-11-27 22:56:40 +04:00: 21 service/state tests, 6 UI tests and the isolated package validation fixture suite passed; full source TypeScript and ESLint passed. No live SharePoint testing, package generation or deployment was performed. The package wrapper validates canonical name and Product ID, but production version orchestration and archival remain manual. Existing dependency provenance remains a release gate.

2026-11-27 23:21:11 +04:00: DEV Search POST returned HTTP 400 because SharePoint reported that __metadata was not defined on the parsed SearchRequest. The SPFx transport now explicitly requests OData 3.0 with verbose JSON to match the shared request payload. This is a proposed transport correction, offline tested but not yet packaged or verified in DEV. No raw query or response content was retained. 28 application tests passed; TypeScript and ESLint passed.

## UI redesign - 2026-11-27 23:39:22 +04:00

The previous form used native inputs and buttons without the shared mada-input, mada-select and mada-btn classes. Its header omitted the shared subtitle and wordmark markup. This explains the missing shared styling in the source; the deployed stylesheet and its imports were not independently inspected in a browser. The new layout uses verified base classes, a bounded Investor lookup, responsive filter/sidebar and result cards with text-only highlights. Local UI regression tests cover selection, chip removal, sort, paging and native refiners.

The installed mada-common 1.6.0 has no React header export. Letter Management uses its own MadaAppShell and the shared theme guide defines header markup. This solution now follows that shared markup and centrally hosted CSS; header markup itself is not centrally managed. A true shared component requires a separately approved common UI capability.

Both an updated SiteAssets/MADA-Style/mada-search.css upload and a newly authorized SPFx package are required for the redesigned UI. The owner must verify import loading, header, narrow SharePoint sections, keyboard focus, Arabic, filters, search behavior and visually accepted results in DEV. Common CSS files remain unchanged.

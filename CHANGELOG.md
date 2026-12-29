# Changelog

## 1.4.0.0 — 2026-12-10 production package

- Owner reports that the release looks good in production. Individual production test results and a deployed-package checksum were not supplied.

- Includes owner-accepted DEV 1.0.0.10: GR-23 content snippets and GR-24 native document preview with MADA_Common 2.6.0. Detailed production acceptance evidence remains unrecorded.

## 1.0.0.10 — 2026-12-10 local DEV build

- Owner confirms DEV deployment and acceptance on 10 December 2026 for GR-23 and GR-24, including previews, snippets, regression, restricted-user and interaction checks. No independent test artifacts or deployed-package hash were supplied.

- GR-23: repository-configured snippets, mixed-repository summary handling, safe highlighting and count/refiner optimization while preserving Communication compatibility.
- GR-24: authenticated current-web document identity checks and on-demand native DOCX, PPTX and PDF preview using MADA_Common 2.6.0. Live DEV acceptance and deployment remain pending.

## GR-23 / GR-24 source validation notes

- Added configurable snippets and current-web on-demand document previews using owner-installed MADA_Common 2.6.0. DEV deployment and live acceptance remain outstanding. See the [configuration and acceptance handover](doc/GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md).
- Owner-reported DEV Atom XML now confirms individual and bulk list-item File expansion for all five test files; deployed SPFx JSON and restricted-user acceptance remain open. Historical archive discrepancies remain a release gate.

## 1.3.0.0 — 2026-12-08 production package

- Includes the full current solution: Communication Search, Global Search and the Search Configuration web part, plus the D12 Investor refiner correction. Live DEV acceptance of build 1.0.0.9, production deployment and security, permissions, accessibility and recovery validation remain pending.

## 1.0.0.9 — 2026-12-07 local DEV build

- Add the Search Configuration web part with repository discovery, form-based configuration, validation, scoped preview, disabled-first registration, ETag-protected edits and best-effort audit logging. DEV validation, actual permissions and cross-record coordination remain outstanding.
- Use an Investor-enabled repository scope for Investor refiners without excluding other repositories from All results. Label the scope and keep count/refiner warnings independent. Live DEV validation remains pending.

## 1.0.0.8 — 2026-12-01 local DEV build

- Global Search uses MADA_Common 2.2.0 advanced keyword analysis and repository-specific native/property alternatives. Adds validation guidance and compact search tips. The Road Works punctuation defect and advanced syntax need live DEV verification. Standalone Communication Search retains legacy semantics.

## 1.0.0.7 — 2026-12-01 local DEV build

- Global Search investor count entries can filter the current search when the indexed label uniquely matches an available investor. Unknown and duplicate names are disabled; the existing server-side ambiguity check remains in force. Configuration-only onboarding requires live acceptance.
- Started generic list and library support with native title and full-text search, scoped document/list branches, optional Investor mapping, safe source-root links and optional configured keyword properties. Remaining onboarding features and live validation are outstanding.
- GR-03/GR-04: generic cards support validated configured display fields and same-site application-record links using ListItemID. Live indexing and destination validation remain pending.
- GR-11: record safe initialization failure references using configured logging or console fallback. GR-05: exclude unrelated repository-specific filters from generic repository counts. GR-15: start a versioned evidence register without creating mappings.
- GR-12: allow validated repository colors for result labels, category tabs and counts, and show result-type icons; visual accessibility and DEV validation remain pending.
- GR-14: add owner-approved generic repository text, configured choice, Boolean and Date Only or Dubai Date and Time range filters. Numeric ranges and indexed-refiner controls remain deferred; live schema and date validation are pending.
- GR-14 clarification: independently declare display property types, report invalid date ranges and emit sanitized repository-specific configuration and runtime diagnostics. Track numeric range and indexed-refiner enhancements as GR-19 and GR-20.
- GR-12: allow a validated repository icon to be selected from the supported icon set.
- Phase 03 assessment: add deterministic repository appearance defaults, category icons and state indication; extend safe diagnostics to search/count/refiner failures; document Road Works DEV onboarding and Phase A readiness. Live acceptance remains outstanding.
- Highlight the selected category with a stronger outline and check mark. The package is for DEV testing; generic onboarding and live acceptance remain pending.

## 1.2.0.0 — 2026-11-30 production package

- Packages the owner-tested DEV 1.0.0.6 GS-01, GS-03, GS-04 and GS-05 functionality with MADA_Common 2.1.0. GS-02 date correction remains deferred. Production deployment and restricted-user, performance and other live acceptance are not asserted.

## 1.0.0.6 — 2026-11-30 local DEV build

- Use MADA_Common 2.1.0 structured expressions for optional repository keyword metadata, automatically search on investor selection, and show native investor and repository count estimates. Live validation remains pending. Communication Date Only correction is blocked by insufficient historical and DST evidence.

- Local DEV package built and validated; live DEV acceptance remains pending. GS-02 remains deferred.

## 1.1.0.0 - 2026-11-30 production package

- First production package includes Global Search Phase 2A, standalone Communication Search, investor dropdown, Home navigation and separately deployed Search stylesheet alignment. Owner accepted the existing build environment for this release; IT approval and applicable organizational policy remain distinct. Production deployment and acceptance remain pending.

## 1.0.0.5 - 2026-11-28 local DEV build

- Owner-authorized same-version rebuild adds a shared Home link to both web parts, configured by `APPHUB / Hub.Landingpage.Url`. The original package and checksum remain archived separately; live navigation remains to be verified.

- Record administrator verification of the shared Investor lookup target and the direct Letter `letterId` route; configured navigation and live acceptance remain pending.

- Phase 2A configuration-driven Global Search in the existing web part uses MADA_Common scoped mixed-repository queries, search filters, validated result identities and configured Letter navigation. Live DEV acceptance remains pending.
- Phase 2A review tightened navigation containment, registry validation, result identity and total checks, safe diagnostics and stale-response handling; mixed/Letter queries omit native excerpts. The three confirmed Date Only fields use unshifted calendar bounds and timezone-independent calendar-date display; live source-to-index verification remains pending.

## 1.0.0.4 - 2026-11-28 local DEV build

- Owner reports successful SharePoint DEV deployment and successful supplied search scenarios. Communication Search V1 functional development is complete; production approval and unconfirmed acceptance checks remain pending.
- Integrate installed mada-common 2.0.0 and add structured subject, sender and recipient filters, with state-only privacy and partial/unknown diagnostic presentation.

- Simplified investor selection to one automatically populated dropdown containing New and Registered investors.
- 27 service/state tests, 10 UI tests, package-validation fixtures, TypeScript, ESLint, production-mode local build and package postflight passed. Heft Jest found zero tests. Production approval is pending.

## 1.0.0.3 - 2026-11-27 local DEV build

- Redesigned Communication Search with the shared MADA theme header pattern, responsive filters, active filter chips, result cards, safe highlights, sorting and pagination.
- The updated `SiteAssets/MADA-Style/mada-search.css` is a separate site-hosted asset and must be uploaded to DEV alongside the package. The owner reported search works in DEV on the previous package; the redesigned UI has not yet been deployed or visually accepted.
- 31 application tests, package-validation fixtures, TypeScript, ESLint, production build and package validation passed. Heft Jest discovered zero tests.

## 1.0.0.2 - 2026-11-27 local DEV build

- Search POST explicitly uses OData 3.0 verbose JSON to match the shared request payload. DEV verification is pending.
- 28 application tests, package-validation fixtures, TypeScript, ESLint and guarded package build passed; Heft Jest discovered zero tests.

## 1.0.0.1 - 2026-11-27 local DEV build

- Implemented Communication Search using configured scope and mada-common 1.6.0, with terms/phrase search, structured filters, date bounds, paging and native refiners.
- Added bounded Investor name lookup, exact-ID selection, display-name ambiguity checking and configured-library navigation.
- Added local automated tests, shared theme integration and DEV acceptance documentation.
- Subject, sender and recipient text matching remains deferred pending MADA_Common. Live tenant and owner acceptance remain pending.

Existing application package version is 0.0.1; configured SPFx solution version is 1.0.0.0. Existing artifacts do not establish release or deployment history.

Local package build passed on 2026-11-27 23:05:58 +04:00. Heft Jest found zero tests; the separate 27 application tests and package-validation fixture suite passed. The missing generated Global Search English localization was restored. This build is not deployed or production-approved.

2026-11-27 23:21:11 +04:00: DEV Search POST returned HTTP 400 because SharePoint reported that __metadata was not defined on the parsed SearchRequest. The SPFx transport now explicitly requests OData 3.0 with verbose JSON to match the shared request payload. This is a proposed transport correction, offline tested but not yet packaged or verified in DEV. No raw query or response content was retained. 28 application tests passed; TypeScript and ESLint passed.

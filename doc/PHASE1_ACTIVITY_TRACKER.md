# Phase 1 activity tracker

Local DEV build 1.0.0.9 packages Search Configuration and the D12 Investor-refiner correction. 147 offline application tests and package checks passed; deployment and live permissions, audit, recovery, onboarding and refiner acceptance remain pending. See [version history](SOLUTION_VERSION_HISTORY.md).

## Phase 2A Global Search source

Owner reports DEV 1.0.0.6 functional testing passed. Production package 1.2.0.0 generated and validated; no deployment performed. GS-02 remains deferred and restricted-user, performance and other unverified acceptance remain open. See [release history](SOLUTION_VERSION_HISTORY.md).

DEV package 1.0.0.6 generated and validated on 2026-11-30, including GS-01, GS-03, GS-04 and GS-05. 92 application tests passed; GS-02 and live DEV acceptance remain pending. See [version history](SOLUTION_VERSION_HISTORY.md) and [DEV configuration candidates](GlobalSearch/GlobalSearch-DEV-Repository-Configuration.md).

Post-production source uses MADA_Common 2.1.0; enhanced keyword, investor selection, native investor refiner and repository counts are implemented for local testing. GS-02 remains blocked by unverified historical date storage and DEV daylight-saving conventions. No package or live acceptance for these changes.

The specific Communication Search test's expected shared package version was updated from 2.0.0 to 2.1.0 without weakening its query assertions. Local verification: 41 Global service, 12 Global UI, 27 Communication service, 10 Communication UI and 2 Home tests passed; package fixtures, TypeScript and ESLint passed. No SPFx package was generated.

Post-production evidence and proposed GS-01–GS-04 implementation sequence are recorded in [the enhancement assessment](GlobalSearch/GlobalSearch-PostProduction-Enhancement-Assessment.md). This is an assessment only; no enhancement implementation or live acceptance is claimed.

First production package 1.1.0.0 built and validated on 2026-11-30 under the owner-accepted build-environment exception. No deployment or Global Search enablement; live acceptance remains pending. See [version history](SOLUTION_VERSION_HISTORY.md).

Owner-authorized same-version 1.0.0.5 local rebuild adds Home navigation to both web parts from `APPHUB / Hub.Landingpage.Url`; 85 application tests and build validation passed. Verify navigation and same-version update behavior in DEV.

Local DEV build 1.0.0.5 completed on 2026-11-28, with 83 application tests and package, TypeScript and ESLint validation passing. See [version history](SOLUTION_VERSION_HISTORY.md) for artifact hashes and retained 1.0.0.4 package. Deployment, live acceptance and production approval remain pending.

Administrator pre-build verification: both repository Investor lookup fields target `Title` in master list `14b7b3ff-74d7-4972-a954-c6ebe94564df`; the Letter application route was directly tested with `letterId=47`; and the Letter filters were corrected while retaining property mappings. Configuration value, navigation from Global Search, restricted access and live acceptance remain pending. All three business dates are Date Only; live source-to-index and boundary verification remain pending.

At the owner's request, Phase 2A source is implemented in the existing madaCentralSearch web part. Configuration-driven Communications and Letters branches use MADA_Common 2.0.0 and the existing theme; see [implementation plan](GlobalSearch/GlobalSearch-Phase2A-Implementation-Plan.md) and [test plan](GlobalSearch/GlobalSearch-Phase2A-Test-Plan.md). Nine Global Search tests, 37 Communication Search tests, package-validation fixtures, TypeScript and ESLint passed offline. No new package, deployment or live acceptance is claimed. Communication Search V1 remains independently functional. Separate-repository security trimming, local date semantics, current Letter configuration and person identity ambiguity need DEV review.

Phase 2A review (historical status before the confirmation below): the administrator reported `Search.Global.Repository.LETTER` filters were corrected, retaining the future mappings. Source review tightened configured URL resolution, document library containment, result DocId and totals, stale initialization handling and safe logging. Letter/mixed searches no longer request highlights to reduce guideline exposure. At that time the `Investor-Communications.EmailDate` format and the indexed representation of Letter Date Only values had not been verified. See the test plan for the administrator checklist and remaining tests.

Subsequent administrator confirmation identifies Communications `EmailDate` as Date Only; Letter `ReceviedDate` and `DueDate` are Date Only per schema exports. Global Search keeps unshifted calendar boundaries and displays indexed calendar dates without timezone conversion. Source-to-index date comparison and DEV boundary checks remain outstanding. Earlier review checks and the then-open date-format blocker are historical; see the test plan for current verification and readiness.

Date policy verification: 39 Global service tests passed in UTC, Asia/Dubai and America/New_York; 7 Global UI tests, 27 Communication service tests, 10 Communication UI tests, package-validation fixtures, TypeScript and ESLint passed. Recommendation: ready for a separately authorized DEV build with documented acceptance items; no package, version change or deployment was performed in this step.

## Communication Search V1 DEV milestone

The owner reports that solution 1.0.0.4 was successfully deployed to SharePoint DEV and that the supplied search scenarios work as expected. Application version: 0.0.1; MADA_Common: 2.0.0. Communication Search functional development is complete and its V1 scope is frozen. Future work is limited to identified defects or separately approved enhancements. Preserve the implementation as the working reference for the upcoming Global Search phase.

Security trimming, separate-repository exclusion, IT dependency-integrity approval and other unconfirmed acceptance checks remain open. Production approval is pending. A deployment timestamp and case-level test evidence were not supplied.

## Historical activity status

The table and activity entries below capture prior observations and are superseded by the milestone above where they differ.

| Activity | Status |
| --- | --- |
| Repository and installed dependency inspection | Done locally |
| Configuration, authenticated transport and search service | Initial implementation; integration validation pending |
| Investor reference, structured filters, paging and refiners | Initial implementation; live verification pending |
| Subject, sender and recipient text matching | Blocked on MADA_Common enhancement |
| Search UI, results and stylesheet loading | Implemented for local verification; browser and live verification pending |
| Automated tests and lint | 27 synthetic application tests passed and package validation fixture suite passed; TypeScript and full source ESLint passed on 2026-11-27 22:56 +04:00; live validation pending |
| DEV tenant acceptance and release | Not performed |

## Historical remaining work

- Subject, sender and recipient matching awaits the shared enhancement.
- Owner must validate exact investor identity, date semantics, custom refiners, security trimming, browser navigation and logging in DEV.
- Investor lookup uses an explicit bounded server-side name search; validate SharePoint query behavior and list indexing in DEV.
- Function references and DEV checklist are maintained; owner acceptance and live integration remain pending.
- The local package and solution are not yet packaged or deployed; dependency reproducibility and endpoint protection investigation remain release gates.

2026-11-27 22:56:40 +04:00: package preflight/postflight wrapper and version prompts added. Full production orchestration and deployment remain unexecuted.

2026-11-27 23:05:58 +04:00: local DEV build 1.0.0.1 and package validation passed; 27 separate application tests and package validation fixtures passed. Heft Jest discovered zero tests. DEV deployment, live acceptance and production approval remain pending.

2026-11-27 23:21:11 +04:00: DEV Search POST returned HTTP 400 because SharePoint reported that __metadata was not defined on the parsed SearchRequest. The SPFx transport now explicitly requests OData 3.0 with verbose JSON to match the shared request payload. This is a proposed transport correction, offline tested but not yet packaged or verified in DEV. No raw query or response content was retained. 28 application tests passed; TypeScript and ESLint passed.

2026-11-27 23:23:47 +04:00: local package 1.0.0.2 built and validated with the OData transport correction. DEV deployment and verification of the reported 400 remain pending.

2026-11-27 23:39:22 +04:00: UI redesign implemented and locally verified with 31 application tests, package-validation fixtures, TypeScript and ESLint. Owner reported search works on the prior DEV deployment. New UI has not been packaged, deployed or visually accepted. Common header markup remains application-owned because mada-common 1.6.0 exposes no React header component.
# 2026-11-28 - MADA_Common 2.0.0 integration

Installed manifest, npm dependency tree, lockfile and runtime helper report 2.0.0. Implemented structured subject, sender and recipient filters, existing criteria combination, active chips, clearing and privacy-preserving state. Reviewed the expanded shared unions and corrected diagnostics. Native POC results are administrator-reported; actual consumer and security acceptance remain pending. Build, version increment and deployment are not authorized by this task.

Offline verification: 27 service/state tests and 10 UI tests passed, as did package-validation fixtures, TypeScript noEmit and ESLint. Package archive SHA-512 integrity matched the lockfile. These tests use synthetic responses and do not establish live SharePoint behavior.

2026-11-28 09:53 +04:00: owner-approved local baseline recovery and local 1.0.0.4 build succeeded. Canonical package SHA-256 `6643e901ec4c3bc9503648343859beda2c9b86422c5143c6d9cfc701a0174ee7`; package identities and advanced filter bundle markers verified. Heft Jest found zero tests. No deployment; DEV acceptance and IT integrity gate remain open.

# 2026-12-01 — Phase 03 advanced keyword integration

Global Search source integrates the installed MADA_Common 2.2.0 advanced keyword API; standalone Communication Search retains legacy search semantics. Road Works was reported onboarded by configuration, and direct SharePoint tests identified a mandatory standalone ampersand as the observed failure. New source remains unbuilt and live acceptance is pending; see [DEV acceptance](GlobalSearch/Advanced-Keyword-DEV-Acceptance.md).

Subsequent update: local DEV build 1.0.0.8 packages this change with SHA-256 `7f0d6d685e4048a0c7ab2263e90c578254d285903b715fecb6e58e1b51becf77`; live acceptance and deployment remain pending. The approved Phase 03 DEV-only exception applies to the two documented historical CSS audit failures; production remains blocked.

2026-12-01: owner confirms DEV deployment of 1.0.0.8 with MADA_Common 2.2.0 and all 25 advanced-keyword and existing-functionality tests passed, including the original slash/ampersand reference and restricted-user search. GR-22 is DEV accepted and the original defect is closed in DEV. This is an owner report; individual requests, screenshots, actual counts and the deployed package hash were not independently captured. New list and document-library onboarding under GR-17 remains pending; see [next iteration](GlobalSearch/Phase03-New-Repository-DEV-Acceptance.md).

2026-12-07: owner requested DEV onboarding closure for GR-01, GR-02 and GR-17 after confirming list and library configuration. D12 Investor counts remains an open partial failure, its correction is unbuilt, and independent hash/mapped-field evidence and Phase B acceptance were not supplied. See [acceptance record](GlobalSearch/Phase03-New-Repository-DEV-Acceptance.md).


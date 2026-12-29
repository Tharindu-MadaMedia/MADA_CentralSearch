# MADA Central Search — Generic Repository Framework

**Document type:** Living feature backlog and release tracker  
**Created:** 30 November 2026  
**Revision:** 3 — consolidated requirements and HTML documentation (30 November 2026)  
**Primary solution:** `MADA_CentralSearch`  
**Shared dependency baseline:** `mada-common@2.2.0` in local DEV build 1.0.0.8; DEV build 1.0.0.7 used 2.1.0.  
**Suggested repository location:** `doc/GlobalSearch/GlobalSearch-GenericRepository-Backlog.md`

## 1. Objective

Enable administrators to onboard any eligible SharePoint list or library through configuration only: native free-text search, optional Investor search, and optional enhanced metadata search/display/filtering. No CentralSearch source changes, rebuild or redeployment for supported repository changes after the framework is released. Preserve the existing Communication Search and Letter Management experience. Use Mada-Road-Works in DEV as the first generic repository acceptance test.

This document is a living backlog, not authorization to implement or deploy. Proposed configuration contracts must be verified against the source and approved before implementation.

## 2. Baseline and known issues

| Item | Baseline / evidence |
|---|---|
| Last DEV build | 1.0.0.8 with MADA_Common 2.2.0; owner confirms deployment and all 25 advanced-keyword and existing-functionality acceptance tests passed; independent per-test evidence not supplied |
| Last confirmed Production deployment | 1.1.0.0 |
| Subsequent Production release | 1.2.0.0 proposed/approved for preparation; build and deployment not confirmed in this discussion |
| Shared package | 2.2.0 in owner-confirmed deployed DEV 1.0.0.8; 2.1.0 in build 1.0.0.7 |
| GS-01, GS-03, GS-04, GS-05 | Implemented in DEV 1.0.0.6; 92 application tests reported passed |
| GS-02 | Deferred: Communication date storage/timezone policy unresolved |
| Road Works configuration POC | Adding ROADWORKS to repository registry caused Global Search initialization failure; exact cause unconfirmed |
| Diagnostics | Owner reported that the initialization failure was not recorded in Application-Logs |

The owner subsequently reported successful Road Works onboarding. The earlier initialization failure and rollback state are historical; verify the current DEV registry rather than assuming either state.

## 3. Master feature tracker

Serial numbers and feature IDs are permanent. Do not renumber or reuse them. A dash in a build column means not yet assigned or verified, not completed.

See the [Phase A readiness assessment](../../GlobalSearch/GlobalSearch-Phase03-PhaseA-Readiness-Assessment.md) for feature-by-feature source coverage, offline evidence, outstanding DEV acceptance and build gates. The [Road Works DEV plan](../../GlobalSearch/RoadWorks-DEV-Configuration-and-Validation.md) records manual prerequisites and rollback. Neither document asserts deployment or acceptance.

| Serial | ID | Feature | Owner solution | Priority | Phase | Status | First DEV build | Accepted DEV build | Final PROD build |
|---:|---|---|---|---|---|---|---|---|---|
| 001 | GR-01 | Generic list repositories | CentralSearch | High | A | DEV onboarding closed by owner | 1.0.0.7 | 1.0.0.8 | — |
| 002 | GR-02 | Generic document libraries | CentralSearch | High | A | DEV onboarding closed by owner; D12 open | 1.0.0.7 | 1.0.0.8 | — |
| 003 | GR-03 | Configurable result fields | CentralSearch | High | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 004 | GR-04 | Configurable navigation | CentralSearch | High | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 005 | GR-05 | Dynamic Investor and repository counts | CentralSearch | High | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 006 | GR-06 | Search Configuration web part | CentralSearch | Medium | B | In development; read-only discovery | — | — | — |
| 007 | GR-07 | Search administrator group authorization | CentralSearch; Common if gap | High | B | In development; isolated access helper only | — | — | — |
| 008 | GR-08 | Configuration write security and audit | CentralSearch; Common if gap | High | B | Planned | — | — | — |
| 009 | GR-09 | Repository validation and preview | CentralSearch | High | B | In development; read-only discovery | — | — | — |
| 010 | GR-10 | Backward compatibility | CentralSearch | Critical | A/B | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 011 | GR-11 | Logging and diagnostics | CentralSearch; Common if gap | High | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 012 | GR-12 | Repository colors and identification | CentralSearch | High | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 013 | GS-02 | Date display and filtering correction | CentralSearch; Common if gap | High | Independent | Blocked | — | — | — |
| 014 | GR-13 | Dynamic managed property mapping | CentralSearch | High | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 015 | GR-14 | Configuration-driven custom filters | CentralSearch | High | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 016 | GR-15 | Generic managed properties and mapping register | SharePoint admin / CentralSearch | High | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 017 | GR-16 | Optional Investor metadata and native free-text search | CentralSearch | Critical | A | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 018 | GR-17 | Configuration-only onboarding acceptance | CentralSearch | Critical | A/B | DEV onboarding closed by owner; D12, evidence and Phase B open | — | 1.0.0.8 | — |

| 019 | GR-18 | HTML user and administration guide | CentralSearch | High | A/B | DEV built; acceptance pending | 1.0.0.7 | — | — |
| 020 | GR-19 | Numeric range custom filters | CentralSearch; Common if approved | Medium | Future | Deferred | — | — | — |
| 021 | GR-20 | Native indexed-refiner custom controls | CentralSearch; Common if needed | Medium | Future | Deferred | — | — | — |
| 022 | GR-21 | Historical archive integrity and build validation improvements | CentralSearch | High | Independent | Owner closed CSS content concern; byte audit remains failed | — | — | — |
| 023 | GR-22 | Advanced Keyword and General Wildcard Search | CentralSearch / MADA_Common | High | A | DEV accepted by owner; PROD pending | 1.0.0.8 | 1.0.0.8 | — |
| 024 | GR-23 | Dynamic Document Content Snippets and Hit Highlighting | CentralSearch / MADA_Common | Medium | Future | Owner reports release looks good in production; detailed acceptance evidence not supplied | 1.0.0.10 | 1.0.0.10 | 1.4.0.0 |
| 025 | GR-24 | Native Document Hover Preview | CentralSearch / MADA_Common | Medium | Future | Owner reports release looks good in production; detailed acceptance evidence not supplied | 1.0.0.10 | 1.0.0.10 | 1.4.0.0 |

GR-23 / GR-24: owner-reported DEV Atom XML confirmed individual and bulk (5/5) list-item File expansion; the owner subsequently confirmed deployed DEV 1.0.0.10 acceptance, including JSON, interaction and restricted-user scenarios. These reports were not independently verified. Production 1.4.0.0 was built following owner direction; historical CSS audits remain failed and production deployment is pending. See [handover](../../GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md) and [production preparation](../../GlobalSearch/SearchResult-Preview/13-Production-1.4.0.0-Preparation-and-Recovery.md).

GR-19 requires a supported numeric-range capability; the installed Common 2.1.0 API does not provide one. GR-20 requires a reviewed refinement-token and count design. Neither is authorization to modify Common or bypass structured queries.

## 4. Detailed feature requirements and acceptance criteria

### 023 — GR-22: Advanced keyword search
- Integrate the installed Common 2.2.0 shared keyword analysis and repository-scoped advanced expression API. Native terms, configured property alternatives, phrases and trailing indexed-term prefixes are supported; arbitrary substring, leading and internal wildcards remain unsupported.
- The separately tracked Road Works standalone-ampersand defect is closed in DEV: the owner confirms the original reference passed on deployed 1.0.0.8. The earlier 41-row direct SharePoint baseline is not a newly captured actual count. GR-17 still requires another list and a library with unchanged package evidence.
- Owner confirms all 25 tests passed; per-test technical artifacts and production acceptance remain separate. See [advanced keyword DEV acceptance](../../GlobalSearch/Advanced-Keyword-DEV-Acceptance.md).

### 001 — GR-01: Generic list repositories
- Accept arbitrary validated repository codes and generic list result types. Review hardcoded COMMUNICATION/LETTER assumptions, property allowlists, scope generation and initialization.
- Support native list items using configured ListId and appropriate content class; exclude list containers and unrelated records.
- Reuse Title, ListItemID, Path and MadaInvestorLookup for minimal integration. Do not require unnecessary custom mappings.
- Acceptance: register Road Works by configuration alone after framework deployment; category, keyword search, Investor-only search and navigation work. Invalid configurations fail safely with actionable diagnostics.

### 002 — GR-02: Generic document libraries
- Support generic documents using configured library GUID and document scope. Exclude folders/containers where appropriate.
- Reuse native indexed metadata and existing Investor mapping where compatible.
- Acceptance: onboard a separate DEV test library without source changes; verify document links, counts, security trimming and exclusion of unrelated libraries.

### 003 — GR-03: Configurable result fields
- Define title, subtitle and optional labeled fields through repository configuration; support safe text, number and date formats initially.
- Validate logical field references against managedProperties or explicitly allowed native fields. Handle missing values gracefully; escape displayed content.
- Keep specialized Letter and Communication cards compatible. Avoid mapping every source column; optional batched REST enrichment is a future design decision, not approved scope.
- Acceptance: change generic card fields and labels through configuration without rebuilding; verify null values and safe rendering.

### 004 — GR-04: Configurable navigation
- Support proposed generic modes DocumentPath, ListItemPath and ApplicationRecord independently of repository code.
- ApplicationRecord resolves a configured application URL and appends an encoded query parameter using ListItemID or an approved retrievable business identifier.
- Prefer referencing an existing Application_Config URL key; preserve legacy Letter navigation. Validate same-tenant approved destinations, source paths, identifiers and query parameters; reject unsafe schemes and arbitrary templates.
- Destination web parts own record loading and permissions. Road Works deep-link handling is a separate WorkDashboard dependency if not already supported.
- Acceptance: native list/document links work; configured Road Works deep link opens the intended record once destination support exists; existing letterId navigation is unchanged.

### 005 — GR-05: Dynamic counts and Investor discovery
- **Open DEV 1.0.0.8 finding, D12:** the owner reports document-library onboarding passed 11 other tests but category/Investor counts are partial: Investor buckets are absent in All and appear when an eligible category is selected. With TESTLIST lacking Investor metadata, current All refiner generation requires every eligible query repository to have the same alias, while the UI independently checks all registered repositories. Both checks suppress the mixed-registry aggregate. This preserves the earlier conservative GS-03 rule but conflicts with Phase 03 optional-Investor onboarding expectations. See [D12 investigation](../../GlobalSearch/Phase03-D12-Investor-Refiner-Investigation.md). Fix and DEV revalidation are pending; do not change this requirement's acceptance status based on the prior 25-test confirmation.
- Generate category tabs and count requests from the registry; no hardcoded repository enumeration.
- Investor selection without keyword returns all indexed, accessible records registered to that Investor, regardless of status or assignee, subject to explicit filters.
- Preserve exact Investor matching and duplicate-name safeguards; verify compatible lookup target and indexed representation.
- Preserve keyword/property OR matching, native refiners, paging, ranking and security trimming. Do not duplicate the keyword as top-level AND text.
- Common filters affect applicable repositories; category-specific filters affect only their own repository. Do not refresh counts for paging/sorting alone. Failed or partial counts must not appear as zero; document estimated totals.
- Acceptance: three or more repositories participate automatically; compare counts and results with native search; test stale requests, failures and restricted users.

### 006 — GR-06: Search Configuration web part
- Add a third web part within MADA_CentralSearch, preserving existing web part and package identities.
- Provide repository list, add/edit, enable/disable, order, mapping, keyword fields, display, appearance, navigation and validation controls.
- Use existing Application_Config as source of truth; provide JSON preview/export. No automatic search schema creation in initial scope.
- Acceptance: authorized administrator can register a repository without manual JSON editing or a Global Search rebuild. Unauthorized users cannot administer configuration.

### 007 — GR-07: Administrator group authorization
- Configuration: Title `SEARCH`, ConfigKey `Search.Admin.Group`, ConfigValue `GroupName` (replace with actual approved SharePoint group name).
- Check current-user membership before showing administration actions and before writes. Missing group, lookup failure or unverified membership must deny access.
- Review existing Common group APIs first; request separate approval for reusable shared enhancements if missing.
- Acceptance: member/non-member/missing-group/error scenarios verified. Membership UI checks are not a substitute for SharePoint permissions.

### 008 — GR-08: Configuration writes and audit
- Restrict actual SharePoint configuration writes to authorized administrators; review list/item permissions and prevent ordinary users from bypassing UI via REST. Ensure search users retain required read access.
- Use authenticated current-user requests, ETags/concurrency checks and safe multi-record update sequencing. Handle partial writes, recovery and duplicate keys; register new repositories disabled until validated.
- Record administrator, operation, repository, timestamp, outcome and correlation ID in existing Application-Logs, avoiding sensitive values. Review audit integrity and permissions.
- Acceptance: unauthorized direct writes fail; concurrent edits do not silently overwrite; partial failures are recoverable and auditable.

### 009 — GR-09: Repository validation and preview
- Discover eligible lists/libraries and internal field names through authenticated REST. Verify list GUID, type, Investor lookup target, indexed properties, queryability and sample results.
- Validate configuration, keyword matching, exact Investor matching, result preview, colors and navigation before enabling.
- Distinguish empty list, indexing delay, missing metadata, permissions and invalid configuration; zero results alone do not prove a mapping failure.
- Acceptance: valid repository can be enabled after checks; invalid repository remains disabled with actionable feedback.

### 010 — GR-10: Backward compatibility
- Preserve existing repository JSON, Letter URL resolution, Communication Search, web part identities, shared theme, application keys and package filename.
- Add optional schema fields with documented defaults or explicit migration; do not silently reinterpret existing configuration.
- Acceptance: full automated suite and live regression of both existing web parts, navigation, security trimming, filters, ranking and paging. No unrelated changes to other applications.

### 011 — GR-11: Logging and diagnostics
- Investigate why the Road Works initialization failure was not logged; initialize diagnostics early enough to capture config loading/validation failures.
- Cover initialization, malformed JSON, unsupported types, invalid fields/navigation, search execution, refiners, counts and administration failures.
- Include operation, repository code, config key, safe error code/message, correlation ID and severity. Use existing SEARCH logging conventions and Application-Logs schema.
- Provide sanitized browser console fallback and a diagnostic reference in the user-facing error; avoid duplicate logs, raw queries, sensitive content and recursive logging failures.
- Acceptance: reproduce the invalid Road Works configuration and verify a useful log or explicit fallback; simulate unavailable logging and confirm safe UI behavior.

### 012 — GR-12: Repository appearance
- Unbuilt source also gives the selected category a prominent outline and check mark; `aria-pressed` remains available to assistive technology. Live visual, keyboard and high-contrast validation remain pending.
- Optional appearance configuration: backgroundColor, textColor, accentColor. Validate safe color values and accessible contrast; use deterministic safe defaults.
- Show repository label/icon and matching left accent on result cards; apply consistent styling to category tabs and count summaries. Keep content backgrounds neutral and distinguish repository colors from RAG business status.
- Proposed defaults: Communication blue (#E8F1FC / #24558C / #648FC5), Letter green (#E6F3EB / #276044 / #68A585), Road Works amber (#FFF0DD / #935A20 / #D3A05E).
- Acceptance: mixed results are distinguishable by label and icon even without color; configuration changes appearance without rebuild; no shared theme changes.

### 013 — GS-02: Date correction (carried forward)
- DEV Communication dates observed at 08:00Z; Production at previous-day 20:00Z. DEV site Pacific, Production Abu Dhabi/Muscat. Letter application writes calendar dates at UTC midnight.
- Confirm source UI, REST and indexed values, historical writers, timezone history and DST before changing date policies. No blanket +4 conversion or browser-timezone dependency.
- Acceptance: correct display and inclusive-start/exclusive-end filters across repository policies, DST, month/year boundaries and single-day searches. Do not modify existing records or regional settings without separate approval.

### 014 — GR-13: Dynamic managed property mapping
- Allow arbitrary validated logical field names mapped to compatible managed properties; do not require a source-code enumeration for each new field. Preserve reserved identity fields and existing legacy mappings.
- Derive selected properties, keyword alternatives, display fields and filter requests from validated configuration. Deduplicate property selections and enforce limits, safe property syntax and repository scope. Do not accept raw KQL or executable expressions from configuration.
- Validate retrievability for display, queryability for property restrictions, searchability for native full-text participation, refinability for refinement and sortability for sorting. These are distinct capabilities; an alias alone does not guarantee them.
- Native free text remains available without custom mappings; optional keyword fields augment native matching using the existing structured OR expression, within the mandatory repository allowlist.
- Acceptance: add a previously unknown managed property alias after deployment, configure it for display and keyword matching, and verify results without code changes or rebuilding.

### 015 — GR-14: Configuration-driven custom filters
- Support a documented bounded set of generic filter types: text, configured choice dropdown, indexed refiner, date range, numeric range and boolean, subject to actual Search API/property support. Assess MADA_Common capabilities first; report gaps before workarounds.
- Proposed optional filter definitions contain logical field, label, type and applicable options; retain legacy string-array filters for existing repositories. Final schema must be approved before implementation.
- Scope repository-specific filters to their own category; preserve common Investor and keyword criteria, count semantics and pagination. Date filters require explicit verified date policy; GS-02 remains independent.
- Acceptance: configure a new supported filter against a newly mapped field without code changes; invalid or incompatible definitions produce actionable diagnostics. Unsupported filter types require explicit future development, not arbitrary query injection.

### 016 — GR-15: Generic managed properties and central mapping register
- SharePoint administrator creates or reuses a small common set of aliases during Phase A where live schema and business needs justify them. CentralSearch consumes mappings; it does not create search schema entries in the initial release.
- Prefer compatible common internal column names and site columns for future applications. Never combine incompatible field types or meanings merely to reuse an alias. Preserve existing aliases and mappings.
- Maintain a versioned register of environment, alias, underlying managed property, crawled properties, data type, capabilities, participating repositories, validation date and evidence. Verify unused refinable slots before allocation; do not assume sequential slots are free.
- Acceptance: document and validate the selected common aliases in DEV; record equivalent PROD mappings separately before release. Reindex only affected repositories if necessary and allow for asynchronous indexing.

### 017 — GR-16: Native free text and optional Investor metadata
- Level 1: register a list or library using native indexed free-text search and standard result identity/title/path; no custom managed property required.
- Level 2: add compatible Investor mapping for exact Investor search and Investor counts. Reuse MadaInvestorLookup where verified. Investor is optional, not a mandatory repository field.
- Level 3: add custom mapped properties for enhanced keyword matching, result display and supported filters. No source changes for supported configuration.
- Investor-only and combined Investor/keyword searches must exclude repositories without an Investor mapping, rather than return unrelated results. Free-text-only searches include all eligible enabled repositories. Clearly distinguish unavailable Investor counts from zero; preserve existing ambiguity handling and security trimming.
- Acceptance: test a repository without Investor metadata and one with Investor metadata, with free text, Investor-only, combined criteria, counts and empty/invalid mappings. Native search is limited to indexed content and permissions; not every custom column is automatically searchable.

### 018 — GR-17: Configuration-only onboarding acceptance
- Freeze the accepted framework package and record its version and SHA-256 before testing. First onboard Road Works manually in DEV, then onboard an additional previously unintegrated list and a document library (at least one without Investor metadata).
- Verify native free text, exact Investor search where applicable, category counts, result display, navigation, colors, security trimming and pagination.
- Add a new custom field and compatible managed property alias after the framework is deployed; update only SharePoint schema and repository configuration, then verify display, keyword matching and a supported filter after indexing.
- Repeat onboarding via the administration web part in Phase B. Verify disable/enable, invalid configuration handling and rollback.
- Acceptance: unchanged CentralSearch source and deployed package identity/version/hash throughout each configuration-only test. Record configuration snapshots, search evidence and any limitations. No rebuild, deployment or new repository-specific component is permitted to satisfy this test.

### 019 — GR-18: Comprehensive HTML user and administration guide
- Deliver `doc/GlobalSearch/GlobalSearch-User-Guide.html` and `doc/GlobalSearch/GlobalSearch-Administration-Guide.html` as self-contained, responsive, printable HTML with accessible navigation, searchable contents, clear tables, copyable JSON examples and annotated screenshots of the actual accepted UI. Use the MADA visual identity and readable pastel accents; no external runtime dependencies.
- User guide: free-text and Investor-only search, combined criteria, category counts, filters, sorting, pagination, repository colors, opening records, permissions, indexing delay and diagnostic reference IDs.
- Administration guide: prerequisites, roles, `Search.Admin.Group`, actual SharePoint permissions, all SEARCH configuration keys and defaults, complete versioned repository JSON schema with required/optional fields, types, allowed values, validation and examples. Cover native free text, optional Investor mapping, enhanced metadata, dynamic filters, display fields, navigation modes, URL references, query parameters, colors and fallback behavior.
- Provide end-to-end manual onboarding in Phase A and administration web part onboarding in Phase B; include Road Works, a new generic list and a library without Investor metadata. Document managed property aliases, crawled property mappings, data types, search capabilities, slot verification, indexing/reindexing, test queries and mapping register maintenance. Distinguish actual verified mappings from proposed examples.
- Include DEV/PROD configuration differences, safe activation, backup/export, rollback, configuration concurrency, audit logging, troubleshooting initialization failures, missing results, null metadata, permissions and date limitations. Do not publish secrets or personal data.
- Maintain both guides alongside each accepted change; include document revision, applicable SPFx build and Common version, feature IDs, known limitations and last validation date. Mark planned features clearly until verified. Do not fabricate screenshots or test outcomes.
- Acceptance: an administrator unfamiliar with source code can follow the guide to onboard a new repository, add a managed property, validate search and navigation, and roll back without rebuilding CentralSearch. A business user can independently search and open results. Verify HTML links, examples, readability and print layout. Record guide review evidence and final PROD build in tracker; documentation is a release gate.

## 5. Proposed configuration contract (not yet supported)

Road Works DEV list GUID reported earlier: `7d967b75-98c0-4734-ac81-56ab0fa0f6f7`. Verify live identity and mappings before use. The experimental generic configuration failed initialization; do not activate this example on the current package.

```json
{
  "schemaVersion": 1,
  "code": "ROADWORKS",
  "enabled": false,
  "displayName": "Road Works",
  "displayOrder": 30,
  "icon": "Construction",
  "repositoryType": "List",
  "listId": "7d967b75-98c0-4734-ac81-56ab0fa0f6f7",
  "resultType": "ListItem",
  "managedProperties": {"subject": "Title", "investor": "MadaInvestorLookup"},
  "filters": ["investor"],
  "keywordSearchFields": ["investor", "subject"],
  "navigation": {
    "mode": "ApplicationRecord",
    "urlConfig": {"application": "ROADWORKS", "key": "RoadWorks.Landingpage.Url"},
    "recordKey": "ListItemID",
    "queryParameter": "roadWorkId"
  },
  "resultDisplay": {
    "titleField": "subject",
    "fields": [{"field": "investor", "label": "Investor"}]
  },
  "appearance": {"backgroundColor": "#FFF0DD", "textColor": "#935A20", "accentColor": "#D3A05E"}
}
```

| Title | ConfigKey | Purpose |
|---|---|---|
| SEARCH | Search.Global.RepositoryCodes | Add ROADWORKS only after framework validation |
| SEARCH | Search.Global.Repository.ROADWORKS | Repository JSON |
| ROADWORKS | RoadWorks.Landingpage.Url | Proposed actual destination page URL; verify before use |
| SEARCH | Search.Admin.Group | Proposed administrator SharePoint group name |

Reuse existing managed properties where compatible. Verify MadaInvestorLookup against actual indexed Road Works records; add mappings only for genuinely required fields. Do not assume the example URL key or query parameter already exists.

### 5.1 Common managed property candidates

| Alias / property | Purpose | State |
|---|---|---|
| Title, ListId, ListItemID, Path | Native identity and navigation | Built-in; verify returned values |
| Created, LastModifiedTime | Native timestamps | Built-in |
| MadaInvestorLookup | Investor | Existing; verify per repository |
| MadaSubject | Common business subject | Proposed |
| MadaReferenceNumber | Business reference | Proposed |
| MadaRecordGUID | Permanent record identifier | Proposed |
| MadaStatus | Compatible business status | Proposed |
| MadaBusinessDate | Business date | Proposed; date policy required |
| MadaLocation | Location | Proposed |
| MadaCategory | Classification | Proposed |
| MadaResponsiblePerson | Responsible employee | Proposed; verify identity representation |

Existing MadaEmailSubject, MadaRequestGUID and other application aliases remain unchanged. Select only justified new mappings; no specific refinable slots are assigned here. The register must record actual schema evidence rather than treating these candidates as created.

### 5.2 Configuration-only onboarding examples

A free-text-only document library can use `repositoryType: DocumentLibrary`, `resultType: Document` (proposed), `managedProperties: {"subject":"Title"}`, `filters: []`, and `navigation: {"mode":"DocumentPath"}`. Omit Investor and keywordSearchFields when not needed. Supply actual list GUID, unique code, display name, order and enabled flag. Native free text remains active. This is a proposed contract, not current supported configuration.

To enhance Road Works later, add logical mappings such as `projectName: MadaRoadProjectName`, `referenceNumber: MadaReferenceNumber`, `removalStatus: MadaRoadRemovalStatus`, and `assetsAffected: MadaRoadAssetsAffected` only after the corresponding aliases are verified. Update `keywordSearchFields`, `resultDisplay` and supported filter definitions independently. The example aliases are candidates, not existing mappings. For custom application navigation, verify the destination page supports the configured query parameter before enabling it.

### 5.3 Operational onboarding checklist

1. Identify eligible repository and verify list GUID, type, permissions and indexing.
2. Choose native free text only, Investor search, or enhanced metadata search.
3. Reuse existing compatible mappings; create additional aliases manually only if required.
4. Register disabled configuration, validate schema and indexed sample results, preview appearance and navigation.
5. Add repository code to registry and enable only after validation; verify existing repositories still work.
6. Record configuration snapshot, mapping evidence, test outcomes and rollback instructions. No SPFx rebuild for supported changes.

## 6. Solution boundaries and delivery sequence

- **Phase A — CentralSearch:** inspect failure and logging first; finalize generic schema; implement GR-01–05, GR-10–12 and GR-13–17; perform manual validation under GR-09; manually onboard Road Works and previously unintegrated list/library in DEV. Coordinate GR-15 with SharePoint administration.
- **Phase B — CentralSearch:** after schema acceptance, implement GR-06–09 and repeat GR-10 and GR-17 through the administration web part. Assess shared group membership and configuration-write APIs before coding. Extend MADA_Common only for confirmed reusable gaps with separate approval; keep it application-independent.
- **Independent:** resolve GS-02 when evidence is sufficient. Track any release exception explicitly.
- **Other solutions:** WorkDashboard may need Road Works query-string support; no automatic changes to Letter Management or other consumers.

- **Documentation (A/B):** GR-18 is mandatory in both phases; publish verified manual configuration guidance in A and administration UI guidance in B.

## 7. Build and release tracking

Follow root/nested AGENTS.md and existing `doc/Prompts/Build-Local-Minor.md` and `doc/Prompts/Prepare-Production.md`. Determine versions from actual build history; do not reserve or invent the final build number. Preserve canonical filename `mada-central-search.sppkg`, all identities and historical archives.

| Build / release | Environment | Common version | Feature IDs | State | Package / evidence |
|---|---|---|---|---|---|
| 1.0.0.6 | DEV | 2.1.0 | GS-01,03,04,05 | Built; owner functional feedback positive | artifacts/local-builds/1.0.0.6/mada-central-search.sppkg; SHA-256 3ebf6dec34a8965054b8c610dfee472dbb1ec15e0e92246d8669a874f7a71ce6 |
| 1.1.0.0 | PROD | 2.0.0 | Phase 2A baseline | Deployment confirmed | Existing production archive |
| 1.2.0.0 | PROD | 2.1.0 proposed | GS-01,03,04,05 | Preparation proposed; verify actual status | Pending confirmation |
| 1.0.0.7 | DEV | 2.1.0 | GR-01–05, GR-10–16, GR-18 | Built; deployment and acceptance pending | artifacts/local-builds/1.0.0.7/mada-central-search.sppkg; SHA-256 08a03505c002ef85ea7eff6d02d80548dc20c54b44bd222eb0e9891eb3ddbb5a |
| TBD | DEV | TBD | Phase B | Not built | — |
| TBD | PROD | TBD | Accepted feature IDs only | Not built | — |

For each actual build append a row with date, version, environment, source revision/manifest, package path, size, SHA-256, Common version, included feature IDs, tests, known limitations and approval/deployment evidence. Record deployment and acceptance separately. Update each feature's first DEV build, accepted DEV build and final PROD build only when supported by evidence. Never overwrite earlier build records.

### Feature status lifecycle

Planned → Assessed → Approved → In development → Implemented → Local validation passed → DEV built → DEV deployed → DEV accepted → PROD built → PROD deployed → Closed.

Use Blocked, Deferred or Failed as appropriate, with reason, next action and owner. Source implementation is not release completion. Final closure requires actual Production build number, deployment and acceptance evidence.

## 8. Activity and evidence log

| Date | Feature IDs | Activity / decision | Evidence / next action |
|---|---|---|---|
| 2026-11-30 | GR-01, GR-04 | Manual Road Works configuration attempted; Global Search failed to load | Owner screenshot; exact validator failure unknown; verify rollback |
| 2026-11-30 | GR-11 | Initialization failure not recorded in Application-Logs | Owner report; investigate logging bootstrap |
| 2026-11-30 | GR-06–09 | Configuration web part and administrator group proposed | Finalize schema first; assess shared APIs |
| 2026-11-30 | GR-12 | Repository-specific result colors requested | Configuration-driven pastel palette proposed |
| 2026-11-30 | All | Backlog consolidated | No source changes or new builds authorized by this document |
| 2026-11-30 | GR-13–17 | Expanded scope to configuration-only free text, optional Investor search, dynamic properties and filters, common alias register and no-rebuild acceptance | Proposed requirements consolidated; no implementation or mapping creation confirmed |

| 2026-11-30 | GR-18 | HTML user and administration guides required | Planned; maintain with accepted builds |

| 2026-11-30 | GR-05, GR-10 | Started Phase 03: selectable Investor counts in unbuilt source; unique master-list match required, existing service ambiguity guard retained, current criteria preserved and page reset | Automated UI regression coverage added; live refiner identity, counts, permissions and accessibility remain to be validated. Generic repositories and remaining GR-05 acceptance are not implemented. No package built. |
| 2026-11-30 | GR-01, GR-02, GR-13, GR-16, GR-18 | Initial generic list/library scoped query support and draft HTML guides added | Native title/text, optional investor and generic string keyword mappings implemented in unbuilt source. Display configuration, custom filters and application navigation remain pending. Generic paths, index representations, security and onboarding require DEV verification. |
| 2026-11-30 | GR-03, GR-04, GR-10, GR-18 | Added generic configured card fields and application-record navigation in unbuilt source; updated both HTML guides | Automated validation covers mapped fields, safe rendering, invalid configuration, URL scope and positive ListItemID links. Letter/Communication regression tests remain required; destination support and paths require DEV validation. No build or deployment. |
| 2026-12-01 | GR-11, GR-10, GR-18 | Added privacy-safe initialization error references, configured Application_Logs writes and browser-console fallback; updated user and administration guides | Automated cases cover malformed repository JSON, enabled logging, denied logging, unavailable configuration and sensitive-value exclusion. Live Application_Logs permissions, diagnostic delivery and reproduction of the historical Road Works failure remain unverified. No build or deployment. |
| 2026-12-01 | GR-05, GR-10 | Corrected generic repository count requests to discard unrelated category-specific criteria and retain common criteria | Automated UI regression covers a Communication sender filter and a generic repository count. Native count comparisons and restricted-user acceptance remain open. |
| 2026-12-01 | GR-15 | Started versioned schema register using existing administrator-reported mappings and explicit capability-evidence gaps | No new mappings or validation asserted; DEV, PROD, generic repository compatibility, alias capabilities and missing evidence require administrator verification. |
| 2026-12-01 | GR-12, GR-18 | Added optional repository colors and result-type icons in unbuilt source; updated HTML guidance | Automated tests cover safe hex syntax, 4.5:1 text/background contrast, invalid configurations and visible labels. Visual, keyboard, high-contrast-mode and live accessibility checks remain pending; configured custom icons and proposed type-specific default colors are not implemented. |
| 2026-12-01 | GR-14 | Prepared a concrete [custom-filter contract](../../GlobalSearch/GlobalSearch-Phase03-Custom-Filter-Contract.md) for approval | Text, choice, Boolean and explicit date policies proposed; numeric ranges and native refiner controls deferred. Schema approval and implementation remain pending. |
| 2026-12-01 | GR-14, GR-10, GR-18 | Owner approved the custom-filter contract; implemented text, configured choices, Boolean and date ranges in unbuilt generic repository source | Scoped structured query, validation, counts and UI tests added. Numeric range and indexed-refiner controls remain deferred. DEV indexed capability, date representations, permission and accessibility verification remains open. No package built or deployed. |
| 2026-12-01 | GR-14, GR-10 | Local validation | 108 application tests passed; TypeScript, ESLint, package-validation fixtures and diff whitespace check passed. All 50 Global Search service tests also passed under America/Los_Angeles and Pacific/Auckland process timezones. Offline tests do not establish SharePoint schema or live behavior. |
| 2026-12-01 | GR-14, GR-19, GR-20 | Owner confirmed detailed contract and deferred numeric ranges and indexed-refiner controls separately | Added independent managed-property type declarations, explicit date-range messaging and sanitized custom-filter diagnostics. GR-14 remains in development until DEV acceptance. |
| 2026-12-01 | GR-12 | Added an optional allowlisted repository icon in configuration, including Construction | Icon and unsafe-configuration tests added; type-specific color defaults and live visual/accessibility verification remain open. |
| 2026-12-01 | GR-14, GR-10, GR-11, GR-12, GR-18 | Local regression after owner clarifications | 113 application tests, TypeScript, ESLint, package-validation fixtures and guide link/JSON checks passed. All 53 Global Search service tests also passed in America/Los_Angeles and Pacific/Auckland process timezones. No build, deployment or live validation was performed. |
| 2026-12-01 | GR-01–05, GR-10–18 | Consolidated source assessment and Road Works DEV plan; added deterministic repository palettes, category icon/state indication and example validation | See linked readiness assessment. Original Road Works JSON/error are unavailable; a representative invalid configuration and the prior generic-type rejection are reproducible offline but do not establish the historical cause. DEV mapping, onboarding, package-hash acceptance, accessibility and tenant checks remain open. |
| 2026-12-01 | GR-10–12, GR-17–18 | Final local checks for this assessment | 117 application tests, TypeScript, ESLint, package-validation fixtures, guide links/JSON and diff whitespace checks passed. Administration and Road Works example JSON was loaded with enabled definitions in offline tests. No Phase A package was built or deployed. |
| 2026-12-01 | All Phase A | Owner-authorized local DEV build stopped before packaging | Baseline 1.0.0.6; candidate 1.0.0.7 not assigned. Both immutable production archive stylesheets have recorded/observed checksum discrepancies, and current archive-validator schema differs from historical manifests. Production package hashes match. See [integrity investigation](../../GlobalSearch/Phase03-DEV-Build1-Integrity-Investigation.md); no archive or version was modified and no build/deployment occurred. |
| 2026-12-01 | GR-12 | Enhanced selected category with an outline and check mark | 22 Global Search UI tests, TypeScript and ESLint passed; unbuilt and not DEV accepted. |
| 2026-12-01 | GR-21 | Investigated production archive integrity and corrected validator support for the historical manifest format | Regression fixtures pass; both 1.1.0.0 and 1.2.0.0 archives still fail the stylesheet checksum check. Root cause and original stylesheet bytes remain unconfirmed. See [investigation](../../GlobalSearch/Phase03-DEV-Build1-Integrity-Investigation.md). No DEV build assigned; production archives untouched. Owner decision required for a scoped DEV exception or verified recovery. |
| 2026-12-01 | GR-21 | Compared owner-provided production CSS with development and archived evidence | Production search CSS exactly matches both recorded release hashes; normalized search and theme content matches DEV. Line-ending conversion explains the observed hash difference; the event itself is unconfirmed. Archive recovery requires an approved procedure; no archives were changed and no build was made. |

| 2026-12-01 | GR-01–05, GR-10–16, GR-18, GR-21 | Built local DEV 1.0.0.7 with selected category highlighting and owner-approved DEV-only historical archive exception | 118 application tests, validator fixtures, TypeScript, ESLint, build and postflight passed; SHA-256 08a03505c002ef85ea7eff6d02d80548dc20c54b44bd222eb0e9891eb3ddbb5a. No deployment or acceptance. Historical production archive checks remain failed. |
| 2026-12-01 | GR-11, GR-13, GR-16–18, GR-22 | Integrated owner-installed Common 2.2.0 advanced keyword API in source; documented separate original ampersand defect and advanced syntax | Owner reports Road Works onboarding and direct SharePoint baseline. 121 application tests, package validator fixtures, TypeScript, ESLint and non-packaging production compilation/bundling passed. No new package or live validation; [acceptance checklist](../../GlobalSearch/Advanced-Keyword-DEV-Acceptance.md). |

| 2026-12-01 | GR-11, GR-13, GR-16–18, GR-22 | Built local DEV 1.0.0.8 with Common 2.2.0 advanced keyword integration | 121 application tests, package fixtures, TypeScript, ESLint, bundling and postflight passed; SHA-256 7f0d6d685e4048a0c7ab2263e90c578254d285903b715fecb6e58e1b51becf77. Live DEV acceptance, ampersand defect and GR-17 remain open. Phase 03 DEV-only historical CSS exception applied; production audit remains failed. |
| 2026-12-01 | GR-21 | Owner directed that the two verified line-ending-only differences be ignored as CSS content changes | Normalized content hashes match; original byte-level production archive audit failures remain visible and the existing DEV exception and production release rules still apply. A new production build will not modify historical archives. |
| 2026-12-01 | GR-22, GR-05, GR-10, GR-16, GR-17 | Owner confirms DEV 1.0.0.8 deployment and all 25 advanced-keyword and existing-functionality tests passed | Original slash/ampersand defect closed in DEV; GR-22 DEV accepted. Counts, refiners, navigation, existing searches and restricted-user scenario are owner-confirmed within the reported set. Do not infer individual technical evidence or complete unrelated feature acceptance; GR-17 remains open for new list/library. See [acceptance](../../GlobalSearch/Advanced-Keyword-DEV-Acceptance.md). |
| 2026-12-01 | GS-03, GR-05, GR-16, GR-17 | Investigated owner-reported document library D12 partial acceptance | Owner reports the 11 other document-library cases passed; All-category Investor counts are absent with non-Investor TESTLIST present while individual categories work. Service and UI alias guards explain the behavior; existing synthetic test explicitly expects omitted refiner. Earlier GS-03 conservative policy and later optional-Investor expectations need reconciliation; no live payload was captured. [Investigation and recommended correction](../../GlobalSearch/Phase03-D12-Investor-Refiner-Investigation.md). D12 and GR-17 remain open; no fix, config change, package or deployment. |
| 2026-12-07 | GS-03, GR-05, GR-16, GR-17 | Implemented D12 mixed-repository Investor refiner correction in source | 124 application tests, package fixtures, TypeScript and ESLint passed. Scoped Investor-enabled branches and shared alias metadata preserve main All search; no eligible/incompatible or incomplete refiners remain unavailable. UI labels scope and separates warnings. No package or deployment; D12 remains open until live DEV acceptance. |
| 2026-12-07 | GR-01, GR-02, GR-17 | Owner requested closure after confirming configured list and library onboarding | DEV onboarding marked owner-closed against 1.0.0.8. D12 remains partial and separately open under GS-03/GR-05/GR-16; no new live D12 test, per-test technical evidence, deployed-package hash comparison, mapped-field/filter evidence or Phase B web-part acceptance was supplied. Production closure is not claimed. |
| 2026-12-07 | GR-06–09 | Started Phase B administration work | Common 2.2.0 has read-only config and no public group-membership or configuration-write API. Added isolated fail-closed current-user group check; web part, write security, audit and preview remain incomplete. See [implementation record](../../GlobalSearch/Phase03-Administration-Implementation.md). No live writes or package. |
| 2026-12-07 | GR-07, GR-09 | Owner reports administrator group configuration created; added read-only discovery service | Group value and permissions remain unverified. Discovery and access checks are not yet wired into an administration web part; mapping validation and preview remain pending. |
| 2026-12-07 | GR-06, GR-07, GR-09 | Added third web part hosting group-gated list, library and field discovery | Source only; form, validation, preview, secure writes and audit remain incomplete and no tenant acceptance has been performed. |
| 2026-12-07 | GR-06, GR-14 | Added local draft form and shared runtime configuration validation | No save or activation yet; result display, appearance, live search preview, secure writes, auditing and tenant acceptance remain open. |
| 2026-12-07 | GR-06–09, GR-14 | Added generic save/enable, result display, appearance and scoped search preview in source | Disabled-first creation requires ConfigKey uniqueness enforced by SharePoint, not verified live. Membership, permissions, audit, conflict/partial recovery and full functionality remain subject to DEV acceptance; specialized adapter editing remains open. |
| 2026-12-07 | GR-06–09, GR-14 | Added specialized adapter editing, custom-filter ordering, JSON export and actual enabled-state validation | Existing adapter identity and navigation preserved; new registration uniqueness, cross-record coordination, permissions, audit, recovery, accessibility and live Search behavior remain DEV acceptance requirements. |
| 2026-12-07 | GR-08 | Owner reports ConfigKey uniqueness is enabled | The supplied Lists/Application_Config.csv export reports false; current setting not independently queried. Lists/Application_Logs.csv identifies the custom fields used by the Common logger. Live uniqueness, permissions, audit delivery and recovery remain acceptance requirements. |
| 2026-12-07 | GR-08 | Updated DEV schema export received | Lists/Application_Config.csv now reports ConfigKey indexed and unique, consistent with the owner's confirmation. This is supplied schema evidence, not an independent live query; permissions, audit delivery, concurrency and recovery remain acceptance requirements. |
| 2026-12-07 | GR-08, GR-11 | Tested audit integration with the installed Common provider | Two offline tests cover sanitized audit content and a denied log write following a successful save. Live delivery, permissions and audit durability remain unverified. |
| 2026-12-07 | GR-06–09, GR-14, D12 | Local DEV build 1.0.0.9 packaged | All three component identities verified; 147 offline tests passed. Deployment and live admin, security, audit, recovery and refiner acceptance remain pending. |

Append entries after each assessment, implementation, test, configuration change, build, deployment or rollback. Include relevant source files, test evidence and outstanding risks.

## 9. Instructions for Codex maintenance

Read this tracker before work on the next iteration. Reconcile actual source, release history and live evidence with the baseline. Update both GR-18 HTML guides, the tracker, activity log, existing function references, configuration reference, changelog and handover after every approved task. Preserve permanent IDs. Add new requirements with the next unused serial number. Report feature status changes and actual build numbers in every final implementation/build report. Do not mark unverified tests as passed or infer deployment from package generation. Do not modify Common or other consumers without separate approval. No automatic packaging, deployment, commits or pushes unless explicitly authorized.

## 10. Release exit gate

Before declaring the framework complete, reconcile all permanent tracker rows, record accepted DEV and actual final PROD build numbers for delivered features, and link test and deployment evidence. GR-17 is mandatory for claiming configuration-only onboarding. GR-18 guide review and version alignment are mandatory release gates. Any deferred feature (including GS-02) requires an explicit documented release exception; do not mark it closed. Verify stable package filename, rollback archive, configuration compatibility, security and diagnostics. No implementation, schema changes or deployment are authorized merely by this document.

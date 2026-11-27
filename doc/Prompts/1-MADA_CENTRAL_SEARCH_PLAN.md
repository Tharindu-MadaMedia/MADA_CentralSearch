# MADA Central Search — Master Planning Instructions

## 1. Instructions to Codex

Work in `D:\Development\SPFx\MADA_CentralSearch` only. This is a planning and documentation task, not implementation approval. Read existing AGENTS.md (if present), package.json, lock file, SPFx manifests, build configuration and existing documentation first. Inspect available reference documentation from MADA_Common, MADA_WorkDashboard and MADA_LetterManagement read-only where accessible. Do not modify sibling solutions. Create or update `doc/MADA_CENTRAL_SEARCH_PLAN.md` with the findings, architecture, implementation phases, dependencies, acceptance criteria and unresolved questions. Preserve existing conventions. Do not create web parts, install dependencies, change manifests, build, deploy, provision SharePoint resources or implement functionality during this task. Report missing references instead of inventing them.

## 2. Current baseline

- Independent SPFx React solution: MADA_CentralSearch; SPFx 1.23.2 reported.
- Empty solution development build and packaging succeeded; actual deployment not yet confirmed.
- Investor-Communications document library has been created manually. Actual columns and internal names must be verified; do not assume all proposed columns exist.
- Existing node_modules was copied from Letter Management after installation failures and Check Point quarantine. Successful build does not establish integrity, lockfile consistency or security approval. Record this as a release blocker pending IT investigation and reproducible approved installation. Do not bypass endpoint protection.
- Inspect actual installed mada-common version and public exports; 1.5.0 was observed in WorkDashboard, not confirmed here.

## 3. Solution objectives and scope

One independently versioned SPFx solution containing exactly two web parts:

| Web part | Scope | Delivery |
|---|---|---|
| CommunicationSearch | Investor Communication repository only | Phase 1 priority |
| GlobalSearch | Cross-repository discovery | Phase 2 deferred |

Inspect the generated CentralSearch web part and propose retaining or renaming it to GlobalSearch without unnecessary component identity changes. Do not create a third web part. Both web parts share application-level components and common services but can be placed independently on separate pages. No dependency on WorkDashboard for search execution.

## 4. Search architecture

Use SharePoint OOB Search REST API, preferably POST `/_api/search/postquery`; GET `/_api/search/query` for diagnostics and simple tests. Use native indexing, KQL, managed properties, ranking, security trimming, pagination, sorting and refiners. SPFx supplies the authenticated current-user transport and presentation. MADA_Common supplies reusable generic search infrastructure. No custom search database, Azure AI Search, Microsoft Graph or mailbox integration in MVP. Direct SharePoint list REST is appropriate for investor master lookup and optional live record retrieval, not a replacement for full-text search. Clearly distinguish indexed search from real-time data.

## 5. Communication repository

Use existing Investor-Communications library, retaining original MSG/EML files. Manual upload and tagging remain native SharePoint operations; no upload or edit UI or automatic ingestion in MVP. Reuse existing Investors master list and exact lookup identity.

Proposed schema to verify against actual library (record actual internal names, types, required flags and choices):

| Internal name | Type | Purpose |
|---|---|---|
| Investor | Single lookup | Existing Investors master |
| EmailSubject | Text | Email subject |
| FromAddress | Text | Sender |
| ToAddress | Multiline plain text | Recipients |
| CCAddress | Multiline plain text | CC recipients |
| EmailDate | Date/time | Original email date |
| Direction | Choice | Incoming, Outgoing, Internal |
| CommunicationType | Choice | Email, Meeting Minutes, Correspondence, Other |
| Remarks | Multiline text | Additional information |
| CommunicationGUID | Optional text | Future permanent identifier |
| InvestorKey | Optional text | Search-friendly stable identity if needed |
| MessageID | Optional plain text | Future duplicate detection |

No EmailBody duplication unless native indexing tests establish a need. No embedded attachment extraction in MVP. Preserve original files. Verify actual list GUID, site URL, permissions and available metadata; never invent values or modify library schema without approval.

## 6. Phase 1 CommunicationSearch UI

Professional minimalist responsive React UI using existing MADA design system. Search textbox and explicit Search button; Enter submits. Investor selector backed by existing master list (searchable by name, selection retains exact ID). Support keyword-only, investor-only, combined and metadata-only searches. Scope every query to the configured communication library. Initial empty state should not query all records automatically; provide explicit browse/search action if needed.

Filters: investor, sender, recipient (where indexed), original email date range, direction, communication type and file extension. Subject and email body are keyword-search targets where supported. Keep primary controls visible; use collapsible advanced filters. Do not expose unsupported filters as working; document mapping/test prerequisites. Clear filters, loading, no results, errors, retry, disabled configuration and partial results states. Prevent stale responses from replacing newer searches.

Results show subject (fallback filename), investor, sender, original email date, direction, communication type, file type and safe highlighted summary when available. Provide original file open/download using authorized SharePoint URLs and source library navigation. No custom email renderer required. Never inject raw highlighted HTML; sanitize or render safe tokens. Distinguish original email date from upload/modified date. Default newest first for browsing; offer relevance and oldest first where supported. Server-side pagination and total counts; do not filter only current page. Disable native duplicate trimming by default for communications so distinct emails are not silently hidden. Show indexing delay guidance.

Support query-string state (`q`, `investorId`, optional date/filter parameters) with safe parsing and encoding, browser refresh/back/forward, and shareable searches. Validate IDs, dates and allowed filter values. Do not put sensitive content in logs; consider URL history exposure for user-entered keywords. No unrestricted raw KQL from end users.

## 7. Phase 2 GlobalSearch — plan only

Future cross-repository search over explicitly configured Letter Management, Investor Communications, other document libraries and later contracts. Categories: All, Letters, Communications, Documents and future enabled categories. Identify categories using configured source list/library GUIDs where supported; allow multiple sources per category. Use common investor identity and managed property mappings. Common filters: investor, keywords, category, business date range; category-specific filters only when applicable. Categorized results and timeline view; compact table optional later. Counts must describe the matching result set, not merely loaded page; verify native refiner support and accuracy, use scoped queries where necessary. Preserve relevance and pagination semantics. Map supporting letter responses/attachments to parent records only after authorization checks; exclude activity logs initially. Navigate letters to their application record URL using verified existing conventions. Do not implement this phase now.

## 8. Application Hub integration

Phase 1: add only a new Investor Communications card to the existing Hub in a later separately approved change. Preserve existing cards, layout and styles. No global search textbox, global search card or cross-repository search implementation in Phase 1.

Confirmed existing Application_Config record:
- Title: `COMMON`
- ConfigKey: `Common.Search.CommunicationUrl`
- ConfigValue: existing configured URL (read at runtime; full value not supplied in screenshot).

Do not create duplicate aliases such as CommunicationSearchUrl. Use existing configuration service and validate navigation URL. Missing/invalid URL must follow existing Hub error handling. Do not edit Hub in this planning task. Phase 2: prominent search textbox and Search button above cards; redirect to configured Global Search page with URL-encoded `q`; auto-execute on arrival. Global URL key remains to be agreed.

## 9. Configuration, logging and theme

Reuse Application_Config schema (Title, ConfigKey, ConfigValue, Description) and existing mada-common configuration API. Proposed application key SEARCH for both web parts, with component-specific namespaces. Inspect existing conventions before finalizing keys. Proposed keys: Search.Enabled, Search.LogEnabled, Search.PageSize, Search.TrimDuplicates, Search.Communication.Enabled, Search.Communication.LibraryId, Search.Communication.DefaultSort, Search.ManagedProperties, Search.Global.Enabled, Search.Global.Sources. These are proposals, not existing records. Boolean values follow existing True/False conventions. Separate DEV/PROD URLs, GUIDs and mappings. Fail safely on missing required configuration; never fall back to unrestricted tenant search.

Reuse Application-Logs with proposed SEARCH application key and component distinction. Inspect actual schema and logging implementation; reuse existing helpers where available, do not assume common logging exports exist. Capture operation, duration, outcome, error category, correlation ID and safe counts; do not log email bodies, sender addresses, raw queries, credentials or tokens. Logging failure should not mask search outcome.

Reuse `/SiteAssets/MADA-Style/mada-theme.css` and local reference `css/mada-theme.css` where available. Follow existing styling patterns, accessible labels, keyboard navigation, contrast and responsive layouts. Avoid unnecessary dependencies and duplicate shared functionality.

## 10. MADA_Common requirements handoff

Produce a requirements section suitable for the subsequent MADA_Common planning prompt. Generic SPFx-independent TypeScript APIs must support both web parts from the beginning:

- Authenticated consumer-supplied transport supporting POST and diagnostic GET, response status and correlation IDs.
- Safe KQL construction: literal free text, allowlisted managed properties, exact/phrase matching as supported, validated GUID scopes, AND/OR grouping, date ranges and file type filters; no untrusted raw KQL interpolation.
- Single and multiple repository scopes, selected properties, pagination, sorting, refiners, result counts, duplicate trimming, highlighted summaries.
- Normalize native search response rows/cells and refiner data; preserve missing/null properties, typed errors and response metadata. Document native result limits and count semantics.
- Request cancellation where transport supports it; consumers also guard against stale responses.
- Validation, test fixtures for real response shapes, malformed responses, permission errors, throttling and retry policy; no sensitive diagnostic payloads.
- Preserve existing public APIs and package compatibility. Inspect actual common configuration/transport conventions; do not duplicate them unnecessarily.

Keep investor business identity, category definitions, repository configuration, email-specific mapping, UI and application navigation in MADA_CentralSearch. No MADA-specific list names or managed property aliases hardcoded in generic search infrastructure. Do not implement MADA_Common in this task. Identify gaps and proposed API contracts for approval.

## 11. Native search proof of concept and schema register

Before functional development, test actual SharePoint Search REST responses using sample MSG and EML files with distinct keywords in filename, subject, body, attachment filename, attachment content and custom metadata. Test Arabic and English content, investor-only and combined queries, sender and date filters, pagination, sorting, permissions and indexing delays. Test embedded attachment content independently; do not assume it is indexed. Use non-sensitive sample data. Record expected vs actual results and test dates. No claim of successful tenant validation until evidence exists.

Inspect crawled and managed properties after indexing. Test whether Investor lookup supports exact identity filtering across sources; if insufficient, propose stable InvestorKey population/backfill separately. Allocate unused refinable managed properties only after checking existing mappings; document aliases, actual crawled properties, types, queryable/retrievable/refinable/sortable capabilities, source scope and DEV/PROD differences. Validate ListId scope and refiner support; use alternative verified mapping if needed. Request reindexing only after approved schema changes. Maintain `doc/SEARCH_SCHEMA_REGISTER.md` as a proposed register with unverified values clearly marked.

## 12. Versioning and build standards

Follow existing MADA AGENTS.md and versioning guidance from reference solutions; document gaps if unavailable. Maintain stable package filename `mada-central-search.sppkg` (verify actual generated filename and configuration), stable solution/component IDs and independent DEV/PROD release history. Version changes must not create renamed version-suffixed packages. Keep package.json and lockfile consistent. Do not alter dependency versions or use npm audit fix --force. Production release requires approved dependency baseline, lint, TypeScript, tests, production build, package validation and deployment smoke tests. Do not perform builds or release changes during planning.

## 13. Implementation sequence and gates

1. Complete this master plan and confirm scope.
2. Verify actual repository schema and native search proof of concept.
3. Prepare separate MADA_COMMON_SEARCH_PLAN.md in MADA_Common.
4. Implement, test and package generic common search infrastructure after approval.
5. Install approved common package in CentralSearch and document actual API usage.
6. Implement CommunicationSearch only; validate security, exact filters, indexing, result links, pagination and accessibility.
7. Deploy and test Communication Search page; verify configured COMMON URL.
8. Separately update Application Hub with Investor Communications card only.
9. Defer GlobalSearch and Hub global textbox until Phase 2 approval.

## 14. Planning deliverables and acceptance criteria

Create/update master plan and propose supporting documents (communication implementation plan, search schema register, configuration register, common API reference, version history). Follow existing folder conventions rather than creating redundant files. Include actual inspected baseline, confirmed versus proposed decisions, dependencies, risks, phase boundaries, test matrix and open questions. Identify exact files expected to change in later phases. Record any missing access or documentation. Provide a concise completion report listing documentation changed and the handoff requirements for MADA_Common. Stop after planning and wait for approval; no functional source changes.

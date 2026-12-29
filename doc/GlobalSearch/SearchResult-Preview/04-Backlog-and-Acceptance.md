# Preview requirements and acceptance plan

On 10 December 2026 the owner reports deploying and accepting DEV 1.0.0.10 for both GR-23 and GR-24, including the checks listed in [the production request](12-MADA_CentralSearch%20%E2%80%94%20Prepare%20Production%20Release%201.4.0.0.md). Those results are owner-reported; the checklist below remains useful for subsequent environments and is not evidence of independently executed tests.

The owner subsequently reported successful individual and bulk list-item File expansion in DEV Atom XML for all five test documents, including current-user repository membership. Actual SPFx JSON response handling, interaction and restricted-user acceptance remain open. See [the evidence and final validation request](09-MADA_CentralSearch%20%E2%80%94%20Final%20GR-23%20and%20GR-24%20Validation%20and%20Combined%20DEV%20Build%20Readiness.md).

Planning only. Permanent entries 024 / GR-23 and 025 / GR-24 are registered in the [authoritative tracker](../../Prompts/GS-Phase-03/GlobalSearch-GenericRepository-Backlog-Phase03.md). No new build or acceptance is claimed. See the [architecture and proposed contracts](03-Technical-Assessment-and-Architecture.md).

## 024 — GR-23: Dynamic Document Content Snippets and Hit Highlighting

**Status:** Assessed; existing partial implementation; new work pending approval. **Owner:** CentralSearch with separately approved Common changes. **Dependencies:** additive parser and length contract, configuration migration, mixed-response confidentiality decision, validated Search behavior.

Existing document-only searches select and render Common-parsed summaries; mixed list/document searches omit them. Owner reports a DEV Search REST POC returned highlighted summary for a Word document using 250/300/300 length settings; this is not integrated application acceptance. Deliver opt-in per eligible repository, mixed-result association and discard, configurable bounds and safe highlighting; omit summary from count/refiner requests. Do not fabricate summaries or remove uncertain technical fragments. Preserve paging, ranking, scope and search behavior.

## 025 — GR-24: Native Document Hover Preview

**Status:** Assessed; owner-reported Embed POC; implementation pending approval. **Owner:** CentralSearch with separately approved Common resolver. **Dependencies:** validated file type, source web, GUID, Path, approved origin and repository relationship; browser and tenant policy acceptance.

Owner reports DOCX and PPTX WOPI embedview and two direct PDF iframes worked in the modern SharePoint Embed web part; PDF WOPI redirected to a library. No SPFx hover or restricted-user result is established. Deliver optional single on-demand viewer with validated URLs, accessible interaction and Open link fallback. Other formats remain unsupported pending verification.

## Automated acceptance — to be run after implementation

- Existing Common c0 behavior remains compatible; numbered tags, multiple terms, ddd, encoded/Unicode/Arabic, malformed/nested/unknown tags, injection attempts, long input and bounded output produce safe text and expected highlights. No `dangerouslySetInnerHTML`, double entity decoding or loss of legitimate numbers, dates and GUID-like references.
- Optional length request fields omitted by default; accepted/rejected boundaries, type and ordering; correct POST serialization and unchanged old requests. Display truncation and line clamp apply independently of service response. Missing/empty summary creates no section.
- Absent, disabled, valid and malformed configuration; default values, min/max values, unsupported types, existing JSON and administration export/round trip. Verify migration behavior, including Communication policy once decided.
- Main request selects summary only when eligible; count and Investor refiner requests never do. Test mixed enabled/disabled libraries and lists: result association, no raw or parsed summaries escape disabled rows, no new requests, preserved filters, pagination, sorting, counts, refiner scope, cancellation where actually supported and stale-response guards.
- Resolver: docx/pptx GUID and source-web URL; PDF encoded Path without double encoding; missing/malformed GUID, unsupported type, credentials, HTTP, external origin, path/repository mismatch and malformed URLs yield fallback. Never infer source web from path or use ListItemID as UniqueId.
- UI: delay and cancellation, moving between results and across the pointer gap, one active iframe, delayed creation/removal, close and result-change cleanup, title navigation, keyboard/touch, focus return, Escape, fallback, resize and viewport positioning. Include cross-origin iframe focus behavior and accessibility checks.
- Regression: Global Search lists and documents, advanced keywords, custom filters, counts/refiners and standalone Communication Search. Verify no excerpts in logs or persistent browser storage. Use non-sensitive synthetic fixtures.

## Live DEV acceptance — outstanding

Record date, environment, safe configuration and expected/actual results without confidential content. Confirm indexed values and trustworthy web relationship for each repository; compare selected FileType, UniqueId and Path with the source item. Verify snippets for Word, PowerPoint and PDF, multiple terms, absent summaries and readable metadata with both individual and mixed ALL results. Test enabled and disabled repositories; inspect requests to verify summary omission for counts/refiners and no viewer request before activation.

Test DOCX/PPTX WOPI and direct PDF in the actual SPFx panel, inside and outside current web where approved, at viewport edges, with pointer, keyboard and touch. Test unsupported and invalid identities, authentication/policy failures and fallback. Use users with different permissions to verify search trimming and viewer access; do not infer successful rendering from iframe load. Check paging, sorting, counts, Investor refiners, advanced keyword and Communication Search regression. Owner-reported Embed tests remain separate from these outstanding cases.

Record failures, browser/policy limitations, owner decisions and evidence before acceptance. DEV packaging and production preparation are separate authorized gates; installation/security and historical archive blockers remain subject to existing release rules.

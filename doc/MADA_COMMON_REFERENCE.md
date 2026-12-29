# MADA_Common integration reference

Owner-reported DEV acceptance of 1.0.0.10 with Common 2.6.0 was recorded on 10 December 2026. Production 1.4.0.0 was built but not deployed; the two historical CSS archive audits remain failed.

The previous baseline identified mada-common 2.2.0; the owner subsequently installed 2.6.0 for the current unbuilt source. Local DEV package 1.0.0.7 used 2.1.0. CentralSearch imports public root exports MadaConfigService, createMadaSharePointTransport, createMadaSearchTransport, MadaSearchService, MadaLogger and createMadaSharePointLogProvider. The earlier 2.1.0 `MadaSearchExpression` API supports nested text/filter alternatives while retaining mandatory scope; DEV build 1.0.0.8 uses the separate advanced expression described below. Investor data remains application-owned. The new integration is not deployed or live accepted.

The search API supports structured equality, dateRange, propertyText, and/or, scoped document queries, selected properties, paging, sorting, native refiners and normalized highlight segments. CentralSearch grants propertyText to configured subject, sender, recipient and approved keyword fields. Terms match indexed tokens with AND; phrase mode matches a tokenized phrase. These are not substring or exact address identity matches. No local KQL is constructed.

Migration review found no consumer exhaustive switches over the changed filter or capability unions. Shared 2.0 diagnostics reject confirmed parse errors and malformed or conflicting flags; partial and unknown completeness are indicated in the UI. Correlation IDs flow through existing privacy-safe logging. Subject, sender and recipient are held in component state only, not shared URLs; browser navigation restores the existing shareable fields and clears these advanced fields. Actual 2.0 consumer integration has synthetic tests but no live acceptance. The administrator's native POC reports 20 of 22 cases passed, none failed, two inconclusive; partial-token search returned zero, and the separate-repository control was not executed. That is not a test of this consumer.

## Shared header boundary

The inspected 1.6.0 root exports no React header component. Letter Management uses a local MadaAppShell, while SiteAssets/MADA-Style/MADA-Theme-Usage.md specifies shared header and wordmark markup and central CSS. CentralSearch follows that pattern; CSS branding can be maintained centrally but markup cannot be changed in one package for all solutions. A shared UI component is a separate proposed common capability and was not implemented in this task.
- Shared header component proposal: doc/MADA_COMMON_HEADER_REQUIREMENTS.md.
# Phase 03 advanced keyword integration

The installed package is `mada-common@2.2.0`; local DEV build 1.0.0.8 uses its public `analyzeMadaKeyword`, `MadaKeywordValidationError`, and `IMadaSearchRequest.advancedKeyword` / `MadaAdvancedSearchExpression`. Shared analysis validates each logical UI operation and the original input is passed to the shared service, which independently validates each request. Repository-scoped existing filters are paired with native and configured managed-property keyword alternatives. No application KQL parser is introduced. Standalone Communication Search remains on the legacy keyword API. The integration is not deployed or live accepted; production use requires its own approval.
# GR-23 / GR-24 source integration

The current unbuilt source uses installed MADA_Common 2.6.0 Search summary options, parsed highlights and `resolveMadaDocumentPreview`. Current-user authenticated repository and document identity evidence is obtained by CentralSearch before the resolver is called. Live POST casing, browser integration and restricted-user acceptance remain open; see [handover](GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md).

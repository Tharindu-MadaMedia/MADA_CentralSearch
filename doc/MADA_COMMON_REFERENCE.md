# MADA_Common integration reference

Installed package metadata, lockfile, npm ls and runtime helper identify mada-common 2.0.0. CentralSearch imports public root exports MadaConfigService, createMadaSharePointTransport, createMadaSearchTransport, MadaSearchService, MadaLogger and createMadaSharePointLogProvider. Investor data remains application-owned.

The search API supports structured equality, dateRange, propertyText, and/or, scoped document queries, selected properties, paging, sorting, native refiners and normalized highlight segments. CentralSearch explicitly grants propertyText only to the configured subject, sender and recipient string properties. Terms match indexed tokens with AND; phrase mode matches a tokenized phrase. These are not substring or exact address identity matches. No local KQL is constructed.

Migration review found no consumer exhaustive switches over the changed filter or capability unions. Shared 2.0 diagnostics reject confirmed parse errors and malformed or conflicting flags; partial and unknown completeness are indicated in the UI. Correlation IDs flow through existing privacy-safe logging. Subject, sender and recipient are held in component state only, not shared URLs; browser navigation restores the existing shareable fields and clears these advanced fields. Actual 2.0 consumer integration has synthetic tests but no live acceptance. The administrator's native POC reports 20 of 22 cases passed, none failed, two inconclusive; partial-token search returned zero, and the separate-repository control was not executed. That is not a test of this consumer.

## Shared header boundary

The inspected 1.6.0 root exports no React header component. Letter Management uses a local MadaAppShell, while SiteAssets/MADA-Style/MADA-Theme-Usage.md specifies shared header and wordmark markup and central CSS. CentralSearch follows that pattern; CSS branding can be maintained centrally but markup cannot be changed in one package for all solutions. A shared UI component is a separate proposed common capability and was not implemented in this task.
- Shared header component proposal: doc/MADA_COMMON_HEADER_REQUIREMENTS.md.

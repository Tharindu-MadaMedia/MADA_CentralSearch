# Phase 03 — New repository DEV acceptance

**Owner-directed closure, 2026-12-07:** the owner confirms the list and library have been configured and requested closure of DEV onboarding for GR-01, GR-02 and GR-17 on build 1.0.0.8. This is an owner decision, not independently captured per-test evidence. D12 Investor counts remains a known partial failure with an unbuilt source correction; deployed-package hash comparison, new mapped-field/filter evidence and Phase B administration-web-part acceptance were not supplied. Those follow-ups and production acceptance remain open. Earlier planning statements below are historical and do not override this decision.

**Owner-reported document library results:** 11 other document-library tests passed; D12 category and Investor counts is partial because All-category Investor buckets are absent while individual repository categories can show them. Per-test artifacts were not supplied. D12 remains open; see the [investigation](Phase03-D12-Investor-Refiner-Investigation.md). This does not independently establish completion of the broader GR-01, GR-02 or GR-17 criteria below.

Prepared 2026-12-01 for the next iteration using the existing owner-confirmed deployed DEV build **1.0.0.8** and MADA_Common **2.2.0**. The locally archived package SHA-256 is `7f0d6d685e4048a0c7ab2263e90c578254d285903b715fecb6e58e1b51becf77`; the deployed artifact's checksum has not been independently established. This document prepares testing only; it does not authorize creation, configuration, reindexing or deployment.

The owner reports that Road Works and the new list and library were onboarded. The JSON below remains an illustrative historical plan, not a copy of the actual deployed settings. Review the owner-directed closure and outstanding follow-ups above when using the checklist.

## Prerequisites

1. Confirm the actual deployed package identity/version and, where available, establish that its bytes match the recorded local archive. Capture the package hash and source/configuration baseline before and after the trial; if deployed package bytes are unavailable, record that evidence limitation and do not claim checksum equivalence.
2. Verify `Mada-Search-Test-List` is a generic SharePoint list and `Mada-Search-Test-Documents` is a document library in the current DEV web. Obtain their actual distinct List IDs and root paths, permissions, index readiness and suitable non-sensitive sample records. Verify there is no Investor mapping or Investor filter for the list; neither example below requires one. Names alone do not establish that either repository exists.
3. Back up the exact current `SEARCH / Search.Global.RepositoryCodes` and any existing repository records; check that the proposed codes `TESTLIST` and `TESTDOCUMENTS` are unused. Do not replace or assume the current registry contents. Under separately authorized SharePoint administration, create the configurations and activate them only after replacing the placeholder IDs and validating the JSON.

## Minimum configuration examples

Create `SEARCH / Search.Global.Repository.TESTLIST` with the following `ConfigValue`, replacing the sample GUID with the actual verified list ID. `enabled: false` is a staging state; the application validates an enabled definition on activation.

```json
{
  "schemaVersion": 1,
  "code": "TESTLIST",
  "enabled": false,
  "displayName": "Mada-Search-Test-List",
  "displayOrder": 80,
  "repositoryType": "List",
  "resultType": "ListItem",
  "listId": "11111111-2222-3333-4444-555555555555",
  "managedProperties": {},
  "filters": [],
  "navigation": {"mode": "ListItemPath"}
}
```

Create `SEARCH / Search.Global.Repository.TESTDOCUMENTS` with the actual verified library ID:

```json
{
  "schemaVersion": 1,
  "code": "TESTDOCUMENTS",
  "enabled": false,
  "displayName": "Mada-Search-Test-Documents",
  "displayOrder": 90,
  "repositoryType": "DocumentLibrary",
  "resultType": "Document",
  "listId": "22222222-3333-4444-5555-666666666666",
  "managedProperties": {},
  "filters": [],
  "navigation": {"mode": "DocumentPath"}
}
```

In the authorized activation step, set each definition's `enabled` to true and append its code to the existing comma-separated `SEARCH / Search.Global.RepositoryCodes`, preserving all existing entries and defaults. These examples use built-in Title and native free-text search; no custom managed property or Investor mapping is required. Activation order, permissions and rollback must be coordinated with the administrator; no live change has been performed.

## Acceptance checklist — pending

Record tester, date, DEV environment, repository ID, configuration snapshot identifier, non-sensitive expected/actual result and evidence location. Never copy confidential search text or results into this document.

| ID | Check | Status |
|---|---|---|
| ONB-01 | Capture package identity/hash evidence and back up current configuration. | Pending |
| ONB-02 | Activate TESTLIST from configuration only; list category and selected state appear. | Pending |
| ONB-03 | Search native text in TESTLIST without an Investor mapping; verify indexed item results, title, list-item navigation, list container exclusion and unrelated-list exclusion. | Pending |
| ONB-04 | Activate TESTDOCUMENTS from configuration only; search an indexed document and verify document links, exclusion of the library/folders and unrelated libraries. | Pending |
| ONB-05 | Verify category counts, paging, sort, cross-repository scope, combined and empty keyword behavior; compare with scoped native SharePoint Search. | Pending |
| ONB-06 | With a selected Investor, verify repositories without an Investor filter are excluded; clear Investor and confirm their records remain searchable. | Pending |
| ONB-07 | Verify SharePoint permission trimming with a restricted user and safe behavior when navigation/indexed paths are unavailable. | Pending |
| ONB-08 | Repeat existing Communications, Letters, Road Works and standalone Communication Search regression checks; preserve the owner's 1.0.0.8 acceptance separately. | Pending |
| ONB-09 | Where separately authorized and schema evidence exists, add a verified compatible mapped field and supported filter through schema/configuration only; validate result and filter behavior. Otherwise record as outstanding. | Pending |
| ONB-10 | Demonstrate no source or package rebuild, compare the captured package identity/hash before and after, and record limitations of available deployment evidence. | Pending |
| ONB-11 | Exercise approved rollback: restore the exact backed-up registry and pre-existing values; remove newly created records only when ownership and safety are confirmed, and verify existing repositories. | Pending |

Record GR-01, GR-02 and GR-17 as fully accepted only after their complete applicable criteria and evidence are satisfied. An unavailable search count is not zero; a missing item may still be awaiting indexing. Document any failure and restore configuration using the agreed rollback procedure.

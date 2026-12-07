# Road Works — Phase 03 DEV configuration and validation

**Owner-confirmed update, 2026-12-01:** DEV 1.0.0.8 is deployed and the original slash-and-ampersand reference passed as part of 25 accepted advanced-keyword and existing-functionality tests. The defect is closed in DEV. Individual technical test artifacts and a deployed checksum were not supplied. The earlier status statements below are historical where they differ; GR-17 still requires the [new list and library tests](Phase03-New-Repository-DEV-Acceptance.md).

Owner-reported update: Road Works was successfully onboarded through configuration, and direct scoped DEV queries showed 41 results for the baseline `R1181`, space-separated and prefix cases, but zero when the prior processor made standalone `&` mandatory. The 2.2.0 advanced keyword fix is included in local DEV build 1.0.0.8 and not yet deployed or live validated. See [advanced keyword acceptance](Advanced-Keyword-DEV-Acceptance.md); GR-17 still requires further independent repository and package-hash verification.

Working draft, 2026-12-01. The Phase 03 framework is included in local DEV build 1.0.0.7, SHA-256 `08a03505c002ef85ea7eff6d02d80548dc20c54b44bd222eb0e9891eb3ddbb5a`; it has not been deployed or DEV accepted. **Do not apply to earlier released packages.** This document describes manual DEV configuration; it does not authorize schema changes, deployment or reindexing.

## Evidence and prerequisites

- The owner previously reported DEV list GUID `7d967b75-98c0-4734-ac81-56ab0fa0f6f7`. Verify its title, current web, base template, root path, permissions and indexed content directly before use; this is not live verification.
- The earlier ROADWORKS registration failed Global Search initialization; the exact submitted JSON and failure response were not retained. The previously checked-in source only accepted Communication/Letter types, so a `ListItem` registration would have been rejected. This is a reproducible compatibility limitation, not proof of the actual failure's cause.
- Confirm `Search.Global.RepositoryCodes` currently contains the intended pre-change DEV registry; save the exact original record and repository JSON before editing. Do not assume the rollback has already occurred.
- Confirm ordinary search users can read Application_Config, Road Works, Investor where used and the Search index; SharePoint permissions determine accessible results. Confirm `Application_Logs` permissions separately.
- Existing `MadaInvestorLookup` is documented for Investor-Communications; its Road Works mapping, lookup target, retrieval, equality and refinability are **unverified**. The proposed aliases, choice values, dates and application link below are **not confirmed existing settings**.

## Application_Config records

All existing SEARCH settings remain required: `Search.Global.Enabled`, `Search.Global.LogEnabled`, `Search.Global.PageSize`, `Search.Global.TrimDuplicates`, `Search.Global.DefaultCategory`, `Search.Global.DefaultSort` and `Search.Global.RepositoryCodes`. Preserve their actual DEV values. After a valid test deployment and backup, create/update `SEARCH / Search.Global.Repository.ROADWORKS` and add `ROADWORKS` to the existing comma-separated `SEARCH / Search.Global.RepositoryCodes`, retaining all existing codes. Set the repository JSON `enabled` to `true` only for the controlled test; disabled registrations are skipped, not validated. Do not change Global Search's default category as part of onboarding.

For optional application navigation, the proposed `ROADWORKS / RoadWorks.Landingpage.Url` record must contain an administrator-verified HTTPS page in the current site. Confirm the destination actually accepts `roadWorkId` before selecting that mode. Neither the key nor parameter is confirmed to exist. Missing or invalid destinations leave results without an application link.

## Minimum native list configuration

This version needs no Investor or custom alias. `Title` is selected through the built-in default. Verify the Search `Path` for actual list items resolves under this list's root; links are omitted if it does not. Switch `enabled` to true only after the controlled activation conditions above.

```json
{
  "schemaVersion": 1,
  "code": "ROADWORKS",
  "enabled": false,
  "displayName": "Road Works",
  "displayOrder": 30,
  "repositoryType": "List",
  "resultType": "ListItem",
  "listId": "7d967b75-98c0-4734-ac81-56ab0fa0f6f7",
  "managedProperties": {},
  "filters": [],
  "navigation": {"mode":"ListItemPath"},
  "icon": "Construction",
  "appearance": {"backgroundColor":"#FFF0DD","textColor":"#935A20","accentColor":"#D3A05E"}
}
```

Expected: category appears; native full-text returns indexed, permitted list items; list containers are excluded; title and a safe native link display when available. Investor-filtered searches exclude this repository until a compatible Investor mapping and `investor` filter are configured. A zero result does not establish a schema failure.

## Enhanced candidate — all metadata mappings require verification

The following is an illustrative replacement for the minimum JSON. Do not activate it until every source column, alias, capability, choice, date representation and destination is confirmed. `MadaRoadProjectName`, `MadaRoadStatus`, `MadaRoadUrgent`, `MadaRoadDate` and `MadaRoadAmount` are **proposed names**, not allocated properties.

```json
{
  "schemaVersion": 1,
  "code": "ROADWORKS",
  "enabled": false,
  "displayName": "Road Works",
  "displayOrder": 30,
  "repositoryType": "List",
  "resultType": "ListItem",
  "listId": "7d967b75-98c0-4734-ac81-56ab0fa0f6f7",
  "managedProperties": {
    "investor":"MadaInvestorLookup",
    "project":"MadaRoadProjectName",
    "status":"MadaRoadStatus",
    "urgent":"MadaRoadUrgent",
    "planned":"MadaRoadDate",
    "amount":"MadaRoadAmount"
  },
  "managedPropertyTypes": {"investor":"string","project":"string","status":"string","urgent":"boolean","planned":"date","amount":"number"},
  "filters": ["investor"],
  "keywordSearchFields": ["subject","project","investor"],
  "customFilters": [
    {"field":"project","label":"Project","type":"text"},
    {"field":"status","label":"Status","type":"choice","options":["Planned","Active","Completed"]},
    {"field":"urgent","label":"Urgent","type":"boolean"},
    {"field":"planned","label":"Planned date","type":"dateRange","datePolicy":"dateOnly"}
  ],
  "resultDisplay": {"titleField":"subject","subtitleField":"investor","fields":[{"field":"project","label":"Project"},{"field":"amount","label":"Amount","format":"number"},{"field":"planned","label":"Planned date","format":"dateOnly"}]},
  "navigation": {"mode":"ApplicationRecord","urlConfig":{"application":"ROADWORKS","key":"RoadWorks.Landingpage.Url"},"recordKey":"ListItemID","queryParameter":"roadWorkId"},
  "icon":"Construction",
  "appearance":{"backgroundColor":"#FFF0DD","textColor":"#935A20","accentColor":"#D3A05E"}
}
```

`dateOnly` requires a verified match between source business calendar dates and indexed calendar dates. A verified Date and Time timestamp instead uses `dubaiDateTime`; do not use it to repair historical GS-02 data. Numeric amount is display-only; GR-19 numeric ranges and GR-20 custom indexed-refiner controls are deferred.

## Manual mapping and indexing

1. Inventory actual Road Works internal column names, SharePoint types, lookup target, indexed values and business meaning. Inspect the site's existing crawled-to-managed mappings and verify reuse is semantically and technically compatible.
2. Check retrievable, queryable, searchable, refinable and sortable capabilities independently as needed. A name or existing alias does not prove compatibility. Check unallocated refinable slots with the SharePoint administrator before proposing any new one; never assume consecutive slots are free.
3. Under separately authorized administrative procedures, map only justified crawled properties to suitable managed properties/aliases. Record environment, source list/column, crawled property, actual allocation, alias, type, capability evidence, administrator and verification date in [SEARCH_SCHEMA_REGISTER.md](../SEARCH_SCHEMA_REGISTER.md). Do not modify Communication/Letter mappings or production by copying DEV values.
4. If an administrator determines reindexing is necessary, obtain the relevant authorization, reindex only the affected repository and wait for asynchronous indexing. Compare source REST values with indexed values before enabling filters.

## Search REST verification — use non-sensitive test data

Use authenticated current-user Search REST against the current DEV web. URL-encode the query parameters; replace placeholders with known non-sensitive test values and verify the actual endpoint and property names. Example logical queries:

```text
ListId:"7d967b75-98c0-4734-ac81-56ab0fa0f6f7" AND ContentClass:"STS_ListItem_GenericList" AND "sample"
ListId:"7d967b75-98c0-4734-ac81-56ab0fa0f6f7" AND ContentClass:"STS_ListItem_GenericList" AND MadaInvestorLookup="sample investor"
ListId:"7d967b75-98c0-4734-ac81-56ab0fa0f6f7" AND ContentClass:"STS_ListItem_GenericList" AND MadaRoadStatus="Planned"
```

Request `ListId,ListItemID,DocId,ContentClass,Title,Path` and each verified alias in `SelectProperties`. The latter two queries are applicable only if the aliases and values have been verified. Compare source list REST with search values, including nulls and date boundaries. Check a matching item outside the list is excluded, containers are excluded, users with different permissions get appropriately trimmed results, and both New and Registered investors remain eligible. Verify title, display fields, configured keyword alternatives, custom filters, estimated counts, sorting and paging. For application navigation, verify the destination opens the intended positive ID and applies its own permissions.

## GR-17 acceptance and rollback

1. Freeze the authorized framework package version and SHA-256. Capture source revision and pre-test DEV configuration. Onboard Road Works using only configuration; record queries, results, users, expected/actual results and the unchanged package hash.
2. Repeat with one previously unintegrated list and one document library, at least one without Investor metadata. Add a verified custom field and supported filter through schema and configuration only, without source edits or package rebuild; recheck the hash.
3. Test failure/partial count handling, stale requests, restricted users, navigation, invalid configurations, diagnostic reference/log fallback, accessibility and Communication/Letter regressions. Record outstanding date limitations and exceptions.
4. On failure, restore the exact backed-up `RepositoryCodes` and repository record values, or remove only the newly created record after confirming ownership and dependencies. Do not assume deleting a record is safe when it pre-existed. Confirm both existing categories continue to work. Preserve evidence and record the rollback separately.

## Ordered DEV handover checklist

After an authorized, validated package is available and separately approved for deployment, record package identity/version/SHA-256 and perform these checks in order:

1. Regression-test existing Communication Search and Global Search Communications and Letters, including filtering, navigation, date behavior and restricted-user access.
2. Back up the actual configuration, verify the Road Works list GUID and root, and register the minimum native free-text JSON above.
3. Validate native free-text and repository scoping. After separately verifying and configuring compatible Investor metadata, test Investor-only, combined search and both Investor statuses.
4. Verify the configured Construction icon, repository colors, selected category state and accessible identification.
5. Verify native title and then configured result fields against source and indexed values, including nulls and numeric display.
6. Validate native list-item navigation; only use application-record navigation after its actual URL key and `roadWorkId` support are independently confirmed.
7. Inventory and verify any enhanced managed-property mappings and capabilities; obtain separate authorization for mapping or reindexing where required.
8. Enable supported custom filters only after source/index validation, and test text, configured choices, Boolean and date boundaries, including empty and invalid values.
9. Exercise an invalid repository configuration and verify the user reference, `Application_Logs` record or sanitized console fallback. Restore valid configuration immediately.
10. Onboard a previously unregistered list and a document library without source changes or a new package, at least one without Investor metadata. Add a supported mapped field/filter and prove the deployed package hash remains unchanged.
11. Exercise the approved rollback using the exact saved settings; verify Communications and Letters again and record all evidence and remaining failures.

# GR-14 custom-filter contract

Status: **approved by owner and implemented in unbuilt source**, 2026-12-01. This additive contract is for generic `ListItem` and `Document` repositories. Existing Communication and Letter string-array `filters` and their behavior remain unchanged. The examples below use fictitious names; they do not assert any existing managed-property mapping or list configuration. Live validation remains pending.

## Repository JSON example

```json
{
  "managedProperties": {
    "projectName": "ExampleProjectName",
    "workStatus": "ExampleWorkStatus",
    "urgent": "ExampleUrgent",
    "plannedDate": "ExamplePlannedDate"
  },
  "managedPropertyTypes": {
    "projectName": "string",
    "workStatus": "string",
    "urgent": "boolean",
    "plannedDate": "date"
  },
  "filters": [],
  "customFilters": [
    { "field": "projectName", "label": "Project", "type": "text" },
    { "field": "workStatus", "label": "Work status", "type": "choice", "options": ["Planned", "Active", "Completed"] },
    { "field": "urgent", "label": "Urgent", "type": "boolean" },
    { "field": "plannedDate", "label": "Planned date", "type": "dateRange", "datePolicy": "dateOnly" }
  ]
}
```

## Validation and behavior

- `customFilters` is optional and bounded to eight definitions. Each `field` must uniquely reference an existing logical key in `managedProperties`. Labels are non-empty, bounded safe text. Field and managed-property names remain validated; unrecognized types or options fail configuration closed.
- `text`: literal terms against a queryable string managed property through Common `propertyText` with `terms` mode. Common's existing character validation applies.
- `choice`: one exact string equality filter from a nonempty configured list of at most 50 distinct, bounded literal options; the user cannot supply an arbitrary value. Filtering requires a compatible queryable string property.
- `boolean`: All / Yes / No; Yes and No use typed Boolean equality. The mapped managed property must be Boolean and queryable.
- `dateRange`: inclusive start and exclusive end. Require `datePolicy` to be `dateOnly` or `dubaiDateTime`. The former uses unshifted indexed calendar-day boundaries only after source-to-index validation; the latter converts Dubai local midnight to UTC. Date mapping must be a compatible queryable date property. This does not modify existing GS-02 behavior.
- `managedPropertyTypes` optionally declares a mapped logical field as `string`, `number`, `boolean` or `date` independently of filter definitions. A field can therefore be selected and displayed without having any custom filter, including numeric metadata. An omitted type is inferred from a filter, existing date behavior or defaults to string. The same alias must have compatible types across repositories; conflicts fail configuration. Filter definitions and keyword mappings must agree with the declared type. These declarations do not establish actual SharePoint property capabilities.
- Filter definitions and choice options retain their configured order; all controls begin unrestricted. Active custom filters are combined with AND. Missing indexed values are not converted into false, zero or a date. Invalid date ranges produce a specific user-facing message; filter configuration and runtime failures produce sanitized GR-11 diagnostics.
- Only the currently selected generic category shows and applies its custom filters. Switching category clears those filters. Applying or clearing resets page zero and preserves common keyword and Investor criteria. Category count requests retain common criteria and apply category-specific filters only to their owning repository; partial or failed counts stay unavailable.
- Existing current-user authentication, repository-ID allowlisting, document-only restrictions for libraries, list item restrictions, privacy and safe rendering remain in force. No raw KQL or executable expressions are accepted.
- Native indexed-refiner controls (GR-20) are deferred until their token, count and per-repository behavior is specified and tested. Numeric ranges (GR-19) are deferred: installed `mada-common@2.1.0` exposes equality and date ranges, but no numeric-range filter. A Common enhancement or upgrade requires separate authorization. No raw-KQL workaround is proposed.

## Acceptance still required

Automated validation must cover injection, invalid/mismatched types, duplicate fields, choices, dates around Dubai midnight, category switching, counts, pagination, stale responses and compatibility with the existing repositories. DEV administrators must independently verify indexed values, property capabilities, date representation, permissions and security trimming. The contract and live tests do not by themselves authorize a build or deployment.

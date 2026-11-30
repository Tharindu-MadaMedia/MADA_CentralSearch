# MADA_CentralSearch — Post-Production Corrections and Enhancements

## 1. Objective

Implement the approved Global Search corrections and enhancements identified during Production validation of version 1.1.0.0.

The implementation must remain configuration-driven, reusable, secure, maintainable and compatible with future Investor-related repositories.

The following requirements are in scope:

- GS-01 — Enhanced keyword and metadata matching.
- GS-02 — Date display and filtering correction.
- GS-03 — Investor result counts.
- GS-04 — Repository result counts.
- GS-05 — Investor-centric search across all enabled repositories.

## 2. Mandatory preparation

Before making changes:

- Read root `AGENTS.md` and all applicable nested instructions.
- Review existing solution architecture and implementation.
- Review existing function references, configuration documentation, test plans, activity trackers and release history.
- Review `doc/GlobalSearch/GlobalSearch-PostProduction-Enhancement-Assessment.md`.
- Review the MADA_Common 2.1.0 public API and integration documentation.
- Reuse existing services, components, styles and utilities wherever possible.
- Preserve both existing web part identities.
- Preserve the existing standalone Communication Search functionality.

Do not introduce unrelated functionality or architectural refactoring.

## 3. Upgrade MADA_Common

Install the approved local package:

`D:\Development\SPFx\Packages\mada-common-2.1.0.tgz`

Expected package details:

- Version: `2.1.0`
- Size: 68,880 bytes
- SHA-256: `0054ba91ab40f1245f62290ece3745a580ae7edb9f1fab6f6d659acf3624f7d4`

Verify package integrity before installation.

Follow the existing local package dependency conventions.

Update the relevant dependency references and package lock metadata.

Verify:

- Installed package version.
- Runtime package version helper.
- Public structured expression types.
- Existing search API compatibility.
- TypeScript compilation.
- Existing application tests.

Do not modify MADA_Common source.

If the package integration fails, stop and report the issue before proceeding.

## 4. GS-01 — Enhanced keyword and metadata matching

### Background

Production validation established that native free-text search does not necessarily match all retrievable business metadata.

The following REST proof of concept successfully recovered a missing Letter record:

```text
RepositoryScope
AND
(
    "rta"
    OR MadaInvestorLookup:"rta"
    OR MadaEmailSubject:"rta"
    OR MadaLetterRequestNumber:"rta"
)
```

Production results:

| Search | Communications | Letters | Total |
|---|---:|---:|---:|
| Native keyword rta | 2 | 0 | 2 |
| Explicit Investor restriction | 1 | 1 | 2 |
| Enhanced keyword matching | 2 | 1 | 3 |

The enhanced query completed in 636 ms without parse exceptions or partial results.

### Implementation

Use the new optional MADA_Common 2.1.0 structured `expression` API.

Conceptual example:

```typescript
expression: {
  kind: 'or',
  expressions: [
    {
      kind: 'text',
      text: {
        mode: 'terms',
        value: keyword
      }
    },
    {
      kind: 'filter',
      filter: {
        kind: 'propertyText',
        property: configuredProperty,
        mode: 'terms',
        value: keyword
      }
    }
  ]
}
```

Use the actual installed public interfaces and documented API contracts.

**Critical:** When the keyword participates in the nested OR expression, do not also supply it as top-level `text`. Top-level text remains an AND condition and could exclude the metadata-only matches.

### Configuration

Support optional repository-specific keyword-searchable logical fields.

Communications:

```json
"keywordSearchFields": [
    "investor",
    "subject"
]
```

Letters:

```json
"keywordSearchFields": [
    "investor",
    "subject",
    "referenceNumber"
]
```

Resolve these logical names through the existing repository `managedProperties` configuration.

Requirements:

- Maintain backward compatibility with existing repository configuration.
- Document the default behaviour when `keywordSearchFields` is absent.
- Validate configured fields against the repository's supported managed properties.
- Preserve mandatory repository restrictions.
- Preserve repository-specific search branches.
- Preserve native ranking, paging and security trimming.
- Use one combined search request for the main results.
- Do not construct raw KQL in the consuming application.
- Do not hardcode Investor names, managed property aliases or repository GUIDs.
- Do not explicitly include sensitive fields such as Guidelines or response bodies.
- Do not introduce additional keyword-searchable fields without approval.

Validate single-word searches, multi-word searches, Arabic text, full reference numbers, punctuation, apostrophes, special characters and injection attempts.

Preserve existing keyword semantics where possible. Document any deliberate differences.

## 5. GS-02 — Date display and filtering correction

### Confirmed findings

DEV site regional timezone:

- Pacific Time (US and Canada).
- SharePoint TimeZone ID 13.

Production site regional timezone:

- Abu Dhabi, Muscat.
- SharePoint TimeZone ID 24.

Observed source and indexed date representations:

| Repository | DEV | PROD |
|---|---|---|
| Communications | 08:00 UTC in tested records | 20:00 UTC on previous day |
| Letter Requests | 00:00 UTC | 00:00 UTC |

Production Communication item ID 1:

```text
EmailDate: 2026-11-26T20:00:00Z
MadaEmailDate: 2026-11-26T20:00:00Z
```

Corresponding UAE calendar date: 27 November 2026.

Production Letter Request item ID 1:

```text
ReceviedDate: 2026-11-23T00:00:00Z
DueDate:      2026-12-07T00:00:00Z
```

The technical assessment confirmed that Letter Management currently writes its calendar dates at UTC midnight.

### Requirements

Review and correct date handling in both Global Search and standalone Communication Search where necessary.

Assess and implement appropriate repository-specific or field-specific date policies.

For Communication dates stored as site-local midnight:

- Resolve the applicable site timezone.
- Display the intended calendar date.
- Generate site-local date boundaries converted to UTC.
- Handle daylight-saving rules where applicable.

For Letter dates confirmed as UTC calendar dates:

- Preserve the UTC calendar date.
- Use UTC calendar-day search boundaries.

Do not blindly apply a four-hour offset to all fields.

Do not depend on the user's browser timezone.

Use inclusive start and exclusive end boundaries.

Assess:

- Historical records.
- Potential mixed date storage conventions.
- DEV timezone differences.
- Daylight-saving transitions.
- Month-end and year-end boundaries.
- Single-day date filters.
- Letter received and due date filters.

If the correct policy cannot be established from available evidence, stop GS-02 implementation and report the remaining validation requirements. Do not introduce speculative date conversion.

Do not modify existing SharePoint records, regional settings or Letter Management source.

Document any required date-policy configuration.

## 6. GS-03 — Investor result counts

Implement Investor refinement counts similar to the existing standalone Communication Search.

Reuse existing MADA_Common refiner APIs and Communication Search patterns.

Requirements:

- Retain the existing Investor dropdown.
- Display matching Investor counts beneath the dropdown or in the existing appropriate filter area.
- Use the configured Investor managed property.
- Count results across the complete matching search scope, not just the current page.
- Refresh counts when keyword, applicable filters or repository category change.
- Preserve existing Investor identity validation.
- Handle duplicate or ambiguous Investor names safely.
- Handle missing Investor metadata.
- Preserve native security trimming.
- Handle unavailable or failed refinement results gracefully.
- Do not represent unavailable counts as zero.

Assess and document native refinement count accuracy and limits.

Do not retrieve every matching record to calculate counts.

## 7. GS-04 — Repository result counts

Display matching result counts in repository category buttons and the results summary.

Example:

```text
All (3) | Communications (2) | Letters (1)

3 results found
2 Communications · 1 Letter
```

Use configuration-driven lightweight repository count queries.

Requirements:

- Use existing repository scope definitions.
- Evaluate native `TotalRows` with `RowLimit=1`.
- Run independent repository count requests in parallel.
- Do not unnecessarily delay the main results.
- Apply the same enhanced keyword expression and applicable common filters.
- Preserve current-user security trimming.
- Automatically accommodate future configured repositories.
- Avoid unnecessary requests during pagination and sorting.
- Prevent stale asynchronous responses from overwriting current results.
- Handle individual count failures independently.
- Do not display failed or unavailable counts as zero.
- Handle partial search responses appropriately.
- Document that native search totals can be estimates.

Use the main combined query total for the All category where appropriate. Do not assume that summing independently estimated repository totals always produces the exact combined total.

### Category-specific filter behaviour

Repository counts must follow these rules:

- Keyword, Investor and common date filters apply to all applicable repositories.
- Selecting a category must not unnecessarily reset other repository counts.
- Category-specific filters affect the applicable repository only.
- A Letter status filter must not eliminate Communication counts.
- Other category counts remain based on the common search criteria.
- Pagination and sorting must not trigger unnecessary count refreshes.

Clearly distinguish the currently displayed result total from cross-category navigation counts.

## 8. GS-05 — Investor-centric search

This is a core business requirement of Global Search.

When a user selects an Investor without entering a keyword, return all indexed and accessible records associated with that Investor across all enabled repositories.

For the current implementation, this includes:

- All associated Communications.
- All associated Letter Requests.
- Pending and completed records.
- Records assigned to any user, subject to SharePoint permissions.

Requirements:

- A keyword must not be mandatory.
- Selecting an Investor must trigger or refresh the search.
- Use exact Investor metadata matching.
- Preserve existing Investor identity and duplicate-name validation.
- Do not substitute native free-text matching for Investor selection.
- Do not implicitly restrict results to the current user, current assignee, pending status or recent dates.
- Apply additional filters only when selected.
- Preserve native paging and security trimming.
- Display matching Investor and repository counts.
- Automatically accommodate future enabled repositories with compatible Investor metadata.

### Expected behaviour

| User action | Expected results |
|---|---|
| Type RTA as keyword | Records matching RTA in content or configured metadata |
| Select RTA without keyword | All records registered against RTA |
| Select RTA and enter Metro | RTA records matching Metro |
| Select RTA and Letters | All associated Letter Requests |
| Select RTA and Communications | All associated Communications |
| Select RTA and date range | Associated records within that range |

An email registered against another Investor that merely mentions RTA may appear in a keyword search for RTA but must not appear in an exact RTA Investor-only search.

If this functionality already exists, validate it and make only the necessary corrections.

## 9. UI and styling

Maintain the existing professional MADA design.

- Reuse existing styles and components.
- Follow the existing shared theme conventions.
- Preserve responsive layouts.
- Display counts consistently with standalone Communication Search.
- Support loading and unavailable count states without layout instability.
- Preserve keyboard navigation and accessibility.
- Avoid introducing unnecessary UI libraries.
- Do not modify the shared `mada-theme.css`.

Update the Central Search-specific stylesheet only where necessary.

Do not introduce unrelated UI redesigns.

## 10. Logging and configuration

Continue using existing MADA_Common configuration and logging services.

Preserve existing application identifiers and logging conventions.

Log appropriate diagnostic information for:

- Search execution failures.
- Refiner failures.
- Repository count failures.
- Invalid repository configuration.
- Invalid date-policy configuration.
- Relevant correlation identifiers.

Do not log sensitive search terms, personal data, document content or raw search response payloads unnecessarily.

Document all new or modified configuration keys and JSON properties.

Provide exact DEV and Production configuration examples where changes are required.

Do not directly modify live SharePoint configuration.

## 11. Testing

Implement and validate each requirement independently before proceeding to integration testing.

Include automated coverage for:

- Enhanced Boolean keyword expressions.
- Metadata-only keyword matches.
- Absence of duplicate top-level keyword conditions.
- Mandatory repository scope enforcement.
- Exact Investor-only searches.
- Combined Investor and keyword searches.
- Multiple enabled repositories.
- Date display and filtering policies.
- Investor refinement counts.
- Repository counts.
- Category-specific filter behaviour.
- Pagination and sorting.
- Stale asynchronous requests.
- Count request failures.
- Partial responses.
- Invalid configuration.
- Security and KQL injection protection.
- Existing Communication Search regression.

Run the complete existing application test suite and all applicable TypeScript, lint and build validation checks.

Prepare manual DEV acceptance tests covering actual SharePoint POST requests, ranking, paging, security trimming and result navigation.

Do not claim live acceptance has passed unless actual live execution evidence is available.

## 12. Documentation

Update all applicable existing documentation, including:

- Global Search implementation plan.
- Post-Production enhancement assessment.
- Configuration reference.
- Architecture documentation.
- UI mockup or UI reference.
- Function and service references.
- Automated and manual test plans.
- Activity tracker.
- Changelog.
- Handover documentation.
- MADA_Common consumer reference.

Record GS-01 through GS-05 individually.

Distinguish implementation completion from live acceptance and Production release approval.

## 13. Scope restrictions

Do not:

- Modify MADA_Common source.
- Modify Letter Management or Work Dashboard.
- Introduce new SharePoint lists or managed properties.
- Request SharePoint reindexing.
- Modify live SharePoint configuration.
- Modify site regional settings.
- Change existing SharePoint records.
- Introduce additional repositories.
- Implement Letter response or supporting document search.
- Introduce unrelated caching enhancements.
- Change package filenames or web part identities.
- Generate a Production package.
- Deploy, commit or push changes.

If an unexpected shared capability gap or architectural blocker is identified, stop the affected implementation phase and report it.

## 14. Build and versioning

Preserve the existing Production 1.1.0.0 release and archived package.

Do not increment the application or solution version at this stage.

Run source compilation and applicable validation checks, but do not generate a new distributable SPFx package until separately authorized.

Follow the existing local minor-build and Production release instructions when subsequently approved.

The canonical package filename must remain:

`mada-central-search.sppkg`

## 15. Final report

Provide a consolidated report containing:

- MADA_Common 2.1.0 installation and integrity verification.
- Implementation status for GS-01 through GS-05.
- Files and functions modified.
- Configuration changes required.
- Generated query examples.
- Date-policy decisions and supporting evidence.
- Investor and repository count behaviour.
- Performance considerations.
- Automated test results.
- Build and lint validation.
- Existing Communication Search regression results.
- Documentation updates.
- Remaining blockers.
- Manual DEV acceptance requirements.
- Recommended next steps.

Stop after implementation, local validation and documentation.

Wait for separate approval before generating the next DEV package.
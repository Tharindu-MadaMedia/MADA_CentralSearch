# Global Search — Post-Production Validation and Enhancement Assessment

## 1. Objective

Perform a read-only technical assessment and prepare a detailed implementation plan for four Global Search corrections and enhancements identified during Production validation.

**Do not implement any application code changes, build packages, install dependencies, commit or deploy anything at this stage.**

## 2. Existing solution context

- Solution: `MADA_CentralSearch`
- Current Production version: `1.1.0.0`
- Shared package: `mada-common` version `2.0.0`
- Shared package source: `D:\Development\SPFx\MADA_Common`
- Existing standalone Communication Search and Global Search web parts must remain operational.

Before proceeding:

- Read the root `AGENTS.md` and applicable nested instructions.
- Review existing architecture, configuration, implementation plans, test plans, release history and function documentation.
- Review the existing MADA_Common public search APIs and documented capabilities.
- Reuse existing services and utilities wherever possible.
- Do not introduce local workarounds for missing MADA_Common capabilities without approval.

## 3. GS-01 — Enhanced keyword matching

### Production evidence

Native SharePoint REST validation produced the following results:

| Query | Communications | Letters | Total | Duration |
|---|---:|---:|---:|---:|
| Combined repository scope without keyword | 3 | 1 | 4 | 282 ms |
| Native free-text keyword `rta` | 2 | 0 | 2 | 368 ms |
| Explicit `MadaInvestorLookup:"RTA"` | 1 | 1 | 2 | 398 ms |
| Enhanced keyword and metadata matching | 2 | 1 | 3 | 636 ms |

The missing Letter record was successfully retrieved using the following enhanced KQL structure:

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

The enhanced REST query returned all three expected records without parse exceptions, partial results or observed duplicates.

### Required assessment

Assess how to support enhanced keyword matching using a single native SharePoint Search request.

Consider extending repository configuration with logical keyword-searchable fields:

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

Resolve logical field names through the existing managed property configuration.

Requirements:

- Preserve native full-text search.
- Preserve repository restrictions and existing filters.
- Preserve security trimming, ranking and pagination.
- Prevent raw KQL injection.
- Validate configured field names against supported managed properties.
- Assess multi-word keywords, Arabic text, reference numbers, special characters and phrase matching.
- Do not assume that quoting multi-word keywords preserves existing search semantics.
- Maintain backward compatibility with existing repository configurations.
- Do not explicitly include sensitive fields such as Guidelines or response bodies.
- Assess whether the existing MADA_Common structured search API supports the required nested OR expression.

Do not introduce additional keyword fields beyond the initial validated scope without approval.

## 4. GS-02 — Date display and filtering correction

### Confirmed Production findings

DEV site regional timezone:

- Pacific Time (US and Canada)
- SharePoint TimeZone ID: 13

Production site regional timezone:

- Abu Dhabi, Muscat
- SharePoint TimeZone ID: 24

Source REST values exactly match the indexed managed property values.

Observed date storage:

| Repository | DEV | PROD |
|---|---|---|
| Communications | 08:00 UTC in tested records | 20:00 UTC on the previous day |
| Letter Requests | 00:00 UTC | 00:00 UTC |

Production Communication item ID 1:

```text
EmailDate: 2026-11-26T20:00:00Z
MadaEmailDate: 2026-11-26T20:00:00Z
```

The corresponding UAE calendar date is 27 November 2026.

Production Letter Request item ID 1:

```text
ReceviedDate: 2026-11-23T00:00:00Z
DueDate:      2026-12-07T00:00:00Z
```

### Required assessment

- Review date parsing, display and KQL date-filter generation.
- Review both standalone Communication Search and Global Search.
- Investigate the difference between native SharePoint Date Only storage and custom SPFx date storage.
- If necessary, inspect Letter Management date-writing logic in read-only mode.
- Identify whether repository-specific date-handling policies are required.
- Consider existing historical records and potential mixed storage conventions.
- Do not blindly apply a four-hour adjustment to all date fields.
- Do not depend on the user's browser timezone.
- Assess site regional timezone retrieval and existing shared date utilities.
- Include inclusive start and exclusive end date boundaries.
- Include month-end, year-end, daylight-saving and single-day filter tests.

Do not modify existing SharePoint dates, site regional settings or Letter Management code.

Identify any remaining live UI validation required before implementation.

## 5. GS-03 — Investor result counts

Global Search should display matching result counts per Investor, similar to the existing standalone Communication Search web part.

Assess:

- Existing Communication Search refiner implementation.
- Existing MADA_Common refiner capabilities.
- Use of the shared `MadaInvestorLookup` managed property.
- Counts across the complete matching search scope, not just the current result page.
- Behaviour when selecting an Investor or repository category.
- Duplicate or ambiguous Investor display names.
- Missing Investor metadata.
- Native search refinement count accuracy.
- Whether existing components and services can be reused.

The Investor dropdown must remain available.

Do not introduce a separate SharePoint list or retrieve all matching records merely to calculate counts.

## 6. GS-04 — Repository result counts

Display matching counts in the Global Search category buttons and result summary.

Example:

```text
All (3) | Communications (2) | Letters (1)

3 results found
2 Communications · 1 Letter
```

Previous testing established that `ListId` did not provide usable native refiner values. `ContentClass` is not a reliable long-term repository discriminator because multiple repositories can share the same content class.

Assess configuration-driven lightweight repository count queries using existing repository restrictions and native search totals.

Requirements:

- Evaluate `RowLimit=1` count queries using `TotalRows`.
- Run independent count requests in parallel where appropriate.
- Avoid delaying the main search results.
- Preserve current-user security trimming.
- Apply the same enhanced keyword logic and applicable common filters.
- Define the behaviour of category-specific filters explicitly.
- Retain useful counts for other repository categories when switching tabs.
- Do not recalculate counts unnecessarily during pagination or sorting.
- Prevent stale asynchronous responses from overwriting current counts.
- Handle individual count failures without failing the main search.
- Do not display failed or unavailable counts as zero.
- Account for estimated native search totals.
- Automatically accommodate future configured repositories.
- Assess request volume, throttling and performance implications.

Do not introduce new managed properties unless an actual technical requirement is demonstrated and approved.

## 7. Shared package assessment

For each requirement, identify:

- Existing MADA_Common capabilities that can be reused.
- Relevant public interfaces and functions.
- Any confirmed capability gaps.
- Whether changes can remain entirely within Central Search.
- Whether a new MADA_Common version would be necessary.

If a shared capability is missing, stop at the assessment stage and recommend the appropriate shared-library enhancement.

Do not modify MADA_Common.

## 8. Implementation plan

Prepare a phased implementation plan:

1. GS-01 — Enhanced keyword matching.
2. GS-02 — Date correction.
3. GS-03 — Investor counts.
4. GS-04 — Repository counts.
5. Integration and regression testing.

For each phase, document:

- Existing implementation.
- Proposed implementation.
- Affected source files and functions.
- Reusable services and components.
- Configuration changes, if required.
- Backward compatibility.
- Performance implications.
- Security considerations.
- Automated test coverage.
- Manual DEV and Production acceptance tests.
- Estimated complexity and dependencies.

## 9. Documentation deliverables

Create the assessment document under the existing `doc/GlobalSearch` directory:

`GlobalSearch-PostProduction-Enhancement-Assessment.md`

Include the Production validation evidence provided in this prompt.

Update the applicable documentation index and activity tracker to record the assessment.

Do not mark any enhancement as implemented or completed.

## 10. Final report

Return a concise assessment containing:

- Findings for GS-01 through GS-04.
- Recommended implementation approach.
- MADA_Common capability gaps, if any.
- Required configuration changes.
- Expected application impact.
- Risks and unresolved questions.
- Proposed implementation sequence.
- Documentation files created or updated.

Stop after completing the assessment and wait for explicit implementation approval.

No application code changes, package builds, dependency changes, version increments, commits or deployments are authorized.
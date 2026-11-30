# MADA_CentralSearch – Phase 2A: Configuration-Driven Global Search

## 1. Objective

Prepare the detailed implementation plan for Phase 2A of MADA Central Search.

Phase 1, standalone Communication Search, has already been implemented and tested in the DEV environment.

Phase 2A will introduce a unified Global Search experience that allows users to search across multiple MADA business applications from one location.

The initial repositories are:

- Investor Communications.
- Letter Management requests.

The architecture must support future integration of:

- Letter supporting documents.
- Approved letter responses.
- Contract Management.
- Presentations.
- Other MADA business applications and document repositories.

The objective is to establish a scalable, configuration-driven search platform rather than build a separate search implementation for every business application.

**This task authorizes detailed planning, source code assessment, documentation and HTML UI mockups only. Do not implement production functionality until the implementation plan is reviewed and explicitly approved.**

---

## 2. Solution locations and existing baseline

### Primary solution

`D:\Development\SPFx\MADA_CentralSearch`

### Reference solutions

`D:\Development\SPFx\MADA_Common`

`D:\Development\SPFx\MADA_LetterManagement`

`D:\Development\SPFx\MADA_WorkDashboard`

### Shared package location

`D:\Development\SPFx\Packages`

### Existing common package

`mada-common 2.0.0`

The existing installed version has been validated for all required Phase 2A native search capabilities.

Do not rebuild, reinstall, upgrade or modify MADA_Common.

Verify the actual installed version and dependency references.

### Repository instructions

Before proceeding:

- Read the root AGENTS.md.
- Read applicable nested AGENTS.md files.
- Review existing architecture documentation.
- Review existing function references.
- Review version history.
- Review development and production build instructions.
- Review the existing implementation activity tracker.
- Review the existing Communication Search implementation.
- Review the existing Global Search web part.
- Review current shared components, services and styles.

Follow the existing solution conventions rather than introducing a competing architecture.

---

## 3. Reference documentation

Review the following MADA_Common documents:

`D:\Development\SPFx\MADA_Common\docs\MADA_COMMON_GLOBAL_SEARCH_CAPABILITY_ASSESSMENT.md`

`D:\Development\SPFx\MADA_Common\docs\GlobalSearch\MADA_COMMON_GLOBAL_SEARCH_POST_VALIDATION.md`

`D:\Development\SPFx\MADA_Common\docs\GlobalSearch\GlobalSearch-PostValidation.captures.json`

Use the actual existing public interfaces and validated request structures as the implementation baseline.

Do not invent new common-package APIs.

Review the existing CentralSearch documentation under its established `doc` directory.

Review the actual Letter Management navigation contract and relevant status configuration documentation from MADA_LetterManagement.

Reference solutions are read-only for this task.

---

## 4. Existing application protection

The CentralSearch solution contains two web parts:

- `communicationSearch`
- `madaCentralSearch`

Verify the actual web part names, manifests and existing implementation.

### Communication Search

The existing standalone Communication Search is a completed Phase 1 feature.

It must remain independently functional.

Do not:

- Replace it with Global Search.
- Change its existing web part ID.
- Change its existing configuration keys.
- Change its default search behaviour.
- Change its existing navigation.
- Change its existing filter behaviour.
- Change its existing URL parameter behaviour.
- Introduce a dependency on Global Search configuration.
- Redesign its UI unnecessarily.

Existing reusable components may be identified for sharing, but avoid refactoring working functionality merely for architectural consistency.

### Global Search

Use the existing `madaCentralSearch` web part for Phase 2A.

Do not create another SPFx solution or unnecessary additional web part.

Preserve the existing web part manifest identity.

---

## 5. Phase 2A functional scope

### Included repositories

| Repository code | Display name | Repository type |
|---|---|---|
| COMMUNICATION | Communications | DocumentLibrary |
| LETTER | Letters | List |

### Excluded repositories

Do not include:

- Letter Activity records.
- Letter supporting documents.
- Letter response records.
- Approved response content.
- Application logs.
- Application configuration.
- Leave Planner.
- Investor master records as standalone search results.
- Contract Management.
- Other unregistered SharePoint repositories.

The Investor master remains a reference data source for filtering.

Do not create a central search results list, synchronization list, duplicated metadata repository or external search index.

Use native SharePoint Search.

---

## 6. Target architecture

The proposed architecture is:

```text
MADA Central Search Web Part
    |
    +-- Global Search UI
    |
    +-- Global Search State
    |
    +-- Global Search Configuration Service
    |       |
    |       +-- Application_Config
    |
    +-- Repository Registry
    |
    +-- Logical Filter Model
    |
    +-- Global Search Query Orchestrator
    |       |
    |       +-- MADA_Common 2.0.0
    |               |
    |               +-- Structured Query Builder
    |               +-- Repository Allowlist
    |               +-- Search REST POST Transport
    |
    +-- Result Validation and Normalization
    |
    +-- Repository Result Adapters
    |
    +-- Result Cards and Navigation
    |
    +-- Application Diagnostics
```

This is a conceptual architecture.

Review the existing solution structure before recommending actual class names, file names and folder locations.

Avoid unnecessary abstraction layers, duplicate services and excessive complexity.

---

## 7. Responsibility separation

### MADA_Common

Continue using the existing common package for:

- Configuration retrieval.
- Generic structured search filters.
- Safe KQL generation.
- Repository allowlisting.
- Search transport.
- Native sorting.
- Native pagination.
- Native refiners.
- Generic result parsing.
- Safe highlighting.
- Search diagnostics.
- Existing common identity and reference capabilities where applicable.

### MADA_CentralSearch

Own:

- Global Search configuration schema.
- Repository registration.
- Repository enablement.
- Logical managed property mapping.
- Repository-specific query branches.
- Common and repository-specific filters.
- Branch-to-registry consistency validation.
- Returned repository and record identity validation.
- Global Search state.
- Search result normalization.
- Repository-specific result adapters.
- Result cards.
- Application navigation.
- Application logging context.
- Business date semantics.
- Investor ambiguity handling.

### Individual business applications

Continue to own:

- Business record management.
- Business workflows.
- Status definitions.
- Application permissions.
- Business data integrity.
- Application navigation contracts.

Do not introduce MADA-specific business rules into MADA_Common.

---

## 8. SharePoint environment

### DEV

`https://mmediadxb.sharepoint.com/sites/ComOpsDev`

### PROD

`https://mmediadxb.sharepoint.com/sites/ComOps`

### DEV repository details

| Repository | SharePoint name | List GUID |
|---|---|---|
| COMMUNICATION | Investor-Communications | 1da97b9b-c8fb-438c-9fda-ecd0e18e208d |
| LETTER | Letr-Requests | 26b8ea4d-7482-403b-b4d1-0bd6ef5011bd |

These GUIDs are already used in DEV configuration.

Do not hardcode environment-specific GUIDs or URLs into production application source code.

Production configuration will be prepared and validated separately.

Use the current SPFx context and configured application URLs wherever appropriate.

---

## 9. Configuration-driven repository architecture

Continue using the existing SharePoint list:

`Application_Config`

Existing columns:

- Title
- ConfigKey
- ConfigValue
- Description

Global Search configuration is stored under:

`Title = SEARCH`

The following configuration keys have already been created in DEV.

| ConfigKey | ConfigValue |
|---|---|
| Search.Global.Enabled | True |
| Search.Global.LogEnabled | True |
| Search.Global.PageSize | 20 |
| Search.Global.TrimDuplicates | False |
| Search.Global.DefaultCategory | ALL |
| Search.Global.DefaultSort | Relevance |
| Search.Global.RepositoryCodes | COMMUNICATION,LETTER |
| Search.Global.Repository.COMMUNICATION | Repository JSON |
| Search.Global.Repository.LETTER | Repository JSON |

Use the existing `Search.Global.*` namespace.

Do not introduce `GlobalSearch.*` or another competing naming convention.

Preserve all existing Communication Search configuration keys.

Do not silently reinterpret the existing `Search.Enabled` key as a master switch for all search applications.

Review and document the intended independent Global Search enablement behaviour.

Boolean configuration values are stored as text using True/False.

Reuse the existing MADA_Common configuration retrieval capabilities.

Do not create a separate SharePoint configuration list.

---

## 10. Repository configuration JSON

### 10.1 Communication repository

```json
{
  "schemaVersion": 1,
  "code": "COMMUNICATION",
  "enabled": true,
  "displayName": "Communications",
  "displayOrder": 10,
  "icon": "Mail",
  "repositoryType": "DocumentLibrary",
  "listId": "1da97b9b-c8fb-438c-9fda-ecd0e18e208d",
  "resultType": "Communication",
  "managedProperties": {
    "subject": "MadaEmailSubject",
    "investor": "MadaInvestorLookup",
    "businessDate": "MadaEmailDate",
    "sender": "MadaFromAddress",
    "recipient": "MadaToAddress",
    "direction": "MadaCommunicationDirection",
    "communicationType": "MadaCommunicationType"
  },
  "filters": [
    "investor",
    "businessDate",
    "sender",
    "recipient",
    "direction",
    "communicationType"
  ],
  "navigation": {
    "mode": "DocumentPath"
  }
}
```

### 10.2 Letter repository

```json
{
  "schemaVersion": 1,
  "code": "LETTER",
  "enabled": true,
  "displayName": "Letters",
  "displayOrder": 20,
  "icon": "Document",
  "repositoryType": "List",
  "listId": "26b8ea4d-7482-403b-b4d1-0bd6ef5011bd",
  "resultType": "Letter",
  "managedProperties": {
    "subject": "MadaEmailSubject",
    "investor": "MadaInvestorLookup",
    "recordGuid": "MadaRequestGUID",
    "referenceNumber": "MadaLetterRequestNumber",
    "status": "MadaLetterStatus",
    "activityStatus": "MadaLetterActivityStatus",
    "assignee": "MadaLetterCurrentAssignee",
    "responsibleRM": "MadaLetterResponsibleRM",
    "businessDate": "MadaLetterReceivedDate",
    "dueDate": "MadaLetterDueDate",
    "category": "MadaLetterRequestCategory",
    "correspondenceGroup": "MadaCorrespondenceGroup",
    "initiative": "MadaInitiative"
  },
  "filters": [
    "investor",
    "businessDate",
    "status",
    "activityStatus",
    "assignee",
    "responsibleRM",
    "category",
    "dueDate"
  ],
  "navigation": {
    "mode": "ApplicationRecord",
    "recordKey": "ListItemID",
    "queryParameter": "letterId"
  }
}
```

The Letter JSON above represents the intended Phase 2A configuration.

The existing SharePoint JSON may still contain Initiative and CorrespondenceGroup in its filters array.

Identify any required manual configuration corrections in the implementation plan.

Do not modify SharePoint configuration during this task.

Retain Initiative and CorrespondenceGroup in managedProperties for future use.

Do not expose them as active Phase 2A filters.

The Letter navigation base URL must be resolved from the established application configuration after verifying the actual Letter Management navigation contract.

Do not invent a new configuration key if an appropriate existing key is available.

---

## 11. Configuration validation

Design a strict, typed repository configuration model.

Validate:

- Supported schema version.
- Repository code.
- Unique repository codes.
- Unique repository GUIDs.
- Valid GUID format.
- Repository enabled state.
- Supported repository types.
- Supported result adapter types.
- Display order.
- Required managed property mappings.
- Supported logical filters.
- Filter-to-managed-property consistency.
- Navigation mode.
- Required navigation properties.
- Managed property names and capabilities.
- Duplicate or conflicting property definitions.
- Default category.
- Default sorting.
- Page size.
- Boolean configuration values.

Do not allow arbitrary raw KQL in configuration.

Do not allow arbitrary executable expressions, JavaScript, HTML templates or unsafe navigation schemes in configuration.

### Failure behaviour

A missing, malformed or invalid repository configuration must never broaden the search scope.

Proposed behaviour:

- Disabled Global Search: do not execute search.
- Disabled repository: exclude it completely.
- Invalid enabled repository configuration: report a configuration error and fail closed.
- Empty repository registry: do not execute search.
- Invalid default category: report the configuration problem.
- No eligible repository for a requested filter: return an empty state without executing an unrestricted query.

Document the exact proposed behaviour and administrator-facing diagnostics.

---

## 12. Repository registry

Design a repository registry constructed from validated configuration.

The registry should provide the logical information required for:

- Enabled repository enumeration.
- Repository lookup by code.
- Repository lookup by SharePoint ListId.
- Repository display metadata.
- Supported logical filters.
- Managed property mappings.
- Required scope restrictions.
- Result adapter resolution.
- Navigation resolution.
- Selected property generation.
- Managed property capability registration.

Avoid hardcoded repository GUIDs.

Category tabs must be generated from enabled repository definitions.

The ALL category represents all eligible enabled repositories.

Adding another supported repository should primarily require configuration rather than modifying the common search engine.

A genuinely new result presentation or navigation behaviour may require a new consumer adapter.

Do not claim that arbitrary future applications can be integrated entirely without code changes.

---

## 13. Validated SharePoint search capabilities

The native GET and generated POST POCs have been completed successfully.

### Validated results

| Scenario | Result |
|---|---|
| Combined repository scope | 64 records: 60 Letters and 4 Communications |
| Shared Investor filter: Backlite | 4 records |
| Shared subject OR: Review or Verification | 23 records |
| Letter-only IN_PROGRESS status with Backlite | 2 records |
| Cross-repository November business dates | 35 records |
| Native pagination | 4 records across two pages, no duplicate identities |
| Standalone Communication scope | 4 documents |
| Communication metadata regression | 28 of 28 values populated |
| Date validation | 35 of 35 valid dates |
| Unexpected repositories | Zero |
| Unwanted list containers | Zero |
| Missing ListItemID | Zero |
| Parse exceptions | Zero |
| Partial responses | Zero |

The final POST validation used actual request bodies generated by MADA_Common 2.0.0.

The generated KQL syntax using `IsDocument=true` and quoted ContentClass values was successfully validated.

No common-package change is required for Phase 2A.

These results are DEV POC evidence, not production acceptance evidence.

---

## 14. Repository-specific search scope

The validated logical query is:

```text
(
  (
    ListId:"1da97b9b-c8fb-438c-9fda-ecd0e18e208d"
    AND IsDocument:True
  )
  OR
  (
    ListId:"26b8ea4d-7482-403b-b4d1-0bd6ef5011bd"
    AND ContentClass:STS_ListItem_GenericList
  )
)
```

The actual MADA_Common serializer generates equivalent validated syntax.

Derive repository scope restrictions automatically:

| Repository type | Required restriction |
|---|---|
| DocumentLibrary | ListId AND IsDocument=true |
| List | ListId AND ContentClass restriction for generic list items |

The Letter ContentClass restriction is mandatory.

ListId alone returns the SharePoint list container in addition to business records.

Do not retrieve list containers and remove them only after pagination.

They must be excluded at query construction time.

Use the existing MADA_Common structured filter API and outer repository allowlist.

### Important consumer validation requirement

MADA_Common accepts a repository GUID inside an ordinary filter branch even if that GUID does not belong to the outer allowlist.

The outer allowlist still constrains the search, but CentralSearch must validate that:

- Every branch belongs to the enabled repository registry.
- Every branch uses the correct repository GUID.
- Every branch uses the correct repository type restriction.
- Every selected repository has its required branch.
- No disabled repository is included.
- No unrelated repository is introduced.
- Repository-specific conditions remain inside the correct branch.

Do not bypass the common query builder.

---

## 15. Global Search query orchestration

Design a generic logical search request model.

Potential fields include:

- Search text.
- Selected category.
- Selected Investor.
- Subject search terms.
- Subject search mode.
- Business date range.
- Repository-specific filters.
- Sort selection.
- Page number.
- Page size.

Use the existing application conventions where suitable.

### ALL category

Execute a single combined SharePoint Search query across all eligible enabled repositories.

Use native SharePoint relevance ranking and pagination.

Do not independently search each repository and merge the first page of each result set.

That approach would produce inconsistent relevance, pagination and totals.

### Individual category

When the user selects Communications or Letters, restrict the query to that repository.

### Shared filters

A shared logical filter may map to:

- The same managed property in every repository.
- Different managed properties in different repositories.

The orchestrator must support both situations.

### Repository-specific filters

The underlying query engine must support repository-specific conditions.

For the initial UI, recommend showing repository-specific advanced filters only when the corresponding category is selected.

The ALL category should primarily expose common filters to keep the experience simple.

Document this proposed behaviour for review.

Do not silently retain hidden repository-specific filters when switching categories.

Define predictable category-switching and filter-reset behaviour.

---

## 16. Global Search text behaviour

The existing Communication Search supports advanced subject searching and safe property text expressions.

Review and reuse that functionality where practical.

For Global Search, distinguish:

### Main search box

A simple Google-style search experience.

Assess native full-text search across the configured repositories, including indexed document content and list item metadata.

Do not assume that every repository exposes equivalent full-text content.

Do not claim that response bodies or supporting documents are searchable in Phase 2A.

### Advanced subject filter

Use the configured logical `subject` property.

Support existing validated modes where appropriate:

- Search terms.
- Any matching term.
- All matching terms.
- Exact phrase.

The shared subject managed property is:

`MadaEmailSubject`

The validated expression is:

```text
(
  MadaEmailSubject:"Review"
  OR MadaEmailSubject:"Verification"
)
```

Preserve safe escaping and existing MADA_Common property text capability restrictions.

Do not introduce unrestricted wildcard, arbitrary substring or raw KQL input.

Assess the exact intended main search box behaviour and document any additional native search validation required.

---

## 17. Investor filtering

Investor is the primary business entity across MADA applications.

Reuse the existing Investor master and Investor selection capabilities from Communication Search where practical.

Do not create another Investor master list.

Review the existing Investor selector implementation, including:

- Bounded prefix search.
- Registered and New Investor handling.
- Selected Investor ID.
- Display name.
- Duplicate-name detection.
- Loading and error states.

The current indexed managed property is:

`MadaInvestorLookup`

The shared mapping includes:

- `ows_Investor`
- `ows_InvestorName`

Current validated search behaviour uses Investor display-name equality.

Example:

```text
MadaInvestorLookup="Backlite"
```

The POC returned one Communication document and three Letter requests.

Stable numeric Investor ID filtering has not yet been validated.

Retain the selected Investor ID in application state where available, but do not claim that search is filtering by numeric ID.

Prevent ambiguous display-name selections from silently returning records for multiple unrelated Investors.

Verify that both source lookup columns reference the intended Investor master.

Document renamed Investor and index-latency considerations.

Do not introduce additional managed properties or denormalized Investor ID columns during this task.

---

## 18. Business date filtering

Logical filter:

`businessDate`

Repository mappings:

| Repository | Managed property |
|---|---|
| COMMUNICATION | MadaEmailDate |
| LETTER | MadaLetterReceivedDate |

Generate date conditions inside the corresponding repository branch.

The validated POC used:

- Start: 2026-11-01 inclusive.
- End: 2026-12-01 exclusive.
- UTC ISO boundaries.

All 35 returned records had valid dates within the requested range.

### Date semantics

Review the actual SharePoint column definitions and existing Communication Search date handling.

Distinguish:

- Date Only fields.
- Date and Time fields.
- Indexed UTC representations.
- Dubai local calendar dates.

The POC establishes UTC boundary compatibility, not complete Dubai business-calendar semantics.

Propose a consistent user-facing date range policy.

For an inclusive user-selected end date, use an appropriate exclusive upper boundary.

Do not apply timezone conversion indiscriminately to Date Only fields.

Document the required boundary tests.

### Missing logical mappings

If a future repository does not support a requested common business date or Investor filter, exclude that repository from the eligible query scope rather than silently ignoring the filter.

If no eligible repositories remain, show an appropriate empty state.

This is a proposed consumer-level policy for review.

---

## 19. Managed property capability model

Use the existing MADA_Common property capability registration and validation model.

The application must distinguish:

- Retrievable.
- Queryable.
- Equality-filterable.
- Property-text-searchable.
- Date-filterable.
- Refinable.
- Sortable.

Do not assume that every retrievable managed property supports every operation.

Generate the selected property union from the eligible repository definitions and required system properties.

Deduplicate shared managed properties.

Validate conflicting property capability declarations.

Do not hardcode all MADA managed properties into MADA_Common.

### Communication managed properties

| Alias | Underlying property |
|---|---|
| MadaInvestorLookup | RefinableString08 |
| MadaEmailSubject | RefinableString09 |
| MadaFromAddress | RefinableString10 |
| MadaToAddress | RefinableString11 |
| MadaCommunicationDirection | RefinableString12 |
| MadaCommunicationType | RefinableString13 |
| MadaEmailDate | RefinableDate08 |

### Letter managed properties

| Alias | Underlying property |
|---|---|
| MadaRequestGUID | RefinableString14 |
| MadaLetterRequestNumber | RefinableString15 |
| MadaLetterStatus | RefinableString16 |
| MadaLetterActivityStatus | RefinableString17 |
| MadaLetterCurrentAssignee | RefinableString18 |
| MadaLetterResponsibleRM | RefinableString19 |
| MadaLetterRequestCategory | RefinableString20 |
| MadaCorrespondenceGroup | RefinableString21 |
| MadaInitiative | RefinableString22 |
| MadaApprovedResponseGUID | RefinableString23 |
| MadaApprovedResponseVersion | RefinableString24 |
| MadaResponseGUID | RefinableString25 |
| MadaLetterResponseNumber | RefinableString26 |
| MadaOriginalFileName | RefinableString27 |
| MadaLetterReceivedDate | RefinableDate09 |
| MadaLetterDueDate | RefinableDate10 |

Shared Investor and Subject properties also apply to Letters.

Important actual crawled property mappings:

- MadaLetterReceivedDate: `ows_ReceviedDate`
- MadaLetterDueDate: `ows_DueDate`

The ReceviedDate spelling matches the existing SharePoint internal column name.

Initiative data is not populated in the current test environment.

Approved response GUID and version validation is deferred.

Do not expose response bodies or unapproved response content.

---

## 20. Filter design

### Common filters

Available in ALL and applicable repository categories:

- Investor.
- Subject.
- Business date range.

### Communication-specific filters

Reuse the existing Communication Search behaviour where appropriate:

- Sender.
- Recipient.
- Direction.
- Communication type.

### Letter-specific filters

Plan support for:

- Main status.
- Activity status.
- Current assignee.
- Responsible RM.
- Request category.
- Due date range.

Reference number searching should also be considered for the Letter category using its configured managed property.

### Deferred filters

- Initiative.
- CorrespondenceGroup.
- Approved response identity.
- Supporting document properties.

### Filter capability validation

Retrieval of Letter status, assignee, RM, category and due date properties has been validated.

However, not every individual filtering or refinement operation has been live-tested.

Identify the additional DEV acceptance scenarios required for these filters.

Person managed properties currently return display names.

Do not assume they contain login names, email addresses or unique user IDs.

Document ambiguity handling and the appropriate user-selection experience.

---

## 21. Letter status display

The indexed Letter status values are business codes, for example:

- IN_PROGRESS
- APPROVED
- CLOSED

Activity status examples:

- RM_PREPARING
- AWAITING_ADMIN_DISPATCH
- COMPLETED

Review the existing Letter Management status configuration and actual list schema.

Reuse the authoritative business status definitions to resolve user-friendly labels.

Do not duplicate the complete Letter workflow state machine in CentralSearch.

Do not hardcode a separate set of business status labels if the existing configuration can provide them.

Define safe fallback behaviour for unknown or missing status codes.

Assess whether the existing RAG capability from MADA_Common is appropriate for displaying due-date indicators.

Do not calculate RAG differently from Letter Management.

If RAG is included, use the authoritative thresholds and completion rules.

Do not make RAG a mandatory Phase 2A dependency unless justified.

---

## 22. Search result model

Design a normalized Global Search result model.

Potential common fields:

```text
RepositoryCode
RepositoryDisplayName
ResultType
ListId
ListItemID
DocId
UniqueId
Title
Subject
Investor
BusinessDate
ReferenceNumber
Status
ActivityStatus
AssignedTo
ResponsibleRM
DueDate
RecordGUID
Summary
Path
NavigationUrl
LastModifiedTime
Rank
```

Not every field is applicable to every repository.

Use optional fields and repository-specific details where appropriate.

Do not create an excessively large flat model containing every future business application field.

Assess a common base result with typed repository-specific details.

### Record identity

Use:

`ListId + ListItemID`

Preserve DocId as a string.

Do not convert large DocId values to JavaScript numbers.

Validate:

- Repository GUID belongs to the eligible registry.
- ListItemID is present and valid.
- ContentClass matches the repository type.
- Document result has the expected document identity.
- No unexpected repository result is rendered.
- Navigation prerequisites are present.
- Duplicate record identities are detected.

Define behaviour for malformed or unexpected results.

Do not silently present invalid records or misleading pagination totals.

Document appropriate diagnostics and user-facing handling.

---

## 23. Repository result adapters

Design a small adapter architecture where necessary.

Initial adapter types:

- Communication.
- Letter.

Adapters should be responsible for:

- Repository-specific normalization.
- Optional metadata.
- Display labels.
- Result presentation data.
- Navigation resolution.

The shared search engine should remain unaware of the business application type.

Prefer a common reusable result card structure with repository-specific sections.

Do not create a completely separate search UI for every repository.

Future Contract Management integration should reuse the same orchestration and common presentation infrastructure.

---

## 24. Navigation

### Communication results

Use the validated SharePoint document Path.

Reuse existing Communication Search navigation behaviour where appropriate.

Validate the URL before navigation.

Do not expose unsafe schemes or unexpected external destinations.

### Letter results

Navigate to the actual Letter Management application record page.

The previously used navigation pattern is:

```text
/sites/ComOpsDev/SitePages/Letter-Management-Home.aspx?letterId=<ListItemID>
```

This is a reference pattern, not an authorization to hardcode the URL.

Inspect the current MADA_LetterManagement implementation and confirm:

- Actual page URL.
- Actual supported query parameter.
- Whether ListItemID is still the required navigation key.
- Whether RequestGUID navigation is already supported.
- Existing Application_Config key for the Letter application URL.
- Viewer and edit-mode behaviour.
- Permission enforcement.

Use the existing supported navigation contract.

Prefer GUID-based navigation only if the existing Letter application supports it.

Do not modify Letter Management to introduce a new navigation contract during Phase 2A planning.

Do not navigate to the native SharePoint DispForm.aspx as the default Letter result action.

Define behaviour when the configured application URL or required record identity is unavailable.

---

## 25. User interface and experience

The Global Search UI should be professional, minimalist, consistent with MADA Media branding and suitable for daily business use.

Reuse the existing Communication Search visual language.

### Proposed layout

```text
+----------------------------------------------------------+
| MADA Global Search                                       |
| Search across MADA business applications                 |
+----------------------------------------------------------+
|                                                          |
|              [ Search across applications... ] [Search] |
|                                                          |
| All       Communications       Letters                   |
+------------------+---------------------------------------+
| FILTERS          | Search results                 Sort   |
|                  |                                       |
| Investor         | [Communication result card]           |
| Business date    |                                       |
| Subject          | [Letter result card]                  |
|                  |                                       |
| Advanced filters | [Communication result card]           |
|                  |                                       |
| Clear filters    | [Letter result card]                  |
|                  |                                       |
|                  | Pagination                            |
+------------------+---------------------------------------+
```

### Header

Use the established MADA branding.

Avoid oversized banners and excessive vertical space.

### Search box

Prominent, clean and easy to use.

Support:

- Search button.
- Enter key.
- Clear search text.
- Loading state.
- Accessible labels.

### Category tabs

Generate dynamically from enabled repository configuration.

Initial categories:

- All.
- Communications.
- Letters.

Category counts are not mandatory for Phase 2A.

Do not use ContentClass as a permanent repository count mechanism.

### Filter panel

Reuse the existing filter-panel conventions.

Display common filters in ALL.

Display applicable repository-specific filters when a specific category is selected.

Provide a clear-all action.

Consider active filter chips above the results.

### Results area

Display:

- Search result total.
- Selected category.
- Sort selection.
- Compact result cards.
- Pagination.
- Loading state.
- Empty state.
- Error state.
- Partial-result warning where applicable.

Do not present partial or unknown search results as complete results.

### Responsive behaviour

Plan for desktop-first usage with appropriate tablet and narrow-screen layouts.

Ensure the filter panel does not make the results unusable on smaller screens.

### Accessibility

Include:

- Keyboard navigation.
- Visible focus.
- Accessible tab semantics.
- Accessible filter labels.
- Meaningful button text.
- Sufficient colour contrast.
- Status indicators that do not rely on colour alone.

---

## 26. Result card design

### Communication result card

Suggested content:

- Communication type indicator.
- Email subject as primary title.
- Investor.
- Email date.
- Direction.
- Sender.
- Recipient.
- Communication type.
- Safe search excerpt where available.
- Open document action.

Reuse existing Communication Search card behaviour where appropriate.

### Letter result card

Suggested content:

- Letter type indicator.
- Email subject as primary title.
- Request number.
- Investor.
- Received date.
- Main status.
- Activity status.
- Current assignee.
- Responsible RM.
- Due date.
- Request category.
- Open Letter action.

Do not display unnecessary GUIDs or technical identifiers to business users.

Use consistent visual hierarchy and compact spacing.

Missing optional values should not leave large empty areas.

Use safe highlighting.

Do not render untrusted SharePoint search content using unsafe HTML insertion.

Do not expose Letter guidelines, response bodies or other sensitive fields unnecessarily.

---

## 27. Styling and theme requirements

Reuse the existing MADA theme.

Existing SharePoint theme location:

`/SiteAssets/MADA-Style/mada-theme.css`

Review the current solution stylesheet:

`mada-search.css`

Preserve the established stylesheet import architecture, including the existing common theme import.

Review the existing `.mada-app.mada-search` style scope.

Do not introduce global CSS rules that affect SharePoint pages or other web parts.

Do not modify the common theme merely to implement Global Search.

Where additional styles are required, extend the existing scoped search stylesheet architecture.

Use:

- MADA dark blue and yellow branding.
- Clean neutral backgrounds.
- Professional pastel accents where useful.
- Consistent button styles.
- Compact metadata presentation.
- Accessible contrast.
- Clear status indicators.

Avoid inline styling duplication and competing CSS frameworks.

Do not install a new UI framework or icon library unless a genuine requirement is identified and separately approved.

---

## 28. Sorting

Default sorting:

`Relevance`

Initial Global Search sort options:

- Relevance.
- Recently modified.
- Oldest modified.

Use native SharePoint Search sorting.

The validated common sortable property is:

`LastModifiedTime`

Do not label modification-date sorting as business-date sorting.

For individual repository categories, assess whether the repository-specific business date can be offered as an additional native sort option.

Do not implement global business-date sorting across different managed properties without a separately validated design.

Do not retrieve all records into the browser to perform client-side sorting.

Assess stable secondary sorting if supported by the existing common API.

---

## 29. Pagination

Use native SharePoint Search pagination.

Page size comes from:

`Search.Global.PageSize`

Initial value:

`20`

Use the existing MADA_Common pagination capability.

Reset the page when:

- Search text changes.
- Category changes.
- Filters change.
- Sort changes.

Prevent stale responses from replacing newer search results.

Review existing cancellation or request-sequencing patterns.

Preserve DocId values as strings.

Document native SharePoint pagination limits.

Do not fetch the complete result set merely to calculate pages.

---

## 30. Category counts

The native ContentClass refiner has been validated.

However, ContentClass cannot distinguish multiple repositories of the same type.

ListId refinement did not return results during the POC.

For Phase 2A:

- Display the total result count for the current query.
- Generate category tabs from configuration.
- Do not require a separate count on every category tab.
- Do not execute unnecessary count queries on every search.
- Do not introduce additional managed property mappings.

Category counts can be introduced later using a scalable, separately validated strategy.

Do not make category counts a blocker for the initial implementation.

---

## 31. Search state and URL integration

Review existing Communication Search state management and URL parameter handling.

Global Search should support future navigation from the MADA application landing page.

Proposed future integration:

```text
GlobalSearchPage.aspx?q=<search text>
```

Verify the actual Global Search page naming and configuration strategy before finalizing the URL contract.

Plan support for an initial search term supplied through a safe URL parameter.

Do not expose sensitive sender, recipient, Investor or advanced filter values in URLs unnecessarily.

Define:

- Initial page state.
- Initial search execution behaviour.
- Empty search behaviour.
- Category switching.
- Filter persistence.
- Clear-all behaviour.
- Refresh behaviour.
- Browser navigation behaviour.

Avoid issuing unnecessary searches during initialization.

Do not implement landing page changes during this phase.

---

## 32. Application logging

Use the existing shared SharePoint list:

`Application-Logs`

Reuse the existing CentralSearch logging infrastructure and application identity.

Verify the actual existing application key and logging conventions.

Do not invent a new application key without checking existing usage.

Global Search logging enablement:

`Search.Global.LogEnabled`

Preserve standalone Communication Search logging behaviour.

Plan diagnostics for:

- Configuration loading.
- Configuration validation failures.
- Enabled repository registration.
- Search execution.
- Search duration.
- Result count.
- Page size.
- Selected repository category.
- Transport failures.
- Search correlation IDs.
- Parse exceptions.
- Partial responses.
- Unexpected repository results.
- Invalid result identities.
- Navigation failures.

Avoid logging:

- Raw search queries.
- Sensitive search terms.
- Personal email addresses.
- Document contents.
- Letter response contents.
- Full business metadata.
- Authentication tokens.

Use appropriate diagnostic redaction.

Do not write a separate SharePoint log list.

Logging failures must not silently corrupt search results or unnecessarily prevent valid search execution.

---

## 33. Security requirements

Execute SharePoint Search using the current authenticated user's SPFx context.

Preserve native SharePoint security trimming.

Do not introduce:

- Elevated permissions.
- Application-only authentication.
- Service-account search.
- Permission bypasses.
- Direct access to unauthorized repository records.

Validate configured repository scope before executing search.

Validate returned repository identity before rendering results.

Ensure that application navigation continues to enforce the destination application's permissions.

A search result being visible does not automatically grant permission to perform business actions.

Restricted-user testing remains mandatory before production acceptance.

Test users with:

- Access to both repositories.
- Access only to Communications.
- Access only to Letters.
- Restricted item-level permissions where applicable.
- No access to either repository.

Do not assume that administrator POC results establish security trimming for all users.

---

## 34. Performance requirements

The native POST POC requests completed in under one second in the tested DEV environment.

These timings are observations, not production performance guarantees.

Design for:

- One primary combined search request per user search action.
- Native server-side pagination.
- Bounded Investor lookup.
- No unnecessary per-result REST requests.
- No repeated configuration loading for every rendered result.
- No loading of complete repository contents.
- No mandatory category count fan-out.
- Efficient selected-property generation.
- Appropriate configuration and reference-data caching.
- Predictable refresh and invalidation.
- Prevention of duplicate or stale requests.

Review existing service caching behaviour.

Do not introduce permanent caching that prevents configuration changes from taking effect according to the established application refresh model.

Avoid an N+1 request pattern for Letter status labels or Investor details.

---

## 35. Future extensibility

The architecture must allow future repository registration through configuration.

For example:

```text
Search.Global.RepositoryCodes
COMMUNICATION,LETTER,CONTRACT

Search.Global.Repository.CONTRACT
<Contract repository JSON>
```

Future repository integration may require:

- Managed property mapping.
- Repository configuration.
- Property capability registration.
- Repository result adapter.
- Navigation adapter.
- Repository-specific filter definitions.

It must not require a common-package release merely to register another repository using already supported generic capabilities.

### Phase 2B

Letter supporting documents.

Use RequestGUID correlation to identify the parent Letter.

Do not infer the parent record from document filenames or folder names.

Investor filtering for supporting documents requires separate design.

### Phase 2C

Approved Letter responses.

Respect native SharePoint approval and version visibility as well as the application's business approval contract.

Do not expose unapproved drafts.

Do not assume that ordinary search security trimming is sufficient to enforce business approval requirements.

### Phase 3

Contract Management.

Support contract metadata, Investor relationships, contract dates, statuses and application navigation when the Contract Management schema is finalized.

These future phases are architectural considerations only.

Do not implement them now.

---

## 36. Proposed automated test plan

Review the existing test framework and conventions.

Prepare a detailed test matrix for the future implementation.

### Configuration tests

- Valid configuration.
- Missing required keys.
- Invalid booleans.
- Invalid page size.
- Invalid repository JSON.
- Unsupported schema version.
- Duplicate repository codes.
- Duplicate repository GUIDs.
- Disabled repositories.
- Empty repository registry.
- Invalid navigation configuration.
- Invalid managed property capabilities.

### Query orchestration tests

- ALL category.
- Communication-only category.
- Letter-only category.
- Shared Investor filter.
- Shared subject filter.
- Nested subject conditions.
- Repository-specific status conditions.
- Repository-specific date conditions.
- Correct list container exclusion.
- Correct document scope.
- Disabled repository exclusion.
- Branch-to-registry mismatch.
- Missing logical property mappings.
- No eligible repositories.
- Safe escaping.
- Invalid filter values.
- Native sorting.
- Native pagination.

### Result validation tests

- Communication normalization.
- Letter normalization.
- Unknown repository identity.
- Invalid ListItemID.
- Missing optional metadata.
- Large DocId preservation.
- Unexpected ContentClass.
- Duplicate identities.
- Invalid navigation URL.
- Missing application URL.
- Unknown status code.
- Safe highlighting.

### State and UI tests

- Category selection.
- Common filter retention.
- Repository-specific filter reset.
- Search submission.
- Clear filters.
- Loading state.
- Empty state.
- Error state.
- Partial-result warning.
- Pagination.
- Sort changes.
- Stale response handling.
- Responsive filter panel.
- Keyboard accessibility.

### Regression tests

Preserve all existing Communication Search automated tests.

Identify additional regression coverage necessary to establish that introducing Global Search does not alter standalone Communication Search behaviour.

Do not modify or implement tests during this planning task.

---

## 37. DEV acceptance test plan

Prepare a manual acceptance test document using the validated POC baselines.

Include:

1. Combined search returns only valid configured repositories.
2. Backlite Investor filter returns the expected records.
3. Subject OR search returns the expected records.
4. Letter-specific status filtering behaves correctly.
5. Business date filtering uses the appropriate property per repository.
6. Date boundary and Dubai calendar-day behaviour.
7. Native sorting and pagination.
8. Letter application navigation.
9. Communication document navigation.
10. Category switching.
11. Disabled repository behaviour.
12. Missing or invalid configuration behaviour.
13. Restricted-user security trimming.
14. Communication Search regression.
15. Application logging.
16. Partial-response handling.
17. Search index latency considerations.
18. Future repository registration feasibility.

Use known POC counts as reference baselines, not permanent production assertions.

Document that indexed data may change.

---

## 38. Implementation sequence

Prepare a phased implementation plan.

### Stage 1 — Existing solution assessment

- Inspect current source structure.
- Inspect the existing Global Search web part.
- Identify reusable Communication Search components.
- Verify MADA_Common 2.0.0 public API usage.
- Verify Letter navigation.
- Verify configuration and logging conventions.
- Identify outstanding requirements.

### Stage 2 — Configuration and registry

- Typed Global Search configuration.
- Configuration validation.
- Repository registry.
- Property capability registration.

### Stage 3 — Search orchestration

- Logical search request model.
- Repository branch generation.
- Shared filters.
- Repository-specific filters.
- Search execution.
- Sorting and pagination.

### Stage 4 — Result processing

- Result validation.
- Result normalization.
- Repository adapters.
- Navigation resolution.
- Status label resolution.

### Stage 5 — Global Search UI

- Header.
- Search box.
- Category tabs.
- Common filters.
- Repository-specific filters.
- Result cards.
- Pagination.
- Loading, error and empty states.

### Stage 6 — Testing and diagnostics

- Automated tests.
- Existing Communication Search regression.
- Logging.
- Accessibility.
- Performance review.

### Stage 7 — DEV deployment and acceptance

- Explicitly authorized local build.
- Explicitly authorized package deployment.
- Functional acceptance.
- Restricted-user security trimming.
- Defect resolution.

### Stage 8 — Production readiness

- Production configuration.
- Production managed property validation.
- Deployment and rollback plan.
- Production acceptance.

Do not execute these implementation stages now.

Provide estimated complexity, dependencies and approval checkpoints.

---

## 39. HTML UI mockup deliverable

Create a standalone HTML mockup representing the proposed Global Search experience.

Use the existing MADA theme and visual language as reference.

The mockup should contain:

- MADA Global Search header.
- Prominent search box.
- All, Communications and Letters tabs.
- Common filter panel.
- Investor selector.
- Subject filter.
- Business date range.
- Active filter chips.
- Mixed Communication and Letter results.
- Repository-specific metadata.
- Letter status indicators.
- Sort control.
- Pagination.
- Loading and empty-state examples where practical.

Provide representative views for:

1. ALL category.
2. Communications category with Communication-specific filters.
3. Letters category with Letter-specific filters.

These may be separate HTML files or one HTML file with interactive view switching.

Use synthetic business data.

Do not include actual email addresses or real correspondence content.

The HTML mockup must not execute SharePoint requests.

Do not modify production React components to create the mockup.

Keep the mockup in the documentation area.

---

## 40. Documentation deliverables

Follow the existing CentralSearch documentation conventions.

Suggested location:

`doc/GlobalSearch/`

Suggested files:

### 40.1 Implementation plan

`GlobalSearch-Phase2A-Implementation-Plan.md`

Include:

- Executive summary.
- Functional scope.
- Existing solution assessment.
- Architecture.
- Reusable components.
- Proposed folder structure.
- Configuration schema.
- Repository registry.
- Query orchestration.
- Result model.
- Navigation.
- UI design.
- Security.
- Logging.
- Performance.
- Implementation stages.
- Outstanding decisions.
- Dependencies.
- Acceptance criteria.

### 40.2 Architecture document

`GlobalSearch-Phase2A-Architecture.html`

Provide a professional architecture reference showing:

- Component relationships.
- Configuration flow.
- Search execution flow.
- Repository scope construction.
- Result processing.
- Navigation.
- MADA_Common responsibility boundary.
- Future repository extensibility.

Follow the existing architecture documentation style.

### 40.3 Configuration reference

`GlobalSearch-Configuration-Reference.md`

Include:

- Existing configuration keys.
- Repository JSON schemas.
- Required and optional properties.
- Validation rules.
- Managed property register.
- DEV and PROD configuration considerations.
- Any required manual configuration corrections.

Do not duplicate or overwrite existing authoritative configuration documentation unnecessarily.

### 40.4 UI mockup

`GlobalSearch-UI-Mockup.html`

### 40.5 Test plan

`GlobalSearch-Phase2A-Test-Plan.md`

### 40.6 Activity tracker

Update or extend the existing implementation activity tracker using its established format.

Track:

- Completed SharePoint schema preparation.
- Completed indexing.
- Completed configuration preparation.
- Completed native GET POCs.
- Completed MADA_Common assessment.
- Completed POST validation.
- Current CentralSearch planning.
- Future implementation stages.
- Outstanding validation items.

Do not mark unimplemented functionality as complete.

Use existing documentation files instead of creating duplicates if the repository already provides an appropriate location.

---

## 41. Versioning and deployment restrictions

The existing standalone Communication Search deployment is the working baseline.

Review the actual current solution and application versions.

Preserve the established versioning instructions.

The stable SharePoint package filename must remain:

`mada-central-search.sppkg`

Version differences must be represented in the appropriate package metadata and approved archive structure, not by creating a different deployable package filename for every version.

Do not change:

- Existing solution ID.
- Existing web part IDs.
- Existing feature IDs.
- Existing package filename.
- Existing version numbers.
- Existing package archive contents.

Do not run a local minor build or production build during planning.

Follow the established build prompts only after explicit user authorization.

Do not automatically deploy, commit or push changes.

---

## 42. Outstanding decisions requiring review

Explicitly document and recommend a resolution for:

1. Main Global Search text behaviour versus advanced subject searching.
2. Initial page behaviour before a search is submitted.
3. Common filter persistence across category changes.
4. Repository-specific filter reset behaviour.
5. Dubai business-date semantics.
6. Date Only versus Date and Time handling.
7. Investor display-name ambiguity.
8. Letter status label resolution.
9. Letter navigation configuration key and record identity.
10. Assignee and RM display-name ambiguity.
11. Invalid result handling.
12. Configuration refresh behaviour.
13. Category counts deferred strategy.
14. Repository-specific business date sorting.
15. Optional RAG display.
16. Additional live validation required for Letter-specific filters.
17. Existing component reuse versus minimal new components.

Provide recommendations, but do not silently treat every proposed decision as already approved.

---

## 43. Final response requirements

After completing the planning task, provide:

### A. Existing solution assessment

- Current solution version.
- Installed mada-common version.
- Existing web parts.
- Existing reusable components.
- Existing search services.
- Existing configuration services.
- Existing logging services.
- Existing styles and theme structure.

### B. Proposed implementation architecture

Explain the proposed architecture and actual source file structure.

Identify existing files that can be reused and new files that will be required.

### C. Configuration readiness

State:

- Which existing configuration keys are sufficient.
- Which repository JSON properties require correction, if any.
- Whether additional configuration keys are required.
- Whether additional managed properties are required.

Do not modify SharePoint configuration.

### D. Letter navigation readiness

Confirm the actual supported Letter navigation contract based on source inspection.

Identify any unresolved navigation configuration.

### E. UI mockup

Provide the path to the HTML mockup.

Explain the proposed user experience for ALL, Communications and Letters.

### F. Implementation stages

Provide a concise stage-by-stage implementation sequence.

Identify dependencies and approval checkpoints.

### G. Risks and blockers

Identify:

- Confirmed blockers.
- Unverified assumptions.
- Deferred requirements.
- Additional DEV tests.
- Potential regression risks.

### H. Documentation

Provide paths to all created or updated planning documents.

### I. Readiness recommendation

State whether Phase 2A can proceed using the existing mada-common 2.0.0 package.

Identify any genuine common-package capability gap if discovered.

Do not propose common-package changes without concrete evidence.

---

## 44. Execution restrictions

This task authorizes:

- Source code assessment.
- Architecture planning.
- Documentation.
- Standalone HTML UI mockups.
- Proposed test plans.
- Implementation activity tracker updates.

This task does not authorize:

- Production TypeScript or React implementation.
- Production CSS modifications.
- Existing automated test modifications.
- MADA_Common modifications.
- MADA_Common package reinstallation.
- Dependency installation.
- Package-lock modifications.
- Version increments.
- SPFx package builds.
- SharePoint deployment.
- SharePoint list modifications.
- Search schema modifications.
- Application_Config modifications.
- Letter Management modifications.
- Work Dashboard modifications.
- Git commits.
- Git pushes.

Preserve all existing working functionality.

If any necessary capability is missing from MADA_Common, stop and document the gap in accordance with the existing AGENTS.md instructions.

**Complete the assessment, implementation plan, architecture documentation and HTML mockup. Then stop and wait for explicit implementation approval.**

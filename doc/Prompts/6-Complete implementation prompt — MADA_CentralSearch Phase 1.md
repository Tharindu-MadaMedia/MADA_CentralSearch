# MADA_CentralSearch — Phase 1 Communication Search Implementation

## 1. Implementation authorization

Proceed with the complete Phase 1 Communication Search implementation within the existing MADA_CentralSearch SPFx solution.

The development standards, AGENTS.md instructions, architecture documentation, shared stylesheet architecture and MADA_Common dependency preparation have been established separately.

Implement the approved Communication Search functionality end to end, including configuration, authenticated SharePoint Search integration, application services, UI, logging, error handling, automated testing and documentation.

Do not stop after implementing individual services unless a genuine architectural, security or business decision requires owner approval.

Complete independent activities that remain within the approved scope.

Phase 2 Global Search implementation is not authorized.

## 2. Mandatory reading before implementation

Read and follow:

- Root AGENTS.md.
- src/AGENTS.md.
- Primary CentralSearch HTML architecture document.
- Current implementation activity tracker.
- Common development guidelines.
- MADA_COMMON_REFERENCE.md.
- MADA_CENTRAL_SEARCH_PLAN.md.
- COMMUNICATION_SEARCH_PLAN.md.
- MADA_COMMON_SEARCH_REQUIREMENTS.md.
- SEARCH_SCHEMA_REGISTER.md.
- SHAREPOINT_SEARCH_POC.md.
- Release package naming documentation.
- Solution version history.
- SiteAssets/MADA-Style/MADA-Theme-Usage.md.
- SiteAssets/MADA-Style/mada-theme.css.
- SiteAssets/MADA-Style/mada-pastel-extension.css.
- SiteAssets/MADA-Style/mada-search.css.

Locate and use the actual authoritative paths established during the documentation preparation activity.

Review the current source, manifests, package configuration, installed dependencies and Git working tree.

Current explicit owner decisions take precedence over older documentation.

Do not silently change approved architecture or business requirements.

## 3. MADA_Common integration

The approved shared package version is:

`mada-common@1.6.0`

Verify the actual installed version and public exports.

Read the installed package README, API catalog, integration guide, shared library reference and relevant public TypeScript declarations.

Also review the applicable central documentation under:

`D:\Development\SPFx\MADA_Common\docs`

Including:

- API_CATALOG.md
- INTEGRATION_GUIDE.md
- SERVICE_ARCHITECTURE.md
- SHAREPOINT_DATA_ACCESS.md
- DEVELOPMENT_STANDARDS.md
- Search-specific implementation and validation documentation under docs/backlog/Central Search/.

Use the installed public declarations as the authority for available APIs.

Reuse supported MADA_Common services for:

- Application configuration.
- Supported diagnostic logging integration.
- SharePoint transport.
- Native SharePoint Search.
- Structured search filters.
- Repository allowlisting.
- Managed property capabilities.
- Search result normalization.
- Paging.
- Sorting.
- Refinement handling.
- Highlighted summary segmentation.
- Other applicable reusable functionality.

Import only from the package root.

Do not duplicate existing shared services.

Do not modify MADA_Common source, installed package files or package archives.

If a required reusable capability is missing or insufficient, follow the mandatory stop-and-report rule in AGENTS.md.

Do not introduce an unapproved local workaround.

## 4. Approved application scope

Implement the existing Communication Search web part.

Preserve its existing component identity.

The application searches the existing Investor-Communications SharePoint document library.

The library contains original email documents and associated communication metadata.

Phase 1 is a read-only search application.

Users must be able to search communications, apply filters, inspect indexed metadata, view available highlighted search excerpts and open the original document.

Do not implement:

- Email upload functionality.
- Email registration forms.
- Email metadata editing.
- Document deletion.
- Outlook integration.
- Automatic email ingestion.
- Power Automate workflows.
- Email synchronization.
- Global Search functionality.
- Cross-application search categories.
- Custom search indexing.

These are outside the current approved implementation scope.

Preserve the existing madaCentralSearch web-part identity and baseline behaviour for future Phase 2 implementation.

## 5. Environment-independent configuration

Use the existing Application_Config list through MADA_Common.

Application identifier:

`SEARCH`

Use the following approved configuration keys:

| ConfigKey | Purpose |
|---|---|
| Search.Enabled | Overall Search application availability |
| Search.LogEnabled | Search diagnostic logging |
| Search.PageSize | Search result page size |
| Search.TrimDuplicates | Native search duplicate trimming |
| Search.Communication.Enabled | Communication Search availability |
| Search.Communication.LibraryId | Environment-specific repository GUID |
| Search.Communication.DefaultSort | Default result sorting |
| Search.ManagedProperties.InvestorLookup | Investor managed property alias |
| Search.ManagedProperties.EmailSubject | Email subject managed property alias |
| Search.ManagedProperties.FromAddress | Sender managed property alias |
| Search.ManagedProperties.ToAddress | Recipient managed property alias |
| Search.ManagedProperties.Direction | Direction managed property alias |
| Search.ManagedProperties.CommunicationType | Communication type managed property alias |
| Search.ManagedProperties.EmailDate | Email date managed property alias |

The owner has created the configuration in DEV and PROD.

Boolean values follow the approved True/False convention.

Use the configured repository GUID as the allowed Communication Search scope.

Validate required settings before executing search requests.

Do not silently substitute required configuration values.

Handle missing, duplicate, malformed and unsupported configuration with actionable error messages.

Do not hardcode DEV or PROD site URLs, library GUIDs or managed property allocations.

The same application package must operate in both environments using their respective configuration.

## 6. Existing SharePoint infrastructure

Both DEV and PROD Communication libraries exist.

DEV library GUID:

`1da97b9b-c8fb-438c-9fda-ecd0e18e208d`

PROD library GUID:

`e44bb26f-2804-4322-8bbe-6738cba606a0`

These GUIDs are documentation and verification references only.

Runtime repository scope must come from Application_Config.

The following managed property mappings have been established in both environments:

| Alias | Managed property | Crawled property |
|---|---|---|
| MadaInvestorLookup | RefinableString08 | ows_Investor |
| MadaEmailSubject | RefinableString09 | ows_EmailSubject |
| MadaFromAddress | RefinableString10 | ows_FromAddress |
| MadaToAddress | RefinableString11 | ows_ToAddress |
| MadaCommunicationDirection | RefinableString12 | ows_Direction |
| MadaCommunicationType | RefinableString13 | ows_CommunicationType |
| MadaEmailDate | RefinableDate08 | ows_q_DATE_EmailDate |

Use the configured aliases at runtime.

Do not hardcode the underlying RefinableString or RefinableDate allocations into application search logic.

The underlying allocations are maintained in the search schema register.

Both DEV and PROD have successfully returned indexed MSG documents and all seven managed property aliases.

Individual metadata values may be null.

Do not assume that every document has complete metadata.

## 7. Search service architecture

Use the native SharePoint Search REST POST endpoint through MADA_Common.

Implement the authenticated SPFx transport adapter using the existing SPFx 1.23.2 context and supported package integration contracts.

Follow the MADA_Common integration guide.

Do not build an independent KQL query builder or native search response parser.

The application owns:

- Search configuration interpretation.
- Communication repository selection.
- Application-specific managed property definitions.
- Search filter orchestration.
- Communication result mapping.
- Investor selection.
- Date interpretation.
- UI state.
- Navigation.
- Diagnostic integration.

The shared package owns generic search request construction, validation and normalization.

All searches must remain restricted to the configured Communication library.

Include the approved document-only restriction so library containers are not displayed as communication results.

Repository scope is not authorization.

Use the current signed-in user's authenticated SharePoint context.

Do not introduce elevated permissions or security-trimming bypasses.

## 8. Search input functionality

Provide a prominent free-text search field.

Support:

- Search button.
- Enter-key search.
- Clear search.
- Terms search.
- Exact phrase search.
- Metadata-only search.
- Combined keyword and metadata search.

Terms mode uses the approved shared package semantics.

Phrase mode uses the approved shared package semantics.

Allow empty keyword searches when the user applies metadata filters or explicitly requests a repository browse.

Do not send unrestricted or unscoped queries.

Respect the supported literal characters and punctuation restrictions of MADA_Common 1.6.0.

The package currently supports common punctuation, including apostrophes, ampersands, hyphens, periods, at signs, underscores, parentheses and forward slashes.

Embedded double quotes, backslashes, colons, wildcards and control characters remain unsupported under the current package contract.

Verify these restrictions against the installed declarations and documentation.

Show clear user-facing validation feedback for unsupported input.

Do not silently strip characters, rewrite user search terms or construct raw KQL locally.

Do not expose arbitrary KQL or FQL input fields.

## 9. Investor selection

Use the existing Investors master list as the authoritative source of Investor selection.

Support both New and Registered investors.

Do not exclude New investors merely because they do not have contracts.

Follow the existing approved Investor master-list schema and data-access conventions.

Inspect the established Investor service patterns in the reference applications.

Reuse any applicable installed MADA_Common Investor or lookup capability where available.

Do not invent a shared Investor API.

Provide a searchable Investor selection control with:

- Search by Investor name.
- Clear selection.
- Selected Investor display.
- All Investors option.
- Appropriate loading and error states.

Preserve the selected Investor's actual master-list identity within the application model.

Important current limitation:

The indexed MadaInvestorLookup property returns the Investor display name, not the numeric SharePoint lookup ID.

Do not claim exact numeric Investor ID filtering is supported.

For the initial implementation, use the approved structured display-name equality filter against the configured Investor managed property, subject to live validation.

Document the limitations of display-name filtering, including duplicate names and renamed Investors.

Do not silently resolve ambiguous Investor names.

Do not introduce an additional InvestorKey column, managed property, synchronization workflow or schema change without owner approval.

Exact stable Investor identity filtering remains a separate architectural validation item.

## 10. Communication metadata filters

Implement the approved advanced search filters:

- Investor.
- Email subject.
- Sender.
- Recipient.
- Communication direction.
- Communication type.
- Email date from.
- Email date to.
- File format, where supported.

Use configured managed property aliases.

Use only structured filter operations supported by the installed shared search service.

Direction values include:

- Incoming.
- Outgoing.
- Internal.

Communication types include:

- Email.
- Meeting Minutes.
- Correspondence.
- Other.

Verify actual approved Choice values against the schema documentation.

Do not assume sender and recipient fields contain only bare email addresses.

They may contain display names, email addresses, angle brackets, semicolon-separated recipients and missing values.

Do not claim exact individual-recipient matching if the indexed property contains a combined recipient string.

Use the appropriate supported matching operation.

If the installed shared package cannot support the required matching semantics, report the exact capability gap.

Do not substitute a misleading equality filter or client-side filtering of one result page.

Provide:

- Apply filters.
- Clear filters.
- Visible active filter summary.
- Appropriate input validation.
- Combined keyword and metadata filtering.

## 11. Date handling

Use the confirmed application timezone:

`Asia/Dubai`

UTC+04:00.

Do not depend on the device timezone.

EmailDate managed property values are returned as UTC ISO strings.

Confirm the approved SharePoint EmailDate column configuration and date interpretation.

Preserve calendar dates where the source column is Date Only.

Convert user-selected UAE calendar-date boundaries into the appropriate UTC search boundaries.

For inclusive end-date selection, use the supported equivalent of an exclusive next-day boundary where applicable.

Validate:

- Invalid dates.
- From date later than To date.
- Single-day ranges.
- Open-ended ranges.
- UAE midnight boundaries.
- UTC date conversion.
- Missing indexed dates.

Do not silently substitute LastModifiedTime for EmailDate.

Use the configured EmailDate managed property for communication date filtering and sorting.

If the shared package's date-range contract cannot express the required semantics safely, stop the affected path and report the gap.

## 12. Sorting and pagination

Use the configured default sort.

Support the approved sorting options:

- Email date — newest first.
- Email date — oldest first.
- Relevance where appropriate.

Use native SharePoint Search sorting.

Use the configured Search.PageSize.

Use native server-side pagination through MADA_Common.

Display:

- Total matching results reported by SharePoint.
- Current result range.
- Current page.
- Previous and Next navigation.
- Additional page navigation where appropriate.

Reset pagination when search criteria, filters or sorting change.

Do not retrieve the entire library to implement client-side pagination.

Do not claim stable ordering for tied values unless the configured secondary sort has been validated.

Respect SharePoint Search paging limitations.

Handle empty pages and index changes gracefully.

## 13. Native search refiners

Use the supported MADA_Common native refinement APIs.

Implement approved refiners where available for:

- Investor.
- Communication direction.
- Communication type.
- File format.

Refiner counts must come from the native search response rather than the currently displayed page.

Use only the approved encoded equality-token format supported by MADA_Common.

Do not construct arbitrary FQL.

Do not decode, modify or regenerate returned refinement tokens.

Do not silently drop an unsupported refinement filter and execute a broader query.

Handle unsupported token forms gracefully and report the limitation.

Keep date ranges as structured search filters unless an approved date-refinement capability exists.

Actual custom managed property refiner compatibility remains a live integration gate.

Do not mark it as live verified based solely on synthetic tests.

## 14. Communication Search UI

Create a minimalist, professional and responsive MADA Media search interface.

The primary layout should include:

### Header

- Investor Communications Search title.
- Short description of the search capability.

### Search area

- Prominent keyword input.
- Search button.
- Terms or exact phrase selection.
- Clear action.

### Filter area

- Investor selection.
- Advanced metadata filters.
- Date range.
- Communication direction.
- Communication type.
- File format.
- Apply and Clear filters.

Keep advanced filters collapsible so the default search experience remains simple.

### Results area

- Matching result count.
- Active filters.
- Sort selection.
- Search result cards or the approved equivalent result layout.
- Native pagination.

### Refiner area

Provide a compact refiner panel where supported.

Keep the layout usable on smaller screens.

Do not overload the default interface with technical controls or unnecessary information.

Follow the approved Communication Search design documents.

## 15. Search result presentation

Each result should display available indexed information:

- Email subject or appropriate title fallback.
- Investor name.
- Email date.
- Communication direction.
- Communication type.
- Sender.
- Recipient.
- File format.
- Highlighted search excerpt when available.
- Open original communication action.

Use the approved metadata mappings.

Handle missing or null metadata gracefully.

Do not display literal undefined or null values.

Do not fabricate missing metadata.

Render all metadata as safe text.

Render highlighted summary segments using safe React text nodes and appropriate highlight elements.

Never render raw native search highlight markup as HTML.

Do not use dangerouslySetInnerHTML for search results.

Support Arabic and mixed-language content.

Allow long email subjects and recipient values to wrap appropriately.

Preserve large search identifiers as strings.

Do not expose technical identifiers unless required for diagnostics.

## 16. Original document navigation

Use the validated original document URL returned by SharePoint Search.

Provide an explicit Open communication action.

Validate navigation targets against the approved application URL policy.

Reject unsafe or malformed URL schemes.

Follow the existing MADA SharePoint navigation conventions.

Preserve the user's search state when opening a document where practical.

Do not automatically download or retrieve document binary content during result rendering.

Do not build a custom MSG parser or email preview engine.

The original email remains in SharePoint.

Actual browser handling of MSG documents must be validated during owner acceptance.

## 17. Search-specific CSS architecture

Follow the approved SiteAssets structure.

Authoritative local files:

- SiteAssets/MADA-Style/mada-theme.css
- SiteAssets/MADA-Style/mada-pastel-extension.css
- SiteAssets/MADA-Style/mada-search.css
- SiteAssets/MADA-Style/MADA-Theme-Usage.md

The Search-specific stylesheet must begin with:

```css
@import url("./mada-theme.css");
```

The common mada-theme.css remains unchanged.

Do not add Search-specific imports or rules to mada-theme.css.

Preserve the common theme's existing dependencies.

The Communication Search web part must load only:

`/SiteAssets/MADA-Style/mada-search.css`

Load it through the guarded stylesheet loader during web-part initialization.

Do not separately load mada-theme.css.

Do not load stylesheets from React components.

Prevent duplicate Search stylesheet loading.

Resolve the runtime stylesheet URL from the current SharePoint site context.

Wrap the application in:

`.mada-app.mada-search`

Reuse verified shared classes and CSS variables.

Add Search-specific rules to mada-search.css only where common styles are insufficient.

Scope Search-specific rules to the application boundary.

Do not introduce hardcoded brand colors, independent palettes, duplicated common rules or SharePoint global CSS modifications.

Keep Search styling reusable by the future Global Search web part.

The owner uploads the required SiteAssets files to DEV and PROD.

Do not automatically provision or upload them.

## 18. Application state and error handling

Provide clear application states:

- Initializing.
- Loading configuration.
- Search disabled.
- Ready to search.
- Searching.
- Results available.
- No matching results.
- Validation error.
- Search failure.
- Configuration failure.
- Permission or access failure where identifiable.

Do not display an empty-results message when a request has failed.

Do not silently suppress configuration or transport errors.

Provide appropriate retry actions.

Prevent overlapping requests from replacing newer results with stale responses.

Suppress stale responses after:

- New searches.
- Filter changes.
- Sort changes.
- Pagination changes.
- Component disposal.

Use cancellation capabilities where actually supported.

Do not claim that aborting the consumer request cancels the underlying SPFx network operation unless verified.

Keep the application usable if stylesheet loading fails.

## 19. Diagnostic logging

Use the existing Application-Logs list.

Application identifier:

`SEARCH`

Follow the established shared logging schema and supported MADA_Common integration.

Respect Search.LogEnabled and the approved logging-level conventions.

Record appropriate safe diagnostics for:

- Initialization failures.
- Configuration validation failures.
- Search execution failures.
- Response mapping failures.
- Invalid refinement responses.
- Unexpected application errors.
- SharePoint correlation IDs.
- HTTP status.
- Execution duration.
- Relevant non-sensitive operation context.

Do not log:

- Email bodies.
- Confidential email subjects.
- Sender or recipient details.
- Sensitive search keywords.
- Raw search queries containing business content.
- Raw search responses.

Do not create a separate logging list.

Logging failure must not unnecessarily block valid search operations.

Do not present best-effort logging as confirmed SharePoint persistence.

## 20. Performance requirements

Use native SharePoint Search rather than retrieving all communication documents.

Use the configured page size.

Request only the required managed properties and native search fields.

Avoid unnecessary SharePoint requests.

Do not reload application configuration for every React render.

Follow the approved configuration refresh policy.

Avoid executing searches for every keystroke in the main keyword input.

Use appropriate bounded or debounced behaviour for Investor lookup suggestions.

Do not introduce uncontrolled parallel requests.

Use native result counts, filtering, sorting and pagination.

Do not claim performance at production scale from the current small sample repository.

## 21. Security and privacy

Use the signed-in user's SharePoint permissions.

Do not expose results outside the configured repository.

Do not bypass native security trimming.

Do not persist confidential search results or search terms in browser LocalStorage.

Do not expose raw diagnostic payloads to end users.

Do not store real production email content or tenant search responses in source-controlled fixtures.

Use synthetic test data.

Preserve the read-only application scope.

Diagnostic logging is the only permitted application write behaviour under the approved logging design.

## 22. Implementation sequence

Maintain stable activity IDs in the existing architecture tracker.

Proceed through the following implementation activities:

1. Repository and dependency inspection.
2. Configuration integration.
3. Authenticated SPFx search transport.
4. Communication search application contracts.
5. Communication metadata mapping.
6. Investor reference integration.
7. Search orchestration.
8. Structured filters and date handling.
9. Sorting and pagination.
10. Native refiner integration.
11. Search UI.
12. Result presentation and document navigation.
13. Search-specific CSS.
14. Logging and error handling.
15. Automated tests.
16. Documentation and architecture updates.
17. DEV integration readiness assessment.

Complete independent activities without repeatedly requesting approval.

Stop only the affected path if an unresolved architecture or safety decision requires owner approval.

Do not silently expand the scope to Global Search.

## 23. Automated testing

Implement meaningful automated tests using synthetic data.

Cover at least:

### Configuration

- Valid configuration.
- Missing keys.
- Duplicate keys.
- Invalid Boolean values.
- Invalid repository GUID.
- Invalid page size.
- Unsupported sort values.
- Missing managed property aliases.
- Disabled application states.

### Search integration

- Correct configured repository scope.
- Document-only restriction.
- Keyword search.
- Terms and phrase modes.
- Empty keyword with filters.
- Structured metadata filters.
- Combined searches.
- Unsupported input rejection.
- Native search error handling.
- Correlation propagation.

### Investor selection

- New and Registered investors.
- Selection and clearing.
- Duplicate display names.
- Missing or inaccessible reference data.
- Selected identity preservation.
- Display-name filtering limitations.

### Dates

- UAE date conversion.
- UTC boundaries.
- Single-day ranges.
- Inclusive end-date behaviour.
- Invalid date ranges.
- Missing dates.

### Results

- Null metadata.
- Missing metadata.
- Arabic and Unicode.
- Long subjects.
- Multiple recipients.
- Angle-bracket content.
- Safe highlight rendering.
- Large identifiers.
- Unsafe document URLs.

### Pagination and refiners

- First and subsequent pages.
- Page reset after criteria changes.
- Empty results.
- Native counts.
- Sorting.
- Supported refinement tokens.
- Unsupported refinement tokens.

### Application behaviour

- Configuration failure.
- Search failure.
- Retry.
- Stale response suppression.
- Component disposal.
- Logging failure isolation.
- Loading and empty states.
- Existing web-part regression coverage.

Do not claim live SharePoint validation from mocked tests.

Run the applicable automated tests and local TypeScript/lint verification.

Do not change framework versions or install new dependencies without approval.

## 24. Mandatory documentation maintenance

Follow root and src AGENTS.md.

Update:

- Primary HTML architecture document.
- Implementation activity tracker.
- Architecture document version and change history.
- Communication Search implementation documentation.
- Search schema register where findings require clarification.
- SharePoint Search POC documentation.
- MADA_COMMON_REFERENCE.md.
- Function and class HTML references.
- Function index.
- Source JSDoc.
- Deployment instructions.
- SiteAssets deployment checklist.
- Known limitations.
- DEV integration verification checklist.

Maintain reciprocal documentation links.

Use actual Dubai timestamps.

Keep implementation status separate from offline verification, live verification and owner acceptance.

Do not mark pending live validation as completed.

Do not increment the application version merely for documentation updates.

## 25. DEV integration and acceptance checklist

Prepare a practical owner-run verification checklist covering:

- Actual installed MADA_Common 1.6.0 integration.
- Authenticated SPFx POST transport.
- Configuration loading from DEV.
- Repository scoping.
- Full-text MSG search.
- Arabic search.
- Investor equality filtering.
- Combined Investor and keyword filtering.
- Sender, recipient and subject filtering.
- Date range filtering.
- EmailDate sorting.
- Custom metadata refiners.
- Native refinement-token compatibility.
- Pagination.
- Missing metadata.
- Original MSG document navigation.
- Search logging.
- Disabled application behaviour.
- Stale-response suppression.
- Different-user security trimming.
- SiteAssets loading.
- Responsive UI.

Prepare expected results using approved synthetic or owner-provided test scenarios.

Do not execute live SharePoint verification or deployment on behalf of the owner.

Cross-site and multi-repository search remain future Global Search validation activities.

## 26. Build and version controls

Follow the established CentralSearch AGENTS.md and reusable build instructions.

Preserve:

- Existing Product ID.
- Existing feature IDs.
- Existing web-part/component GUIDs.
- Existing canonical SPFx package filename.

Do not create a differently named package.

Do not append DEV, PROD, version numbers or timestamps to the canonical SPFx filename.

Do not introduce new npm prerelease naming conventions.

This activity authorizes runtime implementation and appropriate automated source verification.

It does not authorize a solution version increment, release package generation or production build.

After implementation and automated verification, report readiness for the separately authorized local minor/development build.

Do not deploy to SharePoint.

## 27. Out-of-scope activities

Do not modify:

- MADA_Common.
- MADA_LetterManagement.
- MADA_WorkDashboard.
- Application Hub.
- Shared package archives.
- Common theme files.
- SharePoint list or library schemas.
- Search schema mappings.
- Application_Config values.
- SharePoint permissions.
- SharePoint pages.

Do not implement Phase 2 Global Search.

Do not introduce new infrastructure without approval.

## 28. Final completion report

After completing the authorized implementation, provide:

1. Implementation summary.
2. Completed functionality.
3. Files created and modified.
4. Verified MADA_Common public APIs used.
5. Application architecture.
6. Configuration integration.
7. Logging integration.
8. Search functionality and supported filters.
9. Investor selection implementation and limitations.
10. Date handling approach.
11. Native refinement implementation.
12. UI and styling implementation.
13. Automated test results.
14. TypeScript and lint results.
15. Documentation updates.
16. Remaining architecture or shared capability gaps.
17. Outstanding live SharePoint validation.
18. SiteAssets files required for deployment.
19. Owner-run DEV acceptance checklist.
20. Readiness for the next local minor/development build.

Confirm that all existing solution and component identities remain unchanged.

Confirm that the canonical SPFx package filename remains unchanged.

Confirm that no unauthorized version increment, release package generation, deployment or external solution modification occurred.

Stop after completing the implementation and readiness report.

Wait for the owner's separate local build authorization.
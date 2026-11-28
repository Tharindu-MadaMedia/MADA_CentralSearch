# MADA_CentralSearch — Integrate MADA_Common 2.0.0 and Complete Communication Search Advanced Filters

## 1. Objective

MADA_Common 2.0.0 has been implemented, tested, prepared and built.

The owner is installing the new package into MADA_CentralSearch.

Communication Search is already deployed and working in SharePoint DEV with its redesigned professional MADA interface.

Complete the integration of MADA_Common 2.0.0 and enable the previously deferred Subject, Sender and Recipient search capabilities.

Preserve the existing working application and professional UI.

This task authorizes source implementation, automated testing and documentation. Version increments, package generation and deployment require separate authorization.

## 2. Mandatory reference review

Read and follow:

- Root AGENTS.md.
- src/AGENTS.md.
- Current Communication Search architecture documentation.
- Implementation handover.
- MADA_COMMON_REFERENCE.md.
- DEV_DEPLOYMENT_CHECKLIST.md.
- Current CommunicationService and related search components.
- Existing search state and query-string implementation.
- Existing SiteAssets styling architecture.

Review the installed MADA_Common 2.0.0 package documentation and public TypeScript declarations.

Specifically review:

- README.md.
- MIGRATION_1X_TO_2.md.
- API_CATALOG.md.
- INTEGRATION_GUIDE.md.
- SHARED_LIBRARY_REFERENCE.md, where available.
- Public declarations under the installed package.

Additional authoritative references are available under:

`D:\Development\SPFx\MADA_Common\docs`

Use the actual installed package contracts as the implementation authority.

Do not guess API names, signatures, capability structures or diagnostic contracts.

Do not import internal implementation files directly from dist.

## 3. Package verification

Verify that the installed dependency is exactly:

`mada-common@2.0.0`

Verify:

- package.json dependency reference.
- package-lock.json dependency resolution.
- npm ls mada-common.
- Installed package manifest version.
- Runtime version helper.
- Public TypeScript declarations.
- Required propertyText exports and capabilities.

The expected package archive is:

`D:\Development\SPFx\Packages\mada-common-2.0.0.tgz`

Do not silently upgrade, downgrade or replace the installed package.

Do not modify node_modules manually.

Do not bypass endpoint security or dependency integrity controls.

If package installation is incomplete or invalid, report the blocker before implementing against an unverified API.

## 4. MADA_Common 2.0.0 migration review

Review the migration guide and identify all required consumer changes.

Specifically inspect:

- Exhaustive switches over MadaSearchFilter.
- Exhaustive switches over MadaSearchCapability.
- Existing search property definitions.
- Search response normalization.
- Search error handling.
- Partial-result handling.
- Existing diagnostic and correlation ID handling.

Apply mandatory compatibility changes before enabling new functionality.

Preserve all existing application behaviour except where the corrected diagnostic handling intentionally requires a change.

Document the migration findings.

## 5. Approved propertyText capability

The new shared filter operation is:

```typescript
{
    kind: 'propertyText';
    property: string;
    mode: 'terms' | 'phrase';
    value: string;
}
```

The managed property must:

- Be explicitly allowlisted.
- Have string type.
- Declare the explicit propertyText capability.

Existing filter capability does not automatically authorize propertyText.

Enable the new capability only for the required, validated managed properties.

Do not grant propertyText capability to all string properties automatically.

## 6. Existing configuration mappings

Reuse the existing Application_Config settings under application SEARCH:

| Configuration key | Current managed property alias |
|---|---|
| Search.ManagedProperties.EmailSubject | MadaEmailSubject |
| Search.ManagedProperties.FromAddress | MadaFromAddress |
| Search.ManagedProperties.ToAddress | MadaToAddress |

Resolve managed property names through the existing configuration service.

Do not hardcode these aliases into application runtime logic.

Do not introduce additional mandatory configuration keys unless a genuine requirement is identified and approved.

Do not modify SharePoint lists, libraries, managed properties or existing configuration records.

Preserve environment-independent configuration.

## 7. Approved native SharePoint validation evidence

The administrator completed the native DEV SharePoint property-matching POC.

Results:

- 22 reported test cases.
- 20 passed.
- Zero failed.
- Two inconclusive.
- All 20 live POST queries returned HTTP 200.
- No parse exceptions.
- No partial responses.
- All asserted document identities and counts matched.
- All returned documents belonged to the configured repository.

Validated scenarios included:

- Subject single-term matching.
- Subject phrase matching.
- Multiple subject terms.
- Sender display-name matching.
- Sender email-address matching.
- Individual recipient addresses.
- Multiple recipient restrictions.
- Arabic text.
- Supported punctuation.
- Property isolation.
- Complete equality.
- Negative matching.

The exploratory partial-token search returned zero results.

The separate-repository control was not executed.

The native POC establishes observed SharePoint query behaviour, not execution of the newly implemented MADA_Common service.

Do not claim that actual consumer integration or security acceptance is already complete.

## 8. Communication Search state

Extend the existing search criteria model to support:

- Email subject text.
- Subject matching mode.
- Sender text.
- Recipient text.

Use the existing state-management architecture.

Suggested default behaviour:

- Subject: terms mode, with optional exact phrase selection.
- Sender: terms mode.
- Recipient: terms mode.

Sender and recipient searches should support names and email addresses.

Use the shared literal validation and matching semantics.

Do not implement arbitrary substring matching.

Do not promise exact email-address identity matching because SharePoint uses indexed text tokenization.

Blank optional fields must not generate property restrictions.

## 9. Search service integration

Extend the existing CommunicationService to construct the new structured propertyText filters.

Use MADA_Common for all KQL construction.

Do not construct property-restricted KQL manually in CentralSearch.

Do not introduce duplicate literal validators or query-building services.

Combine populated advanced criteria with the existing search criteria using explicit AND semantics.

Support:

- Subject-only search.
- Sender-only search.
- Recipient-only search.
- Combined subject and sender search.
- Combined sender and recipient search.
- All three advanced fields.
- Main keyword plus advanced fields.
- Investor plus advanced fields.
- Date range plus advanced fields.
- Direction and communication type plus advanced fields.
- Native refiners plus advanced fields.

Preserve existing repository scoping and IsDocument restrictions.

Preserve server-side pagination, sorting and native refiners.

Reset pagination appropriately when search criteria change.

Do not perform client-side filtering of SharePoint search results.

## 10. Advanced Search UI

Preserve the current professional Communication Search design.

The owner has accepted the existing:

- MADA application header.
- Google-style search bar.
- Left-side filter and refiner panel.
- Search result cards.
- Pastel metadata labels.
- Highlighted excerpts.
- Sorting and pagination layout.

Do not redesign these areas.

Extend the existing Advanced Search section to include:

### Email subject

- Text input.
- All terms and exact phrase options.
- Default to all terms.

### Sender

- Text input.
- Placeholder indicating name or email address.
- Use the approved terms matching behaviour.

### Recipient

- Text input.
- Placeholder indicating name or email address.
- Use the approved terms matching behaviour.

Use concise, user-friendly labels.

Do not expose technical managed property names, KQL syntax or propertyText terminology to end users.

Keep the advanced section collapsed by default unless populated criteria or existing state require it to be expanded.

Reuse existing Search and Apply Filters interactions where appropriate.

Avoid introducing duplicate or conflicting submission controls.

Support keyboard navigation and Enter-key submission.

## 11. Active filters and clearing

Extend the existing active-filter summary to include:

- Subject.
- Sender.
- Recipient.

Each populated criterion must be independently removable.

Clear advanced filters must clear only advanced search criteria.

Clear all filters must also clear advanced criteria according to the existing application interaction model.

Preserve the main keyword when clearing filters unless the existing explicit full-search reset action is used.

Ensure visible filter state and executed search criteria remain synchronized.

## 12. Query-string integration

Review the existing query-string state architecture.

Extend it to support the new advanced criteria where appropriate.

Preserve existing URL compatibility and validation.

Do not put raw KQL or refinement tokens into URLs.

Sender and recipient criteria may contain personal information.

Review the privacy implications of storing these values in browser history, copied links and diagnostic logs.

Do not automatically persist sensitive sender or recipient values in URLs unless this is consistent with the approved application privacy policy.

If no such policy exists, retain these fields in application state and document the decision.

Preserve existing navigation and browser history behaviour.

Do not expand this task into implementing deferred page or native refiner persistence.

## 13. Corrected diagnostic handling

Review the MADA_Common 2.0.0 diagnostic contract.

The shared service now reads HasParseException and IsPartial from the observed SharePoint Properties.results collection while supporting approved legacy representations.

CentralSearch must correctly handle:

- Confirmed search parsing errors.
- Partial search responses.
- Unknown diagnostic values.
- Malformed or conflicting diagnostic responses.
- Existing transport errors.
- Correlation IDs.

A failed search must not be presented as zero matching communications.

For partial results, provide an appropriate non-blocking user notification where the shared API returns usable partial results.

Do not present partial results as a confirmed complete result set.

Preserve the existing retry behaviour and search criteria after failures.

Do not duplicate SharePoint response parsing in CentralSearch.

Use the public MADA_Common diagnostic and error contracts.

## 14. Application logging

Continue using the existing Application-Logs infrastructure and SEARCH application logging conventions.

Record relevant diagnostic failures using the existing logging mechanism.

Preserve configuration-controlled logging.

Include correlation IDs where available.

Do not log:

- Raw email content.
- Full sender or recipient addresses.
- Confidential search excerpts.
- Raw SharePoint search responses.
- Authentication information.
- Raw refinement tokens.

Do not introduce a separate logging list.

## 15. Styling requirements

Preserve the established CSS architecture.

Application-specific stylesheet:

`SiteAssets/MADA-Style/mada-search.css`

Its first CSS statement must remain:

```css
@import url("./mada-theme.css");
```

Do not modify:

- mada-theme.css.
- mada-pastel-extension.css.

Continue loading only mada-search.css through the existing guarded stylesheet loader.

Reuse existing MADA classes and theme variables.

Keep all new styling scoped to `.mada-app.mada-search`.

Do not introduce hardcoded independent color palettes.

Do not modify global SharePoint styles.

Only extend mada-search.css if genuinely required.

Maintain responsive behaviour across desktop, tablet and narrow SharePoint page sections.

## 16. Automated testing

Run the complete existing CentralSearch automated test suite.

Add appropriate regression and integration tests for:

### Package migration

- Installed 2.0.0 compatibility.
- Required public API usage.
- Existing search property definitions.
- Exhaustive-switch compatibility.

### Advanced search functionality

- Subject terms mode.
- Subject phrase mode.
- Sender matching.
- Recipient matching.
- Multiple populated advanced fields.
- Blank optional criteria.
- Invalid input rejection.
- Combined keyword and advanced criteria.
- Combined Investor, date and advanced criteria.
- Repository scope preservation.
- Pagination reset.
- Existing sorting and native refiners.

### UI behaviour

- Advanced Search expansion and collapse.
- Field input and submission.
- Active filter chips.
- Individual filter removal.
- Clear advanced filters.
- Clear all filters.
- Search loading and error states.
- Existing UI behaviour preservation.

### Diagnostic behaviour

- Confirmed parse exception.
- Partial results.
- Unknown diagnostics.
- Malformed diagnostic response errors.
- Existing transport errors.
- Correlation ID handling.
- Logging privacy.

Where practical, execute tests against the actual installed MADA_Common package using synthetic transport responses rather than only mocking its public methods.

Run TypeScript and ESLint verification.

Do not claim live SharePoint execution from synthetic automated tests.

## 17. Owner-run DEV acceptance

Update the existing DEV_DEPLOYMENT_CHECKLIST.md.

Include the following live test scenarios using the existing synthetic documents:

| Search criterion | Expected result |
|---|---|
| Subject: Horizon | Document A |
| Subject: Ocean | Document B |
| Subject: Horizon Review, phrase mode | Document A |
| Subject: MadaPocMarker7 | Documents A and B |
| Sender: Mira Example | Document A |
| Sender: mira@example.test | Document A |
| Recipient: alpha@example.test | Document A |
| Recipient: beta@example.test | Document A |
| Recipient: gamma@example.test | Document B |
| Subject: العربية | Document A |
| Subject: Hori | No result based on observed POC |
| Subject: Horizon and Sender: Noor | No results |
| Keyword: MadaPocMarker7 and Subject: Ocean | Document B |
| Subject: NeverPresentMarker | No results |

These are expected acceptance results, not completed tests.

Also include:

- Combined existing filters.
- Sorting and pagination.
- Active filter removal.
- Missing or null metadata.
- Partial-response presentation where reproducible.
- Logging verification.
- Security trimming with different users.
- Responsive layout.
- Existing search regression testing.

Do not require additional SharePoint managed properties for the approved initial DEV integration.

## 18. Documentation

Update all relevant existing documentation:

- Root AGENTS.md and src/AGENTS.md only where dependency-specific guidance requires updating.
- Architecture HTML document.
- MADA_COMMON_REFERENCE.md.
- Implementation handover.
- Activity tracker.
- Function and class references.
- DEV deployment checklist.
- Version history or pending change register.

Replace obsolete references to 1.6.0 as the current installed dependency, while preserving historical records.

Document the 2.0.0 migration separately from the original Communication Search implementation.

Document the new advanced search semantics and known limitations.

Preserve actual documentation paths and established formatting conventions.

## 19. Scope restrictions

Do not:

- Modify MADA_Common.
- Modify other consuming applications.
- Implement Global Search.
- Introduce new dependencies.
- Introduce another search architecture.
- Create additional SharePoint lists or libraries.
- Change SharePoint search schema.
- Implement exact numeric Investor ID filtering.
- Modify the accepted overall Communication Search UI.
- Increment application or solution versions.
- Generate a new SPFx package.
- Deploy to SharePoint.
- Push changes to GitHub without authorization.

If a genuine shared capability gap is identified, report it and stop only the affected implementation path.

Continue independent work where possible.

## 20. Completion report

Provide:

- Verified installed MADA_Common version.
- Migration compatibility findings.
- Required consumer changes.
- New propertyText capability definitions.
- Advanced Search implementation summary.
- Diagnostic handling changes.
- Query-string privacy decisions.
- Changed source and documentation files.
- CSS changes, if any.
- Complete automated test results.
- TypeScript and ESLint results.
- Required SiteAssets uploads, if any.
- Outstanding live acceptance requirements.
- Current application and solution versions.
- Recommended next local minor build version according to established rules.

Preserve the canonical SPFx package filename:

`mada-central-search.sppkg`

Complete implementation and verification now.

Do not stop after producing another design assessment.

Wait for separate owner authorization before version increment, package generation and deployment.
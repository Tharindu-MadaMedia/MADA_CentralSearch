# Complete CentralSearch V1 — Prepare for First DEV Build

Review root AGENTS.md, src/AGENTS.md, the primary architecture document, Phase 1 activity tracker, MADA_COMMON_REFERENCE.md and the previously authorized Phase 1 implementation instructions.

The initial Communication Search implementation is acknowledged.

Proceed with completing the independent Phase 1 functionality and preparing the solution for its first controlled DEV build.

## 1. Scope clarification

The first DEV version does not need to wait for the pending MADA_Common property-matching enhancement.

The following filters may remain temporarily unavailable:

- Email subject-specific text matching.
- Sender-specific text matching.
- Recipient-specific text matching.

These capabilities are being addressed separately in MADA_Common.

Do not implement local workarounds or misleading equality substitutions.

Full-text keyword search must remain available.

Do not treat the pending property-matching enhancement as a blocker for completing other functionality.

## 2. Complete existing implementation

Review and complete the current implementation, including:

- Application configuration loading and validation.
- Authenticated SPFx search transport.
- Repository scope enforcement.
- Document-only search restriction.
- Keyword and phrase search.
- Investor selection and display-name filtering.
- Communication direction and type filtering.
- UAE date-range conversion.
- EmailDate sorting.
- Native pagination.
- Native refiners.
- Search result presentation.
- Highlighted summary rendering.
- Original communication navigation.
- Null and missing metadata handling.
- Arabic and Unicode presentation.
- Loading, disabled, empty and error states.
- Retry behaviour.
- Stale-response suppression.
- Component disposal.
- Responsive layout.
- Shared Search stylesheet integration.

Review the actual implementation against the previously approved requirements.

Do not assume a capability is complete merely because its initial source code exists.

## 3. Complete logging and error handling

Complete the approved Application-Logs integration using application identifier SEARCH.

Respect Search.LogEnabled.

Ensure configuration, transport, normalization and unexpected application errors are handled appropriately.

Preserve safe SharePoint correlation and HTTP diagnostics.

Do not log confidential email metadata, raw search terms or raw search responses.

Logging failures must not prevent otherwise valid search operations.

Distinguish failed searches from successful searches returning zero results.

## 4. Query-string state

Review the approved query-string requirements.

Implement the agreed search query-string contract if it can be completed within the existing architecture.

Do not persist sensitive search results or confidential metadata in browser storage.

If query-string state requires additional design approval, document the limitation and defer that affected functionality without blocking the first DEV build.

## 5. Automated testing

The current two focused tests are insufficient.

Complete meaningful automated coverage against the approved Phase 1 test matrix.

Prioritize:

- Configuration validation.
- Disabled application behaviour.
- Repository scoping.
- Actual shared service request construction.
- Keyword and phrase modes.
- Investor filtering.
- Date boundaries.
- Structured metadata filters.
- Sorting and pagination.
- Native refiners.
- Missing and null metadata.
- Safe rendering.
- Unsafe navigation targets.
- Arabic and Unicode.
- Transport failures.
- Correlation propagation.
- Logging failure isolation.
- Stale-response suppression.
- Component disposal.
- UI state transitions.

Use synthetic fixtures.

Do not claim live SharePoint validation from mocked tests.

Run the complete applicable test suite.

## 6. Code quality

Review the initial CommunicationService.ts and CommunicationSearch.tsx implementation.

Check whether responsibilities are appropriately separated according to AGENTS.md.

Avoid unnecessarily large service classes or React components.

Reuse installed MADA_Common public APIs.

Do not duplicate generic search, configuration or response-normalization logic.

Resolve the six reported ESLint warnings where practical.

Document any remaining justified warnings.

Run TypeScript and ESLint verification again after completing the implementation.

## 7. UI and CSS

Complete the professional Communication Search interface using the approved MADA Media styling architecture.

The application must load only:

`/SiteAssets/MADA-Style/mada-search.css`

The Search stylesheet must import the existing common theme:

```css
@import url("./mada-theme.css");
```

Do not modify mada-theme.css or other common theme files.

Reuse verified shared classes and variables.

Ensure unavailable filters are either omitted or clearly identified as unavailable.

Do not expose nonfunctional controls as completed features.

## 8. Documentation

Complete all mandatory documentation required by AGENTS.md.

Update:

- Primary HTML architecture reference.
- Phase 1 activity tracker.
- Architecture document version and change history.
- MADA_COMMON_REFERENCE.md.
- Class and function HTML references.
- Function index.
- Source JSDoc.
- Implementation handover.
- SiteAssets deployment checklist.
- DEV deployment instructions.
- Owner-run acceptance checklist.

Use actual Dubai timestamps.

Keep implementation, offline verification and live acceptance statuses separate.

## 9. First DEV build readiness criteria

The first DEV build may be considered ready when:

- Independent Communication Search functionality is implemented.
- Appropriate automated tests pass.
- TypeScript verification passes.
- ESLint has no errors and remaining warnings are resolved or justified.
- Logging and error handling are complete.
- Required documentation is complete.
- No known unresolved defect prevents basic Communication Search operation.
- Pending property-matching functionality is clearly isolated.
- Existing solution and component identities are preserved.
- The canonical SPFx package filename remains unchanged.

Live SharePoint and SPFx integration validation will occur after the first DEV package is deployed.

Do not require successful live application validation before preparing the package needed for that validation.

## 10. Completion report

Provide:

- Completed functionality.
- Remaining deferred functionality.
- Automated test count and results.
- TypeScript and ESLint results.
- Known defects and limitations.
- Documentation completion status.
- Required SiteAssets files.
- Owner-run DEV acceptance checklist.
- Current application and solution versions.
- Canonical SPFx package filename.
- Recommended next version under the existing versioning rules.
- Explicit first DEV build readiness assessment.

Do not increment versions, generate a package or deploy during this activity.

Do not implement Global Search.

Do not modify MADA_Common or other solutions.

Complete the authorized independent work now and return only when the first DEV build readiness assessment is available or a genuine unresolved blocker requires owner approval.
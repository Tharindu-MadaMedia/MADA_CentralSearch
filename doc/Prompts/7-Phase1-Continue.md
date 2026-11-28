# Continue Phase 1 — Isolate Shared Property-Matching Dependency

The identified structured property-matching capability gap in mada-common 1.6.0 is acknowledged.

A separate MADA_Common enhancement assessment is being initiated.

This dependency does not block the entire Communication Search implementation.

## 1. Complete missing development documentation

The previous development-governance prompt explicitly authorized creating missing documentation.

The absence of the primary architecture HTML, activity tracker, MADA_COMMON_REFERENCE.md or other required documentation is not a blocker.

Review the previously supplied development standards and create the missing documentation using verified repository information.

Do not invent historical evidence, APIs or implementation status.

Create the architecture, activity tracker and reference documentation for the actual approved CentralSearch design.

Verify that root AGENTS.md and src/AGENTS.md contain the approved permanent instructions.

## 2. Continue all independent Phase 1 implementation

Proceed with the previously authorized Phase 1 implementation using installed mada-common 1.6.0.

Complete:

- Application_Config integration.
- Diagnostic logging integration.
- Authenticated SPFx search transport.
- Communication Search application contracts.
- Repository scoping.
- Document-only search restriction.
- Search orchestration.
- Free-text keyword search.
- Terms and phrase search.
- Investor reference-data retrieval.
- Investor selection.
- Investor display-name equality filtering, subject to documented limitations.
- Communication direction filtering.
- Communication type filtering.
- Date-range filtering.
- EmailDate sorting.
- Pagination.
- Supported native refiners.
- Search result mapping.
- Highlighted summary rendering.
- Original document navigation.
- Null metadata handling.
- Arabic and Unicode support.
- Loading, error and empty-result states.
- Stale-response suppression.
- Complete Communication Search UI.
- Shared Search stylesheet integration.
- Automated tests.
- Mandatory architecture and function documentation.

Follow the original Phase 1 implementation prompt and established AGENTS.md instructions.

## 3. Isolate the pending property-matching functionality

The following filters remain dependent on the shared property-matching enhancement:

- Email subject text matching.
- Sender text matching.
- Recipient text matching.

Design the application contracts and UI structure so these capabilities can be integrated later without restructuring the entire application.

Do not implement local KQL construction.

Do not substitute whole-property equality for the required text matching.

Do not implement client-side filtering of paginated search results.

Do not expose nonfunctional filter controls as working features.

Temporarily omit or clearly disable the affected controls until the approved common capability is available.

Document the dependency in the implementation activity tracker.

## 4. Search stylesheet

Retain the approved mada-search.css architecture.

The stylesheet must import mada-theme.css internally.

The Communication Search web part loads only mada-search.css from the current site's SiteAssets/MADA-Style folder.

Do not modify the common theme.

## 5. Execution policy

Stop only an affected implementation path when a genuine unresolved dependency requires owner approval.

Continue all independent work within the approved architecture.

Missing documentation that was explicitly authorized for creation must be created, not treated as an implementation blocker.

Do not repeatedly return readiness reports without implementing authorized independent functionality.

## 6. Verification and completion

Complete the available implementation and automated verification.

Report:

- Implemented functionality.
- Automated test results.
- TypeScript and lint results.
- Documentation updates.
- Outstanding property-matching dependency.
- Other genuine shared capability gaps.
- Remaining live SharePoint validation.
- Readiness for the local minor build.

Do not claim complete Phase 1 delivery while required filters remain outstanding.

Do not increment versions, create release packages or deploy until separately authorized.

Do not implement Global Search or modify other solutions.

Proceed with the independent Phase 1 implementation now.
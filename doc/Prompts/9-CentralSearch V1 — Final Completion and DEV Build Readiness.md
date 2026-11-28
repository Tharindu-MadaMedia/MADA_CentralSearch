# CentralSearch V1 — Final Completion and DEV Build Readiness

Review the current implementation, root AGENTS.md, src/AGENTS.md, architecture documentation, Phase 1 activity tracker, implementation handover and DEV deployment checklist.

The current implementation and verification results are acknowledged:

- 19 synthetic tests passed.
- TypeScript --noEmit passed.
- ESLint passed with zero errors and zero warnings.
- Installed mada-common version: 1.6.0.
- Current application version: 0.0.1.
- Current solution version: 1.0.0.0.
- Canonical package filename: mada-central-search.sppkg.

The objective of this activity is to close the remaining independent V1 implementation requirements and prepare for the first controlled DEV build.

Do not perform another assessment-only activity.

## 1. Approved V1 scope limitations

The following functionality is explicitly deferred and must not block the first DEV build:

- Subject-specific text matching.
- Sender-specific text matching.
- Recipient-specific text matching.
- Query-string persistence of page number.
- Query-string persistence of selected refinement tokens.
- Exact numeric Investor ID search filtering.
- Global Search.
- Multi-repository search.
- Cross-site search.

The property-matching enhancement is being handled separately in MADA_Common.

Preserve the existing supported functionality and clearly document the deferred capabilities.

Do not introduce local KQL workarounds.

## 2. Investor lookup optimization

The current implementation retrieves every page of the Investors master list.

Review the established Investor retrieval and selection implementations in:

- D:\Development\SPFx\MADA_LetterManagement
- D:\Development\SPFx\MADA_WorkDashboard
- Installed mada-common public APIs.

Determine whether an existing approved reusable approach is available.

Prefer a bounded, server-side searchable Investor lookup rather than loading the complete master list during initialization.

Requirements:

- Include both New and Registered investors.
- Preserve actual Investor master-list identity.
- Use bounded result sizes.
- Use appropriate debouncing or explicit search.
- Prevent stale lookup responses.
- Handle empty results and access failures.
- Preserve the selected Investor independently of the current suggestion results.
- Do not silently truncate results and present them as the complete master list.
- Do not introduce new dependencies.
- Do not introduce SharePoint schema changes.
- Do not duplicate an existing shared capability.

Validate actual supported SharePoint query semantics.

If an approved common capability is missing, report the precise gap and continue all other independent activities.

## 3. Source library navigation

Add a clearly visible, professional link allowing authorized users to open the original Investor Communications document library.

Resolve the library URL using the configured library GUID and authenticated SharePoint context.

Do not hardcode the DEV or PROD library URL.

Validate the navigation target.

Follow existing MADA SharePoint navigation conventions.

This is a navigation feature only.

Do not implement document upload, metadata editing or library administration.

SharePoint permissions remain authoritative.

## 4. Complete critical automated tests

Review the existing 19 tests against the approved Phase 1 test matrix.

Complete the remaining critical automated coverage for the functionality included in V1.

Prioritize:

- Missing, duplicate and invalid configuration.
- Disabled application behaviour.
- Configured repository scope preservation.
- Document-only search restriction.
- Investor lookup and filtering.
- UAE date boundaries.
- Sorting and pagination.
- Supported and unsupported refinement tokens.
- Null and missing metadata.
- Safe highlighted summary rendering.
- Unsafe document and library navigation targets.
- Search transport errors.
- Correlation information.
- Logging failure isolation.
- Overlapping search requests.
- Stale Investor lookup responses.
- Component disposal.
- Loading, empty and error states.

Do not create superficial tests merely to increase the test count.

Use synthetic data.

Document any tests that genuinely require live SharePoint or browser acceptance.

Run the complete applicable automated test suite, TypeScript and ESLint verification.

## 5. Complete mandatory documentation

Complete the documentation required by root and src AGENTS.md.

Include:

- Primary HTML architecture.
- Architecture version and change history.
- Phase 1 activity tracker.
- MADA_COMMON_REFERENCE.md.
- Class and function HTML references.
- Function index.
- Source JSDoc.
- Implementation handover.
- DEV deployment checklist.
- SiteAssets deployment checklist.
- Known limitations.
- Release package naming.
- Solution version history.

Create missing documentation where previously authorized.

Do not treat the absence of an authorized documentation file as a blocker.

Maintain reciprocal documentation links.

Record actual Dubai timestamps.

Distinguish implemented, offline verified, live verified, owner accepted and deployed status.

## 6. Establish permanent versioning and build instructions

The absence of CentralSearch versioning rules must now be resolved.

Inspect the actual approved versioning instructions, reusable prompts, build scripts, package validators and production archive mechanisms in:

- D:\Development\SPFx\MADA_LetterManagement
- D:\Development\SPFx\MADA_WorkDashboard

Adapt the established conventions to CentralSearch.

Preserve the independent DEV and PROD version management approach.

Create the relevant reusable version preparation and build prompts.

Update AGENTS.md so that future owner requests such as:

- Build local minor version.
- Prepare production version.
- Build production package.

Can be executed using the established instructions without requiring the owner to explain the versioning procedure again.

Preserve the canonical package filename:

`mada-central-search.sppkg`

Never append version numbers, DEV, PROD, dates or other suffixes.

Use versioned archive directories where required by the established production release process.

Preserve all existing solution, feature and component GUIDs.

Establish the authoritative version history and version tracking mechanism.

Recommend the next local minor version based on the verified reference rules.

Do not guess or invent a versioning scheme.

If the reference solutions have conflicting rules, report the exact conflict and request a decision only for that affected activity.

## 7. SiteAssets requirements

Confirm the local reference files exist:

- SiteAssets/MADA-Style/mada-search.css
- SiteAssets/MADA-Style/mada-theme.css
- SiteAssets/MADA-Style/mada-pastel-extension.css

The Search stylesheet must import the common theme:

```css
@import url("./mada-theme.css");
```

The web part must load only mada-search.css.

Do not modify the common theme files.

Document the exact files the owner must upload to SharePoint.

## 8. First DEV build readiness boundary

The first DEV build is intended to enable actual SharePoint and SPFx integration testing.

Do not require live SharePoint application verification before creating the package required for that verification.

The following are acceptable outstanding DEV integration gates:

- Investor display-name equality behaviour.
- Actual custom refiner behaviour.
- Actual EmailDate filtering and sorting.
- SharePoint security trimming.
- Actual Application-Logs persistence.
- Browser handling of original MSG files.
- Visual acceptance.

These remain mandatory validation activities before applicable production approval.

## 9. Completion report

Provide one consolidated completion report containing:

- Completed V1 functionality.
- Investor lookup implementation and performance approach.
- Source-library navigation.
- Automated test count and results.
- TypeScript and ESLint results.
- Documentation completion.
- Established version management rules.
- Reusable build prompt locations.
- Current application and solution versions.
- Recommended next local minor version.
- Canonical package filename.
- Required SiteAssets files.
- Explicitly deferred features.
- Remaining live validation gates.
- Final first DEV build readiness decision.

Complete the authorized independent work before returning.

Do not increment application or solution versions.

Do not generate a package or deploy during this activity.

Do not modify MADA_Common or other solutions.

Wait for separate local build authorization.
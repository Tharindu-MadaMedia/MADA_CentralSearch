# MADA_CentralSearch — Controlled DEV Archive Exception and Combined GR-23 / GR-24 Build

## 1. Objective and authorization

The final source validation for the following requirements has passed:

- 024 / GR-23 — Dynamic Document Content Snippets and Hit Highlighting.
- 025 / GR-24 — Native Document Hover Preview.

The combined DEV build is currently blocked by two previously identified historical stylesheet archive SHA-256 discrepancies.

The previous Phase 03 DEV exception expired when production version 1.3.0.0 was prepared.

The application owner now authorizes a new narrowly scoped, temporary DEV-only archive integrity exception, subject to the conditions below.

This task authorizes:

- Historical archive discrepancy verification.
- Registration of the new controlled DEV exception.
- Mandatory release validation.
- Local minor version increment.
- Combined versioned DEV packaging.
- Current package and archive integrity verification.
- Build documentation and backlog updates.

Production packaging and deployment are not authorized.

Read all applicable AGENTS.md files before proceeding.

## 2. Current validated baseline

The latest source validation report confirms:

- GR-23 source implementation completed.
- GR-24 source implementation completed.
- MADA_Common 2.6.0 installed as a single version.
- Package manifest and lockfile agree.
- Common package archive matches the lockfile SHA-512 integrity value.
- Full Node regression suite passed 162 tests.
- TypeScript compilation passed.
- ESLint passed.
- Production webpack compilation passed.
- `npx heft test --production` completed successfully.
- Heft Jest discovered zero tests.
- Individual and bulk authenticated File expansion proof-of-concept tests passed for all five DEV documents.
- No versioned package has yet been generated.

Review the latest actual source, validation records and dependency state.

Do not assume the source has remained unchanged since the validation report.

## 3. Mandatory reference documents

Review:

- All applicable AGENTS.md files.
- Existing local minor build instructions.
- `doc/Prompts/Build-Local-Minor.md`
- `doc/Prompts/Prepare-Production.md`
- `doc/GlobalSearch/SearchResult-Preview/06-Implementation-Progress.md`
- `doc/GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md`
- `doc/GlobalSearch/SearchResult-Preview/04-Backlog-and-Acceptance.md`
- The authoritative Phase 03 backlog.
- Existing historical archive integrity investigation documentation.
- Previous DEV integrity exception records.
- Production 1.3.0.0 release records.
- Current build and release history.

Use actual repository documentation and release records as the authoritative source.

## 4. Historical archive discrepancy verification

Before applying the new exception, identify the exact two historical stylesheet archive discrepancies.

For each affected file, record:

- Historical production version.
- Exact archive path.
- Exact filename.
- Recorded expected SHA-256.
- Currently observed SHA-256.
- File size.
- Previously documented discrepancy.
- Whether the currently observed checksum matches the previously documented observed checksum.
- Whether any additional discrepancy has appeared.

Confirm that these are the same two previously identified historical stylesheet discrepancies.

Do not assume that every stylesheet mismatch is covered by this authorization.

If either observed checksum has changed since the previously documented investigation, or if additional discrepancies are discovered, stop and report the new integrity issue.

## 5. Historical recovery assessment

Review the existing archive recovery procedure and previous investigation.

Determine whether the exact original stylesheet bytes can be recovered safely from an authoritative source.

Where the existing procedure permits, verify candidate original files in temporary storage against the recorded expected SHA-256 values.

Do not modify historical archives during this task.

Do not reconstruct historical files based solely on assumptions about line endings.

Do not rewrite expected checksums to match altered files.

Do not claim that line-ending conversion is the confirmed root cause unless supported by actual evidence.

If exact original bytes are available, document the recovery option for separately authorized historical archive restoration.

Do not delay this DEV build solely because historical restoration requires separate approval, provided the new exception conditions are satisfied.

## 6. New temporary DEV-only exception

Register a new explicit DEV-only archive integrity exception for the combined GR-23 and GR-24 validation build.

The exception must identify:

- Exact affected historical archive paths.
- Exact expected SHA-256 values.
- Exact observed SHA-256 values.
- Previous investigation reference.
- Reason for the exception.
- Application owner authorization.
- Applicable DEV build version.
- Applicable requirements: GR-23 and GR-24.
- Authorization date.
- Expiry conditions.
- Outstanding historical recovery action.

The exception is limited to the two previously documented and unchanged historical stylesheet discrepancies.

It does not authorize:

- Ignoring new integrity discrepancies.
- Ignoring changed observed checksums.
- Ignoring missing historical files.
- Ignoring current package integrity failures.
- Ignoring dependency integrity failures.
- Ignoring current stylesheet integrity failures.
- Modifying historical archives.
- Rewriting historical checksums.
- Production packaging.
- Production deployment.

Do not silently reactivate or extend the expired previous exception.

Create a new traceable exception record.

## 7. Exception expiry

The new exception applies only to the combined DEV validation build for GR-23 and GR-24.

It expires at the earliest of:

- Completion of this authorized DEV build.
- Resolution of the historical archive discrepancies.
- Discovery of a new or changed integrity discrepancy.
- Preparation of the next production release.
- Explicit withdrawal by the application owner.

Any subsequent DEV build requiring the same exception must obtain separate authorization unless a broader exception is explicitly approved.

Do not automatically carry this exception into future releases.

Production readiness remains blocked by the unresolved historical archive issue unless resolved under the established archive procedure or separately authorized under production governance.

## 8. Preserve all current integrity checks

All mandatory integrity checks remain applicable to the current build.

Verify:

- Current source files.
- Current package manifest.
- Current package-lock.json.
- Installed dependencies.
- MADA_Common 2.6.0 package archive.
- Current stylesheet files.
- Current build outputs.
- Generated SPPKG package.
- Newly created DEV archive.
- Newly recorded checksums.
- Package metadata and solution identity.

The historical exception must not suppress validation of the current build.

Do not introduce a general skip-integrity option.

## 9. Confirm final source validation

Re-run all mandatory validation checks required by the established release procedure.

The previous passing baseline is 162 Node tests.

Execute:

- Complete Node regression suite.
- TypeScript compilation.
- Full applicable ESLint validation.
- Production webpack compilation.
- Dependency consistency validation.
- Existing security validation.
- Existing package preparation checks.

Run:

```text
npx heft test --production
```

Record actual results.

If the Jest phase discovers zero tests, explicitly report zero discovered tests.

Do not claim browser interaction coverage from the empty Jest phase.

If any mandatory source validation fails, stop before packaging.

## 10. Confirm implementation scope

The combined DEV package must include:

### GR-23

- Repository-level content snippet configuration.
- Mixed-repository summary retrieval.
- Safe highlighting.
- Per-card character and line limits.
- Ineligible raw and parsed summary removal.
- Count and refiner request optimization.
- Legacy Communication compatibility.

### GR-24

- Repository-level native document preview configuration.
- Authenticated current-web and library verification.
- Authenticated list-item File expansion.
- Office GUID-to-path verification.
- MADA_Common 2.6.0 preview resolver integration.
- Native DOCX WOPI preview.
- Native PPTX WOPI preview.
- Direct PDF preview.
- On-demand hover panel.
- Single-viewer lifecycle.
- Stale-response protection.
- Existing Open Document fallback.

Preserve the accepted initial implementation boundaries:

- No trusted identity caching.
- Current-web-only repository support.
- Cross-web discovery fails closed.
- No additional Graph permissions.
- No viewer requests before activation.
- No document-specific verification before activation.

Do not introduce unrelated enhancements during packaging.

## 11. Accepted manual proof-of-concept evidence

The owner has successfully verified:

- Search content snippet retrieval.
- Search keyword highlighting.
- Authenticated source-web identity.
- Authenticated repository identity.
- Library root verification.
- Individual file GUID-to-path verification.
- Individual list-item File expansion.
- Bulk File expansion for all five documents.
- Repository membership for all five documents.
- Word WOPI embedding.
- PowerPoint WOPI embedding.
- Direct PDF embedding.

The authenticated REST responses were Atom XML.

Actual deployed SPFx JSON handling remains outstanding.

Do not claim live SPFx acceptance based on the manual proof of concept.

## 12. Determine the next DEV version

Inspect the actual current solution version, latest production version, latest DEV version and existing archived build versions.

Follow the established local minor versioning procedure.

Determine the next available DEV version dynamically.

Do not assume or hardcode a version based on earlier conversation history.

Preserve:

- Existing solution identity.
- Existing product ID.
- Existing component IDs.
- Existing feature IDs.
- Existing stable package filename.

Increment only the version fields required by the established build procedure.

Do not perform a production version increment.

Do not overwrite an existing archived build.

## 13. Generate the combined DEV package

After all mandatory checks and exception conditions pass, generate the combined DEV package using the established SPFx local minor build procedure.

The package filename must remain:

```text
mada-central-search.sppkg
```

Do not append the version number to the package filename.

Use the versioned archive directory to distinguish releases.

Expected archive convention:

```text
artifacts/local-builds/<actual-dev-version>/mada-central-search.sppkg
```

Verify the actual established archive convention before writing.

Preserve all previous DEV and production archives.

Do not modify historical package contents.

## 14. Verify the generated package

After packaging, verify:

- Actual solution version.
- Package filename.
- Package metadata.
- Product ID.
- Component IDs.
- Package size.
- Package SHA-256.
- Current stylesheet checksums.
- Current dependency integrity.
- MADA_Common 2.6.0 integration.
- Package archive integrity.
- Archive manifest consistency.
- Historical archive preservation.

Record the new package and archive checksums.

Confirm that no new integrity discrepancies have been introduced.

The two explicitly authorized historical stylesheet discrepancies must remain separately visible in the build report.

Do not report the entire historical archive audit as clean.

## 15. Configuration handover

Review:

`doc/GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md`

Ensure that the ready-to-use TESTDOCS configuration is aligned with the generated DEV build.

Include examples for:

- Both features enabled.
- Content snippets only.
- Hover preview only.
- Both features disabled.
- Legacy configuration.
- Investor-Documents enablement guidance.

Preserve all existing repository configuration properties.

Do not modify live Application_Config.

Do not invent production repository GUIDs.

## 16. Outstanding live DEV acceptance

The generated DEV package is intended for the following live acceptance activities:

- Actual Search POST snippet-length parameter behaviour.
- Actual authenticated SPFx JSON metadata responses.
- Content snippets in selected document repositories.
- Content snippets in mixed All results.
- Keyword highlighting.
- DOCX hover preview.
- PPTX hover preview.
- Direct PDF hover preview.
- Hover activation delay.
- Pointer movement into the preview.
- Viewer scrolling and interaction.
- Responsive positioning.
- Switching between previews.
- Keyboard and touchscreen interaction.
- Restricted-user access.
- Browser authentication and iframe policies.
- Actual preview latency.
- Network requests before and after activation.
- Count and refiner request property selection.
- Disabled repository behaviour.
- Moved or renamed document behaviour.
- Unsupported cross-web fallback.
- Existing Communication Search regression.
- Existing Global Search regression.

These tests require the deployed DEV application.

Do not block DEV packaging solely because these live acceptance tests remain outstanding.

Do not mark them as passed.

## 17. Documentation and backlog updates

Update:

- Authoritative Phase 03 backlog.
- GR-23 and GR-24 progress records.
- Configuration and DEV acceptance handover.
- Existing build history.
- Changelog.
- Current release manifest.
- Historical archive integrity investigation.
- New temporary DEV exception record.
- Applicable AGENTS.md guidance.
- User and administration guide version references where required.

Preserve permanent requirement identifiers:

- 024 / GR-23.
- 025 / GR-24.

Record the actual generated DEV build version against both requirements.

Use the appropriate DEV built status only after successful package generation and verification.

Do not mark either requirement as:

- DEV deployed.
- DEV accepted.
- Production ready.
- Production deployed.
- Closed.

Deployment and acceptance must be recorded separately after actual owner confirmation.

## 18. Restrictions

Do not:

- Modify MADA_Common.
- Modify other consuming applications.
- Introduce unrelated application changes.
- Modify live SharePoint configuration.
- Modify SharePoint search schema.
- Modify historical archives.
- Rewrite historical expected checksums.
- Ignore new integrity discrepancies.
- Introduce a permanent integrity bypass.
- Change the stable package filename.
- Change solution or component identities.
- Overwrite historical packages.
- Generate a production package.
- Deploy.
- Commit or push.

If a genuine source defect or mandatory validation failure is discovered, stop and report it.

## 19. Final consolidated build report

Provide one final report containing:

1. Previous solution version.
2. Latest production version.
3. Actual new DEV build version.
4. Installed MADA_Common version.
5. GR-23 implementation status.
6. GR-24 implementation status.
7. Full Node regression test count.
8. TypeScript results.
9. ESLint results.
10. Production webpack results.
11. Heft Jest discovery results.
12. Dependency integrity results.
13. Exact historical archive discrepancies.
14. Expected and observed SHA-256 values.
15. Confirmation that the discrepancies match previously documented evidence.
16. New DEV exception reference.
17. Exception scope and expiry.
18. Historical archive preservation results.
19. Generated SPPKG path.
20. Versioned archive path.
21. Package size.
22. Package SHA-256.
23. Current stylesheet integrity results.
24. Current package and archive integrity results.
25. Documentation and backlog updates.
26. Ready-to-use DEV configuration reference.
27. Outstanding live DEV acceptance.
28. Historical recovery action remaining.
29. Explicit readiness for owner-led DEV deployment.

Complete the authorized DEV build in this iteration if all mandatory checks and exception conditions pass.

Stop after successful package generation, verification and documentation.

Do not deploy the package.
# MADA Central Search — First Production Build Authorization

Proceed with the first Production build of MADA Central Search, following the requirements below.

Read and comply with the root AGENTS.md, applicable nested AGENTS.md files, existing build instructions, release documentation and versioning strategy.

## 1. Production release authorization

The application owner confirms that this is the first-ever Production deployment of MADA Central Search.

The following release baseline is approved:

- Current DEV version: 1.0.0.5.
- Previous Production version: None.
- New Production version: 1.1.0.0.
- Release scope: Global Search Phase 2A, including the existing standalone Communication Search.
- Canonical package filename: mada-central-search.sppkg.
- Solution Product ID: 463DE0DA-72EB-497A-B535-A9D41F8C3C0A.
- MADA_Common dependency: mada-common@2.0.0.

DEV and PROD use separate site collection App Catalogs.

DEV:
- Site: https://mmediadxb.sharepoint.com/sites/ComOpsDev
- App Catalog: /sites/ComOpsDev/AppCatalog

PROD:
- Site: https://mmediadxb.sharepoint.com/sites/ComOps
- App Catalog: /sites/ComOps/AppCatalog

The Production version is approved as 1.1.0.0.

## 2. Approved source baseline

Use the current reviewed source as the Production release candidate.

Include the previously approved changes:

- Configuration-driven Global Search Phase 2A.
- Existing standalone Communication Search.
- Investor dropdown functionality.
- Home navigation functionality.
- Category button alignment.
- Existing application logging and configuration integration.
- Existing search validation and security controls.
- Associated automated tests.

Include the approved application-specific stylesheet:

`SiteAssets/MADA-Style/mada-search.css`

This stylesheet is a separate Production deployment asset and is not embedded in the SPFx package.

Do not modify the shared mada-theme.css.

Before building, establish a reproducible source snapshot and record:

- Current Git HEAD commit.
- Git working-tree status.
- Included uncommitted source changes.
- Source file hashes or an equivalent reproducible source snapshot.
- Dependency lockfile hash.
- Search stylesheet hash.

Do not automatically commit, push, discard or revert any changes.

Stop if unexpected or unauthorized functional changes are identified.

## 3. Existing package checksum discrepancy

The previous investigation identified two different packages carrying version 1.0.0.5.

Archived package SHA-256:

077ba4e6fa48b0e469adda04f0d0f6d1761117acde6d6e32c5a226d9b448c7e0

Current working package SHA-256:

6694c237faa64bb3d4b56efb325def8befb281fbce4dc2cce0bd54ffda733ba4

The investigation established that:

- Both packages retain the same solution, feature and web part identities.
- Both packages retain version 1.0.0.5.
- Communication Search JavaScript is byte-identical.
- The Global Search bundle changed consistently with the requested Investor dropdown UI modification.
- The Global Search manifest reference changed accordingly.
- Exact historical regeneration provenance remains unknown.

The application owner approves preserving and documenting this discrepancy and establishing a fresh Production build baseline.

Before generating the new package:

- Preserve both existing packages.
- Preserve their original checksums.
- Archive the current working 1.0.0.5 package separately if necessary.
- Do not overwrite the existing historical archive.
- Do not invent or retrospectively alter historical build provenance.

The historical checksum discrepancy must not repeatedly block this newly authorized build once both packages and their evidence have been preserved.

## 4. Dependency installation exception

The application owner confirms that the historical node_modules installation issue affected multiple new MADA SPFx solutions.

The existing local dependency installation has successfully supported application development, testing, packaging and deployment.

For this release, retain the existing node_modules installation as an application-owner-accepted build-environment exception.

Requirements:

- Do not perform npm install or npm ci.
- Do not delete or replace node_modules.
- Do not upgrade dependencies.
- Do not change dependency definitions in package.json or package-lock.json.
- Continue using mada-common@2.0.0.
- Verify installed dependency versions against the lockfile where practical.
- Verify the approved MADA_Common archive integrity.
- Record the actual Node.js, npm, SPFx, TypeScript and build-tool versions.
- Execute all required automated tests and package validation.

Do not bypass endpoint protection.

Stop if an active endpoint security warning, dependency integrity failure or unexplained dependency mismatch is detected.

Document this exception accurately. Do not describe it as formal IT approval or independent verification of the complete dependency tree.

If formal IT approval is mandatory under organizational security policy, retain that requirement and do not override it.

## 5. Production versioning

Update the relevant release version metadata to 1.1.0.0 according to the existing documented versioning strategy.

Review and synchronize all applicable version references, including:

- config/package-solution.json.
- config/release-version.json.
- Feature version metadata.
- Package version metadata.
- Application version reporting.
- Version history.
- CHANGELOG.md.
- Release documentation.
- Other version-related files identified by the existing build instructions.

Do not introduce unnecessary version changes to unrelated files.

The package filename MUST remain:

mada-central-search.sppkg

Do not append version numbers, environment names, timestamps or release labels to the package filename.

Version-specific archive directory names are permitted and required for historical traceability.

Preserve all existing solution, feature and web part IDs.

## 6. Production configuration readiness

The administrator has confirmed:

- Production Application_Config entries have been created.
- Production repository JSON configuration has been validated.
- Production repository GUIDs and internal paths are confirmed.
- Production managed property mappings are configured.
- Expected Letter Management managed property aliases are visible in REST search responses.
- SharePoint indexing remains in progress.
- Populated managed property validation remains pending.
- Search.Global.Enabled is False.

Confirmed Production repository GUIDs:

- Investor-Communications: e44bb26f-2804-4322-8bbe-6738cba606a0
- Letr-Requests: 1d77d041-7588-4d33-968b-39efb7f24a42
- Letr-Response: 048f72b4-287d-4b91-a1d5-e837709260d9
- Letr-Documents: 93fef2ee-e517-4940-8cbf-f49269aab305

These GUIDs are provided for deployment documentation and configuration verification only.

Do not hardcode them into application source code.

Only COMMUNICATION and LETTER are registered Global Search repositories for Phase 2A.

Do not enable Response or Supporting Document searching.

Production indexing and populated managed property validation are prerequisites for Global Search enablement, not package generation.

## 7. Strict release scope

Do not introduce any new functionality.

Specifically, do not implement:

- Browser cache management.
- Cache-busting services.
- Shared CSS versioning.
- New MADA_Common services.
- MADA_Common upgrades.
- Dependency upgrades.
- New configuration keys.
- New repository types.
- Phase 2B or Phase 2C functionality.
- Unrelated refactoring.

The objective is to package the existing approved implementation for Production.

## 8. Build and automated validation

Execute the documented Production build procedure using the existing supported build toolchain.

Run all applicable validation, including:

- Production TypeScript compilation.
- ESLint validation.
- Global Search service tests.
- Global Search UI tests.
- Communication Search regression tests.
- Home navigation tests.
- Existing timezone and date-boundary automated tests.
- Configuration validation tests.
- Package validation tests.
- Solution, feature and web part identity verification.
- Package version verification.
- Manifest and JavaScript bundle consistency checks.

Confirm that no DEV-specific URLs or repository GUIDs have been introduced into runtime application code.

Verify that changed bundles and their manifest references are consistent with the generated package.

Stop if any required validation fails.

Do not modify application functionality to make a failing test pass without separate authorization.

## 9. Production package and archive

Generate the canonical Production package:

mada-central-search.sppkg

Verify that its internal solution and feature versions are 1.1.0.0.

Archive the Production package under the version-specific Production release directory defined by the existing release strategy.

If the documented strategy does not specify an exact directory, propose:

artifacts/production-builds/1.1.0.0/

Do not overwrite any existing archive.

If an archive collision exists, stop and report it.

Include or reference the following release evidence:

- Production SPFx package.
- SHA-256 checksum.
- Approved mada-search.css deployment asset.
- Stylesheet checksum.
- Source baseline evidence.
- Build environment details.
- Dependency versions and integrity evidence.
- Automated test results.
- Package validation results.
- Production deployment instructions.
- Outstanding acceptance requirements.

## 10. Documentation updates

Update the relevant existing documentation rather than creating unnecessary duplicate documents.

Include:

- First Production release version.
- Release date.
- Release scope.
- Approved source baseline.
- Dependency installation exception.
- Historical checksum discrepancy findings.
- Production package location and checksum.
- Separate stylesheet deployment requirements.
- Production App Catalog details.
- Global Search configuration readiness.
- Pending indexing validation.
- Outstanding live acceptance tests.
- Deployment and rollback instructions.

Update AGENTS.md and the relevant Production build instructions where necessary to record the accepted build-environment exception accurately.

Do not remove unrelated safeguards.

Do not mark pending live tests as passed.

## 11. Production deployment restrictions

This authorization is for Production package generation and documentation only.

Do not:

- Upload the package to SharePoint.
- Deploy or install the application.
- Upload the stylesheet to SharePoint.
- Modify Production Application_Config.
- Enable Global Search.
- Modify SharePoint permissions.
- Commit or push Git changes.

Production Global Search must remain disabled until indexing, managed property retrieval and live search validation are completed.

Initial DEV functional testing is confirmed by the application owner, but outstanding security, privacy, accessibility, date-boundary and restricted-user acceptance tests must remain recorded.

## 12. Final build report

After completing the build, provide a concise report containing:

1. Production version.
2. Build status.
3. Canonical package filename.
4. Exact working package path.
5. Exact archived Production package path.
6. Package size and SHA-256 checksum.
7. Source baseline identification.
8. Solution, feature and web part identity validation.
9. Dependency versions and exception status.
10. Automated test results, including actual test counts.
11. Search stylesheet location and checksum.
12. Updated documentation files.
13. Outstanding deployment and acceptance gates.
14. Recommended manual Production deployment sequence.

Explicitly confirm whether any unexpected changes, warnings or unresolved blockers remain.

Proceed with the authorized Production build now, subject to the stated stop conditions.
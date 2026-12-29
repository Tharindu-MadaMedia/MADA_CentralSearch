# MADA_CentralSearch — Prepare Production Release 1.4.0.0

## 1. Objective and authorization

Prepare the next production release of MADA_CentralSearch based on the successfully deployed and owner-accepted DEV build 1.0.0.10.

The application owner has confirmed successful DEV acceptance and authorized production preparation.

The release includes:

- 024 / GR-23 — Dynamic Document Content Snippets and Hit Highlighting.
- 025 / GR-24 — Native Document Hover Preview.
- MADA_Common 2.6.0 integration.
- All previously accepted functionality included in the DEV build.

Read all applicable AGENTS.md files and follow the established production preparation procedure.

This task authorizes production preparation, validation, versioning and packaging, subject to all mandatory release governance gates.

Actual production deployment will be performed separately by the application owner.

## 2. Release baseline

Accepted DEV build: 1.0.0.10

Previous reported production version: 1.3.0.0

Proposed next production version: 1.4.0.0

Installed shared package: MADA_Common 2.6.0

Accepted DEV package:

`artifacts/local-builds/1.0.0.10/mada-central-search.sppkg`

DEV package size:

151,810 bytes

DEV package SHA-256:

`36c4cda56c4acfd5777563c50a83338ba055276a97430375f9fc89912bd3bef9`

Verify these values against the actual archived package.

Verify the actual latest production version and release history before assigning the new production version.

Do not assume the proposed version is available.

## 3. Owner-confirmed DEV acceptance

The application owner has deployed DEV build 1.0.0.10, enabled the new functionality in the TESTDOCS repository and confirmed successful acceptance.

Record the following owner-confirmed results dated 10 December 2026:

| Acceptance check | Result |
|---|---|
| Word document hover preview | Passed |
| PowerPoint document hover preview | Passed |
| PDF document hover preview | Passed |
| Content snippets and keyword highlighting | Passed |
| Content snippets in the All category | Passed |
| Moving between document previews and closing them | Passed |
| Existing Communication, Letter and Road Works search | Passed |
| Investor filtering, counts and pagination | Passed |
| Restricted-user access and permission trimming | Passed |
| Search POST parameters and authenticated JSON responses | Passed |
| Keyboard, touch and browser interaction | Passed |

These are application-owner-confirmed live DEV acceptance results.

Do not represent them as independently executed Codex tests.

Update the relevant acceptance records and authoritative backlog accordingly.

Record DEV build 1.0.0.10 as the accepted DEV build for GR-23 and GR-24.

## 4. Mandatory reference documents

Review:

- All applicable AGENTS.md files.
- `doc/Prompts/Prepare-Production.md`
- `doc/Prompts/Build-Local-Minor.md`
- `doc/GlobalSearch/SearchResult-Preview/06-Implementation-Progress.md`
- `doc/GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md`
- `doc/GlobalSearch/SearchResult-Preview/11-DEV-Archive-Exception-1.0.0.10.md`
- Authoritative Phase 03 backlog.
- Existing production release records.
- Existing historical archive investigation and recovery procedure.
- Current build and release manifests.
- MADA_Common 2.6.0 integration handover.

Use actual repository records as the authoritative source.

## 5. Historical archive integrity — mandatory production gate

Two historical stylesheet archives remain inconsistent with their recorded SHA-256 checksums.

The one-build DEV exception used for 1.0.0.10 has expired.

It must not be reused for production.

Before production packaging:

1. Identify the exact two affected historical stylesheet archive files.
2. Record their historical production versions and archive paths.
3. Record the expected and observed SHA-256 values.
4. Confirm whether the discrepancies remain identical to the previously documented evidence.
5. Review the existing approved archive recovery procedure.
6. Locate any authoritative copies of the original stylesheet files.
7. Verify candidate original bytes in temporary storage against the recorded expected SHA-256 values.
8. Determine whether exact historical restoration is possible.

If exact original bytes are available and restoration is permitted under the existing approved procedure, perform the controlled restoration with complete before-and-after evidence.

Preserve the currently mismatched copies separately as investigation evidence.

Do not rewrite expected historical checksums.

Do not fabricate historical content.

Do not assume that line-ending conversion is the root cause without evidence.

If exact restoration cannot be completed under existing authorization, stop before production packaging and provide:

- Exact affected archive paths.
- Expected and observed checksums.
- Recovery options investigated.
- Reason restoration cannot be completed.
- Minimum additional owner or IT authorization required.
- Proposed production-specific exception conditions, if appropriate.

This production preparation authorization does not automatically waive the historical integrity requirement.

Do not silently create or extend an integrity exception.

## 6. Verify accepted source baseline

Confirm that the source intended for production corresponds to the accepted DEV build 1.0.0.10.

Review source, dependency, configuration and build manifest differences since the accepted DEV build.

Do not introduce new application functionality during production preparation.

Only approved production versioning, environment preparation and release documentation changes are permitted.

If functional source changes have occurred since DEV acceptance, identify them and determine whether additional DEV validation is required.

Do not promote unaccepted functional changes silently.

## 7. Verify MADA_Common integration

Confirm:

- Installed MADA_Common version is 2.6.0.
- Only one Common version is installed.
- package.json and package-lock.json agree.
- Installed package matches the approved archive.
- Dependency archive integrity matches the lockfile.
- Public declarations and runtime exports remain available.
- No unauthorized dependency changes have occurred.

Do not modify MADA_Common or other consuming applications.

## 8. Production feature scope

Confirm the production package includes the accepted implementation of GR-23 and GR-24.

### GR-23 — Content snippets

- Repository-level configuration.
- Mixed-repository content summaries.
- Keyword highlighting.
- Safe React text rendering.
- Per-card character limits.
- Per-card visual line limits.
- Ineligible summary removal.
- Count and refiner request optimization.
- Existing Communication compatibility.

### GR-24 — Native document hover preview

- Repository-level configuration.
- Authenticated current-web verification.
- Authenticated library verification.
- Authenticated list-item File expansion.
- Office GUID-to-path verification.
- Common document preview resolver.
- DOCX native WOPI preview.
- PPTX native WOPI preview.
- Direct PDF preview.
- Configurable hover activation.
- Single active viewer.
- Stale-response protection.
- Accessible preview activation.
- Existing Open Document fallback.

Preserve the accepted initial implementation boundaries:

- Current-web-only preview support.
- Cross-web results fail closed.
- No identity evidence caching.
- No document-specific verification before activation.
- No viewer requests before activation.
- No additional Graph permissions.
- No elevated application identities.
- No anonymous sharing links.

## 9. Mandatory production validation

Run the complete regression suite.

The accepted DEV baseline is 162 passing Node tests.

Run all mandatory production preparation checks, including:

```text
npx heft test --production
```

Verify:

- Complete Node regression.
- TypeScript compilation.
- ESLint.
- Production webpack compilation.
- Dependency integrity.
- Security validation.
- Current stylesheet integrity.
- Solution metadata.
- Existing web-part identities.
- Existing package identity.
- Production archive integrity requirements.

The previous Heft Jest phase discovered zero tests.

Report the actual Jest discovery result accurately.

Do not claim that browser interaction tests were executed by Jest if no tests were discovered.

Any mandatory validation failure must block production packaging.

## 10. Production versioning

Verify the actual current production version and all existing release archives.

If the latest production version remains 1.3.0.0 and the proposed version is available, prepare production version:

**1.4.0.0**

Follow the existing production versioning convention.

Preserve:

- Existing solution ID.
- Existing product ID.
- Existing web-part component IDs.
- Existing feature IDs.
- Existing stable package filename.

Do not change application identities.

Do not overwrite existing production archives.

Do not create a version-specific package filename.

The package filename must remain:

`mada-central-search.sppkg`

Use the established versioned production archive directory.

## 11. Production packaging

After all mandatory validation and historical archive governance requirements pass, generate the production package.

Follow the established production preparation procedure.

Verify:

- Packaged solution version.
- Packaged feature version.
- All existing web-part identities.
- Stable package filename.
- Package contents.
- Package size.
- Package SHA-256.
- Current stylesheet checksums.
- Dependency integrity.
- Production archive manifest.
- Historical archive preservation.
- Rollback package availability.

Record the exact production package path and versioned archive path.

Do not deploy automatically.

## 12. Production configuration handover

Prepare the configuration instructions required to enable the new functionality for the existing Investor-Documents repository.

Both capabilities must remain independently configurable.

Recommended minimal configuration:

```json
"contentPreview": {
  "enabled": true
},
"documentPreview": {
  "enabled": true
}
```

Also provide the complete explicit configuration:

```json
"contentPreview": {
  "enabled": true,
  "maxLength": 300,
  "maxLines": 3,
  "highlightKeywords": true
},
"documentPreview": {
  "enabled": true,
  "trigger": "hover",
  "hoverDelayMs": 700,
  "width": 420,
  "height": 480,
  "supportedFileTypes": [
    "docx",
    "pptx",
    "pdf"
  ]
}
```

Confirm the minimal configuration is supported by the actual implementation.

Preserve all existing repository properties.

Do not invent the production Investor-Documents repository GUID or other configuration values.

If the actual production configuration is unavailable, provide the exact JSON fragments and insertion instructions.

Do not modify live Application_Config.

Do not enable the features globally.

Do not modify existing Communication Search behaviour.

## 13. Production deployment and activation sequence

Document the following owner-led deployment sequence:

1. Back up the existing production repository configuration.
2. Confirm the previous production rollback package is available.
3. Upload the new package to the production App Catalog.
4. Deploy the updated package.
5. Upgrade the installed application where required.
6. Verify existing Global Search functionality before enabling the new features.
7. Verify existing standalone Communication Search.
8. Enable contentPreview and documentPreview for Investor-Documents.
9. Refresh the Global Search page.
10. Perform production smoke testing.
11. Record actual deployment and acceptance evidence.

Do not execute these live deployment steps.

## 14. Production smoke test checklist

Prepare a concise production smoke test checklist covering:

- Global Search initialization.
- Existing repository tabs.
- Communication Search.
- Letter Management search.
- Road Works search.
- Investor filtering.
- Repository counts.
- Investor counts.
- Sorting and paging.
- Investor-Documents search.
- Content snippets.
- Keyword highlighting.
- Mixed All results.
- DOCX hover preview.
- PPTX hover preview.
- PDF hover preview.
- Existing Open Document navigation.
- Preview dismissal.
- Restricted-user access.
- Application logging and browser errors.

Use actual available production documents.

Do not fabricate production test evidence.

## 15. Rollback procedure

Document two rollback levels.

### Configuration rollback

Disable contentPreview and documentPreview for the affected repository if the new functionality causes a problem.

Preserve existing repository configuration.

### Application rollback

Follow the established SPFx production rollback procedure using the previous verified production release.

Verify the actual supported App Catalog rollback mechanism and version requirements.

Do not assume that uploading a lower-version package automatically downgrades an installed application.

Record the exact rollback package location and any required rollback versioning steps.

## 16. Documentation and backlog updates

Update:

- Authoritative Phase 03 backlog.
- GR-23 and GR-24 acceptance records.
- Implementation progress.
- Configuration reference.
- Production deployment instructions.
- Global Search user guide.
- Global Search administration guide.
- Common integration reference.
- Changelog.
- Build history.
- Production release manifest.
- Historical archive investigation and recovery records.

Preserve permanent identifiers:

- 024 / GR-23.
- 025 / GR-24.

Record:

- Accepted DEV build 1.0.0.10.
- Owner-confirmed DEV acceptance date.
- Actual new production build version.
- MADA_Common 2.6.0.
- Actual validation results.
- Historical archive resolution status.
- Production package path and checksum.

Mark the requirements as production built only after successful packaging.

Do not mark them production deployed, production accepted or closed until the owner confirms actual deployment and production acceptance.

Do not mark unrelated outstanding Phase 03 requirements as completed.

## 17. Restrictions

Do not:

- Introduce unrelated functionality.
- Modify MADA_Common.
- Modify other consuming applications.
- Introduce new dependencies.
- Modify live SharePoint configuration.
- Modify SharePoint search schema.
- Request Graph permissions.
- Weaken security validation.
- Reuse the expired DEV archive exception.
- Rewrite historical expected checksums.
- Ignore new integrity discrepancies.
- Change package or component identities.
- Change the stable package filename.
- Overwrite historical production packages.
- Deploy automatically.
- Commit or push.

## 18. Final consolidated production report

Provide:

1. Previous production version.
2. Accepted DEV version.
3. Actual new production version.
4. MADA_Common version.
5. Owner-confirmed DEV acceptance record.
6. GR-23 release status.
7. GR-24 release status.
8. Accepted source baseline verification.
9. Historical archive recovery results.
10. Expected and observed historical SHA-256 values.
11. Historical archive governance status.
12. Full Node regression test count.
13. TypeScript results.
14. ESLint results.
15. Production webpack results.
16. Heft Jest discovery results.
17. Dependency integrity results.
18. Production package path.
19. Production archive path.
20. Package size.
21. Package SHA-256.
22. Package and archive integrity results.
23. Stable package filename verification.
24. Configuration activation instructions.
25. Production deployment checklist.
26. Rollback instructions.
27. Documentation and backlog updates.
28. Outstanding limitations or blockers.
29. Explicit production deployment readiness recommendation.

Complete production preparation in this iteration if all mandatory release gates pass.

If historical archive governance remains unresolved, stop before production packaging and report the exact authorization or recovery action required.

Do not initiate another general technical assessment.

Do not deploy automatically.
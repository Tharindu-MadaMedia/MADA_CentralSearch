# MADA_CentralSearch — Prepare Production Release 1.2.0.0

DEV version 1.0.0.6 has been functionally tested by the application owner and approved for Production package preparation.

## 1. Release scope

Include the existing implemented and tested functionality:

- GS-01 — Enhanced keyword and metadata matching.
- GS-03 — Investor refinement counts.
- GS-04 — Repository category counts and result summary.
- GS-05 — Investor-centric search without requiring keywords.
- MADA_Common 2.1.0 integration.

GS-02 remains deferred due to unresolved historical date-storage and timezone considerations.

Do not introduce any new functionality, date corrections, refactoring or unrelated changes during this release preparation.

## 2. Production build instructions

- Follow root AGENTS.md and applicable nested instructions.
- Follow the existing `doc/Prompts/Prepare-Production.md` procedure.
- Use the source corresponding to the tested DEV version 1.0.0.6.
- Verify that no unreviewed functional changes have been introduced since the DEV build.
- Increment Production solution version from 1.1.0.0 to 1.2.0.0.
- Preserve existing application versioning conventions.
- Verify MADA_Common 2.1.0 is installed.
- Preserve all solution, feature and web part identities.
- Run the complete automated test suite.
- Run TypeScript, ESLint, package fixtures, preflight and postflight validation.
- Generate the Production-optimized SPFx package.

The canonical package filename must remain:

`mada-central-search.sppkg`

Do not include version numbers in the package filename.

## 3. Release preservation

Preserve the existing Production 1.1.0.0 archive and DEV 1.0.0.6 archive without modification.

Archive the new Production package according to the existing release structure:

`releases/production/1.2.0.0/mada-central-search.sppkg`

Generate all required release manifests, checksums, source provenance records and release notes according to the existing Production release procedure.

Restore the DEV version configuration after the Production build if required by the existing build procedure.

## 4. Production configuration

Prepare the complete updated Production JSON values for:

- `SEARCH / Search.Global.Repository.COMMUNICATION`
- `SEARCH / Search.Global.Repository.LETTER`

Use the verified Production repository GUIDs:

- Communications: `e44bb26f-2804-4322-8bbe-6738cba606a0`
- Letters: `1d77d041-7588-4d33-968b-39efb7f24a42`

Add the following repository configuration properties.

Communications:

```json
"keywordSearchFields": ["investor", "subject"]
```

Letters:

```json
"keywordSearchFields": ["investor", "subject", "referenceNumber"]
```

Preserve all existing Production managed property mappings, filters, navigation settings and repository identities.

Do not copy DEV GUIDs or DEV URLs into Production configuration.

Clearly identify any configuration values that require comparison against the current live Production records.

Do not modify live SharePoint configuration.

## 5. Stylesheet validation

Compare the Production 1.1.0.0 archived stylesheet against the current stylesheet.

Confirm whether `mada-search.css` requires deployment.

Do not modify the shared MADA theme or introduce new styling changes.

## 6. Documentation

Update all applicable:

- Production release history.
- Release notes.
- Changelog.
- Build history.
- Activity tracker.
- Implementation handover.
- Configuration reference.
- MADA_Common reference.
- Deployment and rollback instructions.

Explicitly document GS-02 as an outstanding known limitation.

Record the application owner's DEV functional approval without claiming that unverified restricted-user, performance or other live acceptance scenarios have passed.

## 7. Final report

Provide:

- Production version.
- Package path.
- Archived package path.
- Package size.
- SHA-256 checksum.
- MADA_Common version.
- Automated test results.
- Build validation results.
- Package identity verification.
- Complete Production configuration values.
- Stylesheet deployment requirements.
- Known limitations.
- Production deployment sequence.
- Rollback procedure.
- Confirmation that previous release archives remain unchanged.

Do not deploy to SharePoint, modify live configuration, commit or push changes.

Stop after successful Production package preparation and validation.
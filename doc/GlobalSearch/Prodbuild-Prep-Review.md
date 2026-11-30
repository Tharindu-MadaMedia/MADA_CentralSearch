# MADA Central Search — Production Build Readiness Investigation

Review the previously reported Production build blockers and perform a read-only investigation.

## Confirmed information

- Global Search Phase 2A has been deployed to DEV and is working based on initial functional testing.
- Production Application_Config entries have been created and validated.
- Production repository GUIDs and internal paths have been confirmed.
- Production managed property mappings have been configured.
- The expected managed property aliases are visible in Production REST search responses.
- SharePoint reindexing and populated managed property validation remain pending.
- Production `Search.Global.Enabled` is currently `False`.
- Existing standalone Communication Search must remain operational.
- No new functionality, cache management changes, CSS changes or MADA_Common changes are authorized.

## 1. Package checksum investigation

Investigate the difference between the current working package and the archived 1.0.0.5 package.

Compare:

- Solution version.
- Solution ID.
- Component IDs.
- Feature IDs.
- Package filename.
- Internal package manifests.
- JavaScript and CSS asset filenames and hashes.
- Dependency versions.
- ZIP entry timestamps and metadata.
- Build logs and available Git history.
- Documented local build history.

Determine whether the checksum difference is caused by packaging metadata, a repeated build, changed application assets or an unidentified modification.

Do not assume that a checksum difference necessarily means a source code change.

Preserve both packages and their existing checksums.

## 2. Dependency integrity

Review the currently installed dependencies, package-lock.json, existing build records and the previously reported endpoint quarantine issue.

Identify whether there is an active unresolved dependency integrity problem or whether the blocker is an outstanding administrative confirmation.

Do not reinstall dependencies, modify package-lock.json, bypass endpoint protection or perform a clean installation without explicit authorization.

## 3. Separate build and release gates

Classify the outstanding requirements into:

- Production package generation prerequisites.
- Production App Catalog deployment prerequisites.
- Global Search functional enablement prerequisites.
- Business user release prerequisites.

Production search indexing and live managed property validation must remain mandatory before Global Search enablement, but assess whether they are technically necessary for package generation.

Do not remove or bypass existing documented release gates without approval.

## 4. Report

Provide a concise readiness report containing:

- Checksum discrepancy findings.
- Actual differences between the two packages.
- Outstanding technical blockers.
- Outstanding administrative confirmations.
- Information required from the application owner.
- Recommended next Production build action.

Read and comply with AGENTS.md and the existing Production build documentation.

Do not build, modify source code, increment versions, update documentation, overwrite packages, install dependencies, commit, push or deploy anything.

Wait for explicit approval after providing the investigation report.
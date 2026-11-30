# MADA Central Search — Production Release Baseline Preparation

Use the latest read-only investigation findings and the following administrator-confirmed information to prepare the Production release baseline.

## 1. Confirmed environment information

### DEV

- Site: https://mmediadxb.sharepoint.com/sites/ComOpsDev
- Site collection App Catalog: /sites/ComOpsDev/AppCatalog
- Deployed Central Search version: 1.0.0.5
- Global Search is deployed and working based on initial administrator functional testing.

### PROD

- Site: https://mmediadxb.sharepoint.com/sites/ComOps
- Site collection App Catalog: /sites/ComOps/AppCatalog
- Central Search is not listed in the Production site collection App Catalog.
- DEV and PROD use separate site collection App Catalogs.
- Proposed first Production release version: 1.1.0.0.
- Confirm the proposed version against the existing documented versioning strategy.
- Do not assume the absence of an existing tenant-level deployment without administrator confirmation.

### Package identity

- Canonical filename: mada-central-search.sppkg
- Solution Product ID: 463DE0DA-72EB-497A-B535-A9D41F8C3C0A
- Preserve all existing solution, feature and web part IDs.
- Continue using mada-common 2.0.0.

## 2. Previous package checksum discrepancy

The investigation established that:

- Both packages retain version 1.0.0.5.
- The current package contains the later Investor dropdown UI.
- The archived package contains the earlier Find an investor control.
- The Communication Search JavaScript bundle is byte-identical.
- The Global Search JavaScript bundle and its manifest reference have changed.
- Solution, feature and web part identities remain unchanged.
- The exact provenance of the current package regeneration remains unverified.

The identified differences are consistent with the previously requested Investor dropdown UI change.

Do not attempt to reconstruct or invent the missing historical build provenance.

Preserve both existing packages and their checksums.

Do not overwrite the existing 1.0.0.5 archive.

Prepare a recommendation for establishing a new, reproducible and fully documented Production build baseline from the reviewed current source.

## 3. Source baseline

Review all uncommitted changes.

Classify changes into:

- Approved Global Search functionality.
- Approved Investor dropdown UI changes.
- Documentation changes.
- Generated build artifacts.
- Unrelated or unexpected changes.

Identify whether the current source contains any unauthorized functionality or unrelated modifications.

Report the files and changes that should be included in the Production release baseline.

Do not automatically discard, revert, stage, commit or push any changes.

## 4. Dependency integrity

The investigation confirmed:

- Installed mada-common version is 2.0.0.
- Locked mada-common version is 2.0.0.
- The local package archive matches the lockfile integrity value.
- No current integrity failure was identified.

The historical endpoint quarantine and reproducible approved dependency installation remain outstanding under the documented release requirements.

Identify the exact remaining confirmation or approved installation procedure required to satisfy this gate.

Do not bypass endpoint protection, reinstall dependencies or modify dependency versions without explicit authorization.

## 5. Production SharePoint configuration

The administrator has confirmed:

- Production Application_Config entries are created.
- Production repository GUIDs and internal paths are verified.
- Production managed property mappings are configured.
- Expected Letter Management managed property aliases are visible in REST search responses.
- SharePoint indexing remains in progress.
- Populated managed property validation remains pending.
- Search.Global.Enabled is False.

Production indexing and populated managed property validation are prerequisites for Global Search functional enablement, not technical prerequisites for package generation.

Maintain the existing standalone Communication Search functionality.

## 6. Release scope restrictions

Do not introduce:

- New functionality.
- Cache management services.
- Browser cache invalidation mechanisms.
- Shared CSS changes.
- MADA_Common changes.
- Dependency upgrades.
- Unrelated refactoring.
- New configuration keys.

The current objective is to prepare the existing tested implementation for Production.

## 7. Production build requirements

When subsequently authorized to build:

- Follow AGENTS.md and the documented Production build procedure.
- Use the approved Production version.
- Keep the package filename unchanged.
- Preserve all application identities.
- Generate fresh production assets from the approved source baseline.
- Execute the required automated tests and package validation.
- Record source baseline, dependency versions, build commands and package checksum.
- Archive the Production package in a version-specific directory.
- Update the appropriate version history, release records and deployment documentation.
- Do not hardcode environment-specific URLs or GUIDs.

## 8. Required output for this step

Provide:

1. Source baseline review.
2. Proposed Production version confirmation.
3. Exact remaining dependency integrity requirements.
4. Outstanding package generation blockers.
5. Outstanding deployment and functional enablement gates.
6. Recommended Production build authorization wording.

This step remains read-only.

Do not build, increment versions, modify files, install dependencies, commit, push or deploy until explicitly authorized.
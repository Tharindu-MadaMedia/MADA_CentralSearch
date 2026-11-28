# Authorize First Local Minor Build

The independent Communication Search V1 implementation is accepted for controlled DEV build and integration testing.

Read and follow:

- Root AGENTS.md.
- src/AGENTS.md.
- doc/Prompts/Build-Local-Minor.md.
- Existing package validation and version management instructions.

Verify the current development version baseline and proceed with the next local minor build according to the established versioning rules.

The expected next solution version is 1.0.0.1, subject to baseline verification.

Preserve the canonical package filename:

`mada-central-search.sppkg`

Do not introduce any version, DEV, PROD or timestamp suffix.

Preserve all existing solution, feature and web-part identities.

Run the complete automated test suite, TypeScript, ESLint, package preflight, build and post-build package validation.

Do not bypass endpoint security controls or suppress dependency integrity failures.

Update the solution version history, architecture documentation and activity tracker with actual build evidence.

Provide:

- Previous and new application versions.
- Previous and new solution versions.
- MADA_Common dependency version.
- Test and build results.
- Package validation results.
- Exact generated package path.
- Package SHA256 checksum.
- Required SiteAssets files.
- Outstanding DEV acceptance checks.

The deferred subject, sender and recipient matching functionality does not block this controlled DEV build.

Do not deploy to SharePoint, create a production archive or mark the package production-approved.

Proceed with the local minor build now.
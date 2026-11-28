# MADA Central Search solution instructions

## Architecture and scope
- Read doc/MADA_CENTRAL_SEARCH_PLAN.md, doc/SEARCH_SCHEMA_REGISTER.md, doc/SHAREPOINT_SEARCH_POC.md and applicable current instructions before work. Preserve confirmed, proposed and unverified distinctions; do not invent tenant settings or claim unperformed validation.
- Preserve the existing solution, feature and web part identities. CommunicationSearch is Phase 1; existing MadaCentralSearch is reserved for Phase 2 Global Search. Do not generate another web part without explicit authorization.
- Use native SharePoint Search REST through approved MADA_Common infrastructure, with current-user authentication and security trimming. Keep investor identity, business filters, repository configuration, UI and navigation in CentralSearch. Never fall back to unrestricted tenant search. Apply document-only filtering only to document repositories; Global Search must also support list items.
- Include both New and Registered investors. Exact indexed identity filtering requires verification; do not add InvestorKey or synchronization without evidence and approval. Preserve original messages and distinguish indexed results from live data.

## Shared services and configuration
- Before integration inspect the actual installed mada-common package metadata, public declarations and documentation, package.json and package-lock.json. Reuse supported configuration, transport, logging and search APIs. Report missing capabilities; do not invent APIs, silently replace shared services or modify sibling solutions. Package integration and version changes require authorization.
- Use Application_Config with the exact authorized application and key. Managed property aliases belong under SEARCH and Search.ManagedProperties.*. Do not hardcode environment-specific repository GUIDs, managed property allocations, site URLs or confidential values in source. Validate required settings and fail safely.
- Reuse approved shared logging and existing Application_Logs conventions after verifying schema and permissions. Never log raw queries, email content, sender or recipient addresses, credentials or tokens. Logging failure must not mask search results.

## Documentation and validation
- Keep affected architecture, schema register, POC, configuration and release documentation aligned with changes. Distinguish administrator reports from tests actually performed. Preserve existing uncommitted work and record missing references.
- Do not store confidential email content or raw production search responses in source-controlled documentation or fixtures. Use safe representative fixtures. Verify security trimming, exact investor filters, supported managed properties, pagination and accessibility before claiming readiness.

## SiteAssets and release
- SiteAssets/MADA-Style is the authoritative local reference for site-hosted assets. Follow SiteAssets/MADA-Style/MADA-Theme-Usage.md and src/AGENTS.md. The owner uploads assets to each environment; do not provision or deploy them automatically. Maintain a deployment checklist when preparing release documentation.
- Preserve the canonical package filename configured in config/package-solution.json, solution and component IDs, and separate DEV/PROD release history. Keep package.json and lockfile consistent. Do not overwrite historical packages or alter versions without authorization. Verify package identity and actual catalog filename before upgrades.
- Copied node_modules and reported installation failures and endpoint quarantine remain a release blocker until IT approves a reproducible clean installation. Do not bypass endpoint protection. Run approved lint, TypeScript, tests, production build, package validation and deployment smoke tests at the appropriate separately authorized gates.

## MADA standard - Development build and production release management
- Read doc/SOLUTION_VERSION_HISTORY.md, config/release-version.json, CHANGELOG.md, RELEASES.md and doc/RELEASE_PACKAGE_NAMING.md before any versioned build. Keep these records consistent and preserve unknown history as unknown.
- Owner requests for a local minor build use doc/Prompts/Build-Local-Minor.md: increment only the fourth SPFx development component after validating the baseline. Production preparation or packaging uses doc/Prompts/Prepare-Production.md and independent production MINOR counters. Ordinary tests do not increment versions.
- Derive the immutable package basename from paths.zippedPackage; preserve solution, feature and component IDs. Validate actual packaged identity, version and filename before reporting success. Never overwrite historical archives, change catalog filenames silently, or uninstall a solution to bypass a naming conflict.
- Preserve npm SemVer and lockfile consistency, use versioned production archive directories and SHA-256 records, and record deployment separately. Verify App Catalog scope and legacy filename compatibility; shared or unknown catalog scope requires an approved strategy.
- Use node scripts/build-package.cjs for package preflight and postflight validation. Full version orchestration and production archival remain manual and require validated collision checks, rollback and inspection. Build authorization does not imply deployment, Git commits, tagging or remote push.
- For each successful local build, record the changes shipped under that version in CHANGELOG.md and preserve the artifact version, SHA-256, validation results, separately uploaded assets and deployment status in doc/SOLUTION_VERSION_HISTORY.md. Retain earlier entries.
- The canonical local development output is mutable and may be regenerated. Investigate checksum discrepancies and preserve historical checksums; never silently replace evidence. A one-time local baseline recovery requires explicit owner approval and documented findings. This does not certify an unidentified artifact as the original.
- Production release archives are immutable: a checksum mismatch is a strict release blocker, and an existing archive must never be overwritten. Local recovery rules do not relax production integrity checks.

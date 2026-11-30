# Prepare production version and package

Use only after explicit owner authorization for production preparation or packaging. Read AGENTS.md, doc/SOLUTION_VERSION_HISTORY.md, config/release-version.json, CHANGELOG.md, RELEASES.md, actual package and catalog evidence, and git status. Verify production history, current catalog filename and whether DEV and PROD have isolated scopes; do not guess a previous production version or rewrite history.

Production increments the prior production MINOR and resets PATCH and BUILD; development BUILD advances independently as specified in the reference standard. Confirm the exact source commit, dependencies and reproducibility. Test, lint, type-check, package and inspect the internal version and all identities. The permanent basename comes from paths.zippedPackage. Archive the validated exact artifact under releases/production/<version>/ with release-manifest.json, ReleaseNotes.md and SHA256.txt; never overwrite existing artifacts. Restore development configuration after the operation; update successful counters and history only after full validation and archive completion. Record deployment separately. Any existing catalog filename mismatch requires an explicitly approved compatibility procedure.

Use node scripts/build-package.cjs for package identity and filename checks. Full production release orchestration is not automated; establish and validate atomic staging, failure rollback, checksums and collision handling before executing. No production build authorizes deployment, tagging, committing or pushing by itself.

For package 1.1.0.0 only, the application owner accepted the existing local dependency installation as a build-environment exception. This is not IT approval or complete independent dependency integrity verification. Mandatory organizational security approvals still apply; do not reuse this exception for subsequent releases without authorization.

For package 1.2.0.0, the owner separately accepted the existing build environment. This is not formal IT approval or an independent full-tree integrity audit; organizational policy still applies and later releases require their own authorization.

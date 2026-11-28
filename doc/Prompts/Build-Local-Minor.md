# Build local minor version

Run only on an explicit owner request for a local versioned build. Read AGENTS.md, doc/SOLUTION_VERSION_HISTORY.md, config/release-version.json, CHANGELOG.md, RELEASES.md, package configuration and git status. Preserve all unrelated changes.

Verify the actual latest successful development version and independent catalog scope; stop if history or counters conflict. Candidate increments only the fourth SPFx solution version component. Keep npm SemVer valid and package-lock consistent. Preserve solution, feature and component IDs and canonical mada-central-search.sppkg filename.

The canonical local package is mutable and can be regenerated. Investigate a checksum discrepancy, preserve the recorded and observed checksums and any available artifact evidence, and document unresolved provenance. A specific owner-approved local baseline recovery may permit the next local build after its stated conditions are met; never silently replace prior history. Production archives are immutable: checksum mismatches are strict release blockers, and production archives must never be overwritten. Local recovery does not apply to production.

Before executing, run node scripts/package-validation.cjs pre and use node scripts/build-package.cjs for the package build; verify component identities and archive collisions separately. Run applicable tests, TypeScript, lint and the authorized packaging command. Inspect the actual package internal manifest and filename, not only configuration. On failure restore version-related files/counters and retain unrelated changes; record no successful build. On success update metadata and changelog with actual version and evidence. No deployment or remote push is implied.

Use the wrapper rather than raw npm run build; full version counter updates and rollback remain the operator responsibility.

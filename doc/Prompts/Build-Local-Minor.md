# Build local minor version

Run only on an explicit owner request for a local versioned build. Read AGENTS.md, doc/SOLUTION_VERSION_HISTORY.md, config/release-version.json, CHANGELOG.md, RELEASES.md, package configuration and git status. Preserve all unrelated changes.

Verify the actual latest successful development version and independent catalog scope; stop if history or counters conflict. Candidate increments only the fourth SPFx solution version component. Keep npm SemVer valid and package-lock consistent. Preserve solution, feature and component IDs and canonical mada-central-search.sppkg filename.

The canonical local package is mutable and can be regenerated. Investigate a checksum discrepancy, preserve the recorded and observed checksums and any available artifact evidence, and document unresolved provenance. A specific owner-approved local baseline recovery may permit the next local build after its stated conditions are met; never silently replace prior history. Production archives are immutable: checksum mismatches are strict release blockers, and production archives must never be overwritten. Local recovery does not apply to production.

Before executing, run node scripts/package-validation.cjs pre and use node scripts/build-package.cjs for the package build; verify component identities and archive collisions separately. Run applicable tests, TypeScript, lint and the authorized packaging command. Inspect the actual package internal manifest and filename, not only configuration. On failure restore version-related files/counters and retain unrelated changes; record no successful build. On success update metadata and changelog with actual version and evidence. No deployment or remote push is implied.

Use the wrapper rather than raw npm run build; full version counter updates and rollback remain the operator responsibility.

During the current Phase 03 cycle, the owner-approved exception in `doc/GlobalSearch/Phase03-DEV-Build1-Integrity-Investigation.md` permits local DEV packaging despite only the two unchanged documented historical production CSS checksum failures. Recheck the exact files and hashes, all package binaries, current CSS and dependencies before every build; report the audit failures and exception explicitly. It expires at the earliest of resolution, Phase 03 completion, next production release preparation, or any new or changed discrepancy. All other validation failures remain blocking. No production archive may be altered and no production release is authorized by this exception.

The owner directed that these specific line-ending-only CSS differences be ignored as content changes. Verify the normalized content hash as well as the recorded and observed byte hashes; retain the failed historical byte audits in reporting. A subsequent production build cannot repair an existing immutable archive merely by creating a new archive.

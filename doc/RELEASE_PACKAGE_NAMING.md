# Immutable package naming

The authoritative canonical filename is the basename of paths.zippedPackage in config/package-solution.json: mada-central-search.sppkg. DEV and PROD use this exact basename; versioned production archive directories carry the version. Preserve solution, feature and component IDs. Before and after each authorized build verify configured path, actual package filename, internal version and identity; verify archived bytes, manifest and checksum. Never overwrite old archives or advance successful counters on failure.

App Catalog upgrade filenames must match the existing item. The actual installed filename is unknown. If it differs from the canonical filename, document and verify it and obtain authorization for a checksum-identical compatibility copy or migration. Never delete an existing solution to resolve a conflict.

See SOLUTION_VERSION_HISTORY.md and the reusable build prompts. Package preflight and postflight checks are provided by scripts/build-package.cjs; production archival is not automated.

The canonical local development output is mutable. Investigate checksum differences and preserve recorded and observed values; an explicitly owner-approved, documented local recovery can permit a subsequent build without certifying the current bytes as the original artifact. This exception never applies to production archives: their checksum mismatches block release and their contents must never be overwritten.

# MADA_CentralSearch — DEV Build for Post-Production Enhancements

The implementation of GS-01, GS-03, GS-04 and GS-05 has been reviewed and is approved for DEV package generation.

GS-02 remains deferred pending further date-storage investigation. Do not introduce speculative date corrections as part of this build.

## Build instructions

- Follow the root AGENTS.md and applicable nested instructions.
- Follow the existing `doc/Prompts/Build-Local-Minor.md` build procedure.
- Determine the current DEV solution version and increment it according to the existing local minor-build convention.
- Preserve Production version 1.1.0.0 and its archived package.
- Verify the installed MADA_Common version is 2.1.0.
- Run the complete application test suite.
- Run TypeScript, ESLint and package validation checks.
- Generate the DEV SPFx package using the existing production-optimized build procedure.

The canonical package filename must remain:

`mada-central-search.sppkg`

Do not introduce version numbers into the package filename.

Preserve both existing web part identities and the existing solution and feature identities.

## Configuration deliverables

Prepare the complete updated DEV repository JSON values for:

- `Search.Global.Repository.COMMUNICATION`
- `Search.Global.Repository.LETTER`

Preserve all existing DEV repository GUIDs, managed property mappings, filters and navigation settings.

Add the approved keywordSearchFields configuration.

Provide the complete JSON values rather than only the additional fragments, so they can be manually copied into Application_Config.

Do not modify live SharePoint configuration.

## Documentation

Update the applicable build history, activity tracker, changelog and handover documentation.

Record GS-02 as outstanding.

Do not mark live DEV acceptance or Production readiness as completed.

## Final report

Provide:

- Previous and new DEV solution versions.
- Generated package path, size and SHA-256 checksum.
- MADA_Common version.
- Automated test results.
- Build validation results.
- Stylesheet deployment requirements.
- Complete DEV configuration values.
- Confirmation that Production 1.1.0.0 remains unchanged.
- Manual DEV acceptance requirements.

Do not deploy, commit, push or generate a new Production release.

Stop after successful DEV package generation.
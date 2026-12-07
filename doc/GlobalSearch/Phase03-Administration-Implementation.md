# Search administration web part — Phase B implementation

Work started 2026-12-07. The requested web part is **not complete or packaged**. Existing Central Search and Communication Search identities and functionality remain unchanged.

## Shared capability review

Installed `mada-common@2.2.0` exposes `MadaConfigService` for read-only Application_Config access, authenticated transport adapters, search and logging. Its public declarations do not expose SharePoint group membership verification or configuration create/update operations; the user directory service delegates user search/resolution to a consumer provider and is not a membership or authorization API. No shared package or sibling solution was changed. A reusable shared membership/write service would require separate approval.

## Current implementation

`src/webparts/searchAdmin/AdminAccess.ts` implements a fail-closed current-user group check. It reads `SEARCH / Search.Admin.Group` through the shared read-only configuration service and checks SharePoint current-user group membership through authenticated SPHttpClient GET with bounded same-endpoint pagination. Missing configuration, lookup errors, invalid pages, untrusted continuations or inaccessible group data deny access. Membership in a UI/service check does not secure the underlying list: SharePoint must independently enforce write permissions, and group semantics and permissions require live verification. This isolated helper is not yet connected to a web part or write path.

## Remaining work before the web part is usable

- GR-06/GR-14: implement the third web part and form for repository discovery, configuration, ordered custom filters, mappings, navigation, appearance and JSON preview, preserving unsupported/legacy fields and using the same Global Search validation contract.
- GR-07: wire fail-closed access into initialization and recheck immediately before every write; validate group behavior with real tenant accounts and nested-membership policy.
- GR-08: implement authenticated configuration writes with verified list permissions, exact ETags, duplicate detection, disabled-first multi-record activation, partial/unknown-outcome recovery and privacy-safe audit logging. Browser-side membership alone is not an authorization boundary.
- GR-09: validate actual list/library identity, search mappings/capabilities and sample results with safe preview, and distinguish index delay, permissions and missing data.
- Verify SharePoint Application_Config and Application_Logs permissions with an administrator; test unauthorized direct REST writes, concurrency, recoverability, accessibility and rollback before declaring DEV acceptance. The existing D12 Investor-count fix is source-only and remains separately pending.

No live SharePoint writes, package build, deployment, version change, commit or push were performed for this work.

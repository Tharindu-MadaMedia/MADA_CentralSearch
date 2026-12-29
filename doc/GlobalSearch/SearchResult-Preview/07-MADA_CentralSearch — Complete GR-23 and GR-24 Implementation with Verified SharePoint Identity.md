# MADA_CentralSearch — Complete GR-23 and GR-24 Implementation with Verified SharePoint Identity

## 1. Objective and authorization

Continue from the existing partial implementation and complete both requirements:

- **024 / GR-23 — Dynamic Document Content Snippets and Hit Highlighting.**
- **025 / GR-24 — Native Document Hover Preview.**

MADA_Common 2.6.0 is already installed and verified.

The application owner has successfully completed the manual SharePoint REST verification required to establish repository metadata, source-web identity and document GUID-to-path relationships.

Complete both requirements in this development iteration.

Do not restart the implementation, repeat the general technical assessment or stop after completing individual stages merely to request further approval.

This task authorizes:

- Source implementation.
- Authenticated SharePoint identity verification orchestration.
- Common resolver integration.
- Hover panel implementation.
- Automated testing.
- Full regression validation.
- Non-packaging production compilation.
- Documentation and backlog updates.

Versioned DEV packaging and deployment remain separate authorization steps.

Read all applicable AGENTS.md files before proceeding.

## 2. Mandatory reference documents

Review the existing CentralSearch documentation:

- `doc/GlobalSearch/SearchResult-Preview/03-Technical-Assessment-and-Architecture.md`
- `doc/GlobalSearch/SearchResult-Preview/04-Backlog-and-Acceptance.md`
- `doc/GlobalSearch/SearchResult-Preview/06-Implementation-Progress.md`

Review the original proposal, previous implementation instructions and proof-of-concept evidence within the same directory.

Review the authoritative backlog:

`doc/Prompts/GS-Phase-03/GlobalSearch-GenericRepository-Backlog-Phase03.md`

Review the released Common integration handover:

`D:\Development\SPFx\MADA_Common\docs\backlog\Central Search\GlobalSearch\12-Snippets-Preview-Handover.md`

Review the actual installed MADA_Common 2.6.0 public declarations, runtime exports and integration documentation.

The installed public contracts are authoritative.

Do not invent API signatures or duplicate existing shared functionality.

## 3. Current implementation baseline

The latest implementation report confirms:

- MADA_Common 2.6.0 is installed as a single version.
- Package manifest and lockfile are consistent.
- Repository-level snippet configuration has been partially implemented.
- Mixed-repository summary selection has been implemented.
- Ineligible raw and parsed summaries are removed from result models.
- Count and refiner requests exclude summaries.
- Per-card character and line limits have been implemented.
- Legacy Global Search Communication behaviour is preserved.
- The full Node suite passed 149 tests.
- TypeScript checks passed.
- Targeted ESLint checks passed.

However:

- GR-23 remains partially implemented.
- GR-24 remains unimplemented.
- Trusted repository and document identity orchestration is missing.
- Common preview resolver integration is missing.
- The accessible hover panel is missing.
- Hover lifecycle tests are missing.
- Full production compilation has not been performed.
- The solution is not yet ready for a combined DEV build.

Preserve completed functionality.

Do not unnecessarily rewrite existing working code.

Review the modified baseline assertions to ensure they reflect intentional behaviour changes rather than masking regressions.

## 4. Confirmed SharePoint DEV proof-of-concept evidence

The application owner has already verified the following:

- SharePoint Search returns keyword-relevant HitHighlightedSummary content.
- HitHighlightedProperties returns highlighted title markup.
- DOCX documents render through native WOPI embedview.
- PPTX documents render through native WOPI embedview.
- Both DOCX and PPTX work inside the modern SharePoint Embed web part.
- PDF documents do not render correctly through WOPI embedview.
- PDF WOPI requests redirected to the document library.
- Direct PDF document URL embedding successfully rendered both test PDFs.
- No additional Microsoft Graph permissions were required.

Actual SPFx hover panel rendering and restricted-user acceptance remain outstanding.

Do not repeat these initial Embed web part proof-of-concept tests.

## 5. NEW — Confirmed authenticated SharePoint REST verification

The application owner has successfully executed all three proposed authenticated REST verification requests in ComOpsDev.

The following values are transcribed from actual successful SharePoint XML responses.

These are verified DEV evidence, not invented fixtures.

### 5.1 Repository metadata verification

Successfully executed:

```text
https://mmediadxb.sharepoint.com/sites/ComOpsDev/_api/web/lists(guid'72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2')?$select=Id,Title,BaseTemplate,RootFolder/ServerRelativeUrl&$expand=RootFolder
```

Actual returned values:

```json
{
  "Id": "72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2",
  "Title": "Search-Test-Documents",
  "BaseTemplate": 101,
  "RootFolder": {
    "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments"
  }
}
```

This confirms:

- Authenticated repository metadata is available.
- The configured ListId can be verified.
- The repository is a document library.
- The actual library root URL can be retrieved.
- There is no need to infer the library root from document paths.

### 5.2 Source-web identity verification

Successfully executed:

```text
https://mmediadxb.sharepoint.com/sites/ComOpsDev/_api/web?$select=Id,Url,ServerRelativeUrl
```

Actual returned values:

```json
{
  "Id": "b49f428c-1a0d-4e09-8f57-503bd5ae2821",
  "ServerRelativeUrl": "/sites/ComOpsDev",
  "Url": "https://mmediadxb.sharepoint.com/sites/ComOpsDev"
}
```

This confirms:

- Authenticated source-web identity is available.
- The actual source-web URL can be retrieved.
- The source WebId can be compared with indexed identity.
- WOPI viewer construction does not require guessing the source web from the document path.

### 5.3 Document GUID-to-path verification

The owner executed the proposed file identity request:

```text
https://mmediadxb.sharepoint.com/sites/ComOpsDev/_api/web/GetFileById(guid'3d2eb9a3-61f7-42d6-85b6-52d982c3919f')?$select=UniqueId,Name,ServerRelativeUrl,Exists
```

Actual returned values:

```json
{
  "Exists": true,
  "Name": "Advertising Contract.docx",
  "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments/Advertising Contract.docx",
  "UniqueId": "3d2eb9a3-61f7-42d6-85b6-52d982c3919f"
}
```

The returned Atom entry identifies the resource through:

```text
Web/GetFileByServerRelativePath(decodedurl='/sites/ComOpsDev/SearchTestDocuments/Advertising Contract.docx')
```

This confirms the authenticated document GUID-to-path relationship for the test document.

The returned GUID and path match the previously retrieved indexed document identity.

The document path falls within the authenticated library root.

### 5.4 Evidence limitations

The successful responses establish the feasibility of authenticated identity verification for the current DEV user and test repository.

They do not independently establish:

- Explicit parent-list membership.
- Cross-site repository discovery.
- Restricted-user access.
- JSON response normalization within SPFx.
- Actual SPFx hover panel rendering.
- Moved or renamed document handling.

Implement any additional authenticated parent-list verification required by the installed Common resolver contract.

Do not claim that these outstanding cases have already passed.

## 6. Approved architecture

Maintain the existing architecture:

1. One scoped search request for main results.
2. Independent count and refiner requests.
3. Repository-driven feature configuration.
4. Existing Common search service.
5. Existing Common highlighting parser.
6. Common document preview resolver.
7. CentralSearch-specific authenticated identity orchestration.
8. CentralSearch-specific hover panel.
9. Existing SharePoint delegated authentication.
10. Existing MADA styling.

Do not introduce separate search result merging, Graph permissions, elevated identities or external document rendering services.

## 7. Complete GR-23 — Content snippets

Reconcile the existing partial implementation against every GR-23 requirement and acceptance criterion.

Complete all remaining source changes and tests.

Verify:

- Content snippets work for enabled generic document repositories.
- Content snippets work in mixed All search results.
- List repositories do not display document snippets.
- Disabled repositories do not retain raw or parsed summaries in application result models.
- Existing legacy Communication behaviour is preserved.
- Standalone Communication Search remains unchanged.
- Optional Common snippet-length parameters are used where required.
- Main, count and refiner request purposes are correctly separated.
- Missing summaries do not create empty UI sections.
- Highlighting configuration is respected.
- Unicode-safe character truncation is applied.
- Configured visual line limits are applied.
- Existing result navigation is unchanged.
- Existing search ranking, paging, filters and counts are preserved.

Do not mark GR-23 complete merely because its principal UI functionality exists.

## 8. Repository configuration

Preserve and complete the following optional repository configuration contract:

```json
{
  "contentPreview": {
    "enabled": true,
    "maxLength": 300,
    "maxLines": 3,
    "highlightKeywords": true
  },
  "documentPreview": {
    "enabled": true,
    "trigger": "hover",
    "hoverDelayMs": 700,
    "width": 420,
    "height": 480,
    "supportedFileTypes": [
      "docx",
      "pptx",
      "pdf"
    ]
  }
}
```

Both features must be independently configurable.

Preserve schemaVersion 1 if compatible with the existing additive schema conventions.

Do not hardcode repository names, repository codes, tenant URLs or list GUIDs.

### Configuration validation

Apply the assessed inclusive limits:

| Property | Default | Allowed values |
|---|---:|---|
| maxLength | 300 | 50–1000 |
| maxLines | 3 | 1–6 |
| highlightKeywords | true | Boolean |
| hoverDelayMs | 700 | 300–2000 |
| width | 420 | 280–800 |
| height | 480 | 240–800 |
| trigger | hover | hover |
| supportedFileTypes | docx, pptx, pdf | Verified supported subset |

Reject malformed settings using existing configuration validation conventions.

Ensure existing repository JSON remains valid.

Ensure configuration serialization and export preserve both objects.

Do not implement an unrelated administration web part during this task.

## 9. Backward compatibility

Preserve standalone Communication Search behaviour.

For the existing Communication repository within Global Search:

- When contentPreview is absent, preserve legacy snippet behaviour.
- When explicitly enabled, apply the new settings.
- When explicitly disabled, suppress snippets.
- Do not unintentionally expand legacy behaviour through mixed-repository changes.

For generic document repositories:

- Absent contentPreview means disabled.
- Absent documentPreview means disabled.
- Explicit enablement activates the corresponding feature.

For generic list repositories:

- Document snippets remain unsupported initially.
- Native document hover previews remain unsupported initially.

Document migration requirements.

Do not modify live Application_Config.

## 10. Search request planning and performance

Preserve the existing single scoped main search request.

Request HitHighlightedSummary when at least one participating repository is eligible under the new or legacy policy.

Use the installed Common 2.6.0 optional parameters where applicable:

```typescript
summaryLength?: number;
desiredSnippetLength?: number;
maxSnippetLength?: number;
```

Derive bounded request-wide values from participating enabled repository configurations.

Each card must independently enforce its configured display limit.

Do not assume SharePoint returns the exact requested length.

Actual SharePoint POST parameter casing and behaviour remain live DEV acceptance requirements.

Independent count and refiner requests must exclude:

- HitHighlightedSummary.
- HitHighlightedProperties when used only for snippet presentation.
- Unnecessary preview-specific properties.
- Unnecessary snippet-length parameters.

Preserve properties required by existing functionality.

Do not indiscriminately remove UniqueId or Path.

Preserve:

- Native free-text search.
- Advanced keyword processing.
- Investor filtering.
- Custom filters.
- Repository counts.
- Investor counts.
- Sorting.
- Paging.
- Ranking.
- Partial-result handling.
- Stale-response protection.

Do not claim network cancellation unless the actual transport supports it.

## 11. Summary confidentiality and normalization

SharePoint SelectProperties applies to the entire request.

The accepted architecture may therefore retrieve summaries for repositories where snippet display is disabled.

After validated repository association:

- Remove raw HitHighlightedSummary from ineligible results.
- Remove parsed highlightedSummary segments from ineligible results.
- Remove any other snippet-specific raw properties retained solely for this feature.
- Prevent unwanted summary content from entering application state, caches or UI models.
- Never log or persist document excerpts.

Document that disabled snippet configuration is a presentation and retention control, not a server-side confidentiality boundary.

Preserve SharePoint security trimming.

Do not introduce additional per-document requests for content snippets.

## 12. Safe snippet presentation

Reuse the existing Common highlighting parser and safe React text rendering.

Do not create a duplicate parser.

Requirements:

- Display snippets below existing result metadata.
- Preserve existing navigation links.
- Preserve result card layout and repository colours.
- Respect highlightKeywords.
- Apply Unicode-safe character limits.
- Preserve highlight segment boundaries where possible.
- Apply configured visual line clamping.
- Normalize whitespace conservatively.
- Preserve legitimate dates, numbers, contract references and GUID-like business identifiers.
- Do not fabricate missing content.
- Do not use dangerouslySetInnerHTML.
- Do not decode entities a second time.

Account for the documented Common 2.6.0 entity decoding behaviour.

Do not implement speculative removal of technical metadata.

Document that SharePoint-generated summaries may contain indexed metadata in addition to document body content.

## 13. GR-24 — Trusted repository identity orchestration

Implement the missing consumer-side authenticated identity verification.

This work is explicitly authorized.

Use existing authenticated SharePoint transport and shared capabilities wherever available.

Do not create a duplicate generic Common service.

Use the confirmed REST evidence in Section 5 as the implementation basis.

Establish trusted repository context containing the information required by the actual installed Common resolver.

Potential required evidence includes:

- Repository ListId.
- Repository BaseTemplate.
- Source WebId.
- Source web URL.
- Source web server-relative URL.
- Library root URL.
- Approved SharePoint origin.

Validate the relationship between the configured repository and authenticated SharePoint metadata.

For repositories belonging to the current web:

- Use the authenticated SPFx web context.
- Verify the configured repository through authenticated metadata.
- Compare the returned repository identity.
- Verify that the repository is a document library.

For repositories belonging to other webs:

- Use validated repository configuration or independently verified authenticated discovery.
- Do not infer the source web by splitting the document path.
- Do not treat indexed SPWebUrl alone as authoritative.
- Do not guess source-web URLs.

If trusted source-web identity cannot be established, return an unavailable preview outcome.

Do not weaken security validation to enable cross-site previews.

## 14. Document GUID-to-path verification

For Office documents, establish the caller-verified identity required by MADA_Common 2.6.0.

Use authenticated SharePoint metadata requests after preview activation.

Verify:

1. The document exists.
2. The authenticated UniqueId matches the indexed UniqueId.
3. The authenticated current path matches the indexed document Path.
4. The document belongs to the intended repository.
5. The source web matches trusted repository context.
6. File extension and indexed FileType are consistent.
7. The current user can access the required metadata.

Use additional authenticated parent-list membership verification where required.

Do not rely on a simple string prefix comparison.

Prevent similar-root path confusion, traversal and encoded-separator bypasses.

Handle legitimate spaces, Unicode and encoded file names safely.

Reject stale, moved, renamed, inaccessible or mismatched documents when the required identity cannot be established.

Do not fabricate a verified identity flag.

Do not assume that indexed UniqueId and Path appearing in the same search result automatically establish verified identity.

Do not substitute ListItemID for document UniqueId.

For PDF documents, follow the actual Common resolver requirements without imposing unnecessary Office-specific verification.

## 15. Authenticated REST implementation requirements

Use dynamic validated values from the actual repository and document context.

Do not hardcode the DEV examples supplied in Section 5.

Use existing authenticated SPFx transport and JSON response headers.

Follow the existing SharePoint response normalization conventions.

Handle:

- Successful metadata responses.
- Missing properties.
- Malformed responses.
- HTTP failures.
- Access denied.
- Document not found.
- Repository not found.
- Source-web mismatch.
- Invalid document identity.
- Stale responses.

Use safe diagnostics without exposing document contents, sensitive URLs or credentials.

If additional authenticated REST operations are required, document their exact purpose and response contract.

Do not introduce unnecessary network requests.

## 16. Repository metadata caching

Repository and source-web metadata may be reused in bounded in-memory storage.

Define and document:

- Cache scope.
- Cache key.
- Maximum entries.
- Cache lifetime.
- Refresh behaviour.
- Invalidation on configuration changes.
- Handling of failed verification.

Do not persist trusted identity evidence in localStorage or other persistent browser storage.

Do not reuse evidence across incompatible user, repository or web contexts.

Do not cache access failures indefinitely.

Document-specific verification must occur only after:

- The configured hover delay has elapsed; or
- The user explicitly activates Preview.

Do not verify every document during normal search result rendering.

Do not create iframes before successful preview resolution.

## 17. Common document preview resolver integration

Use the installed public API:

```typescript
resolveMadaDocumentPreview(
  input: IMadaDocumentPreviewInput
): MadaDocumentPreviewOutcome
```

Inspect and follow the actual installed public declarations.

Supply trusted repository context and caller-verified document identity only after the required authenticated checks succeed.

Do not implement a separate WOPI URL builder within CentralSearch.

Do not bypass or weaken Common validation.

The verified viewer strategies are:

| File type | Viewer |
|---|---|
| DOCX | Native SharePoint WOPI embedview |
| PPTX | Native SharePoint WOPI embedview |
| PDF | Direct document Path URL |

Do not use WOPI for PDF files.

Excel, legacy Office formats, MSG, EML and other unverified formats remain unsupported.

If the resolver returns unavailable, preserve existing Open Document functionality.

## 18. Native document hover panel

Implement the classic SharePoint Search-style document hover experience.

When the user moves the mouse over an eligible document title, display a small native document preview beside the search result.

Requirements:

- Default hover activation delay: 700 milliseconds.
- Default panel width: 420 pixels.
- Default panel height: 480 pixels.
- Respect repository-specific configuration.
- Preserve existing title click navigation.
- Position beside the document title or result card.
- Automatically select a suitable left or right position.
- Avoid clipping by SharePoint web part containers.
- Clamp actual dimensions to available viewport space.
- Support viewport resizing.
- Allow movement from the title into the preview panel.
- Provide a short pointer-leave grace period.
- Allow scrolling and interaction inside the viewer.
- Keep the panel open while the user interacts with it.
- Close when the pointer leaves both title and panel.
- Provide a visible close button.
- Provide explicit keyboard and touchscreen Preview activation.
- Support Escape dismissal where browser focus permits.
- Restore focus appropriately after explicit activation.
- Provide a loading state during identity verification.
- Provide an unavailable state when preview cannot be established.
- Keep the existing Open Document fallback accessible.

Use existing React and Fluent UI 8 Callout/Layer infrastructure where suitable.

Do not introduce unnecessary dependencies.

Do not redesign the search page.

## 19. Preview lifecycle and asynchronous safety

Maintain a maximum of one active preview panel and one active iframe.

Implement lifecycle handling for:

- Pointer leaving before activation.
- Rapid movement between document titles.
- Pending hover timers.
- Pending identity verification.
- Moving between results.
- Closing during verification.
- Stale asynchronous responses.
- New search execution.
- Repository changes.
- Investor filter changes.
- Custom filter changes.
- Sorting.
- Paging.
- Result refresh.
- Component unmount.

Requirements:

- No document identity requests before activation.
- No iframe creation before activation and successful resolution.
- Cancel or invalidate pending operations when the preview closes.
- Do not allow stale responses to reopen a closed preview.
- Remove the iframe immediately on dismissal.
- Do not retain inactive viewers.
- Do not repeatedly reload the same active viewer.
- Clean up timers and event handlers.
- Preserve existing stale-response guards.

Use existing cancellation capabilities where available.

Otherwise, implement generation or request identity guards.

Do not block the main search results while preview verification is running.

## 20. Viewer limitations and fallback

Always preserve the existing Open Document functionality.

Handle:

- Unsupported file type.
- Missing document identity.
- Invalid repository context.
- Inaccessible metadata.
- Failed identity verification.
- Unavailable resolver outcome.
- Browser embedding restrictions.
- Authentication limitations.
- Tenant policies.
- Sensitivity labels.
- Viewer errors.

Do not treat iframe load completion as proof that the document rendered successfully.

The parent application may not be able to inspect cross-origin viewer content or redirects.

Do not bypass browser security policies.

Do not claim that embedview constitutes a security-enforced read-only permission boundary.

Keep an accessible Open Document fallback available even when actual viewer success cannot be determined.

Do not repeatedly retry unavailable previews.

## 21. Security requirements

Preserve existing SharePoint permission trimming and delegated user authentication.

Use Common's approved-origin and trusted repository validation.

Do not introduce:

- Microsoft Graph permissions.
- Elevated application identities.
- Anonymous sharing links.
- Public Office viewer services.
- External rendering services.
- Arbitrary iframe destinations.
- Application-managed document downloads for rendering.
- Persistent document excerpts.
- Persistent trusted identity evidence.
- Document content in logs.
- Sensitive viewer URLs in logs.

Use existing SEARCH application logging conventions.

Record safe diagnostic categories and failure reasons only.

Do not weaken security requirements to complete implementation.

## 22. Styling requirements

Maintain the existing MADA visual identity.

Reuse the existing shared theme and scoped search CSS.

Do not change existing:

- Search input layout.
- Repository tabs.
- Investor filter panel.
- Result card colours.
- Metadata presentation.
- Navigation links.
- Paging controls.

Introduce only the additional styles required for:

- Content snippets.
- Keyword highlighting.
- Preview activation.
- Hover panel.
- Loading states.
- Unavailable states.
- Responsive positioning.

Keep styles scoped to the CentralSearch application.

Do not modify the central MADA theme unnecessarily.

## 23. Shared API boundaries

Reuse existing MADA_Common capabilities.

CentralSearch owns:

- Repository configuration interpretation.
- Search request-purpose planning.
- Result association.
- Summary retention policy.
- Authenticated identity orchestration.
- Preview activation.
- Hover panel UI.
- Iframe lifecycle.
- Application-specific diagnostics.

MADA_Common owns:

- Shared search request serialization.
- Highlighted summary parsing.
- Shared preview URL resolution.
- Shared URL and identity validation.

If a genuine missing shared capability prevents implementation:

1. Identify the exact missing public API.
2. Explain why existing Common capabilities cannot satisfy it.
3. Identify the minimum required shared enhancement.
4. Complete all independently implementable work.
5. Report the specific blocker.

Do not stop merely because live SharePoint verification cannot be executed from the development environment.

Use the confirmed REST evidence and representative synthetic transport fixtures to complete source implementation and automated validation.

Retain actual tenant verification as a live DEV acceptance gate.

## 24. Automated validation — GR-23

Complete all outstanding snippet tests.

Cover:

- Existing document-only searches.
- All-list searches.
- Mixed list and document searches.
- Multiple enabled document repositories.
- Enabled and disabled repositories in the same response.
- Raw summary discard.
- Parsed summary discard.
- Missing summaries.
- Malformed summaries.
- Numbered highlighting tags.
- Multiple highlighted terms.
- Unicode and Arabic content.
- Entity decoding compatibility.
- Highlighting enabled and disabled.
- Character truncation.
- Visual line-limit configuration.
- Missing configuration.
- Invalid configuration.
- Legacy Communication behaviour.
- Standalone Communication regression.
- Main request summary selection.
- Count request summary exclusion.
- Investor refiner summary exclusion.
- Correct optional length parameter usage.
- No additional per-document snippet requests.

## 25. Automated validation — GR-24 identity and resolver

Add focused tests for:

- Authenticated repository metadata verification.
- Source-web identity verification.
- Document library BaseTemplate verification.
- Trusted repository root validation.
- Repository cache scope.
- Cache expiry.
- Cache invalidation.
- Valid document GUID-to-path evidence.
- Incorrect document GUID.
- Incorrect document path.
- Incorrect repository.
- Incorrect source web.
- Parent-list mismatch.
- Similar repository path prefixes.
- Traversal and encoded separators.
- Spaces and Unicode file names.
- Moved or renamed documents.
- Missing metadata.
- Malformed metadata.
- Inaccessible documents.
- Unsupported file types.
- External or unapproved origins.
- Valid DOCX resolver integration.
- Valid PPTX resolver integration.
- Valid PDF resolver integration.
- Unavailable resolver outcomes.

Use the confirmed REST response shapes as the basis for representative synthetic fixtures.

Do not use confidential production document content in tests.

## 26. Automated validation — GR-24 hover lifecycle

Add focused tests for:

- Hover activation delay.
- Hover cancellation.
- Pointer movement into the panel.
- Pointer-leave grace period.
- Single active preview.
- Single active iframe.
- Rapid movement between results.
- Stale asynchronous identity responses.
- Closing during identity verification.
- Closing during viewer activation.
- Result change cleanup.
- Paging and sorting cleanup.
- Repository change cleanup.
- Component unmount cleanup.
- Keyboard activation.
- Touchscreen activation.
- Escape dismissal where supported.
- Close-button behaviour.
- Focus restoration.
- Existing title navigation.
- Responsive positioning.
- Viewer unavailable fallback.
- No identity requests before activation.
- No viewer requests before activation.

Use appropriate existing test infrastructure.

Do not claim browser interaction acceptance based solely on service-level tests.

## 27. Full regression validation

Extend the existing 149-test baseline.

Run the complete CentralSearch automated test suite.

Verify existing functionality:

- Standalone Communication Search.
- Global Search.
- Communication repository.
- Letter Management repository.
- Road Works repository.
- Generic list repositories.
- Generic document libraries.
- Native free-text search.
- Advanced keyword search.
- Investor filtering.
- Repository counts.
- Investor counts.
- Custom filters.
- Sorting.
- Paging.
- Existing result navigation.
- Configuration loading.
- Logging.
- Error handling.
- Security validation.

Review all changed baseline assertions.

Do not remove or weaken existing tests merely to achieve a passing suite.

## 28. Non-packaging production compilation

After completing source implementation and automated validation, execute all required non-packaging production compilation checks.

Include:

- TypeScript.
- Full applicable ESLint checks.
- Production webpack/bundling checks.
- Dependency verification.
- Common 2.6.0 compatibility.
- Existing SPFx production compilation validation.

Do not stop after targeted ESLint or Node tests alone.

Follow the existing historical archive integrity requirements and approved release governance.

Do not generate a versioned release package during this task.

If an environmental blocker prevents production compilation, report the exact command, error and required resolution.

Do not claim successful compilation if it was not executed.

## 29. Configuration handover

Provide complete ready-to-use configuration examples for:

1. DEV TESTDOCS repository with both features enabled.
2. Content snippets only.
3. Hover preview only.
4. Both features disabled.
5. Existing legacy repository configuration without either object.
6. Investor-Documents repository enablement.

The known DEV TESTDOCS repository baseline is:

```json
{
  "schemaVersion": 1,
  "code": "TESTDOCS",
  "enabled": true,
  "displayName": "Test Documents",
  "displayOrder": 50,
  "icon": "Document",
  "repositoryType": "DocumentLibrary",
  "listId": "72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2",
  "resultType": "Document",
  "managedProperties": {
    "subject": "Title",
    "investor": "MadaInvestorLookup"
  },
  "filters": [
    "investor"
  ],
  "navigation": {
    "mode": "DocumentPath"
  },
  "keywordSearchFields": [
    "subject",
    "investor"
  ]
}
```

Reconcile this known baseline against the current actual configuration contract before producing the final example.

Preserve all existing repository properties.

Do not invent actual production repository GUIDs or configuration values.

If the current Investor-Documents configuration is unavailable, provide an exact JSON fragment and explain where to insert it.

Do not modify live Application_Config.

## 30. Live DEV acceptance checklist

Prepare a concise, numbered acceptance checklist for the application owner.

Use the existing DEV document library and known documents:

- Advertising Contract.docx.
- Investor Portfolio.pptx.
- Road Works Overview.pdf.
- Media Expansion Proposal.docx.
- Asset Performance Report.pdf.

Include:

1. Actual SharePoint Search POST snippet-length parameter behaviour.
2. Indexed FileType, UniqueId, Path and source-web properties.
3. Authenticated repository metadata.
4. Authenticated source-web identity.
5. Office GUID-to-path verification.
6. Explicit repository membership where required.
7. Content snippets in selected document repositories.
8. Content snippets in mixed All results.
9. Keyword highlighting.
10. Word hover preview.
11. PowerPoint hover preview.
12. Direct PDF hover preview.
13. Hover activation delay.
14. Moving the pointer into the preview.
15. Scrolling and interacting with the viewer.
16. Closing and switching between previews.
17. Browser network requests before and after activation.
18. Count and refiner request property selection.
19. Disabled repository behaviour.
20. Restricted-user access.
21. Cross-site preview where approved.
22. Stale or moved document behaviour.
23. Existing Communication Search regression.
24. Existing Global Search regression.

Distinguish the successful owner-led REST and Embed web part tests from outstanding actual SPFx acceptance.

Do not claim live acceptance based on automated fixtures.

## 31. Documentation and backlog updates

Update:

`doc/GlobalSearch/SearchResult-Preview/06-Implementation-Progress.md`

Record the successful authenticated REST evidence supplied in Section 5.

Update the authoritative backlog entries:

- 024 / GR-23.
- 025 / GR-24.

Preserve permanent serial numbers and feature IDs.

Update applicable:

- Technical architecture documentation.
- Acceptance documentation.
- Configuration reference.
- Global Search user guide.
- Global Search administration guide.
- MADA_Common integration reference.
- Relevant AGENTS.md guidance.
- Changelog.
- Development history.

Document:

- Actual Common version.
- Final identity verification approach.
- Exact REST contracts used.
- Repository membership verification.
- Cache policy.
- Preview lifecycle.
- Configuration examples.
- Migration policy.
- Request-wide summary exposure.
- Browser limitations.
- Security limitations.
- Actual automated test results.
- Production compilation results.
- Outstanding live DEV acceptance.

Preserve historical records and release governance.

Do not mark either feature as DEV accepted or production ready until the corresponding gates have actually passed.

## 32. Required implementation sequence

Complete the remaining work in this order:

1. Review existing partial implementation.
2. Verify installed Common 2.6.0 contracts.
3. Complete outstanding GR-23 source changes.
4. Complete documentPreview configuration support.
5. Implement authenticated repository metadata verification.
6. Implement authenticated source-web verification.
7. Implement document GUID-to-path verification.
8. Implement additional repository membership verification where required.
9. Implement bounded repository metadata caching.
10. Integrate the Common preview resolver.
11. Implement the accessible hover panel.
12. Complete asynchronous lifecycle handling.
13. Complete GR-23 and GR-24 automated tests.
14. Run full regression validation.
15. Run non-packaging production compilation.
16. Update documentation and backlog.
17. Provide ready-to-use configuration examples.
18. Provide the live DEV acceptance checklist.
19. Present the combined DEV build readiness assessment.

Do not stop after individual stages unless a genuine technical or security blocker prevents further work.

Complete all independently implementable functionality.

## 33. Completion criteria

The expected outcome of this iteration is:

- Complete GR-23 source implementation.
- Complete GR-24 source implementation.
- Secure authenticated repository verification.
- Secure authenticated document identity verification.
- Common resolver integration.
- Accessible native hover panel.
- Single-viewer lifecycle management.
- Complete automated validation.
- Full regression validation.
- Successful non-packaging production compilation.
- Ready-to-use repository configuration examples.
- Updated documentation.
- Updated backlog.
- Combined DEV build readiness recommendation.

If a genuine blocker remains, provide:

- Exact failing operation.
- Exact error.
- Relevant source location.
- Missing capability or evidence.
- Why existing capabilities cannot resolve it.
- Minimum required corrective action.
- Independently completed work.

Avoid another generic partial implementation report without a specific actionable blocker.

## 34. Restrictions

Do not:

- Modify MADA_Common source or package.
- Modify other consuming applications.
- Reinstall or downgrade Common.
- Duplicate existing Common functionality.
- Modify live SharePoint configuration.
- Modify SharePoint search schema.
- Create new SharePoint lists.
- Request Microsoft Graph permissions.
- Introduce elevated identities.
- Bypass trusted identity validation.
- Introduce unrelated refactoring.
- Increment solution versions.
- Generate a versioned release package.
- Deploy.
- Commit or push.

## 35. Final consolidated implementation report

Provide one final report containing:

1. Verified installed MADA_Common version.
2. GR-23 implementation status.
3. GR-24 implementation status.
4. Source files modified.
5. Final configuration contract.
6. Main/count/refiner request changes.
7. Mixed-repository summary handling.
8. Authenticated repository verification.
9. Authenticated source-web verification.
10. Document GUID-to-path verification.
11. Repository membership verification.
12. Exact REST operations used.
13. Repository metadata cache policy.
14. Actual Common resolver integration.
15. Hover panel UI and lifecycle.
16. Security and performance controls.
17. Automated test results.
18. Full regression results.
19. TypeScript results.
20. ESLint results.
21. Non-packaging production compilation results.
22. Documentation and backlog updates.
23. Ready-to-use configuration examples.
24. Live DEV acceptance checklist.
25. Outstanding blockers or limitations.
26. Readiness for a combined versioned DEV build.

Complete both requirements wherever technically and securely possible.

Stop after implementation, validation and documentation.

Versioned DEV packaging and deployment will be authorized separately.
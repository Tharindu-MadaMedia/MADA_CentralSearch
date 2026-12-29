# MADA_CentralSearch — Implement GR-23 and GR-24 Using MADA_Common 2.6.0

## 1. Objective and authorization

Proceed with the complete CentralSearch source implementation of:

- 024 / GR-23 — Dynamic Document Content Snippets and Hit Highlighting.
- 025 / GR-24 — Native Document Hover Preview.

MADA_Common 2.6.0 has been installed manually by the application owner.

The technical assessment, architecture review and initial SharePoint proof-of-concept tests have been completed.

Implement both requirements in one development iteration, with independently configurable functionality and independently verifiable acceptance criteria.

Do not initiate another general assessment cycle.

Read all applicable AGENTS.md files before proceeding.

This task authorizes source implementation, automated validation and documentation. Versioned DEV packaging and deployment remain separate authorization steps.

## 2. Mandatory reference documents

Review the following CentralSearch documents:

`doc/GlobalSearch/SearchResult-Preview/03-Technical-Assessment-and-Architecture.md`

`doc/GlobalSearch/SearchResult-Preview/04-Backlog-and-Acceptance.md`

Also review the original proposal and proof-of-concept documentation in the same directory.

Review the authoritative backlog:

`doc/Prompts/GS-Phase-03/GlobalSearch-GenericRepository-Backlog-Phase03.md`

Review the released Common integration handover:

`D:\Development\SPFx\MADA_Common\docs\backlog\Central Search\GlobalSearch\12-Snippets-Preview-Handover.md`

Review the installed MADA_Common 2.6.0 public declarations, package metadata, exports and integration documentation.

The installed public contracts are authoritative. Do not invent API signatures based on earlier proposals.

## 3. Dependency verification

Verify:

- Installed mada-common version is 2.6.0.
- package.json references the correct approved package.
- package-lock.json resolves the correct package.
- Public declarations and runtime exports are available.
- No duplicate or conflicting Common versions exist.
- The cumulative upgrade from the previous installed version is compatible with CentralSearch.

Review the cumulative changes between 2.2.0 and 2.6.0.

Run the existing CentralSearch regression baseline before implementing the new features.

Do not reinstall, downgrade or modify MADA_Common without separate authorization.

If a genuine shared API gap exists, report it according to AGENTS.md. Do not create a duplicate local implementation.

## 4. Approved architectural decisions

Apply the following decisions:

1. Preserve the existing single scoped search request architecture.
2. Support content snippets in mixed list and document searches.
3. Accept request-wide summary retrieval as a presentation and retention consideration, not a repository-level security boundary.
4. Discard both raw and parsed summaries for ineligible results immediately after validated repository association.
5. Preserve standalone Communication Search behaviour.
6. Preserve the existing Global Search Communication repository snippet behaviour through a backward-compatible migration policy.
7. Disable new generic repository preview functionality by default.
8. Use the existing Common highlighting parser.
9. Use the Common native document preview resolver.
10. Keep the hover panel and application orchestration within CentralSearch.
11. Do not implement speculative technical metadata removal.
12. Do not introduce Graph permissions, public viewer services or elevated identities.

Document these decisions in the existing assessment and backlog records.

## 5. Repository configuration

Extend the existing repository JSON schema with two independent optional objects.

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

Preserve schemaVersion 1 if the additive contract remains compatible with the existing schema conventions.

Do not hardcode repository names, repository codes, list GUIDs or tenant URLs.

### Configuration validation

Apply the assessed defaults and inclusive limits:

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

Reject malformed or unsupported configuration using the existing safe configuration validation conventions.

Clamp actual popup dimensions to available viewport space.

Ensure existing repository JSON remains valid without modification.

Ensure configuration parsing, serialization, export and future administration functionality preserve both objects.

Do not implement an unrelated administration web part as part of this task.

## 6. Backward compatibility and migration

Standalone Communication Search must remain unchanged.

For the existing Communication repository within Global Search:

- When contentPreview is absent, preserve its legacy snippet behaviour.
- When explicitly enabled, apply the new snippet settings.
- When explicitly disabled, suppress snippets.
- Do not expand its existing behaviour unintentionally through mixed-search changes.

For generic document repositories:

- Absent contentPreview means disabled.
- Absent documentPreview means disabled.
- Explicit enablement activates the corresponding feature.

For generic list repositories:

- Do not activate document snippets or native document hover previews initially.

Document the migration requirements and any configuration updates needed to preserve existing production behaviour.

Do not modify live Application_Config.

## 7. GR-23 — Main search request planning

Correct the current behaviour that removes HitHighlightedSummary whenever a search includes both lists and document libraries.

Introduce or extend explicit request-purpose planning for:

- Main search results.
- Repository counts.
- Investor refiners.

For the main search:

- Request HitHighlightedSummary when at least one participating repository is eligible for snippets under the new or legacy policy.
- Preserve existing repository scope.
- Preserve native free-text search.
- Preserve advanced keyword processing.
- Preserve Investor filtering.
- Preserve custom filters.
- Preserve sorting and paging.
- Preserve result ranking.
- Preserve security trimming.

Do not introduce separate per-repository search requests or result merging.

SharePoint SelectProperties applies to the entire request.

The application must associate every result with its validated configured repository before deciding whether to retain or display its summary.

## 8. Snippet-length parameters

Use the installed MADA_Common 2.6.0 request contract:

```typescript
summaryLength?: number;
desiredSnippetLength?: number;
maxSnippetLength?: number;
```

Determine appropriate request-wide values from participating enabled repository configurations.

For repositories with different snippet limits, derive a bounded request-wide length sufficient for the largest applicable configured limit.

Each result card must independently enforce its own repository display limit.

Preserve existing request serialization when snippet-length parameters are not needed.

Do not assume SharePoint will return exactly the requested length.

The Common handover identifies an outstanding live verification requirement concerning SharePoint POST parameter casing and behaviour.

Retain this as an explicit DEV acceptance item.

Do not introduce a local alternative serializer.

## 9. Count and refiner optimization

Independent repository count and Investor refiner requests must not select:

- HitHighlightedSummary.
- HitHighlightedProperties when used only for snippet presentation.
- Preview-only identity properties that are unnecessary for the particular request.

Do not indiscriminately remove UniqueId, Path or other properties required by existing functionality.

Preserve:

- Count accuracy.
- Investor counts.
- Refiner scope.
- Existing filters.
- Partial-result handling.
- Existing stale-response protection.
- Existing cancellation behaviour.

Do not claim network-level cancellation unless the actual request transport supports it and it has been verified.

## 10. Result normalization and confidentiality

After validating repository association:

- Retain snippet content only for eligible repositories.
- Remove raw HitHighlightedSummary from ineligible result properties.
- Remove parsed highlightedSummary segments from ineligible results.
- Prevent unwanted summary content from entering application state, caches or UI models.
- Do not log or persist document excerpts.

Do not treat disabled preview configuration as a security boundary.

Document that SharePoint may still return summaries in the raw request-wide response for documents the current user is authorized to access.

Do not create additional network requests merely to retrieve snippets.

## 11. Content snippet presentation

Reuse the existing safe React rendering and MADA_Common parsed highlight segments.

Do not create a duplicate highlighting parser.

Requirements:

- Display the snippet below existing result metadata and above the navigation link.
- Preserve the current result card layout.
- Preserve repository-specific pastel colours and identification.
- Preserve existing title navigation.
- Highlight matching terms using existing MADA styling.
- Respect highlightKeywords configuration.
- Enforce maxLength using Unicode-safe truncation.
- Preserve highlight segment boundaries where possible.
- Apply configured maxLines using appropriate CSS line clamping.
- Do not display an empty snippet section.
- Do not fabricate missing summaries.
- Normalize whitespace conservatively.
- Preserve legitimate contract numbers, dates, GUIDs and business references.
- Do not use dangerouslySetInnerHTML.

Account for the documented Common 2.6.0 entity decoding behaviour.

Do not decode entities a second time.

Do not remove technical-looking fragments unless a separately approved and reliably evidenced rule exists.

## 12. GR-24 — Native document preview resolver

Use the installed public Common API:

```typescript
resolveMadaDocumentPreview(
  input: IMadaDocumentPreviewInput
): MadaDocumentPreviewOutcome
```

Read the actual installed public input and outcome declarations.

Do not implement WOPI URL construction independently within CentralSearch.

The verified viewer strategies are:

| File type | Viewer |
|---|---|
| DOCX | Native SharePoint WOPI embedview |
| PPTX | Native SharePoint WOPI embedview |
| PDF | Direct document URL |

Do not use WOPI for PDF files.

Excel and other unverified file types remain unsupported.

Unsupported or unavailable previews must preserve existing document navigation.

## 13. Trusted repository and document identity

This is a mandatory security requirement.

The Common resolver requires trusted repository context and, for Office previews, caller-verified GUID-to-path identity.

Inspect the actual installed resolver contract and determine the required evidence.

Establish trusted repository metadata using existing authenticated SharePoint transport and shared capabilities where available.

Potential required metadata includes:

- Repository ListId.
- Source web URL.
- Library root URL.
- Document UniqueId.
- Document Path.
- Indexed FileType.
- Source WebId.
- Indexed SPWebUrl, where available and verified.

Do not assume indexed SPWebUrl alone is authoritative.

Do not infer source web by splitting the document path.

Do not substitute ListItemID for UniqueId.

Do not fabricate a verified identity flag merely to satisfy the resolver.

An indexed GUID and Path appearing in the same search result do not automatically establish the caller-verified identity required by Common.

Where necessary, perform a bounded authenticated document identity verification on demand after preview activation.

Prefer existing Common and SharePoint transport capabilities.

Repository-level metadata may be reused in bounded session memory when appropriate, subject to existing security and refresh conventions.

Do not perform identity verification requests for every search result during normal rendering.

For stale, moved, renamed, inaccessible or inconsistent documents, fail safely and retain the existing Open Document link.

If trusted identity cannot be established, do not construct or display the viewer.

Do not weaken Common validation or bypass its resolver.

## 14. Hover panel implementation

Implement the classic SharePoint Search-style document hover experience.

The preview should appear beside the document title or result card without changing the underlying search layout.

Requirements:

- Activate after the pointer remains over the document title for the configured delay.
- Default activation delay is 700 milliseconds.
- Default panel dimensions are 420 × 480 pixels.
- Preserve title click navigation.
- Position to the right or left depending on available viewport space.
- Reposition when required near viewport edges.
- Avoid clipping by SharePoint web part containers.
- Support movement from the title into the preview.
- Provide a short pointer-leave grace period.
- Allow scrolling and interaction inside the iframe.
- Keep the panel open while interacting with the preview.
- Close when the pointer leaves both the title and panel.
- Provide a visible close button.
- Provide an explicit Preview action for keyboard and touchscreen users.
- Support Escape dismissal where browser focus permits.
- Restore focus appropriately after explicit activation.
- Support responsive behaviour on smaller screens.

Use the existing Fluent UI 8 Callout/Layer infrastructure where suitable.

Do not introduce unnecessary dependencies.

The hover panel must remain within CentralSearch, not MADA_Common.

## 15. Preview lifecycle and performance

Maintain a maximum of one active preview panel and one active iframe.

Requirements:

- No iframe creation during normal search result rendering.
- No viewer requests before activation.
- Cancel pending hover timers when the pointer moves away.
- Cancel or invalidate pending identity verification when moving between results.
- Prevent stale asynchronous results from opening an outdated preview.
- Remove the iframe when the preview closes.
- Close the preview when search results change.
- Close on paging, sorting, filtering and repository changes.
- Clean up timers, event handlers and pending operations on unmount.
- Avoid repeated viewer reloads while the pointer remains within the active preview.
- Do not retain inactive document iframes.

If asynchronous identity verification is required, show a lightweight loading state inside the preview panel.

Do not block the main search result list while loading a preview.

## 16. Viewer failure and fallback

Always preserve the existing Open Document functionality.

Handle:

- Unsupported file type.
- Missing document identity.
- Invalid repository relationship.
- Missing trusted source web.
- Inaccessible document.
- Identity verification failure.
- Invalid preview resolver outcome.
- Browser embedding restrictions.
- Authentication or tenant policy limitations.

Do not treat iframe load completion as proof that the document rendered successfully.

Cross-origin iframe contents and redirects may not be inspectable.

Do not introduce unsupported cross-origin DOM access or attempt to bypass browser security policies.

Keep an accessible Open Document fallback available even when actual viewer success cannot be detected.

Do not automatically retry repeatedly.

## 17. Security

Preserve all existing SharePoint permission trimming and delegated user authentication.

Do not introduce:

- Microsoft Graph permissions.
- Elevated application identities.
- Anonymous sharing links.
- Public Office viewer services.
- External document rendering services.
- Arbitrary iframe destinations.
- Client-side document downloads for rendering.
- Persistent document excerpts.
- Document content in application logs.

Use the Common resolver's approved-origin and trusted repository validation.

Do not log document content, raw summary markup, sensitive viewer URLs or document credentials.

Use existing SEARCH application logging conventions with safe diagnostic information.

## 18. Styling

Maintain the current MADA visual identity.

Reuse the existing shared theme and scoped search CSS.

Do not redesign the search page.

Do not change existing:

- Search input layout.
- Repository tabs.
- Investor filter panel.
- Result card colours.
- Existing metadata presentation.
- Navigation links.
- Paging controls.

Only introduce the additional styles required for:

- Content snippet presentation.
- Keyword highlighting.
- Preview activation.
- Hover panel.
- Loading and unavailable states.
- Responsive positioning.

Keep styles scoped to the CentralSearch application.

Do not modify the central MADA theme unnecessarily.

## 19. Automated validation

Implement and execute focused tests covering both requirements.

### GR-23 tests

- Existing document-only search.
- All-list search.
- Mixed list and document search.
- Multiple enabled document repositories.
- Enabled and disabled repositories in the same response.
- Raw and parsed summary discard.
- Missing and malformed summaries.
- Numbered highlighting tags.
- Multiple highlighted terms.
- Unicode and Arabic content.
- Entity decoding compatibility.
- Highlighting enabled and disabled.
- Character truncation.
- Visual line-limit configuration.
- Missing configuration.
- Invalid configuration.
- Legacy Communication snippet behaviour.
- Main request summary selection.
- Count request summary exclusion.
- Investor refiner summary exclusion.
- Correct optional length parameter usage.
- No additional per-document snippet requests.

### GR-24 tests

- Valid DOCX resolver integration.
- Valid PPTX resolver integration.
- Valid PDF resolver integration.
- Unsupported file type.
- Missing or malformed document identity.
- Untrusted source web.
- Invalid repository relationship.
- Stale or moved document.
- GUID-to-path mismatch.
- Similar repository path-prefix rejection.
- External or unapproved origin.
- Hover activation delay.
- Hover cancellation.
- Pointer movement into the panel.
- Single active iframe.
- Rapid movement between document titles.
- Stale asynchronous identity response.
- Closing during identity verification.
- Result change cleanup.
- Keyboard and touchscreen activation.
- Escape and close button.
- Existing title navigation.
- Responsive positioning.
- Viewer unavailable fallback.
- No viewer or identity requests before activation.

Use synthetic fixtures without confidential document content.

## 20. Full regression validation

Run the complete existing CentralSearch automated test suite.

Verify:

- Standalone Communication Search.
- Global Search.
- Existing Communication repository.
- Letter Management repository.
- Road Works repository.
- Generic list repositories.
- Generic document libraries.
- Advanced keyword search.
- Native free-text search.
- Investor filtering.
- Repository counts.
- Investor counts.
- Custom filters.
- Sorting.
- Paging.
- Existing result navigation.
- Configuration loading.
- Existing application logging.
- Error handling.
- Existing security validation.

Run all applicable TypeScript, lint, dependency and non-packaging production compilation checks.

Do not claim successful checks that were not executed.

Preserve existing historical archive integrity requirements.

## 21. Live DEV acceptance preparation

Prepare a concise, step-by-step manual acceptance checklist for the application owner.

Use the existing DEV test document library and its known documents:

- Advertising Contract.docx.
- Investor Portfolio.pptx.
- Road Works Overview.pdf.
- Media Expansion Proposal.docx.
- Asset Performance Report.pdf.

Include verification of:

1. Actual Search POST snippet-length parameter behaviour.
2. Indexed FileType, UniqueId, Path and source-web identity.
3. Trusted repository metadata.
4. Office GUID-to-path identity verification.
5. Content snippets in selected document repositories.
6. Content snippets in mixed All results.
7. Word hover preview.
8. PowerPoint hover preview.
9. Direct PDF hover preview.
10. Hover delay and interaction.
11. Browser network requests before and after activation.
12. Count and refiner request property selection.
13. Disabled repository behaviour.
14. Restricted-user access.
15. Cross-site preview where approved.
16. Existing Communication Search regression.
17. Existing search functionality regression.

Distinguish automated validation from live SharePoint acceptance.

Do not claim the previous Embed web part tests establish SPFx hover acceptance.

## 22. Configuration handover

Provide complete ready-to-use repository JSON examples for enabling both capabilities.

Use the actual existing repository schema and preserve all existing properties.

Provide:

- DEV TESTDOCS example.
- Investor-Documents configuration example based on its actual existing configuration, if available.
- Content snippets only.
- Hover preview only.
- Both features enabled.
- Both features disabled.
- Legacy configuration without either object.

Do not invent actual production repository GUIDs or configuration values.

If the existing Investor-Documents configuration is unavailable, provide an exact JSON fragment and explain where to insert it.

No live configuration changes are authorized.

## 23. Documentation and backlog updates

Update the authoritative backlog entries:

- 024 / GR-23.
- 025 / GR-24.

Preserve permanent serial numbers and feature IDs.

Update:

- Technical architecture documentation.
- Configuration reference.
- Global Search user guide.
- Global Search administration guide.
- MADA_Common integration reference.
- Relevant AGENTS.md guidance.
- Implementation and acceptance documentation.
- Existing changelog and development history.

Record the actual MADA_Common version used.

Document:

- Migration policy.
- Request-wide summary exposure.
- Trusted identity requirements.
- Supported viewer types.
- Performance behaviour.
- Browser limitations.
- Known snippet metadata limitations.
- Outstanding live verification.

Do not mark either feature as DEV accepted or production ready until the corresponding gates have actually passed.

## 24. Implementation sequencing

Complete the following in one authorized source implementation iteration:

1. Verify MADA_Common 2.6.0 integration.
2. Run existing regression baseline.
3. Extend repository configuration.
4. Implement main/count/refiner request planning.
5. Implement mixed-repository snippet normalization.
6. Complete snippet presentation.
7. Establish trusted document identity orchestration.
8. Integrate Common preview resolver.
9. Implement native hover panel.
10. Complete automated tests.
11. Run full regression and non-packaging production compilation.
12. Update documentation and backlog.
13. Prepare live DEV acceptance checklist.

Do not stop after each independently implementable stage merely to request another approval.

If a genuine blocker prevents secure hover preview implementation, complete all independently implementable GR-23 work and report the exact GR-24 blocker.

Do not bypass security validation to complete the task.

## 25. Restrictions

Do not:

- Modify MADA_Common source.
- Modify other consuming applications.
- Introduce a duplicate Common service.
- Modify live SharePoint configuration.
- Modify SharePoint search schema.
- Create new SharePoint lists.
- Request Graph permissions.
- Introduce unrelated refactoring.
- Increment solution versions.
- Generate a versioned release package.
- Deploy.
- Commit or push.

## 26. Final implementation report

Provide one consolidated report containing:

1. Verified installed MADA_Common version.
2. Dependency compatibility results.
3. GR-23 implementation status.
4. GR-24 implementation status.
5. Source files modified.
6. Final repository configuration contract.
7. Main/count/refiner request changes.
8. Mixed-repository summary handling.
9. Trusted repository and document identity verification approach.
10. Actual Common resolver integration.
11. Hover panel lifecycle and UI behaviour.
12. Security and performance controls.
13. Automated test results.
14. Full regression results.
15. TypeScript, lint and production compilation results.
16. Documentation and backlog updates.
17. Ready-to-use configuration examples.
18. Outstanding live DEV acceptance.
19. Any blockers or limitations.
20. Readiness for a combined versioned DEV build.

Complete both requirements wherever technically and securely possible.

Stop after implementation, validation and documentation.

DEV packaging will be authorized separately.
# MADA_CentralSearch — Final GR-23 and GR-24 Validation and Combined DEV Build Readiness

## 1. Objective and authorization

Complete the final source validation and establish combined DEV build readiness for:

- 024 / GR-23 — Dynamic Document Content Snippets and Hit Highlighting.
- 025 / GR-24 — Native Document Hover Preview.

Both source implementation paths are now implemented.

The application owner has completed all requested manual SharePoint REST proof-of-concept verification, including individual and bulk authenticated list-item File expansion.

Do not restart implementation or repeat the general technical assessment.

This task authorizes:

- Final source review.
- Completion of outstanding automated tests.
- Correction of defects identified during validation.
- Full regression testing.
- Non-packaging production compilation.
- Documentation and backlog updates.
- Combined DEV build readiness assessment.

Versioned DEV packaging and deployment remain separate authorization steps.

Read all applicable AGENTS.md files before proceeding.

Complete the remaining validation in one iteration.

## 2. Mandatory reference documents

Review:

- `doc/GlobalSearch/SearchResult-Preview/03-Technical-Assessment-and-Architecture.md`
- `doc/GlobalSearch/SearchResult-Preview/04-Backlog-and-Acceptance.md`
- `doc/GlobalSearch/SearchResult-Preview/06-Implementation-Progress.md`
- `doc/GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md`

Review the authoritative backlog:

`doc/Prompts/GS-Phase-03/GlobalSearch-GenericRepository-Backlog-Phase03.md`

Review the released Common integration handover:

`D:\Development\SPFx\MADA_Common\docs\backlog\Central Search\GlobalSearch\12-Snippets-Preview-Handover.md`

Review the actual installed MADA_Common 2.6.0 public declarations and runtime exports.

Review the existing implementation, particularly:

`src/webparts/madaCentralSearch/DocumentPreviewService.ts`

Also inspect the actual search request planning, repository configuration, result normalization, snippet presentation and hover panel implementation.

The current source and installed public contracts are authoritative.

## 3. Current implementation baseline

The latest implementation report confirms:

- MADA_Common 2.6.0 is installed.
- GR-23 source paths are implemented.
- GR-24 source paths are implemented.
- Configurable document snippets are implemented.
- Mixed-repository summary selection is implemented.
- Ineligible raw and parsed summaries are discarded.
- Count and refiner requests exclude summary and preview-only properties.
- Authenticated current-web and repository verification is implemented.
- Document identity is verified through the configured library's list item.
- Office GUID-to-path identity is verified.
- Common preview resolver is integrated.
- On-demand hover preview panel is implemented.
- One active viewer is maintained.
- Stale verification responses are invalidated.
- Open Document fallback is retained.
- Identity evidence is not cached.
- Cross-web discovery fails closed.
- Full Node regression suite passed 156 tests.
- TypeScript compilation passed.
- ESLint passed.
- Production webpack compilation passed.
- `npx heft test --production` completed successfully.
- The Heft Jest phase discovered zero tests.

Outstanding items reported:

- Incomplete automated interaction test matrix.
- Incomplete adversarial security test matrix.
- Live authenticated list-item File expansion verification.
- Live SPFx rendering.
- Restricted-user behaviour.
- Actual SharePoint Search POST snippet-length parameter behaviour.

The owner has now completed the outstanding manual File expansion verification.

Use the evidence in Sections 4–8 to close that manual proof-of-concept item.

Do not claim that actual deployed SPFx acceptance has been completed.

## 4. Confirmed DEV environment and repository evidence

Environment:

```text
https://mmediadxb.sharepoint.com/sites/ComOpsDev
```

Document library:

```text
Search-Test-Documents
```

Library GUID:

```text
72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2
```

The owner previously executed the following authenticated repository metadata request successfully:

```text
/_api/web/lists(guid'72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2')?$select=Id,Title,BaseTemplate,RootFolder/ServerRelativeUrl&$expand=RootFolder
```

Actual returned values, transcribed from the successful SharePoint Atom XML response:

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

- Authenticated repository identity.
- Document library BaseTemplate.
- Actual library root.
- Availability of repository metadata through SharePoint REST.

Do not infer the library root from indexed document paths.

## 5. Confirmed authenticated source-web identity

The owner successfully executed:

```text
/_api/web?$select=Id,Url,ServerRelativeUrl
```

Actual returned values:

```json
{
  "Id": "b49f428c-1a0d-4e09-8f57-503bd5ae2821",
  "ServerRelativeUrl": "/sites/ComOpsDev",
  "Url": "https://mmediadxb.sharepoint.com/sites/ComOpsDev"
}
```

This confirms that authenticated source-web identity can be established directly through SharePoint REST.

Do not infer source-web identity by splitting document paths.

## 6. Confirmed individual document identity

The owner previously completed authenticated file identity verification for Advertising Contract.docx.

Actual returned values:

```json
{
  "Exists": true,
  "Name": "Advertising Contract.docx",
  "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments/Advertising Contract.docx",
  "UniqueId": "3d2eb9a3-61f7-42d6-85b6-52d982c3919f"
}
```

The document GUID and path match the previously retrieved indexed Search REST identity.

The document path belongs to the authenticated library root.

This established the feasibility of authenticated GUID-to-path verification.

## 7. NEW — Successful individual list-item File expansion

The owner has successfully executed the exact candidate authenticated list-item File expansion request:

```text
https://mmediadxb.sharepoint.com/sites/ComOpsDev/_api/web/lists(guid'72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2')/items(3)?$select=Id,File/UniqueId,File/Name,File/ServerRelativeUrl,File/Exists&$expand=File
```

Actual returned values, transcribed from the successful Atom XML response:

```json
{
  "Id": 3,
  "ID": 3,
  "File": {
    "Exists": true,
    "Name": "Advertising Contract.docx",
    "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments/Advertising Contract.docx",
    "UniqueId": "3d2eb9a3-61f7-42d6-85b6-52d982c3919f"
  }
}
```

The returned File resource is explicitly identified through:

```text
Web/Lists(guid'72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2')/Items(3)/File
```

The returned document UniqueId and current path match the previously verified document identity.

This confirms:

- Authenticated list-item lookup.
- File expansion availability.
- Repository membership through the configured library endpoint.
- File existence.
- File.UniqueId availability.
- File.ServerRelativeUrl availability.
- GUID-to-path consistency.

The Atom entry identifier is not the document File.UniqueId.

Do not use the outer Atom entry ID or numeric ListItemID as the WOPI document GUID.

## 8. NEW — Successful bulk File expansion for all five documents

The owner has also successfully executed:

```text
https://mmediadxb.sharepoint.com/sites/ComOpsDev/_api/web/lists(guid'72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2')/items?$select=Id,File/UniqueId,File/Name,File/ServerRelativeUrl,File/Exists&$expand=File&$top=10
```

The actual Atom XML response returned five entries.

The following JSON represents the actual returned field values, transcribed from that response:

```json
[
  {
    "Id": 1,
    "File": {
      "Exists": true,
      "Name": "Asset Performance Report.pdf",
      "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments/Asset Performance Report.pdf",
      "UniqueId": "6a7336fa-557f-4f11-b671-b46f4576a512"
    }
  },
  {
    "Id": 2,
    "File": {
      "Exists": true,
      "Name": "Investor Portfolio.pptx",
      "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments/Investor Portfolio.pptx",
      "UniqueId": "8ed92277-f9ff-4016-b42d-47188211bdb4"
    }
  },
  {
    "Id": 3,
    "File": {
      "Exists": true,
      "Name": "Advertising Contract.docx",
      "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments/Advertising Contract.docx",
      "UniqueId": "3d2eb9a3-61f7-42d6-85b6-52d982c3919f"
    }
  },
  {
    "Id": 4,
    "File": {
      "Exists": true,
      "Name": "Media Expansion Proposal.docx",
      "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments/Media Expansion Proposal.docx",
      "UniqueId": "1334525e-3e39-4fa2-b0d9-81272c56e7bb"
    }
  },
  {
    "Id": 5,
    "File": {
      "Exists": true,
      "Name": "Road Works Overview.pdf",
      "ServerRelativeUrl": "/sites/ComOpsDev/SearchTestDocuments/Road Works Overview.pdf",
      "UniqueId": "3af33ddf-7f24-4fb3-a636-efe6eb79948a"
    }
  }
]
```

Validation of the actual responses confirms:

- Five list items returned.
- Five File expansions returned.
- Five File.Exists values are true.
- Five distinct valid document File.UniqueId values.
- Five document paths within the verified library root.
- Two DOCX documents.
- One PPTX document.
- Two PDF documents.
- Consistent Advertising Contract identity between individual and bulk responses.

The authenticated REST verification now covers all three initially supported file types.

Record the individual and bulk verification as successful owner-led manual DEV evidence.

The bulk request is for manual verification only.

Do not change the application to perform bulk identity verification.

Retain the existing on-demand, document-specific verification architecture.

Do not hardcode any of these environment-specific values in application source.

## 9. Confirmed native document viewer proof of concept

The owner previously verified:

### DOCX

Native SharePoint WOPI embedview successfully rendered Word documents in the browser and the modern SharePoint Embed web part.

### PPTX

Native SharePoint WOPI embedview successfully rendered PowerPoint in the modern SharePoint Embed web part.

### PDF

WOPI embedview redirected PDF requests to the document library.

Direct document URL embedding successfully rendered both test PDF documents.

Therefore, preserve the following viewer strategy:

| File type | Viewer |
|---|---|
| DOCX | Native WOPI embedview |
| PPTX | Native WOPI embedview |
| PDF | Direct document Path URL |
| Other formats | Existing Open Document fallback |

Do not introduce support for unverified file formats.

No additional Microsoft Graph permissions were required for the successful manual tests.

## 10. Evidence limitations

The manual SharePoint verification is now complete for the current DEV repository and current authenticated user.

However, the owner supplied Atom XML responses.

These responses establish the feasibility of the REST contracts and the actual returned field values.

They do not independently establish:

- Actual deployed SPFx JSON response normalization.
- Restricted-user behaviour.
- Cross-web discovery.
- Actual SPFx hover interaction.
- Browser-specific iframe behaviour.
- Live Search POST snippet-length parameter behaviour.
- Moved-document and renamed-document behaviour in the deployed application.

Use representative synthetic JSON transport fixtures for automated validation.

Do not claim live SPFx acceptance based on manual XML responses.

No additional manual REST proof-of-concept requests are required before DEV packaging unless a genuine discrepancy is identified in the implemented REST contract.

## 11. Reconcile implementation with verified REST contracts

Review the actual `DocumentPreviewService.ts` implementation.

Confirm that its authenticated list-item File expansion request is compatible with the verified REST operation.

Verify:

- Correct authenticated source-web context.
- Correct configured ListId.
- Correct numeric ListItemID.
- Correct File expansion.
- Correct selected properties.
- Correct use of File.UniqueId.
- Correct File.Exists validation.
- Correct File.Name handling.
- Correct File.ServerRelativeUrl handling.
- Correct current document path comparison.
- Correct repository membership validation.
- Correct source-web validation.
- Correct repository BaseTemplate validation.
- Correct approved-origin validation.
- Correct handling of SharePoint JSON response formats.
- Correct handling of missing or malformed response fields.

Where the actual implementation differs from the verified REST operation, establish whether the difference is intentional and compatible.

Correct genuine defects.

Do not unnecessarily rewrite working code.

Do not introduce another generic assessment cycle.

## 12. Accepted initial implementation boundaries

The following implementation decisions are accepted for this initial release:

- No trusted identity evidence caching.
- Current-web repository verification.
- Cross-web discovery fails closed.
- Authenticated document identity verification occurs only on preview activation.
- No document-specific identity requests during normal result rendering.
- Maximum one active preview panel.
- Maximum one active iframe.
- Existing Open Document fallback.
- Existing Common 2.6.0 resolver.
- Existing single scoped main search architecture.
- Existing MADA styling.

Do not introduce caching or cross-web discovery enhancements during this final validation iteration.

Document these as deliberate initial implementation boundaries.

Cross-web preview support may be considered as a separate future enhancement if required.

## 13. Verify MADA_Common integration

Confirm:

- Installed version is 2.6.0.
- Only one mada-common version is installed.
- package.json and package-lock.json are consistent.
- Public declarations match the installed package.
- Runtime exports are available.
- Existing Common consumers within CentralSearch remain compatible.

Verify the actual resolver integration:

```typescript
resolveMadaDocumentPreview(
  input: IMadaDocumentPreviewInput
): MadaDocumentPreviewOutcome
```

Do not create a duplicate local resolver.

Do not independently construct WOPI URLs outside the approved Common resolver.

Do not fabricate caller-verified identity evidence.

Do not modify or reinstall MADA_Common.

## 14. Complete GR-23 automated validation

Reconcile the existing automated tests against the approved acceptance plan.

Add missing focused tests covering:

### Configuration

- Absent contentPreview configuration.
- Explicitly disabled configuration.
- Explicitly enabled configuration.
- Default values.
- Minimum and maximum accepted values.
- Invalid configuration.
- Existing repository JSON compatibility.
- Independent contentPreview and documentPreview settings.

### Search request planning

- Document-only searches.
- All-list searches.
- Mixed list and document searches.
- Multiple enabled document repositories.
- Enabled and disabled repositories in the same response.
- Correct main request summary selection.
- Correct optional snippet-length parameters.
- Count request summary exclusion.
- Investor refiner summary exclusion.
- Preview-only property exclusion where appropriate.
- No additional per-document snippet requests.

### Result normalization

- Correct repository association.
- Raw summary discard for ineligible results.
- Parsed summary discard for ineligible results.
- Missing summaries.
- Malformed summaries.
- No unwanted summary retention in application result models.
- Existing permission trimming behaviour.

### Presentation

- Safe React text rendering.
- Highlighting enabled.
- Highlighting disabled.
- Numbered highlighting tags.
- Multiple highlighted terms.
- Unicode and Arabic content.
- Unicode-safe character truncation.
- Configured visual line limits.
- Missing summary creates no empty section.
- Entity decoding occurs only through the established Common contract.
- No second entity decoding.
- Preservation of legitimate business references, dates and GUID-like identifiers.
- No speculative technical metadata removal.

### Compatibility

- Existing standalone Communication Search.
- Legacy Global Search Communication snippet behaviour.
- Existing document repository navigation.
- Existing generic list behaviour.

Reuse existing Common parser coverage where appropriate.

Verify CentralSearch integration behaviour independently.

Do not duplicate the Common parser.

## 15. Complete GR-24 adversarial identity tests

Add missing automated tests for:

### Repository and source-web identity

- Incorrect source WebId.
- Incorrect repository ListId.
- Incorrect BaseTemplate.
- Incorrect ListItemID.
- Missing source-web metadata.
- Missing repository metadata.
- Malformed metadata.
- Repository not found.
- Cross-web result.
- Similar library root prefixes.
- Incorrect repository membership.

### File identity

- Missing File expansion.
- Null File object.
- File.Exists false.
- Missing File.UniqueId.
- Malformed document GUID.
- GUID mismatch.
- File.Name mismatch where relevant.
- Current document path mismatch.
- Moved document.
- Renamed document.
- Document not found.
- Access denied.

### URL and path security

- HTTP URL.
- External origin.
- Unapproved SharePoint origin.
- URL credentials.
- Path traversal.
- Encoded path separators.
- Double-encoded paths.
- Similar repository root prefixes.
- Legitimate spaces in filenames.
- Legitimate Unicode filenames.
- Malformed URLs.
- File extension mismatch.
- Unsupported file type.

### Common resolver integration

- Valid DOCX outcome.
- Valid PPTX outcome.
- Valid PDF outcome.
- Unavailable resolver outcome.
- Missing required trusted context.
- Invalid caller-verified identity.

Verify that invalid, stale, inconsistent or inaccessible identity evidence never results in iframe creation.

Do not weaken security validation to make a preview available.

Use representative synthetic fixtures based on the owner-verified response shapes.

Do not use confidential production document content.

## 16. Complete GR-24 interaction and lifecycle tests

Review the current hover panel and asynchronous lifecycle implementation.

Add meaningful automated coverage for:

- No identity verification requests during initial result rendering.
- No viewer requests during initial result rendering.
- No iframe before activation.
- Configured hover activation delay.
- Pointer leaving before activation.
- Cancellation of pending hover timers.
- Rapid movement between document titles.
- Pointer movement from title into preview.
- Pointer-leave grace period.
- One active preview panel.
- One active iframe.
- Closing during identity verification.
- Stale asynchronous verification responses.
- Preventing a closed preview from reopening.
- Switching between document previews.
- Closing on new search execution.
- Closing on repository changes.
- Closing on Investor filter changes.
- Closing on custom filter changes.
- Closing on sorting.
- Closing on paging.
- Closing on result refresh.
- Component unmount cleanup.
- Explicit keyboard activation.
- Touch-compatible preview activation.
- Visible close-button behaviour.
- Escape dismissal where browser focus permits.
- Focus restoration.
- Existing title click navigation.
- Unavailable preview fallback.
- Removal of the iframe on dismissal.
- No repeated viewer reload while interacting with the active preview.

Use existing test infrastructure wherever possible.

Where feasible, test actual component interaction.

Do not describe service-level or state-machine tests as actual browser interaction tests.

If a browser-dependent interaction cannot be automatically tested with the current infrastructure:

1. Identify the specific interaction.
2. Explain the infrastructure limitation.
3. Document the automated coverage that does exist.
4. Add the outstanding interaction to the live DEV acceptance checklist.

Do not introduce unnecessary test dependencies without approval.

Do not treat the Heft Jest phase finding zero tests as successful browser interaction validation.

## 17. Security and confidentiality validation

Verify:

- Existing delegated SharePoint authentication is preserved.
- No Microsoft Graph permissions are introduced.
- No elevated application identities are introduced.
- No anonymous sharing links are created.
- No arbitrary iframe destinations are accepted.
- No public document rendering services are introduced.
- No document content is written to application logs.
- No sensitive viewer URLs are written to application logs.
- No persistent identity evidence is stored.
- No persistent document excerpts are stored.
- Disabled repositories do not retain unwanted raw or parsed summaries in application result models.
- Existing SharePoint permission trimming is preserved.
- Cross-web results fail closed.
- Invalid repository or document identity fails closed.

Preserve the accepted single-search-request architecture.

Document that request-wide summary retrieval may return summaries for authorized documents belonging to repositories where display is disabled.

Repository-level snippet disablement is a presentation and retention control, not a server-side confidentiality boundary.

Do not introduce separate repository search requests or result merging.

## 18. Performance validation

Verify:

- No document identity requests before preview activation.
- No viewer requests before preview activation.
- No iframe before successful identity verification and resolver completion.
- No stale response can create an outdated viewer.
- Maximum one active iframe.
- Main search results are not blocked by preview verification.
- Independent count and refiner requests exclude unnecessary summary properties.
- No bulk identity verification is introduced.
- No additional per-document snippet retrieval is introduced.
- No unnecessary repeated preview requests while the same preview remains active.

Retain the current no-cache approach.

Actual preview latency and network request counts must be verified during live DEV acceptance.

## 19. Viewer fallback and browser limitations

Verify that the existing Open Document functionality remains available.

Handle:

- Unsupported document types.
- Missing document identity.
- Invalid repository context.
- Inaccessible metadata.
- Resolver unavailable outcomes.
- Browser iframe restrictions.
- Authentication limitations.
- Viewer errors.
- Tenant policy restrictions.

Do not treat iframe load completion as proof of successful document rendering.

Do not claim that cross-origin iframe contents or redirects can always be inspected.

Do not bypass browser security policies.

Do not claim that embedview constitutes a security-enforced read-only permission boundary.

Keep the fallback available even when actual rendering success cannot be determined.

## 20. Full regression validation

The existing Node regression baseline is 156 passing tests.

Run the complete Node regression suite, including all newly added tests.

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
- Existing navigation.
- Configuration loading.
- Logging.
- Error handling.
- Existing security validation.

Do not remove or weaken existing tests merely to obtain a passing suite.

Review any changed baseline assertions.

Report actual test counts and failures.

## 21. Non-packaging production compilation

Run:

```text
npx heft test --production
```

Also run all other mandatory validation commands required by AGENTS.md and the established release process.

Verify:

- TypeScript compilation.
- Full applicable ESLint checks.
- Production webpack compilation.
- Dependency consistency.
- Common 2.6.0 compatibility.
- Existing SPFx production compilation.

Report each result separately.

If the Heft Jest phase still discovers zero tests, explicitly report zero discovered tests.

Do not claim that Jest interaction tests passed when no tests were executed.

If an environmental blocker prevents a required check, report the exact command, error and minimum required corrective action.

Do not generate a versioned release package during this task.

## 22. Configuration contract verification

Confirm the final repository configuration supports:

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

Verify that both capabilities remain independently configurable.

Preserve existing repository JSON compatibility.

Preserve standalone Communication Search behaviour.

Preserve the agreed legacy Global Search Communication policy.

Verify that unsupported generic list repositories cannot activate native document previews.

Do not modify live Application_Config.

## 23. Verify configuration handover

Review:

`doc/GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md`

Ensure it contains complete ready-to-use examples for:

- TESTDOCS with both features enabled.
- Content snippets only.
- Hover preview only.
- Both features disabled.
- Existing legacy configuration without either object.
- Investor-Documents enablement guidance.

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

Reconcile this known baseline against the actual current configuration contract.

Preserve all existing repository properties.

Do not invent production repository GUIDs or configuration values.

If the current Investor-Documents configuration is unavailable, retain exact JSON fragment guidance.

## 24. Update manual proof-of-concept evidence

Update the existing progress and acceptance documents to record the following owner-verified checks as completed:

| Manual proof-of-concept check | Status |
|---|---|
| Search content snippet retrieval | Passed |
| Search keyword highlighting | Passed |
| Authenticated source-web identity | Passed |
| Authenticated repository identity | Passed |
| Document library root verification | Passed |
| Individual file GUID-to-path verification | Passed |
| Individual list-item File expansion | Passed |
| Bulk File expansion | Passed — 5/5 |
| Repository membership through list-item endpoint | Passed — 5/5 |
| Word WOPI embedding | Passed |
| PowerPoint WOPI embedding | Passed |
| Direct PDF embedding | Passed |

Record the actual response evidence supplied in Sections 4–8.

Clearly state that the manual REST responses were Atom XML.

Do not claim that deployed SPFx JSON response handling has already been accepted.

## 25. Remaining live DEV acceptance

The following must remain outstanding until actual DEV deployment:

1. Actual Search POST snippet-length parameter casing and behaviour.
2. Actual authenticated SPFx JSON metadata responses.
3. Content snippets in selected document repositories.
4. Content snippets in mixed All results.
5. Keyword highlighting.
6. Word native hover preview.
7. PowerPoint native hover preview.
8. Direct PDF native hover preview.
9. Hover activation delay.
10. Pointer movement into the preview panel.
11. Scrolling and interaction inside the iframe.
12. Responsive popup positioning.
13. Switching between previews.
14. Closing during preview activation.
15. Keyboard interaction.
16. Touchscreen interaction.
17. Actual network requests before and after activation.
18. Actual preview latency.
19. Count and refiner request property selection.
20. Disabled repository behaviour.
21. Restricted-user access.
22. Browser authentication and iframe policies.
23. Moved or renamed document behaviour.
24. Unsupported cross-web result fallback.
25. Existing Communication Search regression in the deployed environment.
26. Existing Global Search regression in the deployed environment.

Use the five verified DEV documents for the live acceptance checklist.

Distinguish:

- Completed manual REST proof of concept.
- Completed manual Embed web part proof of concept.
- Automated source validation.
- Actual deployed SPFx acceptance.

Do not repeat already completed manual proof-of-concept tests without a specific reason.

## 26. Documentation and backlog updates

Update:

- `doc/GlobalSearch/SearchResult-Preview/06-Implementation-Progress.md`
- `doc/GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md`
- `doc/GlobalSearch/SearchResult-Preview/04-Backlog-and-Acceptance.md`
- Relevant architecture documentation.
- Authoritative Phase 03 backlog.
- Global Search configuration reference.
- User and administration guides where required.
- Common integration reference.
- Changelog and development history.

Preserve permanent requirement identifiers:

- 024 / GR-23.
- 025 / GR-24.

Record:

- Actual MADA_Common version.
- Final source implementation status.
- Individual File expansion verification.
- Bulk File expansion verification.
- Verified document identities.
- Actual automated test results.
- Actual production compilation results.
- Deliberate no-cache implementation boundary.
- Current-web-only preview support.
- Browser-dependent acceptance limitations.
- Remaining live DEV acceptance.

Preserve all historical build and release records.

Do not mark either requirement as DEV accepted, production ready or closed.

## 27. Historical archive and release governance

Follow the existing AGENTS.md release governance and historical archive integrity requirements.

Review any existing DEV-only integrity exception and confirm whether it remains applicable.

Do not silently extend an expired exception.

Do not modify historical archives or rewrite expected checksums to remove discrepancies.

If an archive integrity issue affects the next DEV build, identify the exact issue and applicable approved exception or required corrective action.

Do not increment the solution version during this validation task.

The next versioned DEV package must use the established stable package filename and archive conventions when separately authorized.

## 28. DEV build readiness gate

The objective of this iteration is to establish readiness to generate one combined DEV package for GR-23 and GR-24.

DEV build readiness requires:

- Complete GR-23 source implementation.
- Complete GR-24 source implementation.
- Successful Common 2.6.0 integration.
- Reconciliation with the verified authenticated REST contract.
- Completion of feasible automated validation.
- Successful adversarial identity tests.
- Successful full Node regression.
- Successful TypeScript compilation.
- Successful ESLint validation.
- Successful production webpack compilation.
- Confirmed dependency consistency.
- Completed owner-led manual REST proof of concept.
- Documented browser-dependent live acceptance requirements.
- Compliance with existing release governance.

Do not confuse DEV build readiness with live DEV acceptance or production readiness.

Do not block DEV packaging solely because a test requires an actually deployed SPFx web part.

Browser-dependent tests that cannot reasonably be executed with the existing automated infrastructure should be explicitly identified and retained as live DEV acceptance requirements.

However, genuine source-level security defects, mandatory automated validation failures and applicable release governance blockers must still block readiness.

## 29. Required execution sequence

Complete the following in this iteration:

1. Review existing source implementation.
2. Verify Common 2.6.0 dependency consistency.
3. Record successful owner-led individual and bulk REST verification.
4. Reconcile DocumentPreviewService with verified REST contracts.
5. Complete missing GR-23 tests.
6. Complete missing GR-24 adversarial tests.
7. Complete feasible GR-24 interaction and lifecycle tests.
8. Correct genuine defects discovered during validation.
9. Run the complete Node regression suite.
10. Run non-packaging production compilation.
11. Verify configuration handover.
12. Finalize the live DEV acceptance checklist.
13. Update documentation and backlog.
14. Review release governance.
15. Provide the combined DEV build readiness recommendation.

Do not stop after individual stages merely to request further approval.

Do not initiate another general assessment cycle.

## 30. Restrictions

Do not:

- Introduce unrelated functionality.
- Redesign existing architecture.
- Introduce identity caching.
- Implement cross-web discovery.
- Introduce bulk document verification.
- Modify MADA_Common.
- Modify other consuming applications.
- Reinstall or downgrade Common.
- Modify live SharePoint configuration.
- Modify SharePoint search schema.
- Create new SharePoint lists.
- Request Microsoft Graph permissions.
- Introduce elevated identities.
- Weaken document identity validation.
- Introduce arbitrary iframe destinations.
- Increment solution versions.
- Generate a versioned release package.
- Deploy.
- Commit or push.

Only correct defects directly related to GR-23, GR-24 or their existing regression requirements.

## 31. Final consolidated report

Provide one final report containing:

1. Verified installed MADA_Common version.
2. GR-23 source implementation status.
3. GR-24 source implementation status.
4. Individual File expansion verification recorded.
5. Bulk File expansion verification recorded.
6. REST contract reconciliation results.
7. Source defects identified and corrected.
8. New automated tests added.
9. Full Node regression test count.
10. GR-23 automated coverage.
11. GR-24 adversarial security coverage.
12. GR-24 automated interaction and lifecycle coverage.
13. Browser-dependent tests remaining.
14. TypeScript results.
15. ESLint results.
16. Production webpack results.
17. Heft Jest discovery results.
18. Dependency validation results.
19. Security and performance validation results.
20. Configuration handover verification.
21. Documentation updates.
22. Backlog status updates.
23. Outstanding live DEV acceptance.
24. Historical archive and release governance status.
25. Any actual source-level blockers.
26. Explicit combined DEV build readiness recommendation.

If a genuine blocker remains, provide:

- Exact failing operation.
- Exact error.
- Relevant source location.
- Missing capability or evidence.
- Minimum required corrective action.
- Independently completed work.

Avoid another generic partial implementation report without a specific actionable blocker.

The expected outcome is a validated source implementation ready for separately authorized combined DEV packaging.

Stop after reporting DEV build readiness.

Do not generate the DEV package until separately authorized.
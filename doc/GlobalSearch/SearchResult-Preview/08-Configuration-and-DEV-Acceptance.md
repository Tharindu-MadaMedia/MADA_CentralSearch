# GR-23 and GR-24 configuration and DEV acceptance

DEV package 1.0.0.10 was built on 10 December 2026; the owner subsequently reports deploying and accepting it that day, including TESTDOCS previews, snippets, permissions and interaction. Individual artifacts and an independent deployed-package checksum were not supplied. The examples below are for that package; production configuration and SiteAssets changes remain owner-managed and separate.

Do not apply these settings until the separately built package is deployed and validated under the owner's deployment process. The following owner-supplied DEV baseline is not an independently retrieved live Application_Config value; reconcile it with the actual record before modifying it.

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
  "managedProperties": {"subject": "Title", "investor": "MadaInvestorLookup"},
  "filters": ["investor"],
  "navigation": {"mode": "DocumentPath"},
  "keywordSearchFields": ["subject", "investor"],
  "contentPreview": {"enabled": true, "maxLength": 300, "maxLines": 3, "highlightKeywords": true},
  "documentPreview": {"enabled": true, "trigger": "hover", "hoverDelayMs": 700, "width": 420, "height": 480, "supportedFileTypes": ["docx", "pptx", "pdf"]}
}
```

For this same existing repository object, snippets only use `"contentPreview":{"enabled":true}, "documentPreview":{"enabled":false}`; preview only uses `"contentPreview":{"enabled":false}, "documentPreview":{"enabled":true}`; both disabled use `"contentPreview":{"enabled":false}, "documentPreview":{"enabled":false}`. Omitting both objects leaves a legacy generic document repository valid with both features disabled. For Investor-Documents, insert the two enabled objects from the example into its **actual existing** JSON, preserving all other fields; the actual production configuration and GUID were not supplied. No live changes were made.

Defaults for enabled objects are 300 characters, three lines, highlighting on, 700 ms, 420 × 480 and all three listed types. Valid limits are 50–1000 characters, 1–6 lines, delay 300–2000 ms, width 280–800, height 240–800; types must be unique lowercase members of the supported set. Empty type arrays are allowed. Malformed settings fail configuration validation. Generic list repositories do not activate these features. Existing Global Search Communication repositories retain legacy document-only summaries when contentPreview is absent, while explicit enable/disable applies the specified policy; standalone Communication Search is unchanged.

## Identity and limitations

The source uses authenticated current-web GET requests for `_api/web?$select=Id,Url,ServerRelativeUrl`; `lists(guid'<id>')?$select=Id,BaseTemplate,RootFolder/ServerRelativeUrl&$expand=RootFolder`; and `lists(guid'<id>')/items(<item>)?$select=File/UniqueId,File/ServerRelativeUrl,File/Exists&$expand=File`. DOCX/PPTX additionally use `GetFileById(guid'<id>')?$select=UniqueId,ServerRelativeUrl,Exists`. The list-item request establishes membership in the configured library; the GUID lookup and indexed path must agree. The authenticated source web must match the current SPFx web. Common 2.6.0 validates approved origin, root containment, file type and viewer URL. Cross-web discovery is not implemented and fails closed. No identity data is cached or persisted; each activation revalidates it. Unavailable metadata or resolver outcomes preserve Open Document. Viewer load does not prove rendering, access or read-only enforcement.

The verified manual request also selected item Id and File.Name. The implementation addresses the item by its validated numeric ID and validates the authenticated file path and extension, so it does not select or use those extra fields. It checks that the authenticated web ID is a GUID and that the authenticated web URL and server-relative URL agree with the SPFx web URL; it does not compare that GUID with a separate expected WebId because none is supplied to the service. JSON `odata=nometadata` response shape remains a deployed acceptance item.

The owner reports successful DEV Atom XML REST responses for the TESTDOCS library, source web, Advertising Contract GUID/path and individual list-item File expansion. A bulk manual expansion returned five of five files (two DOCX, one PPTX, two PDF) with valid distinct GUIDs, existing files and paths within the library; the individual and bulk Advertising Contract identities agree. This demonstrates list membership through the configured library endpoint for those five items. The application still verifies one item on demand; it does not issue the manual bulk request. The owner also reports successful Embed web part tests for Word, PowerPoint and direct PDFs. Deployed SPFx JSON normalization, actual SPFx viewer behavior, restricted users and cross-site access remain unverified. Summaries may contain indexed metadata; no speculative removal is performed. In mixed requests selected properties are request-wide; disabled snippets are discarded after association but are not a server-side confidentiality boundary.

## Live DEV checklist — outstanding

1. Confirm the intended package and owner-managed assets, record environment/date and enable the TESTDOCS JSON only after separate authorization.
2. In Search POST inspect `SummaryLength`, `DesiredSnippetLength` and `MaxSnippetLength` casing and behavior; verify indexed FileType, UniqueId and Path, and compare authenticated web, library, item membership and Office GUID/path responses.
3. Search Advertising Contract.docx, Media Expansion Proposal.docx, Investor Portfolio.pptx, Road Works Overview.pdf and Asset Performance Report.pdf. Check summaries and highlights in selected and mixed All results, and disabled repositories. Confirm count/refiner requests omit summaries and FileType.
4. Verify Word and PowerPoint WOPI and direct PDF previews in the actual SPFx panel. Check delay, pointer travel, scrolling, close, switching, keyboard, touch, Escape, small viewports, title navigation and Open Document fallback.
5. Inspect network: no document identity or viewer request before activation; one viewer at a time; verify stale, moved, mismatched and inaccessible items fail safely. Verify restricted users and, separately, any approved cross-web case; current implementation does not discover other webs.
6. Recheck Communication Search, Global Search, filters, paging, sorting, counts, refiners and advanced keyword behavior. Capture safe expected/actual evidence; do not record sensitive excerpts or viewer URLs. Do not mark acceptance from the earlier Embed or REST proofs alone.

## Complete DEV JSON variants

### Content snippets only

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
  ],
  "contentPreview": {
    "enabled": true,
    "maxLength": 300,
    "maxLines": 3,
    "highlightKeywords": true
  },
  "documentPreview": {
    "enabled": false,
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

### Hover preview only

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
  ],
  "contentPreview": {
    "enabled": false,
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

### Both disabled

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
  ],
  "contentPreview": {
    "enabled": false,
    "maxLength": 300,
    "maxLines": 3,
    "highlightKeywords": true
  },
  "documentPreview": {
    "enabled": false,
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

### Legacy without optional objects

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

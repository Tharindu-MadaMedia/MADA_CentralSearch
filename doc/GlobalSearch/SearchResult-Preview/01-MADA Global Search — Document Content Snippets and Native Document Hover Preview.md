# MADA Global Search — Document Content Snippets and Native Document Hover Preview

## 1. Objective

Enhance the existing MADA Global Search web part with two independently configurable capabilities:

1. Keyword-relevant document content snippets similar to Google Search and native SharePoint Search.
2. Native document hover previews similar to classic SharePoint On-Premises Search with Office Online Server and WOPI bindings.

Maintain the existing MADA visual identity, generic repository architecture, shared library strategy and backward compatibility.

Read all applicable AGENTS.md files before proceeding.

This iteration is a technical assessment and implementation planning exercise only.

## 2. Confirmed DEV proof-of-concept evidence

Environment:

https://mmediadxb.sharepoint.com/sites/ComOpsDev

Test document library:

Search-Test-Documents

Library GUID:

72ec95a1-bfc7-4b4e-96f7-4c13c519b9e2

### 2.1 Content snippet verification

A direct SharePoint Search REST request successfully returned:

- HitHighlightedSummary
- HitHighlightedProperties
- Filename
- FileType
- Path

Search keyword: Contract

Document: Advertising Contract.docx

Results:

- TotalRows: 1
- ElapsedTime: 337 ms
- HasParseException: false
- IsPartial: false

Actual HitHighlightedSummary:

```xml
<ddd/><c0>Contract</c0> Effective Date: [01/01/2027] This Advertising <c0>Contract</c0> ("Agreement") is entered <ddd/><c0>Contract</c0> 1 642 0 {3D2EB9A3-61F7-42D6-85B6-52D982C3919F<ddd/>
```

Actual HitHighlightedProperties:

```xml
<HHTitle>Advertising <c0>Contract</c0></HHTitle><HHUrl></HHUrl>
```

The request used:

- DesiredSnippetLength: 250
- MaxSnippetLength: 300
- SummaryLength: 300

The proof of concept confirms that indexed document content extracts can be retrieved without downloading or individually reading documents.

### 2.2 Word preview verification

The following native viewer URL successfully rendered a Word document both directly in the browser and inside a modern SharePoint Embed web part.

```text
https://mmediadxb.sharepoint.com/sites/ComOpsDev/_layouts/15/WopiFrame.aspx?sourcedoc=%7B3d2eb9a3-61f7-42d6-85b6-52d982c3919f%7D&action=embedview
```

Document: Advertising Contract.docx

UniqueId: 3d2eb9a3-61f7-42d6-85b6-52d982c3919f

### 2.3 PowerPoint preview verification

The same WOPI approach successfully rendered PowerPoint inside the SharePoint Embed web part.

Document: Investor Portfolio.pptx

UniqueId: 8ed92277-f9ff-4016-b42d-47188211bdb4

### 2.4 PDF preview verification

The WOPI embedview approach did not render PDF files correctly. It redirected to the document library view.

Direct document URL embedding successfully rendered both test PDFs.

Verified example:

```html
<iframe
  src="https://mmediadxb.sharepoint.com/sites/ComOpsDev/SearchTestDocuments/Road%20Works%20Overview.pdf"
  width="420"
  height="480"
  title="PDF Preview">
</iframe>
```

Both verified PDF documents:

- Road Works Overview.pdf
- Asset Performance Report.pdf

### 2.5 Technical conclusions

The application owner has confirmed:

- Native Word embedding works.
- Native PowerPoint embedding works.
- Direct PDF embedding works.
- Existing SharePoint authentication works for the tested scenarios.
- No additional Microsoft Graph permissions were required.

Excel and other file formats remain unverified.

The proof of concept used the native SharePoint Embed web part. Actual SPFx hover panel integration and restricted-user acceptance remain outstanding.

## 3. Assess current solution architecture

Inspect the actual current CentralSearch source, installed MADA_Common version, public API declarations and authoritative backlog.

Do not assume the current solution or dependency version based on earlier development iterations.

Determine whether the existing MADA_Common Search API supports:

- HitHighlightedSummary selection.
- HitHighlightedProperties selection.
- Preservation of highlighting markup.
- Summary and snippet length parameters.
- Highlighted property selection.
- Filename and FileType.
- Document UniqueId.
- Document Path.
- Source web URL resolution.
- Existing response normalization.

Identify confirmed shared API gaps.

Do not duplicate existing MADA_Common capabilities within CentralSearch.

If reusable functionality is missing, propose a separate MADA_Common enhancement for approval.

## 4. Configuration-driven content snippets

Assess the following optional repository configuration:

```json
"contentPreview": {
  "enabled": true,
  "maxLength": 300,
  "maxLines": 3,
  "highlightKeywords": true
}
```

Requirements:

- Disabled by default when absent.
- Independently configurable per repository.
- No mandatory changes to existing repository JSON.
- No hardcoded repository names or codes.
- Initially applicable to generic document repositories.
- Compatible with future Search Configuration administration functionality.
- Bounded and validated configuration values.

Preserve existing result card styling and navigation.

Display the content snippet below existing metadata and above the navigation link.

Do not display an empty snippet section.

## 5. Safe content snippet processing

Assess a reusable parser for SharePoint search highlighting markup.

Requirements:

- Support numbered highlight tags such as c0 and c1.
- Convert ddd omission markers into readable ellipses.
- Render safe React text segments.
- Do not use dangerouslySetInnerHTML.
- Handle malformed and unexpected markup.
- Preserve encoded characters and Unicode.
- Preserve legitimate business references, contract numbers and dates.
- Enforce maximum input and output lengths.
- Avoid broad removal of numeric values or GUID-like business references.

The actual proof of concept contains unwanted technical metadata.

Assess conservative suppression of clearly identifiable technical fragments.

Document that SharePoint-generated summaries may include indexed metadata and are not guaranteed to contain only document body text.

Do not fabricate summaries when SharePoint returns no content.

## 6. Configuration-driven document hover preview

Assess the following optional repository configuration:

```json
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
```

Review the proposed property names and defaults against the existing configuration contract.

The preview must be disabled by default when configuration is absent.

Do not hardcode Investor-Documents or any other repository code.

## 7. Document viewer resolution

Select the preview mechanism dynamically based on the actual indexed file type.

### Word and PowerPoint

Use the verified native SharePoint WOPI embedview approach.

Construct the viewer URL using:

- Validated source SharePoint web URL.
- Actual document UniqueId.
- Fixed embedview action.

Do not assume that every document belongs to the current web.

Do not use ListItemID as a substitute for document UniqueId.

### PDF

Use the validated direct document Path URL inside the iframe.

Do not use WOPI for PDF files.

Preserve correct URL encoding and avoid double encoding.

### Other formats

Initially provide the existing Open Document fallback.

Excel may be supported after separate verification.

Do not introduce Microsoft Graph permissions, public Office viewer services, document downloads or external document rendering services as part of the initial implementation.

## 8. Hover panel user experience

Reproduce the classic SharePoint Search hover panel experience.

Requirements:

- Trigger when the mouse remains over the document title.
- Default hover delay: 700 milliseconds.
- Default popup width: 420 pixels.
- Default popup height: 480 pixels.
- Position beside the search result.
- Automatically reposition according to available viewport space.
- Avoid clipping by SharePoint web part containers.
- Preserve existing title click navigation.
- Allow the mouse to move from the title into the preview panel.
- Allow interaction and scrolling within the embedded viewer.
- Close when the pointer leaves both the title and preview panel.
- Provide a small close button.
- Support Escape key dismissal.
- Provide accessible keyboard and touch-device preview activation.
- Maintain a maximum of one active viewer.
- Cancel pending hover activation when moving between results.
- Remove the iframe when the preview closes.
- Close the preview when search results change.
- Provide a graceful fallback when preview is unavailable.

Assess whether the existing React or Fluent UI infrastructure provides a suitable accessible positioning component.

Do not introduce unnecessary dependencies.

## 9. Performance

The main search request may retrieve the required snippet and document identity properties.

Do not initialize document viewers for all search results.

Create the iframe only after the hover delay or explicit user activation.

Do not retrieve content snippets in repository count or Investor refiner requests.

Preserve:

- Existing paging.
- Sorting.
- Repository counts.
- Investor counts.
- Advanced keyword processing.
- Custom filters.
- Request cancellation.
- Stale-response protection.

Assess the impact of mixed repository results where only some repositories enable content previews.

## 10. Security and confidentiality

Preserve existing SharePoint permission trimming and authenticated user context.

Requirements:

- Validate document URLs and source web URLs.
- Restrict preview targets to approved SharePoint origins.
- Require HTTPS.
- Reject arbitrary external iframe destinations.
- Validate document GUIDs and supported file types.
- Do not create anonymous sharing links.
- Do not introduce elevated application permissions.
- Do not log document content snippets.
- Do not persist document excerpts in client storage.
- Do not bypass sensitivity labels or document access restrictions.
- Do not treat iframe load completion as proof that the document rendered successfully.

Assess iframe security policies, browser authentication behaviour and cross-origin limitations.

Preserve the existing Open Document fallback for unsupported or inaccessible previews.

## 11. Shared functionality assessment

Determine which functionality belongs in MADA_Common and which belongs in CentralSearch.

Potential reusable shared capabilities:

- Search summary request support.
- Safe highlighted-text parsing.
- Document identity validation.
- Document preview URL resolution.
- Supported file type handling.

Potential CentralSearch-specific capabilities:

- Repository configuration.
- Result card presentation.
- Hover panel state and positioning.
- Search-specific activation behaviour.

Consider future reuse in Investor Portfolio, Contract Management and other MADA applications.

Do not implement shared functionality during this assessment.

## 12. Backlog registration

Review the latest authoritative backlog.

Register two separately trackable requirements using the next available permanent serial numbers and feature IDs:

1. Dynamic Document Content Snippets and Hit Highlighting.
2. Native Document Hover Preview.

Record the actual proof-of-concept evidence, configuration proposals, dependencies, limitations and acceptance criteria.

Preserve existing backlog serial numbers, statuses and historical build records.

## 13. Acceptance plan

Prepare automated and live DEV acceptance criteria covering:

- Word content snippets.
- PDF content snippets.
- PowerPoint content snippets.
- Keyword highlighting.
- Multiple highlighted terms.
- Missing and malformed summaries.
- Technical metadata handling.
- HTML injection prevention.
- Word WOPI hover preview.
- PowerPoint WOPI hover preview.
- Direct PDF hover preview.
- Unsupported file type fallback.
- Missing document identity.
- Invalid or external URLs.
- Hover delay.
- Moving between results.
- Moving the mouse into the popup.
- Scrolling within the popup.
- Single active iframe.
- Responsive positioning.
- Keyboard and touchscreen interaction.
- Restricted-user permission trimming.
- Disabled repository configuration.
- Existing repository JSON compatibility.
- No additional viewer requests during normal result rendering.
- Existing Global Search regression.
- Existing standalone Communication Search regression.

Distinguish the completed manual Embed web part proof of concept from outstanding SPFx implementation acceptance.

## 14. Deliverables

Produce one consolidated technical assessment and implementation plan containing:

1. Current solution and MADA_Common versions.
2. Existing reusable capabilities.
3. Confirmed shared API gaps.
4. Proposed architecture.
5. Final proposed configuration contract.
6. Document viewer resolution matrix.
7. Safe content snippet processing design.
8. Hover panel interaction design.
9. Required source changes.
10. Security and performance considerations.
11. Backlog registration.
12. Automated and live acceptance plan.
13. Recommended implementation sequence.
14. Outstanding decisions and blockers.

Update the relevant architecture and backlog documentation.

## 15. Restrictions

Assessment and planning only.

Do not:

- Modify application source code.
- Modify MADA_Common source or packages.
- Install new dependencies.
- Request Microsoft Graph permissions.
- Modify SharePoint search schema.
- Modify live Application_Config.
- Increment solution versions.
- Build packages.
- Deploy.
- Commit or push.

Stop after presenting the consolidated technical assessment for approval.
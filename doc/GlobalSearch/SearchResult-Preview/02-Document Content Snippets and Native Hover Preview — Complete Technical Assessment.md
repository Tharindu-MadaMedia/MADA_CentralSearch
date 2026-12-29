# Document Content Snippets and Native Hover Preview — Complete Technical Assessment

The initial source review is accepted.

Proceed with the full consolidated technical assessment, architecture documentation and backlog registration requested in:

`doc/GlobalSearch/SearchResult-Preview/01-MADA Global Search — Document Content Snippets and Native Document Hover Preview.md`

Incorporate the findings from your initial review and the following additional decisions.

## 1. Reuse existing functionality

Do not redesign or replace functionality that already exists.

The current implementation reportedly includes:

- HitHighlightedSummary selection for document-only searches.
- Safe highlighted-text parsing through MADA_Common 2.2.0.
- React-based snippet rendering.
- Existing UniqueId and Path selection.
- Existing highlighted-property request support.

Use these capabilities as the implementation baseline.

Identify only the necessary changes.

## 2. Mixed-repository search correction

The existing behaviour removes HitHighlightedSummary when a search includes both lists and document libraries.

The enhanced functionality must support content snippets in the default All category, including mixed-repository search results.

Assess how to:

- Request summaries when at least one eligible repository enables content snippets.
- Preserve existing repository scoping and keyword semantics.
- Associate each result with its configured repository.
- Retain and render summaries only for enabled repositories.
- Discard summaries for disabled repositories as early as possible.
- Preserve existing paging, sorting, counts and refiners.
- Avoid additional per-document requests.

Explicitly document that selected properties are request-wide.

Assess the confidentiality implications of retrieving summaries in mixed-repository searches, even when those summaries are not displayed.

Do not introduce separate search requests or result-merging architecture without explaining the impact and obtaining approval.

## 3. Repository configuration

Retain the two independently configurable capabilities proposed in the original document:

- contentPreview
- documentPreview

Both must be disabled by default when absent.

However, the existing document-only snippet behaviour must be considered during migration.

Identify whether introducing default-disabled behaviour changes any existing production repository experience.

Provide a migration recommendation and identify any required configuration updates.

Do not modify live configuration.

## 4. Shared highlighted-text parser

Reuse the existing MADA_Common parser.

Assess an additive enhancement supporting:

- Existing c0 behaviour.
- Other valid numbered highlight tags.
- Multiple highlighted terms.
- ddd omission separators.
- Safe encoded-character handling.
- Malformed markup.
- Unicode text.
- Bounded processing.

Preserve all existing public contracts and consumer behaviour.

Do not create a duplicate parser within CentralSearch.

## 5. Shared snippet-length parameters

Assess adding optional support to the MADA_Common Search request contract for:

- SummaryLength.
- DesiredSnippetLength.
- MaxSnippetLength.

These must be additive, optional and validated.

Existing requests that do not specify these parameters must retain their existing behaviour.

Review Microsoft-supported parameter semantics and appropriate bounds.

Do not assume that SharePoint will always return the exact requested character length.

CentralSearch must independently enforce the configured display limit.

## 6. Technical metadata fragments

Do not implement aggressive removal of numbers, GUIDs, dates or business references.

The initial proof of concept contains apparent technical index metadata, but its boundary has not been reliably established.

For the initial implementation, prioritize:

- Safe markup processing.
- Readable omission separators.
- Whitespace normalization.
- Character limits.
- Visual line limits.

Only propose technical-fragment suppression if it can be supported by reliable evidence and focused tests.

Otherwise, document this as a known limitation.

## 7. Reusable document preview resolver

Assess introducing an SPFx-independent document preview URL resolver in MADA_Common.

The resolver should be reusable by CentralSearch, Investor Portfolio, Contract Management and other applications.

The resolver should accept validated document identity information and return a structured preview outcome.

Assess inputs including:

- FileType.
- UniqueId.
- Path.
- Source web URL.
- Approved SharePoint origins.

Verified viewer strategies:

- DOCX: native WOPI embedview.
- PPTX: native WOPI embedview.
- PDF: direct document URL.

Do not use WOPI for PDF files.

Excel and other file types remain unsupported until verified.

The shared resolver must not create React components, iframes or application-specific UI.

Assess whether URL construction can remain a pure utility without additional network requests.

Do not derive source web URLs using unreliable fixed path assumptions.

## 8. CentralSearch hover panel

The hover panel remains a CentralSearch-specific UI capability.

Retain the previously proposed requirements:

- Hover over document title.
- Default 700 ms activation delay.
- Default 420 × 480 pixel popup.
- Responsive positioning.
- Maximum one active iframe.
- Pointer movement into the preview.
- Scroll and interaction support.
- Keyboard and touchscreen activation.
- Escape and close-button support.
- Cleanup on result changes.
- Existing title click navigation.
- Open Document fallback.

Assess existing React and Fluent UI capabilities before proposing additional dependencies.

## 9. Request optimization

Review the main search, category count and Investor refiner request planning separately.

Content summary and preview-specific properties should only be requested where required.

Do not retrieve content summaries for independent count or refiner requests.

Preserve existing count accuracy, request cancellation and stale-response protection.

## 10. Security

Retain all original security requirements.

In particular:

- Existing delegated SharePoint authentication.
- Approved HTTPS origins.
- Validated document identities.
- No arbitrary iframe destinations.
- No Microsoft Graph permissions.
- No elevated identities.
- No anonymous sharing links.
- No persistent document excerpts.
- No document content in application logs.
- No unsupported assumptions about iframe rendering success.

Document the distinction between the verified native Embed web part tests and outstanding SPFx hover panel acceptance.

## 11. Backlog registration

Create two separately trackable backlog requirements using the next available permanent serial numbers and feature IDs:

1. Dynamic Document Content Snippets and Hit Highlighting.
2. Native Document Hover Preview.

Preserve all existing feature IDs, serial numbers, statuses and historical build records.

Record existing partial implementation separately from new development requirements.

## 12. Implementation sequencing

Prepare a staged implementation plan:

Stage 1 — MADA_Common reusable enhancements, if confirmed necessary.

Stage 2 — MADA_Common validation, packaging and integration handover.

Stage 3 — CentralSearch content snippet integration and mixed-repository correction.

Stage 4 — CentralSearch native document hover panel integration.

Stage 5 — Combined automated validation and DEV packaging.

Stage 6 — Live DEV acceptance.

Stage 7 — Production readiness.

Identify dependencies and whether stages can be combined without increasing regression risk.

## 13. Required deliverables

Complete the original requested deliverables:

- Consolidated technical assessment.
- Shared API gap analysis.
- Proposed public API contracts.
- Final proposed repository JSON contract.
- Architecture documentation.
- Source change inventory.
- Backlog entries.
- Automated test plan.
- Live DEV acceptance checklist.
- Migration and backward-compatibility assessment.
- Security and performance assessment.
- Implementation sequence.
- Outstanding decisions and blockers.

Store the assessment and supporting documentation under:

`doc/GlobalSearch/SearchResult-Preview/`

Preserve the original proposal document.

## 14. Restrictions

Assessment, planning and documentation only.

Do not modify application source code, MADA_Common source, installed dependencies, live SharePoint configuration or search schema.

Do not increment versions, package, deploy, commit or push.

Complete the full assessment and present the recommended implementation for approval.
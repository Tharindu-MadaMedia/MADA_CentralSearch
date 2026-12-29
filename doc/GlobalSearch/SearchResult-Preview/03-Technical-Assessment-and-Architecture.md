# Document snippets and native preview: technical assessment

**Later evidence:** The owner accepted request-wide summary retrieval and legacy Communication migration, and supplied DEV Atom XML evidence for individual and bulk list-item File expansion for all five test files. Current source uses Common 2.6.0, current-web identity checks and no cache; the dated assessment below describes its original baseline and proposals. See [current handover](08-Configuration-and-DEV-Acceptance.md).

Assessment and proposals, 9 December 2026. No implementation, package, tenant configuration or live test is authorized by this document. Original requirements and owner-reported DEV evidence are in [01](01-MADA%20Global%20Search%20%E2%80%94%20Document%20Content%20Snippets%20and%20Native%20Document%20Hover%20Preview.md) and [02](02-Document%20Content%20Snippets%20and%20Native%20Hover%20Preview%20%E2%80%94%20Complete%20Technical%20Assessment.md). The Embed web part POC is not SPFx acceptance.

## Baseline and gap analysis

The current package-solution version is 1.0.0.9, npm version 0.0.1, and installed, declared and locked Common version 2.2.0. This is source/package metadata, not proof of what is deployed. Existing source selects `UniqueId`, `Path` and, unless any list is included, `HitHighlightedSummary`. Common normalizes the latter into text/highlight parts, and Global Search already renders them using React text and `mark`. It maps each row to its configured `ListId`, validates repository scope and removes list summaries. Document-only count and refiner requests currently use the same property plan and can request summaries. The UI uses generation counters against stale responses; the Global Search call shown does not pass an AbortSignal. Do not claim existing network cancellation.

Common's public search request supports selected and highlighted properties, paging, sorting, refiners and optional signal. It accepts allowlisted native property names; tenant retrieval of FileType and source-web identity remains unverified. Its parser recognizes `c0` and `ddd`, returns safe text segments, and falls back to literal text on certain malformed markup. Other numbered tags, bounded processing, entity behavior and malformed cases need additive validation. Raw summary also remains in `properties`, so sanitizing only `highlightedSummary` is insufficient. `HitHighlightedProperties` can be requested, but no separate structured normalization of its markup is exposed. No public request fields for the three snippet lengths or preview resolver were found in installed declarations. Inspect current Common source and its backlog before independently approving shared work.

## Architecture and request planning

One scoped current-user search remains authoritative for paging, ranking, keyword expressions, counts and refiners. Main result plans select summary if at least one participating **generic Document** repository enables contentPreview. SelectProperties applies to the entire request, not individual branches. Consequently SharePoint may send indexed summaries for disabled libraries and list items in the same response, even when not displayed. Security trimming still applies, but disabled is a presentation/retention control, not a server-side confidentiality boundary. Common normalizes before CentralSearch can identify a repository. Remove both raw summary and parsed parts for ineligible rows immediately after validated repository association, before copying or exposing response data; never log or persist them. Owner must accept this request-wide exposure or leave the feature disabled in mixed searches. Separate queries and merging would alter ranking, pagination, totals and latency and need explicit approval.

Use explicit request purposes: main, count and refiner. Count/refiner select no summary or preview-only properties and preserve their existing filters and refiner behavior. Main selects FileType and an independently verified source-web property only when some participating document repository enables preview. UniqueId and Path already serve existing identity/navigation needs, so do not indiscriminately remove them. Test all-list, all-document and mixed branches, selected and ALL categories, ambiguous investors and custom filters. Preserve generation guards; investigate separately whether transport supports real cancellation rather than assert it exists.

## Proposed configuration and migration

Optional properties in each existing `Search.Global.Repository.<code>` JSON, schemaVersion 1; both absent or `enabled:false` mean disabled. Only generic `repositoryType: DocumentLibrary`, `resultType: Document` is eligible initially. Reject malformed or out-of-range present settings with existing safe configuration failure; don't silently activate. No live changes are made here.

```json
{
  "contentPreview": {"enabled": true, "maxLength": 300, "maxLines": 3, "highlightKeywords": true},
  "documentPreview": {"enabled": true, "trigger": "hover", "hoverDelayMs": 700, "width": 420, "height": 480, "supportedFileTypes": ["docx", "pptx", "pdf"]}
}
```

Proposed defaults when the object is enabled and fields omitted: values shown above. Integers: maxLength 50–1000 Unicode code points, maxLines 1–6, delay 300–2000 ms, width 280–800 px, height 240–800 px; all inclusive. These are application safety limits, not Microsoft limits. Fixed trigger `hover` also enables explicit keyboard/touch activation; reject unsupported trigger. Lowercase, unique supported types are a subset of the three verified types; an empty list disables viewer availability. Clamp actual panel dimensions to viewport. Use only `enabled` with valid defaults if other values are omitted; boolean fields must be booleans. No names, GUIDs or origins are hardcoded.

Default-disabled changes the existing document-only experience, which currently renders available summaries for all document libraries, including Communication. Actual production configuration and observed use are unknown. Before rollout inventory each environment and obtain owner decisions: explicitly enable eligible generic document repositories where continuity is wanted; assess Communications separately because initial scope excludes it. Enabling generic repositories alone cannot preserve Communication snippets; either approve that change, or separately approve and specify a backward-compatible Communication policy. Do not claim zero-change migration or edit live JSON. Admin form, preview and export must eventually preserve both objects; pre-existing JSON remains valid.

## Proposed Common contracts

Add optional `summaryLength`, `desiredSnippetLength`, `maxSnippetLength` to `IMadaSearchRequest`; absent fields are omitted from POST, preserving old behavior. Validate safe integers in a proposed conservative 1–1000 range and, when both are supplied, desired ≤ maximum. These are proposed consumer limits, not established service limits; verify accepted POST casing, range and combinations in DEV. [Microsoft's Search REST documentation](https://learn.microsoft.com/en-us/sharepoint/dev/general-development/sharepoint-search-rest-api-overview) describes desired as preferred highlight-summary length, max as its maximum and summaryLength as result-summary length; it does not establish the proposed bounds or guarantee exact output. The main query may use one request-wide length derived from enabled repositories, capped at 1000; each card independently clips to its own limit.

Enhance existing parser additively: recognize matched numbered `cN` pairs and `ddd`, reject or render malformed/unexpected tags as literal text, never interpret arbitrary HTML; bound input, parts and output. Define entity decoding exactly once using a safe non-DOM decoder with explicit supported entities and tests, avoiding double decoding, HTML execution or loss of Unicode. Preserve existing c0 outputs and public segment shape. Normalize whitespace conservatively in presentation and truncate by Unicode code points without splitting surrogate pairs; retain part highlight state and indicate truncation. CSS line clamp is visual only. Do not remove apparent technical metadata without a reliably evidenced boundary; summaries can include metadata and may be empty. Return no invented content.

Proposed pure shared resolver contract, subject to Common approval:

```ts
type PreviewInput = { fileType: string; uniqueId?: string; path?: string; sourceWebUrl?: string; approvedOrigins: readonly string[] };
type PreviewOutcome = { kind: 'available'; url: string; fileType: 'docx' | 'pptx' | 'pdf' } | { kind: 'unavailable'; reason: 'unsupported' | 'missingIdentity' | 'invalidTarget' };
```

Validate HTTPS exact origins, no credentials, canonical GUID and supported extension; normalize URLs with URL APIs, never decode/re-encode path manually. Reject fragments and unexpected URL parameters for source web; define allowed document query handling explicitly after DEV verification. Source web and path must be authorized and demonstrably related to the configured repository, not merely share an origin. A pure utility can construct URLs without network requests **only after** the consumer supplies a trustworthy verified source-web URL and repository association. Do not infer a web by splitting paths; test the actual search property and cross-site cases. Resolver output must not grant access or imply rendering success.

| Type | Proposed viewer | Required evidence | Fallback |
|---|---|---|---|
| docx, pptx | Source web `/_layouts/15/WopiFrame.aspx`, encoded GUID, fixed `action=embedview` | Owner reports both rendered in DEV Embed web part; SPFx and restricted-user pending | Existing validated Open link |
| pdf | Validated indexed Path | Owner reports two PDFs rendered via direct iframe in DEV Embed web part; SPFx and restricted-user pending | Existing validated Open link |
| Other, missing or invalid | None | Excel and other formats unverified | Existing validated Open link |

## Hover UI, security and performance

Use installed Fluent UI 8 Callout/Layer as candidate for portal positioning and viewport fitting; verify actual focus, scrolling, dismissal, clipping, iframe and responsive behavior in SPFx before selection. One active result and one iframe maximum. Start a cancellable 700 ms timer on title hover; cancel on exit or result change; bridge pointer travel into panel with a short leave grace period, closing only after leaving both. An explicit labeled preview button supports keyboard and touch without changing title navigation. Escape, close, outside dismissal, focus return, viewport resizing, loading/unavailable state and unmount cleanup are required. Cross-origin iframe key events do not reliably bubble; provide a reachable close control outside it and test Escape when focus is inside; do not promise impossible parent handling. No iframe exists before activation or after dismissal.

Preserve authenticated SharePoint and security trimming. Strict origin and repository validation is mandatory; reject redirects or policies that cannot be controlled by the parent as far as practical. Browser CSP/frame-ancestors, X-Frame-Options, authentication, sensitivity labels, tenant policies and cross-origin iframe restrictions may prevent rendering; load events cannot certify success. The fallback remains accessible. Never log or store excerpts, addresses, credentials or raw queries. Mixed-response exposure requires the decision above. Viewer is a separate authenticated request on activation, not a document download by application code; no Graph, elevated identity or anonymous links.

## Change inventory and sequence

1. Separate authorization: Common additive parser, optional search parameters, pure resolver, tests, public docs and compatibility checks. Resolver can be deferred if trustworthy web identity is unresolved. No changes to Common made here.
2. Separate authorization: Common package validation and handover, version and integration approval. Verify package metadata, lockfile and public declarations after owner supplies approved artifact.
3. CentralSearch configuration validation, admin draft/export compatibility, main/count/refiner request purposes, mixed-result discard and safe display. Update configuration reference and guides with migration instructions.
4. Resolver integration and accessible single preview panel; shared theme and existing styling rules apply. Stage 3 can proceed separately if Common parser contract is approved; stages 3–4 may share a release after independent tests, without bypassing package integration gates.
5. Separately authorize DEV versioned packaging after all required checks, integrity exception conditions, historical audit reporting and version records. This assessment authorizes no build.
6. Owner-led live DEV acceptance, then production readiness with separate approvals, archive/catalog and IT/security gates. No deployment implied.

Outstanding decisions: approve mixed-response confidentiality; approve migration for Communication and existing repositories; establish trustworthy source web and approved origins/repository relationship; validate property names and lengths in DEV; approve Common API and package integration; define iframe policies and accessibility fallback; resolve historical production archive audit and installation/IT blockers. No tenant search, restricted-user or integrated viewer test was performed for this assessment.

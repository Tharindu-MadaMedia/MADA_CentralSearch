Proceed with the technical assessment and planning exercise defined in MADA_CENTRAL_SEARCH_PLAN.md.

You are explicitly authorized to inspect the solution and accessible reference solutions and create or update planning documentation. The restriction on implementation does not prevent you from creating the required documentation files.

## 1. Existing solution assessment

Review and document:

- Existing web part manifests and component identities.
- SPFx version, dependencies, package-lock.json and build configuration.
- Existing AGENTS.md and development standards.
- Configuration and logging conventions.
- Common CSS integration.
- Package naming and versioning conventions.
- Existing uncommitted changes, without modifying or reverting them.

Both `communicationSearch` and `madaCentralSearch` already exist. Retain their existing component identities and manifest GUIDs. Do not generate another web part or rename existing components during this assessment.

## 2. Application architecture

Maintain two independent web parts within the same SPFx solution:

- CommunicationSearch: Phase 1 implementation priority.
- Existing madaCentralSearch: reserved for future Global Search functionality.

Use the native SharePoint Search REST API through the reusable infrastructure to be implemented in MADA_Common.

Do not introduce a custom search engine, Microsoft Graph or external indexing infrastructure.

## 3. Communication Search requirements

Prepare the detailed functional and technical plan covering:

- Free-text search across indexed email content and metadata.
- Investor selection using the existing Investor master list.
- Exact investor filtering.
- Email subject and sender filtering.
- Recipient filtering where supported.
- Email date range.
- Communication direction.
- Communication type.
- File format.
- Sorting, pagination and result counts.
- Search result highlighting and summaries.
- Opening original email files.
- Loading, empty, error and no-permission states.
- Metadata-only searches.
- Combined metadata and full-text searches.
- Query string support.
- Responsive UI using the existing MADA theme.

Distinguish mandatory MVP requirements from optional enhancements.

## 4. Application Hub integration

Phase 1 requires only a new Investor Communications application card.

Use the existing Application_Config record:

- Title: COMMON
- ConfigKey: Common.Search.CommunicationUrl
- ConfigValue: Existing configured page URL.

Do not propose a Global Search textbox or Global Search application card for Phase 1.

Global Search and the Hub search textbox remain deferred.

Do not modify the Application Hub solution.

## 5. MADA_Common requirements handoff

Prepare a separate, self-contained technical requirements document for MADA_Common.

This document will be used to finalize the generic shared search infrastructure before implementation.

Include:

- Required search service capabilities.
- Proposed request and response contracts.
- Single-repository and multi-repository search scopes.
- KQL construction and safe escaping requirements.
- Structured managed-property filters.
- Metadata-only search requirements.
- Sorting and pagination.
- Refiners and total result counts.
- Highlighted summaries.
- Duplicate trimming.
- Authentication and transport expectations.
- Cancellation and error handling.
- Correlation IDs and diagnostic requirements.
- Illustrative consumer usage examples.
- Mandatory versus optional shared capabilities.
- Acceptance criteria.

Do not prescribe unnecessary application-specific functionality inside MADA_Common.

Keep Investor-specific logic, repository schemas, managed property mappings, business categories and UI responsibilities within MADA_CentralSearch.

## 6. SharePoint Search proof of concept

Prepare a step-by-step validation guide that can be executed manually by the administrator before functional implementation.

Cover:

- Actual Investor-Communications library schema verification.
- Investor lookup indexing and exact matching.
- MSG and EML email body indexing.
- Embedded attachment indexing limitations.
- Crawled property identification.
- Managed property mapping.
- Native Search REST API requests.
- Metadata-only queries.
- Combined investor and keyword queries.
- Date filtering and sorting.
- Refiners.
- Search security trimming.
- Search indexing delay.

Do not invent actual SharePoint managed property names or assume that proposed mappings have already been configured.

Where direct SharePoint access is unavailable, provide manual verification instructions and clearly mark the findings as pending.

## 7. Required documentation deliverables

Follow the existing documentation folder conventions and create or update the following documents:

1. MADA_CENTRAL_SEARCH_PLAN.md — Master solution architecture and implementation plan.
2. COMMUNICATION_SEARCH_PLAN.md — Detailed Phase 1 functional and technical requirements.
3. MADA_COMMON_SEARCH_REQUIREMENTS.md — Self-contained requirements handoff for MADA_Common.
4. SEARCH_SCHEMA_REGISTER.md — Proposed managed property register, distinguishing confirmed and unverified mappings.
5. SHAREPOINT_SEARCH_POC.md — Manual SharePoint Search validation guide.

Avoid unnecessary duplication between these documents. Cross-reference them where appropriate.

## 8. Restrictions

This is a planning and documentation exercise only.

- Do not implement functional source code.
- Do not create additional web parts.
- Do not change manifest GUIDs.
- Do not install or update npm packages.
- Do not modify package versions.
- Do not run builds or generate packages.
- Do not modify other solutions.
- Do not revert existing uncommitted changes.
- Do not commit or push changes to GitHub.
- Do not bypass endpoint security controls.

Document the unresolved npm dependency reproducibility and security validation requirements as release gates.

## 9. Completion report

After completing the assessment and creating the documentation, report:

- Documents created or updated.
- Confirmed architectural findings.
- Existing reusable capabilities.
- Requirements for MADA_Common.
- Identified gaps and blockers.
- Manual SharePoint validation required.
- Outstanding decisions requiring approval.
- Recommended implementation sequence.

Stop after completing the planning and documentation. Wait for explicit implementation approval.
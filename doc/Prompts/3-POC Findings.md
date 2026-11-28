# Update Central Search POC and Integration Documentation

Review AGENTS.md and the existing Central Search planning documents, including:

- MADA_CENTRAL_SEARCH_PLAN.md
- COMMUNICATION_SEARCH_PLAN.md
- MADA_COMMON_SEARCH_REQUIREMENTS.md
- SEARCH_SCHEMA_REGISTER.md
- SHAREPOINT_SEARCH_POC.md

Update the relevant documents with the completed generic SharePoint Search POC findings.

## Validated capabilities

- Native Search REST GET and POST.
- JSON request and response parsing.
- Library GUID-based repository scoping.
- Document-only filtering using IsDocument:True.
- Search without free-text keywords.
- MSG email body indexing.
- Native highlighted summaries.
- Arabic Unicode text search.
- SelectProperties.
- ListItemID and UniqueId retrieval.
- Correlation ID retrieval.
- Pagination using RowLimit and StartRow.
- Ascending and descending LastModifiedTime sorting.
- Multiple sort properties accepted.
- Native FileExtension refiners.
- Refiner counts across the tested matching result set.
- SharePoint-generated refinement token filtering.
- Successful zero-result responses.
- Eleven initial KQL special-character test cases without parsing exceptions.

Record that preliminary KQL tests are not proof of complete injection protection.

## Confirmed DEV search schema

| Managed Property | Crawled Property | Alias | Library Column |
|---|---|---|---|
| RefinableString08 | ows_Investor | MadaInvestorLookup | Investor |
| RefinableString09 | ows_EmailSubject | MadaEmailSubject | EmailSubject |
| RefinableString10 | ows_FromAddress | MadaFromAddress | FromAddress |
| RefinableString11 | ows_ToAddress | MadaToAddress | ToAddress |
| RefinableString12 | ows_Direction | MadaCommunicationDirection | Direction |
| RefinableString13 | ows_CommunicationType | MadaCommunicationType | CommunicationType |
| RefinableDate08 | ows_q_DATE_EmailDate | MadaEmailDate | EmailDate |

All seven mappings are configured, but indexed value retrieval remains pending. Both aliases and underlying managed properties currently return null.

Do not mark these mappings as successfully validated.

Application_Config should store meaningful aliases under the Search.ManagedProperties.* namespace. Underlying managed property allocations belong in the environment-specific search schema register.

## Investor lookup

The native List REST API confirmed that InvestorId is correctly populated for the sample communication documents.

The search-index representation of the Investor lookup remains unverified.

Do not introduce an additional InvestorKey column or synchronization workflow unless the existing lookup mapping proves insufficient.

Both New and Registered investors must remain available for search.

## Pending integration tests

- Managed property value retrieval.
- Alias-based property filtering.
- Exact Investor ID filtering.
- Combined Investor and keyword search.
- Original email date filtering and sorting.
- Custom metadata refiners.
- Security trimming using different user accounts.
- EML body indexing.

Do not substitute LastModifiedTime for the original EmailDate without an explicitly approved fallback policy.

## Integration architecture

MADA_Common will provide generic SharePoint Search infrastructure.

MADA_CentralSearch will own application-specific configuration, repository mappings, business filters, result presentation and user experience.

Phase 1 remains Communication Search.

Phase 2 remains Global Search across multiple application repositories.

Preserve existing web part identities and solution structure.

Do not store confidential email content or raw search responses in source-controlled documentation or test fixtures.

## Scope

Update existing planning and POC documentation only.

Do not start functional implementation, install dependencies, change package versions, build or deploy.

Wait for the approved MADA_Common search package and subsequent integration instructions.
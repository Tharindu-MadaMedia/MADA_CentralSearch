# Search schema register

Production and DEV mappings are administrator-confirmed as configured. Production indexed values were retrieved for all seven aliases and underlying properties. DEV indexed retrieval was previously reported pending with null values; do not infer that DEV is validated.


Production Investor-Communications GUID: e44bb26f-2804-4322-8bbe-6738cba606a0. Production metadata columns replicated from DEV; reindex requested and indexed metadata retrieved. Production returned three MSG documents. Investor values are display names, not numeric IDs. Sender and recipient can contain display names, addresses or semicolon-separated values; fields can be null. Email dates are UTC ISO strings.

Application_Config Title SEARCH stores aliases under Search.ManagedProperties.*. Fourteen SEARCH records are reported created in production; individual keys and values have not been supplied. Do not hardcode repository GUIDs or managed property allocations in application source.

Investor master Status is an indexed Choice containing New and Registered. New means potential investors or leads; both must remain selectable. Exact indexed Investor ID filtering remains unverified. Do not add InvestorKey or synchronization unless the existing mapping proves insufficient and the change is separately approved.

Production retrieval does not prove equality filtering, combined keyword filtering, date ranges or sorting, refiners, full-text body search, or security trimming. Validate each separately. Confirm business timezone and SharePoint date column configuration. Full schema, DEV retrieval and EML indexing remain pending.

Configured mappings, in managed property / crawled property / alias / library column order:
- RefinableString08 / ows_Investor / MadaInvestorLookup / Investor
- RefinableString09 / ows_EmailSubject / MadaEmailSubject / EmailSubject
- RefinableString10 / ows_FromAddress / MadaFromAddress / FromAddress
- RefinableString11 / ows_ToAddress / MadaToAddress / ToAddress
- RefinableString12 / ows_Direction / MadaCommunicationDirection / Direction
- RefinableString13 / ows_CommunicationType / MadaCommunicationType / CommunicationType
- RefinableDate08 / ows_q_DATE_EmailDate / MadaEmailDate / EmailDate

## Phase 03 mapping register — revision 1, 2026-12-01

These are the existing administrator-reported Investor-Communications mappings, not new Phase 03 allocations. Environment: DEV and PROD configured; PROD retrieval reported, DEV retrieval still requires confirmation. The date below records this documentation revision, not a new validation date. Actual validation dates and source evidence have not been supplied. No generic repository has been verified against these mappings.

| Alias | Managed property | Crawled property | Expected type | Repository | Capability evidence |
|---|---|---|---|---|---|
| MadaInvestorLookup | RefinableString08 | ows_Investor | String | Investor-Communications | PROD retrieval reported; filtering and refinement pending |
| MadaEmailSubject | RefinableString09 | ows_EmailSubject | String | Investor-Communications | PROD retrieval reported; property query, refinement and sorting pending |
| MadaFromAddress | RefinableString10 | ows_FromAddress | String | Investor-Communications | PROD retrieval reported; property query, refinement and sorting pending |
| MadaToAddress | RefinableString11 | ows_ToAddress | String | Investor-Communications | PROD retrieval reported; property query, refinement and sorting pending |
| MadaCommunicationDirection | RefinableString12 | ows_Direction | String | Investor-Communications | PROD retrieval reported; filtering and refinement pending |
| MadaCommunicationType | RefinableString13 | ows_CommunicationType | String | Investor-Communications | PROD retrieval reported; filtering and refinement pending |
| MadaEmailDate | RefinableDate08 | ows_q_DATE_EmailDate | Date | Investor-Communications | PROD retrieval reported; date filtering, sorting and source-to-index alignment pending |

For each new environment and repository, record administrator, date, source column and type, underlying managed and crawled properties, alias, and evidence separately for retrieval, property queries, native search, refinement and sorting. Add observed index representation and calendar policy for dates. Verify that a slot is unused and semantically compatible before proposing it; do not infer capability from its name. Native properties, generic mappings and any Road Works mapping remain to be verified. No search schema was changed by this register.

GR-14 unbuilt source accepts optional repository `managedPropertyTypes` declarations (`string`, `number`, `boolean`, `date`) independently of filters. These are consumer declarations only, not evidence that an alias exists or has the stated type/capabilities. Record administrator verification in this register before enabling a mapping; numeric range filtering remains deferred.

### Additional reuse candidates from existing DEV configuration documents

The [DEV Letter candidate](GlobalSearch/GlobalSearch-DEV-Repository-Configuration.md) names `MadaRequestGUID`, `MadaLetterRequestNumber`, `MadaLetterStatus`, `MadaLetterActivityStatus`, `MadaLetterCurrentAssignee`, `MadaLetterResponsibleRM`, `MadaLetterReceivedDate`, `MadaLetterDueDate`, `MadaLetterRequestCategory`, `MadaCorrespondenceGroup` and `MadaInitiative`, as well as `MadaEmailSubject` and `MadaInvestorLookup`. These are documented configuration candidates, not evidence of the actual live mapping, underlying managed-property allocation, crawled property, capabilities or Road Works compatibility. Do not repurpose them until each environment's schema and business meaning are independently verified. Native `Title`, `ListId`, `ListItemID` and `Path` are used as standard identity/display properties; verify their actual indexed values per repository.

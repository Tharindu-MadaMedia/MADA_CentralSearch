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

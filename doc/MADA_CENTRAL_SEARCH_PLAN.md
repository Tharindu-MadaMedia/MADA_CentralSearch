# Central Search production readiness

Document snippet and native preview proposals, including mixed-repository confidentiality and migration decisions, are assessed in [the preview architecture](GlobalSearch/SearchResult-Preview/03-Technical-Assessment-and-Architecture.md). GR-23 and GR-24 are planning requirements only; no implementation or deployment is authorized by that assessment.

Subsequent owner instructions authorized source implementation, not a versioned package or deployment. See [configuration and identity handover](GlobalSearch/SearchResult-Preview/08-Configuration-and-DEV-Acceptance.md) for the current source and remaining DEV acceptance.

Planning only. Phase 1 is Communication Search; Phase 2 Global Search covers document repositories and SharePoint list items. Preserve existing web part identities. MADA_Common supplies generic search infrastructure; CentralSearch owns configuration, mappings, business filters, presentation and user experience. Await the approved MADA_Common DEV package and explicit implementation instructions.

Production Investor-Communications library exists with metadata columns replicated from DEV, GUID e44bb26f-2804-4322-8bbe-6738cba606a0, seven managed mappings and fourteen SEARCH Application_Config entries. Reindex was requested and all seven aliases and underlying managed values were retrieved. The application itself has not been deployed. See SEARCH_SCHEMA_REGISTER.md and SHAREPOINT_SEARCH_POC.md for scope and remaining tests.

Configuration stores managed property aliases under Title SEARCH and Search.ManagedProperties.*. Individual production key names and values have not been supplied. Resolve environment-specific library GUID and aliases from configuration; never hardcode repository GUIDs or refinable allocations in source. Keep IsDocument:True specific to document repository queries.

Render all metadata as safe text, including angle brackets, with null handling and Unicode/Arabic support. Investor lookup returns display names in indexed results and is not proof of numeric ID equality filtering. Sender and recipient values may be names, addresses or semicolon-separated. Preserve both New and Registered investor statuses. Display and filter UTC email dates according to the agreed business timezone and verified SharePoint column configuration.

Before implementation and release, validate production investor equality, combined keyword filtering, original date ranges and sorting, refiners, body search and security trimming. Resolve DEV alias retrieval, EML indexing, exact investor identity, timezone and approved fallback decisions. Do not use LastModifiedTime as original email date without explicit approval. Never place confidential content or raw production responses in source-controlled documentation or fixtures.

Copied node_modules and reported installation failures and endpoint quarantine remain release blockers pending IT investigation and a reproducible approved installation. No package installation, build, deployment or implementation is authorized by this readiness update.

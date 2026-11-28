# Communication Search implementation status

The current implementation includes a configuration reader, scoped search service, bounded investor retrieval, GUID-based library navigation and a React interface. Subject, sender and recipient text filters remain unavailable pending the shared matching enhancement. Search uses investor display-name equality; duplicates and renamed investors limit correctness. Exact numeric lookup-ID filtering remains unverified.

The service uses Asia/Dubai date boundaries and configured EmailDate for filtering and sorting; tenant column interpretation and boundary semantics require owner validation. Native refiners and returned tokens are subject to package token restrictions and tenant validation. The owner must upload mada-search.css and its common theme dependencies to SiteAssets.

The three property-matching filters are deferred. The source is prepared for a controlled DEV build, not a production release or live acceptance. See PHASE1_READINESS.md for outstanding checks.

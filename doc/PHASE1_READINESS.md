# Phase 1 readiness and shared capability gap

Status: independent V1 is prepared for a separately authorized controlled DEV build; the three text-specific filters are deferred. Live and owner acceptance remain pending. Installed mada-common package metadata reports 1.6.0. Its public IMadaSearchFilter supports equals, dateRange and nested and/or; the installed API catalog documents equality and date ranges, not a contains or token-match predicate.

Sender and recipient indexed values may contain display names, email addresses and semicolon-separated recipients. The authorized implementation explicitly requires appropriate supported matching and forbids misleading equality or client-side filtering of one result page. A safe structured matching capability and its SharePoint semantics must be designed, approved and provided by MADA_Common before those required filters can be implemented. Do not interpolate KQL or silently narrow or broaden results.

CommunicationSearch now has a working source implementation, bounded Investor lookup and library navigation. Architecture, activity tracker, common reference, function references and release instructions have been created. Local tests do not establish live validation.

Owner-run DEV acceptance checklist after implementation: validate current-user POST, SEARCH configuration and configured library scoping; MSG full text and Arabic; both New and Registered investors, duplicate names and display-name equality; combined keywords and available structured filters; verify the subject, sender and recipient text controls remain unavailable; date boundaries in Asia/Dubai and EmailDate sorting; refiners and token compatibility; pagination and null metadata; safe original MSG navigation; logging, disabled state and stale response suppression; separate user security trimming; responsive interface and SiteAssets load. Record expected versus actual, date and safe correlation ID. Do not record confidential content or raw responses.

SiteAssets owner checklist: upload mada-search.css, mada-theme.css and mada-pastel-extension.css together under the current site SiteAssets/MADA-Style folder; retain paths and casing and verify import chain and load behavior in DEV and PROD. No automatic upload or deployment.

Before release IT must investigate reported copied node_modules and endpoint quarantine and approve reproducible dependency installation. No build, package, version increment or deployment performed in this assessment.

# Production releases

## 1.4.0.0 — 2026-12-10

The owner reported on 10 December 2026 that the release looks good in production. This is an owner-reported deployment observation; deployed-package checksum and individual test results were not supplied. Owner-accepted DEV 1.0.0.10 source; MADA_Common 2.6.0; GR-23 and GR-24. Archive `releases/production/1.4.0.0/mada-central-search.sppkg`, SHA-256 `00d5ca66327f3e0266de400d0cd7ee8c523aa8c07083d6b973167c31823d9efe`. The two historical stylesheet audits remain failed; the owner directed this release to proceed after closing the CSS content concern. See [owner direction](doc/GlobalSearch/SearchResult-Preview/14-Production-1.4.0.0-Owner-Direction.md), archive notes and [deployment handover](doc/GlobalSearch/SearchResult-Preview/13-Production-1.4.0.0-Preparation-and-Recovery.md).

## 1.3.0.0 — 2026-12-08

Production package generated, not deployed. Includes Search Configuration, Communication Search and Global Search; source DEV 1.0.0.9, MADA_Common 2.2.0. Package `releases/production/1.3.0.0/mada-central-search.sppkg`, SHA-256 `052297d3de1670ab80683078f5909459364fd0488206d24968b559eff2704048`. The owner accepted the existing installation for this release and the two documented historical stylesheet differences; neither constitutes IT approval or changes the failed historical audits. DEV and production acceptance remain outstanding. See archived release notes for deployment checks.

## 1.2.0.0 — 2026-11-30

Production package generated, not deployed; owner reports DEV 1.0.0.6 functional testing passed. MADA_Common 2.1.0, application 0.0.1. Package `releases/production/1.2.0.0/mada-central-search.sppkg`, SHA-256 `24c9ba5afb80dd0d685668aee29730df5016d89170f21248308d6fd45f17a17c`; both JavaScript bundles match archived DEV 1.0.0.6. See the release manifest, source hashes and release notes for provenance, the owner-accepted build environment exception, rollback and outstanding acceptance. GS-02 remains deferred.

## 1.1.0.0 — 2026-11-30

Owner confirms this is the first production deployment. Production package generated, not deployed. Application 0.0.1; source DEV 1.0.0.5; mada-common 2.0.0. Source HEAD `4eae38eee2040323187ec0a6d54908f5e0935bf5` plus reviewed uncommitted files identified by the archived source hash manifest and git status. Package `releases/production/1.1.0.0/mada-central-search.sppkg`, SHA-256 `8170dc1e68144b870a4899bce4269c239caa0e794b3442a73088b45d53a2a012`; separate stylesheet SHA-256 `89ae67dace3a11585554ec31f5b89a134ffd1f879ab915605e466d7d4afb1c6e`. See the archived release manifest and ReleaseNotes.md for validation, the owner-accepted build-environment exception, deployment and acceptance gates. No production upload or deployment performed.

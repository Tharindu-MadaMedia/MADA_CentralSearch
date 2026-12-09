# Production 1.3.0.0

Includes Communication Search, Global Search and Search Configuration (Search Admin), including generic repository configuration and the D12 investor refiner correction. DEV acceptance of 1.0.0.9 and live security, permissions, accessibility, audit and recovery validation remain pending. GS-02 date policy remains deferred.

Owner accepted the existing build environment for 1.3.0.0; this is not IT approval or a full dependency audit. Historical 1.1.0.0 and 1.2.0.0 stylesheet byte audits fail; the owner exceptionally accepted the documented line-ending differences for production preparation.

Deploy only after organizational approvals and DEV acceptance. Owner reports separate DEV and PROD App Catalogs and the existing filename mada-central-search.sppkg. Confirm production catalog identity and version at deployment. Back up configuration and confirm rollback procedure; do not uninstall to resolve conflicts. Upload site-hosted assets manually only as needed after comparing with production. Verify group membership, Application_Config uniqueness and permissions, direct REST denial, audit writes, concurrency and recovery, search security trimming, filters, navigation and accessibility using appropriate accounts. Record deployment and acceptance separately.

# Proposed shared MADA header handoff

Status: proposed, not implemented or available from the inspected mada-common 1.6.0 root exports. The current common theme owns header styling and tokens, while each application owns its React markup. Letter Management exposes MadaAppShell only inside its own solution. CentralSearch follows the published MADA theme guide and must not import private code from sibling solutions.

For a truly centrally maintained header, agree an approved shared UI package or compatible public component with configurable title, subtitle and accessible label, common text wordmark, safe React text rendering and responsive layout. It must retain the existing theme and SiteAssets ownership, avoid tenant-specific values, leave stylesheet loading to consumers, remain compatible with SPFx 1.23.2 and existing consumers, and be adopted through a separately approved package release. Define React peer dependencies and migration/version policy before implementation.

Acceptance should cover multiple independent web parts, screen readers, keyboard navigation, Arabic and long titles, narrow containers, missing-theme behavior and backward compatibility. CentralSearch currently uses the verified shared markup and CSS, but changing that markup across all applications still requires changes in each application until such a component is released.

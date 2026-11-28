# MADA common theme — instructions for every solution

Guide version **1.0.0** · 2026-11-16 11:07:39 +04:00
Applies to **mada-theme.css v1.1.0**. This guide is standalone: publish it beside the theme in SharePoint Site Assets or include it in any solution repository. Its presence does not automatically load CSS or enforce these rules.

## Required assets and location

~~~text
SiteAssets/MADA-Style/
  mada-theme.css
  mada-pastel-extension.css
  MADA-Theme-Usage.md
~~~

The base theme currently imports ./mada-pastel-extension.css; keep that file beside it. Links: [shared theme](mada-theme.css), [existing pastel dependency](mada-pastel-extension.css). Publish/check in assets with read access for application users. This Markdown file is documentation, not a stylesheet or executable component.

Use the actual current site's web URL or an explicitly configured common-assets site URL. Do not assume SiteAssets is at the tenant root, hardcode tenant URLs, or silently substitute another site when access fails. A centrally hosted guide may be linked by URL; each solution still needs the CSS files at its chosen asset location. Cross-site access must be verified.

## Instructions to include in a solution

Place the following in the solution's AGENTS.md or development instructions, replacing the path with its real published URL when appropriate:

~~~text
Before UI changes, read SiteAssets/MADA-Style/MADA-Theme-Usage.md
(or the explicitly configured published copy) and inspect the deployed
mada-theme.css version. Use shared MADA classes/tokens under .mada-app.
Load the shared CSS through guarded web-part initialization before
application CSS. Keep overrides scoped to the application root.
Follow the solution's own architecture, requirements and permissions.
~~~

If a published guide cannot be read, use a known local copy and record its version; do not assume unavailable instructions were inspected. Copying this guide does not synchronize future updates. Keep its version separate from CSS and SPFx solution versions.

## Load the common theme first

1. Load the base from the selected assets web: /SiteAssets/MADA-Style/mada-theme.css?v=1.1.0. Compose this path with that web URL rather than the tenant root.
2. Use a shared guarded loader from web-part onInit. Deduplicate exact URLs, wait for actual stylesheet readiness, bound the wait and keep content usable on failure. No CSS loading in React render or component effects.
3. Only after base readiness, load any approved application stylesheet. Do not load overrides first or introduce recursive CSS imports.
4. Preserve the imported pastel asset until a later verified migration removes that dependency.
5. Version changed asset URLs for cache invalidation. Upload/publish CSS before deploying packages that depend on it. A local SiteAssets folder is not automatically uploaded by SPFx packaging.

The source Letter solution already provides a guarded loadMadaTheme helper; other solutions must reuse or implement an equivalent according to their architecture. Do not assume importing that helper works without its source/dependencies. Base-only loading provides the common header.

## Common header — same logo, page-specific title

The following header works with mada-theme.css v1.1.0 and a .mada-app root. It does not require mada-letter-theme.css or a mada-theme-v2 class. Replace the title, subtitle and accessible application label for each page. Keep the same MADA text logo and class structure. CSS styles the markup; it does not generate the logo or determine the page title.

~~~html
<section class="mada-app my-application" aria-label="Application name">
  <header class="mada-app-header">
    <div class="mada-app-header-inner">
      <div>
        <h2 class="mada-app-title">Application name</h2>
        <p class="mada-app-subtitle">Application purpose / وصف التطبيق</p>
      </div>
      <div class="mada-wordmark" aria-label="MADA Media">
        <span class="mada-wordmark-name" aria-hidden="true">مـــدى<br>MADA.</span>
        <span class="mada-wordmark-caption" aria-hidden="true">MEDIA</span>
      </div>
    </div>
  </header>
  <div class="mada-shell">
    <!-- Application content -->
  </div>
</section>
~~~

Use the appropriate heading level for the host while retaining mada-app-title. In React, use className and safely render title/subtitle values as text. Do not inject untrusted HTML. The text wordmark follows the current application convention; it is not a supplied official logo image. Avoid adding a second main landmark inside SharePoint.

Header classes:

| Class | Responsibility |
|---|---|
| mada-app | Required scoped application root |
| mada-app-header | Navy banner with shared header colors |
| mada-app-header-inner | Responsive content/wordmark alignment |
| mada-app-title | Common yellow page-title style |
| mada-app-subtitle | Common light subtitle style |
| mada-wordmark | Shared text-logo wrapper |
| mada-wordmark-name | Arabic / MADA. text |
| mada-wordmark-caption | MEDIA caption |

Dedicated --mada-header-background, --mada-header-title and --mada-header-subtitle tokens keep branding consistent without changing an application's general palette. Do not override these branding tokens independently per solution unless an explicit design decision authorizes it. Mobile header rules are included in the base.

## Verified base components versus application styles

| Available in base v1.1.0 | Examples |
|---|---|
| Header and text logo | Classes listed above |
| Legacy containers/layout | mada-shell, mada-card, mada-card-title, mada-grid, mada-col-6 |
| Forms | mada-field, mada-label, mada-input, mada-select, mada-textarea, mada-help |
| Base buttons | mada-btn plus mada-btn-primary, mada-btn-secondary, mada-btn-accent, mada-btn-danger, mada-btn-compact |
| Data/feedback | mada-table, mada-table-wrap, mada-badge, mada-alert, mada-timeline |

Important version boundary: **header consolidation is implemented; full theme consolidation is not**. In the base, primary buttons retain their original blue styling; the yellow accent variant is available separately. Letter's yellow primary/pale-blue secondary/navy buttons, new panels, numbered sections, overview layout and striped request table still depend on mada-letter-theme.css?v=2.0.4 and .mada-app.mada-letter-theme. Do not copy those class names into a base-only solution and assume their newer appearance exists. Do not add the proposed mada-theme-v2 marker; it is not implemented.

Other solutions need only the base for the common header, and may add their own scoped CSS for approved application needs. Full reusable component migration can be adopted later when actually released.

## Application stylesheet layer

Load the common base first and optional application CSS second. Files do not inherit from one another as code classes do; the cascade and inherited properties/variables create this layering.

~~~css
/* Application stylesheet: layout example only. */
.mada-app.my-application .my-record-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}
~~~

- Reuse verified shared classes and CSS variables before adding rules.
- Keep unsupported application layout rules under .mada-app plus the application marker.
- Keep header branding common. Do not duplicate the common header into each application CSS file.
- Do not redefine global body, button, table or SharePoint navigation styles.
- Do not mutate theme variables globally or introduce a competing brand palette.
- Preserve native button/anchor semantics, focus, labels, disabled states and existing permission/recovery guards.
- Keep app-chrome styling separate from rich document bodies, preview measurement, Word/PDF typography and pagination.
- Styling does not authorize new statuses, metrics, fields, workflow actions or SharePoint writes.

## Publishing and verification

Publish base/dependencies first, then the matching application override file, then the package using those versions. For the Letter header migration, publish mada-theme.css v1.1.0 and mada-letter-theme.css v2.0.4 before solution 1.0.0.75. Other solutions must record their own asset/package compatibility.

Verify the actual loaded URL/version in the browser, base-only header and application-layer appearance, missing-file fallback, long/Arabic titles, narrow widths, visible keyboard focus, zoom and multiple web parts. Confirm role-dependent actions and document output remain unchanged. Build/unit tests do not prove browser visual acceptance. Record deployment and acceptance separately.

When publishing this guide in Site Assets, share its actual URL with receiving solutions and add it to their AGENTS.md/development instructions. Keeping this file beside CSS does not make agents or applications read it automatically.

## Change history

- 1.0.0 — 2026-11-16 11:07:39 +04:00: Initial standalone adoption guide for shared base v1.1.0, common header markup, guarded loading, imported dependency, application override boundaries and current companion limitations. Documentation only; no runtime/CSS/deployment changes.

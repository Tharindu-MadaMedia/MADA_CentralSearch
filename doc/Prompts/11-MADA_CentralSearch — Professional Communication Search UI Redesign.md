# MADA_CentralSearch — Professional Communication Search UI Redesign

## 1. Objective

Communication Search V1 has been deployed to SharePoint DEV and the owner has confirmed initial working search functionality.

The current UI is functional but resembles a technical test form.

Redesign the existing Communication Search interface into a professional, minimalist enterprise search experience combining:

- Google Search simplicity.
- Classic SharePoint Search left-side refiners.
- Existing MADA Media theme and pastel styling conventions.

This activity is primarily a UI/UX and styling enhancement.

Preserve existing working search functionality.

## 2. Mandatory reference review

Read:

- Root AGENTS.md.
- src/AGENTS.md.
- Current architecture documentation.
- Implementation handover.
- MADA_COMMON_REFERENCE.md.
- Existing CommunicationSearch.tsx and related components.
- Existing CommunicationService.ts.
- Current SiteAssets/MADA-Style/mada-search.css.
- SiteAssets/MADA-Style/mada-theme.css.
- SiteAssets/MADA-Style/mada-pastel-extension.css.
- SiteAssets/MADA-Style/MADA-Theme-Usage.md.

Inspect established UI patterns in MADA_LetterManagement and MADA_WorkDashboard where relevant.

Treat other solutions as read-only references.

## 3. Preserve existing functionality

Do not change the existing search architecture, configuration contracts or MADA_Common integration.

Preserve:

- Keyword search.
- Terms and phrase modes.
- Investor selection.
- Investor equality filtering.
- Date filtering.
- Communication direction and type filters.
- Native refiners.
- Sorting.
- Pagination.
- Highlighted summaries.
- Query-string state.
- Original document navigation.
- Source library navigation.
- Logging.
- Error handling.
- Stale-response protection.
- Existing SharePoint permissions.

Do not introduce subject, sender or recipient text-specific matching until the required MADA_Common enhancement is approved and installed.

Do not implement Global Search.

## 4. Investigate current styling

The deployed interface currently displays several native browser inputs, dropdowns and buttons.

Investigate:

- Whether mada-search.css is loaded correctly.
- Whether its mada-theme.css import resolves correctly.
- Whether the common pastel extension is loaded.
- Whether the application root contains the required mada-app and mada-search classes.
- Whether actual controls use the appropriate existing shared classes.
- Whether selector specificity or SharePoint styling affects the application.

Do not assume a stylesheet-loading failure without evidence.

Inspect the actual common stylesheet before selecting classes or variables.

Document the identified cause and correction.

## 5. CSS architecture

The application-specific stylesheet remains:

`SiteAssets/MADA-Style/mada-search.css`

Its first CSS statement must remain:

```css
@import url("./mada-theme.css");
```

Do not modify mada-theme.css.

Do not modify mada-pastel-extension.css.

The Communication Search web part must continue loading only mada-search.css.

Reuse the existing guarded stylesheet loader.

Wrap the application in `.mada-app.mada-search`.

Use verified common CSS classes and variables.

All new Search-specific styling belongs in mada-search.css and must be scoped to the Search application.

Do not introduce hardcoded brand colors, independent palettes, duplicated common rules or SharePoint global styling changes.

## 6. Overall desktop layout

Create a professional two-column search experience.

Structure:

1. Compact application header.
2. Full-width prominent search bar.
3. Search mode and advanced search controls.
4. Two-column content area.
5. Left filter/refiner sidebar.
6. Main search results area.
7. Pagination.

The left sidebar should be approximately 240–280px wide where available.

The main results area should occupy the remaining width.

Use responsive CSS Grid or Flexbox.

Adapt gracefully to narrower SharePoint page sections.

Do not assume the application always occupies the full browser viewport.

Do not use fixed positioning that conflicts with SharePoint navigation.

## 7. Application header

Display:

- Investor Communications.
- A short description.
- A compact Open Communications Library action.

Keep the header professional and visually lightweight.

Do not use a large decorative banner.

## 8. Google-style search bar

Create a prominent search input with:

- Search icon.
- Clear input action.
- Comfortable input height.
- Existing MADA typography.
- Compact primary Search button aligned beside the input.

Support Enter-key submission.

Do not use full-width stacked Search and Clear buttons on desktop.

Place search mode options below the main search input:

- All terms.
- Exact phrase.

Use compact radio controls or an equivalent accessible selection control.

Keep advanced search accessible without overwhelming the default experience.

## 9. Left-side filters and refiners

Move the existing filters and native refiners into a dedicated left sidebar.

Organize into clearly separated sections:

- Investor.
- Email date.
- Communication direction.
- Communication type.
- File format.

Use compact headings, spacing and subtle separators.

Provide collapsible sections where appropriate.

Display native refiner counts beside their labels.

Use accessible selection controls that accurately reflect the currently supported filter semantics.

Do not introduce multi-select OR behaviour unless supported and verified by the existing search implementation.

Keep active selections visually identifiable.

Provide a Clear all filters action.

Provide an Apply filters action where required by the existing interaction model.

Do not display duplicate controls for the same filtering purpose.

## 10. Investor selection experience

Integrate the existing bounded server-side Investor lookup into the left sidebar.

Preserve the current lookup implementation and selected Investor identity.

Provide:

- Compact Investor search input.
- Find action or existing approved search interaction.
- Bounded suggestions.
- Selected Investor display.
- Clear selection.
- More-results indication.
- Loading and error feedback.

Preserve support for New and Registered investors.

Do not load the entire Investors master list.

Where native Investor refiners are also available, present them as relevant matching Investor suggestions without creating conflicting filter state.

Do not silently change Investor identity or matching semantics.

## 11. Active filter summary

Display active filters above the search results.

Use compact, removable filter chips where appropriate.

Examples:

- Investor: selected investor.
- Direction: Incoming.
- Date range.
- Communication type.
- File format.

Removing a filter must update the existing search state correctly.

Provide Clear all.

Do not display raw refinement tokens or technical managed property names.

## 12. Results toolbar

Above the results, display:

- Total matching communications.
- Current result range where appropriate.
- Compact sorting control aligned to the right.

Preserve existing supported sort options.

Do not use a full-width sort dropdown on desktop.

Keep the toolbar compact.

## 13. Professional search result cards

Redesign each result as a compact, readable search result card.

Recommended hierarchy:

1. File-type icon and communication type.
2. Email date aligned to the right.
3. Prominent clickable email subject.
4. Investor name.
5. Direction and communication type labels.
6. Sender and recipient information.
7. Highlighted search excerpt.
8. Open communication action.

Use shared MADA card, text, button and pastel classes where available.

Use consistent spacing and typography.

Avoid unnecessary vertical gaps between metadata fields.

Use clear From and To labels.

Keep long recipient values readable, with an accessible expansion mechanism if truncation is necessary.

Handle missing values gracefully.

Do not display raw null or undefined values.

Support Arabic and mixed-language content.

## 14. Search result highlighting

Replace harsh native yellow highlighting with a softer, professional highlight treatment using an existing verified theme token where available.

Preserve safe text-segment rendering.

Do not render raw HTML.

Do not change the MADA_Common highlight parser.

Ensure highlighted text remains readable and accessible.

## 15. Loading, empty and error states

Improve the visual presentation of:

- Initial loading.
- Searching.
- Investor lookup loading.
- No matching results.
- Configuration failure.
- Search failure.
- Disabled application.

Use existing shared MADA state, alert and loading styles where available.

Keep the search criteria visible after a failed search.

Preserve retry functionality.

Do not present a failed request as zero matching results.

## 16. Pagination

Create a compact pagination footer.

Preserve the existing server-side pagination.

Display current page and supported navigation actions.

Disable unavailable navigation controls appropriately.

Do not implement client-side pagination.

## 17. Responsive design

Desktop:

- Left sidebar and main results area.

Tablet and narrow SharePoint sections:

- Reduce sidebar width or move filters into a collapsible panel.

Mobile:

- Single-column search and results.
- Accessible collapsible Filters panel.
- Responsive search controls.
- No horizontal scrolling.

Use the actual web-part container width rather than assuming the full browser width.

Preserve keyboard navigation, focus visibility and accessible labels.

## 18. Component organization

Review the existing CommunicationSearch component.

Where appropriate, separate presentation responsibilities into maintainable components such as:

- Search header.
- Search bar.
- Filter sidebar.
- Investor filter.
- Active filters.
- Results toolbar.
- Result card.
- Pagination.
- Search state presentation.

These are illustrative component responsibilities, not mandatory class or filename names.

Avoid unnecessary abstraction.

Preserve the existing service layer and business behaviour.

Do not move SharePoint REST operations into presentation components.

## 19. Verification

Run the existing complete automated test suite.

Add appropriate UI regression tests covering:

- Search submission.
- Filter selection and clearing.
- Active filter removal.
- Sorting.
- Pagination.
- Investor selection.
- Refiner interaction.
- Safe highlighted result rendering.
- Error and empty states.
- Existing search behaviour preservation.

Run TypeScript and ESLint verification.

Check stylesheet import order and verify that newly referenced common classes and variables exist.

Do not claim live browser or visual acceptance unless actually performed.

## 20. Documentation

Update the architecture document, activity tracker, function references, implementation handover and SiteAssets deployment instructions.

Record the UI redesign separately from the original V1 functionality.

Document whether the changes require:

- Only a mada-search.css upload.
- A new SPFx package.
- Both.

Preserve the canonical package filename:

`mada-central-search.sppkg`

Do not increment versions or generate a package until the owner requests the next local minor build.

## 21. Completion report

Provide:

- Current styling issue findings.
- UI improvements implemented.
- Component changes.
- Search-specific CSS changes.
- Confirmation that common theme files remain unchanged.
- Confirmation that existing search functionality is preserved.
- Automated test results.
- TypeScript and ESLint results.
- Required SiteAssets uploads.
- Remaining visual acceptance checks.
- Readiness for the next local minor build.

Complete the UI redesign and appropriate verification without stopping after a design-only proposal.

Do not modify MADA_Common, other solutions, SharePoint schema or production infrastructure.

Do not deploy or package until separately authorized.
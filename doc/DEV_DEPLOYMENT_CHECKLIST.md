# DEV deployment and owner acceptance checklist

Status: the owner reports successful deployment of solution 1.0.0.4 to SharePoint DEV and successful supplied search scenarios. Baseline: application 0.0.1, MADA_Common 2.0.0. The Communication Search V1 functional scope is complete and frozen; future work is limited to identified defects or separately approved enhancements. Production approval remains pending.

The owner report does not separately confirm security trimming, separate-repository exclusion, IT dependency-integrity approval or other checks below. Keep those open until evidence is recorded. The report did not provide individual scenario results or a deployment timestamp.

1. Obtain IT approval for a reproducible dependency installation; copied node_modules and the reported endpoint quarantine remain unresolved. Verify approved mada-common 2.0.0 artifact and package-lock consistency.
2. Separately authorize the local DEV version and package build; preserve existing solution, feature and web-part IDs and the configured canonical mada-central-search.sppkg filename. Validate the generated package and existing App Catalog filename before owner deployment.
3. Owner uploads SiteAssets/MADA-Style/mada-search.css, mada-theme.css and mada-pastel-extension.css together under the same current-site SiteAssets/MADA-Style path. Confirm the import chain loads in DEV; do not modify common files.

   For the Global Search category alignment change, upload the updated `SiteAssets/MADA-Style/mada-search.css` and verify the All, Communications and Letters buttons group at the left and wrap on narrow screens. No package rebuild is needed for this stylesheet-only change.
4. Verify SEARCH configuration and actual Investor list permissions. Add the existing Communication Search web part to the intended DEV page.
5. With non-sensitive sample data validate scope and current-user POST, MSG and Arabic search, New and Registered investors, duplicate names, investor equality, keyword combinations, direction/type, UAE date boundaries and EmailDate sorting, paging, native refiners and supported tokens, null metadata, safe original links, errors, retries and disabled state.
6. Verify query refresh and back/forward, stale response suppression, small screens and different-user security trimming. Confirm SEARCH logging permissions and safe correlation/status diagnostics. Advanced fields are session state and are not restored from shared URLs.
7. Record expected and actual results, test date and safe correlation IDs without raw responses or confidential content. Do not claim live verification before the owner completes these checks.

## UI redesign deployment

Upload the changed mada-search.css alongside the existing mada-theme.css and mada-pastel-extension.css when needed for the earlier redesign. Verify actual asset loading and import chain, common header and wordmark, narrow web-part widths, keyboard focus, investor dropdown, filter chips, refiners, paging, Arabic and result links. No additional CSS changes were made for local package 1.0.0.4.

## Advanced search acceptance reference

The owner reports the supplied search scenarios work as expected in DEV; individual results and evidence were not supplied. The table remains a reference for recording case-level evidence where required.

| Criterion | Expected synthetic document result |
| --- | --- |
| Subject Horizon | A |
| Subject Ocean | B |
| Subject Horizon Review, phrase | A |
| Subject MadaPocMarker7 | A and B |
| Sender Mira Example | A |
| Sender mira@example.test | A |
| Recipient alpha@example.test | A |
| Recipient beta@example.test | A |
| Recipient gamma@example.test | B |
| Subject العربية | A |
| Subject Hori | No results, based on observed POC |
| Subject Horizon and sender Noor | No results |
| Keyword MadaPocMarker7 and subject Ocean | B |
| Subject NeverPresentMarker | No results |

Also test existing filters combined with advanced criteria, sorting and paging, individual and all filter clearing, missing metadata, partial-result messaging where reproducible, privacy-safe logging, different-user security trimming, responsive layout and existing search regression. Test the out-of-repository control; it was not executed in the native POC. No additional managed properties are required for the approved initial DEV integration.

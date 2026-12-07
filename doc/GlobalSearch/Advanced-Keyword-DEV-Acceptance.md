# Advanced keyword — DEV acceptance checklist

Status: **owner-confirmed DEV acceptance**. On 2026-12-01 the application owner reported that DEV build 1.0.0.8 with MADA_Common 2.2.0 was deployed and all 25 advanced-keyword and existing-functionality acceptance tests passed. The locally archived build has SHA-256 `7f0d6d685e4048a0c7ab2263e90c578254d285903b715fecb6e58e1b51becf77`; the actual deployed package checksum was not independently captured. This is owner-reported acceptance, not independently captured requests, counts, screenshots, test-by-test results or timestamps. The original Road Works slash-and-ampersand defect is **closed in DEV** on that confirmation; production acceptance remains separate.

The owner confirmed the 25-test set covers: the original Road Works reference with slash and ampersand; ordinary keywords; trailing prefixes; quoted phrases; mixed expressions; unsupported wildcard, minimum-prefix and punctuation-only validation; Investor-only and combined searches; repository counts and Investor refiners; paging and sorting; navigation; existing Letter and Communication searches; standalone Communication Search regression; and restricted-user search. The owner did not supply individual test IDs or numerical actual results; do not treat the earlier 41-row baseline as independently remeasured in this acceptance run. The table below remains a scenario reference, not a claim of individually captured technical evidence. A new generic list and library are still required for GR-17.

Before testing, record the actual package version and SHA-256, MADA_Common version, site, test date, list GUID and non-sensitive evidence. Confirm the Road Works list ID `7d967b75-98c0-4734-ac81-56ab0fa0f6f7`, schema, mappings, permissions and indexing. Save configuration and rollback details. Do not persist search values or personal data in logs.

| ID | Scenario | Expected |
|---|---|---|
| DEV-01 | `R1181` | 41 Road Works matches in the previously tested dataset |
| DEV-02 | `R1181/3A & R1181/3A1` | Compare to the earlier baseline; owner confirms the original reference passed on 1.0.0.8 |
| DEV-03 | `R1181*` | 41 matches in that dataset |
| DEV-04 | `R1181 3A R1181 3A1` | 41 matches in that dataset |
| DEV-05 | `"Road Works"` | Compare to native indexed phrase |
| DEV-06 | `R1181*` and Investor | Matches selected Investor and both conditions |
| DEV-07–08 | `*R1181`, `*1181*` | Unsupported wildcard feedback; no Search POST |
| DEV-09 | `R1*` | Minimum three-code-point prefix feedback; no Search POST |
| DEV-10–11 | `*`, `&` | Validation feedback; no Search POST |
| DEV-12–13 | Existing Letter reference and Communication keyword | Correct scoped matching records |
| DEV-14–15 | Investor-only, and keyword on repository without Investor | Existing behavior works; no Investor mapping required for native keyword |
| DEV-16–18 | Category counts, Investor refiners, paging and sorting | Consistent with criteria and native Search; no unnecessary count refresh on paging/sorting |
| DEV-19 | Restricted user | SharePoint permission trimming remains effective |
| DEV-20 | Standalone Communication Search | Existing behavior unchanged |

Compare native requests within the verified repository scope using `ListId:"<verified-guid>" AND R1181*`, `ListId:"<verified-guid>" AND Title:R1181*`, and `ListId:"<verified-guid>" AND "Road Works"`. Only use these administrator-entered comparison queries in DEV; the application constructs structured queries through Common and never accepts raw KQL. Record `TotalRows`, `RowCount`, `HasParseException`, `IsPartial`, permission context and indexing time. Prefix and phrase behavior depends on SharePoint indexed terms, not arbitrary substrings. Test a second list and a document library without a rebuild before GR-17 acceptance; verify destination links and custom filters separately.

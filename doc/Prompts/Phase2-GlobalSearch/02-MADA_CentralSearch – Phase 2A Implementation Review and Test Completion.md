# MADA_CentralSearch – Phase 2A Implementation Review and Test Completion

## 1. Objective

Review the existing Phase 2A Global Search implementation, identify and correct implementation defects, strengthen automated test coverage and prepare the solution for its first DEV package build.

The Global Search source implementation has already been completed.

Current reported baseline:

- MADA_Common: 2.0.0
- Current deployed DEV solution version: 1.0.0.4
- Global Search automated tests: 9 passed
- Communication Search regression tests: 37 passed
- TypeScript: Passed
- ESLint: Passed
- No Global Search package has been built or deployed.

The administrator has corrected the `Search.Global.Repository.LETTER` configuration in SharePoint by removing `initiative` and `correspondenceGroup` from the filters array while retaining their managed property mappings.

Do not request these configuration corrections again unless another genuine issue is identified.

## 2. Execution authorization

This task authorizes:

- Reviewing the existing Phase 2A implementation.
- Correcting confirmed implementation defects.
- Completing relevant automated tests.
- Improving implementation security and reliability.
- Updating relevant technical documentation.
- Running existing non-deployment validation commands.

This task does not authorize:

- Introducing additional functional scope.
- Redesigning the existing application unnecessarily.
- Modifying MADA_Common.
- Reinstalling MADA_Common.
- Installing additional dependencies.
- Incrementing versions.
- Building or packaging the SPFx solution.
- Deploying anything.
- Modifying SharePoint data or configuration.
- Committing or pushing changes.

Read and comply with all applicable AGENTS.md instructions.

## 3. Reference documentation

Review:

- `doc/GlobalSearch/GlobalSearch-Phase2A-Implementation-Plan.md`
- `doc/GlobalSearch/GlobalSearch-Configuration-Reference.md`
- `doc/GlobalSearch/GlobalSearch-Phase2A-Architecture.html`
- `doc/GlobalSearch/GlobalSearch-Phase2A-Test-Plan.md`
- `doc/GlobalSearch/GlobalSearch-UI-Mockup.html`

Also review the validated common-package documentation:

- `D:\Development\SPFx\MADA_Common\docs\MADA_COMMON_GLOBAL_SEARCH_CAPABILITY_ASSESSMENT.md`
- `D:\Development\SPFx\MADA_Common\docs\GlobalSearch\MADA_COMMON_GLOBAL_SEARCH_POST_VALIDATION.md`
- `D:\Development\SPFx\MADA_Common\docs\GlobalSearch\GlobalSearch-PostValidation.captures.json`

Use the actual implementation and public API as the authoritative technical baseline.

## 4. Review the changes introduced by Phase 2A

Review the Git diff against the previously checked-in working Communication Search baseline.

Identify:

- New source files.
- Modified existing source files.
- Shared component changes.
- Configuration service changes.
- Logging changes.
- Stylesheet changes.
- Web part manifest changes.
- Test changes.
- Documentation changes.

Confirm that changes are limited to the intended Phase 2A scope.

Identify any unrelated or unnecessary changes.

Do not automatically revert user changes or unrelated work.

## 5. Protect standalone Communication Search

The existing `communicationSearch` web part must remain independently functional.

Verify that Global Search has not introduced changes to:

- Existing search behaviour.
- Existing configuration keys.
- Existing default sorting.
- Existing Investor selection.
- Existing advanced subject searching.
- Existing sender and recipient filtering.
- Existing result presentation.
- Existing pagination.
- Existing URL handling.
- Existing logging behaviour.
- Existing document navigation.
- Existing web part identity.

The standalone Communication Search must continue working even when:

- Global Search is disabled.
- Global Search configuration is missing.
- Letter repository configuration is invalid.
- Letter Management navigation configuration is missing.
- Letter status configuration is inaccessible.

Run the complete existing Communication Search regression suite.

Do not weaken existing test assertions to accommodate the new implementation.

## 6. Configuration validation review

Review the Global Search configuration loader and repository registry.

Confirm correct use of:

- `Search.Global.Enabled`
- `Search.Global.LogEnabled`
- `Search.Global.PageSize`
- `Search.Global.TrimDuplicates`
- `Search.Global.DefaultCategory`
- `Search.Global.DefaultSort`
- `Search.Global.RepositoryCodes`
- `Search.Global.Repository.COMMUNICATION`
- `Search.Global.Repository.LETTER`

Confirm that the existing `Application_Config` list and MADA_Common configuration retrieval service are reused.

Test:

- Valid repository configuration.
- Missing required configuration keys.
- Invalid Boolean values.
- Invalid page size.
- Malformed repository JSON.
- Unsupported schema version.
- Duplicate repository codes.
- Duplicate repository GUIDs.
- Invalid repository GUIDs.
- Unsupported repository types.
- Unsupported result adapter types.
- Invalid managed property names.
- Missing required managed property mappings.
- Unsupported filter definitions.
- Invalid default category.
- Invalid default sort.
- Invalid navigation configuration.
- Disabled Global Search.
- Disabled repositories.
- Empty repository registry.

Verify that unsupported Initiative and CorrespondenceGroup filters are rejected while their managed property mappings can remain configured.

Invalid configuration must never result in unrestricted SharePoint Search.

No eligible repositories must result in no search request.

## 7. Repository scope and query orchestration

Review the actual structured query requests generated using MADA_Common 2.0.0.

The validated repository restrictions are:

DocumentLibrary:

- Configured ListId.
- IsDocument=true.

List:

- Configured ListId.
- ContentClass restriction for STS_ListItem_GenericList.

Confirm that:

- Every enabled repository has the required query branch.
- Every branch matches its registered repository GUID.
- Every branch applies its correct repository type restriction.
- Disabled repositories are excluded.
- Unregistered repositories are excluded.
- The outer MADA_Common repository allowlist is retained.
- Repository-specific filters remain within their appropriate branches.
- List containers are excluded at query construction time.
- No unrestricted raw KQL is accepted.
- No environment-specific repository GUID is hardcoded in production source.

Add tests covering:

- ALL category.
- Communications category.
- Letters category.
- Mixed list and document-library repositories.
- Shared Investor filter.
- Shared subject filter.
- Nested AND/OR expressions.
- Repository-specific status filter.
- Repository-specific date filter.
- Branch-to-registry mismatch.
- Missing logical filter mappings.
- Disabled repositories.
- No eligible repositories.
- Invalid and unsafe filter values.

Use the validated native POST request structures as reference evidence.

Do not change MADA_Common to address consumer-level orchestration responsibilities.

## 8. Main search and advanced subject search

Review the actual implemented main search box behaviour.

Document whether it performs:

- Native full-text search.
- Managed-property subject search.
- A combination of supported search expressions.

Ensure the UI labels accurately describe the implemented behaviour.

Verify:

- Empty search handling.
- Search submission using Enter.
- Search button behaviour.
- Multiple search terms.
- Any-term searching.
- All-term searching.
- Exact phrase searching.
- Unicode input.
- Apostrophes and quotation marks.
- Special characters.
- KQL injection prevention.
- Search term clearing.

Do not introduce new unsupported wildcard or substring search behaviour.

If the main search behaviour differs materially from the approved planning direction, document the difference and request a decision rather than silently expanding the feature.

## 9. Investor filtering

Review reuse of the existing Investor selection service and UI.

Verify:

- Existing Investor master is reused.
- Bounded prefix search.
- Registered and New Investors.
- Selected Investor ID retention.
- Display-name equality filtering.
- Duplicate-name detection.
- Loading and error handling.
- Stale lookup response prevention.
- Investor selection clearing.

The indexed managed property remains:

`MadaInvestorLookup`

Stable numeric Investor ID filtering has not been established.

Do not claim that the search filters by numeric Investor ID.

Verify that ambiguous Investor names cannot silently produce misleading results.

Identify any remaining SharePoint lookup-target verification required from the administrator.

## 10. Business date and due date handling

Review the actual date handling implementation.

Relevant managed properties:

- Communication business date: MadaEmailDate.
- Letter business date: MadaLetterReceivedDate.
- Letter due date: MadaLetterDueDate.

Distinguish:

- SharePoint Date Only values.
- SharePoint Date and Time values.
- UTC indexed representations.
- Dubai local calendar dates.

The native POST POC successfully validated UTC date boundaries.

This does not automatically establish correct Dubai local-calendar behaviour.

Review and document the implemented date semantics.

Add tests covering:

- Start date only.
- End date only.
- Both dates.
- Same-day range.
- Inclusive user-selected end date.
- Exclusive query upper boundary.
- Invalid date values.
- Reversed date ranges.
- Month-end boundaries.
- Year-end boundaries.
- Leap-year dates.
- Dubai midnight boundaries.
- Date Only fields without unintended timezone shifts.
- Date and Time fields with the intended timezone conversion.
- Repository-specific date properties.
- Missing business-date mappings.

Avoid changing existing Communication Search date semantics.

If a material business-date policy decision remains unresolved, document the alternatives and request approval before changing the behaviour.

## 11. Letter-specific filters

Review:

- Main status.
- Activity status.
- Current assignee.
- Responsible RM.
- Request category.
- Due date.

Confirm that each filter uses its configured managed property.

Review property capability validation for each operation.

Person managed properties currently return display names.

Do not assume that they contain:

- Email addresses.
- Login names.
- Claims identities.
- Unique SharePoint user IDs.

Document and test ambiguity handling.

Do not silently claim that display-name filtering uniquely identifies a person.

Identify which Letter-specific filters still require live SharePoint acceptance testing.

## 12. Letter status labels

Review the actual Letter Management status configuration source.

Confirm:

- Actual SharePoint status-list name.
- Actual internal column names.
- Main and activity status distinction.
- Status-code-to-label resolution.
- Required list permissions.
- Reference data caching.
- Unknown status handling.
- Missing status handling.
- Status-list access failure behaviour.

Do not duplicate the Letter Management workflow state machine.

Do not introduce per-result REST requests to retrieve status labels.

A status-label lookup failure should not expose unauthorized information or cause misleading labels.

Document the exact SharePoint list and permissions that the administrator must verify.

## 13. Result validation and normalization

Review the normalized Global Search result model and repository adapters.

Validate:

- ListId.
- ListItemID.
- DocId.
- ContentClass.
- IsDocument where applicable.
- Repository registration.
- Repository eligibility.
- Required navigation identity.
- Duplicate result identities.

Preserve DocId as a string.

Use ListId plus ListItemID as the business record identity.

Test:

- Valid Communication result.
- Valid Letter result.
- Unexpected repository.
- Disabled repository.
- Missing ListItemID.
- Invalid ListItemID.
- Incorrect ContentClass.
- Incorrect document identity.
- List container result.
- Duplicate result identities.
- Large DocId values.
- Missing optional metadata.
- Unknown status code.
- Malformed managed property values.

Review the handling of invalid records.

Do not silently discard invalid records while presenting misleading totals or complete-result claims.

## 14. Application navigation

### Communication navigation

Verify that the existing document Path is validated before navigation.

Test:

- Valid SharePoint document URL.
- Unexpected external destination.
- Unsafe URL scheme.
- Missing Path.
- Malformed URL.
- Encoded characters.
- Unexpected repository path.

Preserve existing Communication Search behaviour.

### Letter navigation

Inspect the actual MADA_LetterManagement navigation implementation.

Confirm:

- Supported query parameter.
- Required record identity.
- Supported viewer behaviour.
- Actual application page.
- Existing configuration key containing the Letter application URL.

The currently expected record parameter is:

`letterId`

Use the configured application URL and validated ListItemID.

Do not hardcode DEV or PROD page URLs.

Test:

- Valid configured Letter URL.
- Missing configuration.
- Invalid configuration.
- Unexpected external URL.
- Unsafe URL scheme.
- Existing URL query parameters.
- Invalid record ID.
- Correct parameter encoding.

Do not fall back silently to SharePoint DispForm.aspx.

Provide the administrator with the exact configuration key, Title value and expected DEV URL required for Letter navigation.

Do not modify the Letter Management solution.

## 15. Sorting and pagination

Review the existing native sorting and paging implementation.

Supported Global Search sorting should reflect the approved Phase 2A scope:

- Relevance.
- Recently modified.
- Oldest modified.

Do not label LastModifiedTime as a business date.

Test:

- First page.
- Next page.
- Previous page.
- Last available page.
- Empty result set.
- Partial final page.
- Page-size configuration.
- Search text change resets pagination.
- Category change resets pagination.
- Filter change resets pagination.
- Sort change resets pagination.
- Out-of-range page.
- Partial search response.
- Unexpected result totals.

Confirm that pagination remains server-side.

Do not retrieve all records for client-side sorting or pagination.

## 16. Search state and asynchronous behaviour

Review the React state and asynchronous request handling.

Test:

- Initial page state.
- Search submission.
- Category switching.
- Common filter retention.
- Repository-specific filter reset.
- Clear search.
- Clear filters.
- Loading state.
- Empty state.
- Error state.
- Rapid consecutive searches.
- Category changes during an active search.
- Filter changes during an active search.
- Stale search responses.
- Component unmount during an active request.
- Configuration-loading failure.
- Reference-data-loading failure.

An older search response must not overwrite a newer search result.

Avoid duplicate or unnecessary search requests.

Document the actual initial search behaviour.

## 17. User interface review

Compare the actual implementation with:

`doc/GlobalSearch/GlobalSearch-UI-Mockup.html`

Review:

- Header.
- Main search box.
- Category tabs.
- Common filters.
- Repository-specific filters.
- Active filter indicators.
- Result count.
- Sorting.
- Communication result cards.
- Letter result cards.
- Pagination.
- Loading indicators.
- Empty results.
- Configuration errors.
- Search errors.
- Partial-result warnings.

Verify that ALL, Communications and Letters behave consistently.

Review desktop and narrow-screen behaviour.

Verify accessible labels, keyboard navigation, visible focus and colour contrast.

Use the existing MADA theme and scoped search stylesheet.

Do not introduce competing CSS frameworks or unnecessary visual redesigns.

Add meaningful UI tests using the existing supported test infrastructure.

If visual browser verification cannot be performed locally, document it as pending DEV acceptance.

## 18. Security and privacy review

Confirm that searches execute using the current authenticated user's SharePoint context.

Verify:

- No elevated permissions.
- No application-only authentication.
- No service-account search.
- No unrestricted repository search.
- No arbitrary raw KQL.
- No unsafe HTML rendering.
- No unsafe navigation URLs.
- No unexpected repository results.
- No exposure of Letter response bodies.
- No exposure of Letter guidelines.
- No exposure of Application-Logs or Application_Config records.
- No exposure of excluded Leave Planner records.

Review native search excerpts and highlights.

Ensure that untrusted search-result content is safely rendered.

Review URL parameter handling.

Do not place sensitive advanced filter values into URLs unnecessarily.

Restricted-user security trimming requires live DEV testing and must not be marked as passed based only on automated tests.

## 19. Logging and diagnostics

Review the existing shared Application-Logs integration.

Verify:

- Existing application logging identity.
- Global Search logging enablement.
- Communication Search logging independence.
- Configuration validation diagnostics.
- Search execution duration.
- Result counts.
- Repository category.
- Correlation IDs.
- Parse exceptions.
- Partial responses.
- Transport failures.
- Invalid result identities.
- Navigation failures.

Ensure that logs do not expose:

- Raw KQL queries.
- Sensitive search terms.
- Personal email addresses.
- Document content.
- Letter response content.
- Authentication tokens.
- Complete business record metadata.

Add privacy and diagnostic tests.

Logging failures must not unnecessarily prevent otherwise valid search execution.

Do not introduce another SharePoint logging list.

## 20. Performance review

Review the actual implementation for:

- One primary combined search request per search action.
- Native server-side pagination.
- Bounded Investor lookup.
- Efficient selected-property generation.
- Configuration caching.
- Reference-data caching.
- Duplicate request prevention.
- Stale response prevention.
- No per-result REST request pattern.
- No unnecessary category-count requests.
- No loading of complete repository contents.

Category counts remain optional and deferred for Phase 2A.

Do not introduce additional managed properties or count-query fan-out.

Document any confirmed performance concerns.

## 21. Automated test completion

Review the current nine Global Search tests and identify missing behavioural coverage.

Expand the existing test suite using the established test framework and conventions.

Prioritize:

1. Configuration validation and fail-closed behaviour.
2. Repository scope isolation.
3. Query branch correctness.
4. Result identity validation.
5. Safe navigation.
6. Date handling.
7. Pagination and sorting.
8. Search state and stale responses.
9. Privacy and diagnostics.
10. UI behaviour.
11. Communication Search independence.

Do not target an arbitrary number of tests.

Focus on meaningful assertions covering functional behaviour, failure cases and security boundaries.

Do not weaken or remove existing tests.

Use synthetic test data rather than actual business correspondence or personal email addresses.

If a required test cannot be implemented using the existing infrastructure, document the limitation rather than introducing a new dependency without approval.

## 22. Run validation

After completing the review and authorized corrections, run the appropriate existing validation commands for:

- Global Search automated tests.
- Communication Search regression tests.
- Package-validation fixtures.
- TypeScript validation.
- ESLint validation.

Review the actual package scripts and AGENTS.md instructions before running commands.

Do not run any command that increments versions, generates a deployable SPFx package or modifies package archives.

Report exact commands and actual results.

Distinguish successful tests from skipped tests and tests that were not discovered.

Do not report a test suite as passed merely because its command exited successfully with zero tests.

## 23. Documentation updates

Update relevant existing documentation rather than creating unnecessary duplicate documents.

Update:

- Phase 2A implementation plan.
- Phase 2A test plan.
- Configuration reference.
- Architecture documentation, if implementation details changed.
- Existing function references.
- Existing implementation activity tracker.
- Relevant development documentation.

Record:

- Reviewed implementation.
- Confirmed defects.
- Corrections made.
- Additional automated tests.
- Actual validation results.
- Remaining manual configuration verification.
- Remaining DEV acceptance tests.
- Security trimming requirements.
- Deferred functionality.

Record that the administrator has already corrected the Letter repository filters array.

Do not mark live acceptance as complete.

Do not increment application or package versions.

## 24. Administrator verification checklist

Provide a concise, actionable checklist of SharePoint-side items that must be verified before DEV acceptance.

For each item, provide:

- Exact SharePoint list or configuration key.
- Required value or expected behaviour.
- Verification method.
- Whether it is a build blocker, deployment blocker or acceptance test.

Specifically include:

- Letter application URL configuration.
- Letter status-list access.
- Investor master lookup-target consistency.
- Date column definitions.
- Repository configuration.
- Managed property availability.
- Restricted-user permissions.

Do not request additional SharePoint configuration changes unless supported by a confirmed requirement.

## 25. Final response

Provide the following summary.

### A. Implementation review

| Area | Status | Findings | Action taken |

### B. Defects identified

For each defect:

- Severity.
- Source file.
- Root cause.
- Correction.
- Test coverage.

### C. Automated test results

| Test suite | Previous count | Current count | Passed | Failed | Skipped |

### D. Validation results

Report TypeScript, ESLint and package-validation fixture outcomes.

### E. SharePoint administrator actions

Provide exact configuration keys, values and verification steps.

### F. Outstanding risks

Identify all remaining unverified assumptions and live acceptance requirements.

### G. Changed files

List production source, test and documentation files modified during this review.

### H. Build readiness

Provide one recommendation:

- READY FOR DEV BUILD.
- READY FOR DEV BUILD WITH DOCUMENTED ACCEPTANCE ITEMS.
- NOT READY FOR DEV BUILD.

Explain the recommendation.

The existing stable package filename must remain:

`mada-central-search.sppkg`

The current deployed DEV baseline remains 1.0.0.4.

Do not increment the version or build the next package during this task.

## 26. Final restrictions

Do not:

- Modify MADA_Common.
- Reinstall mada-common.
- Modify other MADA solutions.
- Introduce additional dependencies.
- Modify SharePoint configuration.
- Modify SharePoint data.
- Change managed properties.
- Change web part IDs.
- Change solution IDs.
- Change package filenames.
- Increment versions.
- Build a deployable package.
- Deploy.
- Commit.
- Push.

If a genuine common-package capability gap is discovered, stop and report it according to AGENTS.md.

Complete the implementation review, authorized defect corrections, automated tests and documentation.

**Stop and wait for explicit authorization before starting the next DEV package build.**

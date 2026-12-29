# MADA – Common Business Functionality, Backlog, Build and Testing Maintenance Standard

## 1. Objective

Establish a comprehensive historical business functionality inventory, current backlog, package build traceability and testing coverage register for this MADA solution.

The primary objective is to capture all meaningful business functionality developed since the beginning of the solution, including functionality delivered during the last two and a half months.

The MADA Project Hub will consolidate this information across all solutions to provide:

- Complete business delivery visibility.
- Main and supporting business functionality.
- Implementation completion tracking.
- DEV and PROD build traceability.
- Deployment information.
- Functionality-level testing statistics.
- Solution-level testing totals.
- Current development progress.
- Backlog management.
- Future management reporting.

SIMPLICITY IS THE PRIMARY REQUIREMENT.

Work exclusively within the current authorized solution repository.

This is a historical assessment, reporting and documentation onboarding exercise.

It is not an application development exercise.

## 2. Comprehensive historical assessment

Review the entire solution, not just the latest changes or current development session.

Inspect available:

- Application source code.
- Business workflows.
- User interfaces.
- Functional documentation.
- Technical documentation.
- AGENTS.md.
- PROJECT_STATUS.json.
- Git history.
- Release notes.
- Changelogs.
- Package manifests.
- Archived DEV and PROD packages.
- Existing build registers.
- Implementation progress records.
- Existing development plans.
- Knowledge Base documentation.
- Automated test suites.
- Test inventories.
- Existing test execution results.
- Functional testing documentation.
- Manual testing and owner acceptance records.

Identify every business application and functional module within the repository.

A single repository may contain multiple applications. Assess each application separately.

Do not stop after reviewing README files or recent release notes.

Use actual implementation evidence to establish what functionality exists.

Preserve existing valid reporting information.

Do not overwrite existing reporting files with empty templates.

## 3. Business functionality identification

Identify all meaningful business capabilities, including:

- Business functions implemented during initial development.
- Business functions added during subsequent development.
- Significant enhancements to existing functionality.
- Business workflows.
- User operations.
- Management controls.
- Approvals.
- Notifications.
- Monitoring.
- Reporting.
- Search.
- Business information management.
- Operational improvements.
- Shared services providing meaningful business benefits.
- Functionality currently under development.
- Approved planned functionality.

Organize functionality into a maximum of three levels:

- Level 1: Main business function.
- Level 2: Supporting business sub-function.
- Level 3: Detailed business capability.

Each functionality must have a concise, understandable, one-line business description.

Write from the business user's perspective.

Good example:

Managers can reassign outstanding activities to another employee.

Bad example:

Implemented reassignment service using SharePoint REST and ETag validation.

Do not list individual technical classes, API methods, React components, configuration keys or source files as business functions.

For shared technical solutions such as MADA_Common, describe meaningful business-enabling capabilities rather than individual implementation methods.

Do not duplicate the same business capability across applications or shared services.

## 4. Historical functionality enhancements

Capture significant business enhancements made after initial functionality delivery.

If an enhancement introduces a distinct business capability, record it as a supporting functionality with its own FeatureID and build information.

If an enhancement only improves an existing capability without introducing a separate business function, update the existing functionality description and preserve the relevant release information in the existing build history.

Do not duplicate the same functionality for every package build.

Do not lose meaningful historical business achievements by describing only the latest application state.

Preserve existing stable FeatureIDs where available.

## 5. Standard business functionality inventory

Create or update:

`reports/management/<SolutionName>_BusinessFunctionalityInventory.csv`

Use the actual solution name in the filename.

Use exactly the following 23 columns, in this order:

```csv
Solution,Application,FeatureID,ParentFeatureID,Level,MainFunction,SubFunction,BusinessDescription,BusinessBenefit,Status,CompletedDate,DeploymentStatus,ProductionDate,TargetDate,DisplayOrder,EvidenceReference,DEVBuildVersion,DEVBuildDate,DEVDeploymentDate,DEVDeploymentDateBasis,PRODBuildVersion,PRODBuildDate,PRODDeploymentDateBasis
```

Do not add, remove or rename columns.

Use standard CSV quoting and UTF-8 with BOM.

Maintain one functionality per row.

Do not use multiline business descriptions.

## 6. Hierarchy and identifiers

Use stable solution-specific FeatureIDs.

Example:

- LETTER-001
- LETTER-001-001
- LETTER-001-001-001

Use ParentFeatureID to identify the immediate parent.

Level 1 records have no parent.

Level 2 records reference a Level 1 record.

Level 3 records reference a Level 2 record.

Keep related functionality together using DisplayOrder.

Use existing approved solution and application identifiers.

Do not invent project identifiers.

Count main grouping functions separately from individual business capabilities.

Do not double-count parent grouping records and their supporting capabilities.

## 7. Functionality implementation status

Use only the following implementation statuses:

- Completed
- In Progress
- Awaiting Review
- Planned
- On Hold
- Blocked
- Cancelled
- Unknown

Use Completed when the functionality is implemented and supported by sufficient evidence.

Use Awaiting Review where required functional acceptance remains outstanding.

Do not classify incomplete or partially implemented functionality as Completed.

Implementation status and backlog closure are independent.

A completed business functionality may have an associated backlog item awaiting owner-approved closure.

## 8. Functionality deployment status

Use only:

- Production
- DEV
- Not Deployed
- Unknown
- Not Applicable

Implementation completion and deployment status are independent.

A completed functionality does not necessarily mean it is available in production.

A successful package build does not independently establish actual deployment.

Apply the approved historical deployment convention described below.

## 9. Historical dates and build traceability

For every meaningful business functionality, make a reasonable effort to identify:

- Implementation completion date.
- First verified DEV package containing the functionality.
- DEV package build date.
- DEV deployment date.
- First verified PROD package containing the functionality.
- PROD package build date.
- Production deployment date.

Use available release notes, package manifests, archived source evidence, Git history and existing build records.

Do not simply assign the latest DEV and PROD package versions to every functionality.

Identify the earliest supported package containing each functionality.

Where historical evidence is insufficient, leave the corresponding fields blank.

Do not invent dates or functionality-to-build relationships.

Use YYYY-MM-DD for all dates.

Do not use the current date to populate historical completion dates.

Do not use package file modification dates as build dates unless available evidence establishes their reliability.

## 10. Approved historical deployment date convention

The owner has approved using package build dates as assumed deployment dates for historical reporting where actual deployment dates are unavailable.

Apply these rules:

- If the actual deployment date is known, use it.
- Otherwise, use the verified package build date as the assumed deployment date where appropriate.
- Clearly identify the basis of the date.
- Do not assume deployment when available evidence explicitly indicates that the package was not deployed.
- Do not present an assumed deployment as independently verified.

Use only the following deployment date basis values:

- Actual
- Package Build Date
- Unknown
- Not Applicable

DEVDeploymentDate contains the actual or assumed DEV deployment date.

ProductionDate contains the actual or assumed PROD deployment date.

DEVDeploymentDateBasis and PRODDeploymentDateBasis identify the corresponding date basis.

If an applicable package or date cannot be established, preserve the unknown information.

The objective is practical historical reporting, not exhaustive forensic reconstruction of every previous build.

## 11. Evidence references

Use EvidenceReference to record concise references supporting functionality, completion status and build association.

Suitable evidence includes:

- Existing release notes.
- Package manifests.
- Build registers.
- Git revisions.
- Functional documentation.
- Relevant implementation records.

Do not include technical evidence references in business descriptions.

EvidenceReference is intended for the technical owner, not management reporting.

## 12. Current backlog assessment

Review existing plans, outstanding requirements, known limitations, incomplete implementation and pending owner decisions.

Identify genuine current outstanding work.

Do not automatically import outdated task lists as current requirements.

Do not invent new requirements.

Do not convert every technical TODO into a backlog item.

Do not populate the backlog with historical completed functionality merely to create a historical record.

Completed business functionality belongs in the Business Functionality Inventory.

Preserve existing verified backlog history where available.

If a requirement may already have been completed, inspect available evidence before classifying it as outstanding.

Report genuinely ambiguous items for owner review.

## 13. Standard application-owned backlog

Create or update the following file at the repository root:

`BACKLOG.csv`

Use exactly these 13 columns:

```csv
BacklogID,Solution,Application,Title,Description,Priority,Status,CreatedDate,StartDate,CompletedDate,ClosedDate,TargetDate,Remarks
```

Use stable backlog identifiers prefixed by the approved project key.

Examples:

- LETTER-BL-00001
- COMMON-BL-00001
- ACTION-BL-00001

Do not reuse identifiers.

Use only these priorities:

- Low
- Normal
- High
- Critical

Default priority is Normal.

Use only these statuses:

- Backlog
- In Progress
- Awaiting Review
- Blocked
- On Hold
- Closed
- Cancelled

Use YYYY-MM-DD for dates.

Preserve closed and cancelled records.

Do not automatically close historical backlog items without verified owner approval.

Use standard CSV quoting and UTF-8 with BOM.

## 14. Permanent natural-language backlog behaviour

The owner must be able to manage the backlog through simple chat instructions.

### Adding a backlog item

When the owner says:

"Add this to the backlog."

You must:

- Identify the relevant application.
- Check for duplicate requirements.
- Add the item to the local BACKLOG.csv.
- Assign a unique BacklogID.
- Record the creation date.
- Confirm the identifier and title.

Adding an item does not authorize implementation.

### Starting implementation

When the owner requests implementation:

- Identify the corresponding backlog item.
- Ask whether it should be marked In Progress and the start date recorded, unless explicitly approved already.
- Update the local backlog after approval.
- Proceed with the authorized work.

### Completing implementation

When implementation is completed:

- Explain what was implemented.
- Explain the actual validation results.
- Identify outstanding limitations.
- Ask whether the backlog should be updated to Awaiting Review and the completion date recorded.
- Update the backlog after approval.

### Closing a backlog item

When the owner accepts the functionality:

- Ask whether the backlog item can be marked Closed, unless closure was already explicitly authorized.
- Close only the approved item.
- Record the actual closure date.
- Record the approval in Remarks.

Never automatically close a backlog item.

Do not treat a successful build, successful test or deployment as owner-approved closure.

Do not ask for redundant approval where the owner has already explicitly authorized the specific transition.

When the owner requests a direct implementation that is not already in the backlog, identify whether a meaningful backlog record should be created and confirm the tracking action.

Do not create backlog records for routine questions or trivial housekeeping.

### Other backlog operations

Support natural-language instructions to:

- List outstanding backlog items.
- Change priority.
- Update requirements.
- Put items on hold.
- Record blockers.
- Resume work.
- Reopen closed items.
- Cancel items.

Preserve the original BacklogID and relevant historical information.

Do not delete historical records.

## 15. Historical testing assessment

Review the existing testing implementation and available execution evidence for the entire solution.

Inspect available:

- Unit test suites.
- Integration test suites.
- Functional tests.
- Regression tests.
- Playwright or end-to-end tests.
- Existing test case inventories.
- Test discovery results.
- Test execution reports.
- CI or local execution logs.
- Existing validation documentation.
- Verified manual testing records.
- Owner acceptance records.

Identify how many distinct test cases have been implemented.

Identify how many distinct test cases have actually been executed.

Where evidence supports it, associate the tests with the corresponding business FeatureIDs.

Assess the testing coverage of each main and supporting business functionality.

Do not merely report a single solution-wide test count if functionality-level evidence is available.

Do not invent functionality-level test allocations from aggregate test results.

Do not create or execute new test suites solely to complete this historical onboarding.

Use existing evidence.

## 16. Standard testing coverage file

Create or update the following file at the repository root:

`TEST_COVERAGE.csv`

Use exactly these 12 columns:

```csv
Solution,Application,FeatureID,TestType,TestCasesBuilt,TestCasesExecuted,TestCasesPassed,TestCasesFailed,TestCasesSkipped,LastTestDate,TestedBuildVersion,EvidenceReference
```

Do not add, remove or rename columns.

Use standard CSV quoting and UTF-8 with BOM.

Use the existing FeatureID from the Business Functionality Inventory.

Use one row per functionality and primary test category.

Use only the following TestType values:

- Unit
- Integration
- Functional
- Regression
- E2E
- Manual
- All

Use All only for authoritative application or solution summary rows.

Do not introduce additional testing configuration files or a separate test management application.

## 17. Testing metric definitions

Apply these definitions consistently.

### TestCasesBuilt

Number of distinct implemented test cases in the relevant test inventory.

Count actual test cases, not test files, suites or individual assertions.

Parameterized test instances may be counted separately where the existing test runner identifies them as distinct executable cases.

Do not count planned test scenarios as implemented tests.

### TestCasesExecuted

Number of distinct test cases actually executed with a recorded outcome in the latest relevant validation scope.

Do not count skipped cases as executed.

### TestCasesPassed

Number of executed test cases with a passing outcome.

### TestCasesFailed

Number of executed test cases with a failing outcome.

### TestCasesSkipped

Number of identified test cases explicitly skipped in the relevant validation scope.

### LastTestDate

Actual date of the latest relevant verified execution.

Use YYYY-MM-DD.

### TestedBuildVersion

Actual package version tested, where established.

Leave blank when testing was performed against source code and cannot be reliably associated with a package.

### EvidenceReference

Concise reference to the relevant test inventory, suite, execution report or validation record.

Where practical, identify the test inventory and execution scope so that the Project Hub can distinguish comparable testing statistics from unrelated historical counts.

## 18. Testing accuracy rules

Do not count:

- Repeated executions as additional test cases.
- Automatic retries as additional test cases.
- The same test twice because it belongs to multiple test categories.
- Test suites as individual test cases.
- Assertions as separate test cases.
- Successful compilation as executed tests.
- Successful linting as executed tests.
- Successful package generation as executed tests.
- Test discovery as test execution.
- Planned manual testing as completed manual testing.

A test case must have one primary counting category.

If the same test validates multiple business functionalities, it may be associated with each relevant functionality, but must only be counted once in the authoritative solution total.

Do not infer that every test passed because a previous development session reported a successful build.

Where counts are unavailable, leave them blank.

Zero represents a verified zero count.

Do not use zero as a replacement for unknown information.

Where historical evidence supports only aggregate counts, record the supported aggregate information without inventing functionality-level results.

Do not describe test execution coverage as source-code coverage.

## 19. Authoritative solution and application testing totals

In addition to functionality-level records, include authoritative summary rows where reliable evidence is available.

### Solution-wide summary row

- Solution contains the owning solution identifier.
- Application is blank.
- FeatureID is blank.
- TestType is All.

### Application-wide summary row

- Solution contains the owning solution identifier.
- Application contains the actual application identifier.
- FeatureID is blank.
- TestType is All.

Calculate summary totals from distinct test case identities in the underlying test inventory and execution evidence.

Do not simply add functionality-level counts because a test may cover multiple capabilities.

Do not add solution totals to their application totals.

Use the same validation scope for comparable executed, passed and failed counts.

Where outcomes are complete, passed plus failed should equal executed.

Where a complete total cannot be established, preserve unknown values and explain the limitation.

## 20. Testing maintained in separate repositories

Some testing may be maintained in MADA_AutomatedTesting or another approved testing repository.

Do not access another repository without authorization.

Use existing local references to external testing evidence where available.

Attribute tests to the actual business application being validated.

Do not count the same test in both the application repository and the centralized testing repository.

Where cross-repository test identity cannot be verified, report the evidence gap.

Do not invent a combined testing total.

For a dedicated testing solution, distinguish:

- Testing framework and testing platform capabilities.
- Tests implemented for target business applications.
- Tests executed against target applications.
- Planned but unimplemented scenarios.

The testing platform's own business functionality inventory must not duplicate the business functionalities of the applications it tests.

## 21. Ongoing testing maintenance

Whenever meaningful business functionality is implemented or modified:

- Identify affected business FeatureIDs.
- Maintain relevant test cases.
- Execute appropriate authorized tests.
- Record actual test outcomes.
- Update TEST_COVERAGE.csv.
- Update relevant functionality-level testing statistics.
- Refresh authoritative application and solution totals.
- Record the latest verified test date.
- Record the tested package version where applicable.
- Update evidence references.

Do not increase the number of built test cases merely because existing tests were rerun.

Do not accumulate execution totals across repeated runs.

Use the latest relevant validation results.

Where the test inventory has changed since the latest execution, do not present the older execution as complete validation of the new inventory.

Record failures accurately.

Do not hide skipped tests or incomplete testing.

Do not mark manual testing as passed unless the owner or actual testing evidence confirms it.

Do not automatically run live DEV or PROD testing without the required existing authorization.

Preserve the established testing and environment safety standards.

## 22. Ongoing business inventory maintenance

Whenever meaningful business functionality is added, modified, completed or deployed:

- Update the application-owned Business Functionality Inventory.
- Preserve existing FeatureIDs.
- Add distinct new capabilities where appropriate.
- Update business descriptions and benefits.
- Update implementation status.
- Record verified completion dates.
- Update build associations when packages are generated.
- Update deployment information when confirmed.
- Maintain evidence references.
- Maintain associated testing information.

Keep the inventory accurate and current.

Do not wait for a separate management reporting exercise to update it.

The inventory must remain compatible with the Project Hub.

## 23. Ongoing package build tracking

Preserve the existing package versioning and release history standards.

After every successful DEV or PROD package build, record:

- Actual package version.
- Actual package build date.
- Environment.
- Package filename.
- Archived package location.
- Source revision or available source evidence.
- Business functionalities included.
- Related FeatureIDs.
- Related backlog identifiers.
- MADA_Common version where applicable.
- Actual validation results.
- Relevant test execution summary.

Maintain the existing local build history format where suitable.

Do not create another competing build history file unnecessarily.

Update the relevant business functionality inventory build fields when a capability is first included in a verified package.

Do not overwrite the first historical build association with every subsequent build.

Maintain subsequent changes and release information in the existing build history.

Preserve the actual changes included in each DEV and PROD package.

Do not assume that every recently completed backlog item was included in a particular build.

Record actual deployment only when verified or explicitly confirmed by the owner.

Keep historical assumed deployment dates clearly distinguished from actual deployment confirmations.

Do not change existing package naming or versioning rules.

Do not rename packages when only the version changes.

## 24. Existing project status maintenance

Preserve the existing PROJECT_STATUS.json contract.

Maintain:

- Overall project status.
- Current development progress.
- Latest verified DEV version.
- Latest verified PROD version.
- Recent business functionality changes.
- Outstanding work.
- Pending owner review.
- Known blockers.
- Deployment status.
- Last update information.

Use business-friendly descriptions for recent changes.

Do not introduce incompatible schema changes.

Do not invent a PROJECT_STATUS.json schema where the approved contract cannot be established.

## 25. Existing Knowledge Base maintenance

Preserve and maintain existing approved Knowledge Base feeds where the solution has already been onboarded.

Update relevant:

- Functional documentation.
- Business processes.
- User instructions.
- Business rules.
- Technical documentation.
- Configuration references.
- Testing information.
- Known limitations.
- Deployment information.

Do not regenerate the entire Knowledge Base for every minor change.

Do not invent a new Knowledge Base feed contract.

If the solution has not been onboarded to the central Knowledge Base, report the integration as pending.

Do not modify the central Knowledge Base repository.

## 26. Project Hub integration

The Project Hub will read the following application-owned sources:

- PROJECT_STATUS.json.
- BACKLOG.csv.
- TEST_COVERAGE.csv.
- reports/management/<SolutionName>_BusinessFunctionalityInventory.csv.
- Existing build and release history.

Maintain these files in predictable, machine-readable formats.

The Project Hub will consolidate the latest available information automatically when relevant pages are refreshed or when the owner runs synchronization.

This solution does not require write access to the Project Hub.

Do not create another synchronization service.

Do not push data directly into the central consolidated CSV files.

Do not introduce real-time messaging, background services or additional infrastructure.

## 27. Permanent AGENTS.md instructions

Update the existing AGENTS.md with a concise permanent section:

**MADA Common Business Functionality, Backlog, Build and Testing Maintenance Standard**

Preserve existing approved development instructions.

The permanent instructions must establish:

- Business functionality inventory maintenance.
- Standard inventory location and CSV contract.
- Application-owned BACKLOG.csv.
- Application-owned TEST_COVERAGE.csv.
- Natural-language backlog commands.
- Owner-approved start recording.
- Owner-approved implementation completion recording.
- Mandatory owner-approved closure.
- DEV and PROD package build tracking.
- Functionality-to-build traceability.
- Actual deployment confirmation.
- Functionality-level testing statistics.
- Deduplicated application and solution test totals.
- Existing PROJECT_STATUS.json maintenance.
- Existing Knowledge Base maintenance.

Remove or supersede conflicting earlier instructions requiring a central writable backlog or a separate BACKLOG.json.

Preserve existing backlog data before retiring an older reporting format.

Keep AGENTS.md concise.

Where necessary, reference one short local reporting standard document containing the exact CSV contracts.

Do not introduce unnecessary scripts, services, dependencies or configuration files.

## 28. Permanent Definition of Done

For every meaningful future development task:

1. Identify the related backlog requirement.
2. Obtain approval to record implementation start where required.
3. Implement the authorized functionality.
4. Perform relevant validation and testing.
5. Record actual implementation results.
6. Update the Business Functionality Inventory.
7. Update TEST_COVERAGE.csv.
8. Update PROJECT_STATUS.json where applicable.
9. Update existing Knowledge Base documentation where applicable.
10. Ask permission to record implementation completion.
11. Record package build information when a package is generated.
12. Record actual deployment when verified or confirmed.
13. Ask for explicit owner approval before backlog closure.

Do not automatically close backlog items.

Do not claim that all tests passed if the required tests were not executed.

Do not claim that functionality is in production merely because a package was generated.

## 29. Validation

Before completing onboarding, validate:

### Business functionality inventory

- Exact 23-column contract.
- Correct CSV quoting.
- Unique FeatureIDs.
- Valid parent-child relationships.
- Valid hierarchy levels.
- Correct DisplayOrder.
- Allowed implementation statuses.
- Allowed deployment statuses.
- Valid dates.
- Correct deployment date basis.
- No invented build associations.
- No duplicate business functionality.

### Backlog

- Exact 13-column contract.
- Unique backlog identifiers.
- Valid priorities.
- Valid statuses.
- Valid dates.
- No duplicate requirements.
- No unauthorized closures.
- Existing history preserved.

### Testing coverage

- Exact 12-column contract.
- Valid FeatureID references.
- Valid test categories.
- Non-negative known counts.
- Unknown counts distinguished from zero.
- Valid execution dates.
- Valid summary rows.
- No invented testing statistics.
- No unsupported functionality-level allocations.
- Deduplicated authoritative solution totals.
- Deduplicated authoritative application totals.
- Consistent execution outcomes where evidence is complete.

Review all reporting files for compatibility with the agreed Project Hub contracts.

Review the business inventory for completeness against the actual implemented applications and workflows.

Do not stop after generating a small sample inventory.

Generate the complete verified historical baseline.

## 30. Restrictions during onboarding

Do not:

- Modify application source code.
- Implement backlog requirements.
- Change application behaviour.
- Generate new packages.
- Deploy applications.
- Modify SharePoint.
- Publish reports.
- Run unauthorized live tests.
- Modify other repositories.
- Access unapproved repositories.
- Invent historical information.
- Invent testing statistics.
- Automatically commit or push changes.

Only create or update the reporting files, relevant existing documentation and AGENTS.md required by this onboarding.

Preserve unrelated existing working-tree changes.

## 31. Final onboarding report

At completion, provide a concise report containing:

### Solution assessment

- Solution name.
- Applications assessed.
- Business inventory file path.
- Total inventory rows.
- Main business function count.
- Supporting business capability count.
- Completed business capabilities.
- In-progress capabilities.
- Planned capabilities.

### Build traceability

- Capabilities with identified DEV builds.
- Capabilities with identified PROD builds.
- Confirmed production deployments.
- Assumed production deployment dates.
- Capabilities with unknown build information.

### Backlog

- Backlog file path.
- Active backlog count.
- In-progress items.
- Items awaiting owner review.
- Blocked items.
- Historical records preserved.

### Testing

- Testing coverage file path.
- Distinct test cases built.
- Distinct test cases executed.
- Test cases passed.
- Test cases failed.
- Test cases skipped.
- Functionalities with mapped test cases.
- Functionalities with verified execution evidence.
- Functionalities without mapped testing evidence.
- Latest verified test execution date.
- Testing information that remains unknown.
- Test evidence limitations.

### Maintenance and validation

- AGENTS.md update status.
- PROJECT_STATUS.json maintenance status.
- Existing Knowledge Base status.
- Reporting validation results.
- Evidence gaps.
- Files created or modified.

Count main grouping functions separately from individual business capabilities.

Do not double-count tests shared by multiple functionalities.

Explicitly confirm that no application source code, package deployments or SharePoint records were modified.

## 32. Execution

Complete the entire onboarding assessment now.

Do not return a planning-only response.

Do not stop after routine milestones.

Missing historical evidence is not a reason to stop.

Record the gaps and continue with independent work.

Keep the implementation simple.

The permanent operating principle is:

Each solution owns its business functionality, backlog, build and testing records. Codex maintains those records during normal development. The owner controls backlog closure. The Project Hub consolidates the information for business delivery, technical traceability and quality assurance visibility.
Clarification
## CentralSearch instruction file clarification

MADA_CentralSearch does not currently have a `src/AGENTS.md` file.

Create a new `src/AGENTS.md` based on the applicable development standards from MADA_LetterManagement and MADA_WorkDashboard.

Inspect the existing root AGENTS.md, if present, and merge the approved requirements while preserving existing CentralSearch-specific instructions. If it does not exist, create it.

The two instruction files must have distinct responsibilities:

- Root AGENTS.md: solution-wide architecture, governance, MADA_Common integration, configuration, logging, documentation, versioning, build and release controls.
- src/AGENTS.md: source-level implementation standards, shared CSS, React components, service separation, search safety, error handling and function documentation.

Do not copy Letter Management-specific business rules or historical implementation decisions.

Both files must reference the applicable authoritative documentation using verified paths.

The absence of an existing instruction file is not a blocker. Create the required instruction files and continue with the previously supplied documentation preparation prompt.

# MADA Media UI requirements

The root AGENTS.md immutable package filename and solution identity rules apply to every web part and future build/release workflow. Use the canonical `paths.zippedPackage` name; see [package naming](../docs/Release-Package-Naming.md).

Read ../docs/Common/README.md and its linked development/theme guidelines before source changes. Paths here are relative to src; the portable folder does not supersede this application's business requirements.

- Load /SiteAssets/MADA-Style/mada-theme.css through shared/styles/loadMadaTheme.ts in web part onInit. Use the current site URL, or pass an explicitly configured central site URL.
- Wrap every web part UI in .mada-app. Do not load CSS inside React components.
- Before adding components, inspect the actual shared stylesheet and reuse its verified .mada-* classes and CSS variables. Do not invent class names or token names.
- No inline styling for standard UI, hardcoded brand colors, separate palettes, duplicated shared rules, or modifications to SharePoint global styles.
- Application-specific CSS is allowed only for unsupported layouts/components. Propose reusable missing styles for the common stylesheet instead of duplicating them.
- Keep content responsive and usable if the stylesheet cannot load; initialization must not depend on successful CSS download.
- The local reference stylesheet is SiteAssets/MADA-Style/mada-theme.css at the solution root. Inspect it before using shared classes or variables. Keep runtime loading from SharePoint Site Assets; do not duplicate or modify the reference to implement application styling. Report missing reusable styles and propose common stylesheet additions.
- The Request Form hosts a React shell; Sample hosts an isolated temporary React smoke test. Apply the shared styling rules to both. Business services/screens are separate future activities.

## Common solution conventions

Before source changes, read ../docs/MADA_Common_Solution_Guidelines.md relative to this src folder and ../SiteAssets/MADA-Style/mada-theme.css. Follow the shared activity schema, single-assignee workflow rules, progress-update behavior, reusable service separation, and shared CSS conventions when implementing those features. This reference does not authorize building the future dashboard or central task lists.

## Architecture and documentation gate

Follow the root AGENTS.md mandatory architecture/documentation maintenance rules for every source change. Read the central HTML architecture reference and latest phase decisions before implementation. Update affected architecture/source documentation and meaningful function JSDoc with the change; preserve accurate planned/implemented/verified status. Do not introduce an unapproved architecture departure or finish a feature while required documentation updates remain outstanding.
## Execution hold

P1-SMOKE is owner-confirmed complete. P1-07 is owner-confirmed and the user authorized the next activity, P1-08, now implemented as typed foundation only. P1-09 standalone technical logger is now implemented and offline-verified; integration/live writes remain pending. P1-10 status configuration service is implemented and offline-verified; live UI integration remains pending. P1-11 reference services and read-only preview are implemented; RM assigner/candidate groups come only from Application_Config LETTER keys RMAssignerGroupName and ResponsibleRMGroupName; the removed web-part group property is ignored. P1-12 standalone request create/read/numbering is implemented and offline-verified, with non-manager default-manager routing and subject Title. P1-13 Register service is implemented/offline-verified; P1-14 documents and P1-15 coordinator are implemented/offline-verified; P1-16–P1-18 Home/register/dialog are implemented and offline-verified; P1-19 details is next; no live request writes or submit UI accepted.


## MVP Team scope — 2026-11-03 15:32:14 +04:00

Follow docs/Phase1/MVP-Team-Status-Timing-Scope.md (relative to the solution root). MVP now includes bounded within-Team status handling. Pending with Engineering has no CurrentAssignee; keep ResponsibleRM, append business history and preserve UTC status-entry/exit evidence for later duration reporting. Manager registrations initially assign the selected RM; non-manager registrations route to the configured default manager with ResponsibleRM empty. Do not extend this exception to other states, assign Engineering users, add an engine or implement dashboards. Resolve the documented status/assignee/history-contract prerequisites before writes. This supersedes earlier blanket transition exclusions; approved scope is not implemented behavior.


## Sample diagnostic harness

The Sample web part now invokes AppLoggerService only through explicit test buttons. This is authorized development instrumentation for Application_Logs, not business behavior. Do not add automatic sample writes on mount/render/init. Info stays console-only; never present best-effort completion as proof of persistence. See docs/Phase1/Sample-Logging-Test.md relative to the solution root.


## Mandatory class/function documentation maintenance

For every new or modified function/class, maintain its HTML reference under docs/Functions/ relative to the solution root, with one page per class (classes/ClassName.html) or standalone module (modules/ModuleName.html). Document constructors, public/private/protected methods, associated helpers, inputs/results, validation, exceptions/fallback, SharePoint side effects, dependencies/examples and verification scope. Update the [function index](../docs/Functions/index.html), relevant class page, source JSDoc, phase handover and architecture in the same change. Do not claim full coverage or live verification from documentation alone; keep completion labels green. Existing service references establish the template; existing lifecycle/UI/helper modules remain to be cataloged as touched.


## Shared config and manager selection boundary

Follow docs/Phase1/Shared-Application-Configuration.md relative to the solution root. Never restore hardcoded RM groups or rmGroupName properties. Hide RM selection unless signed-in membership in the configured assigner group is established, and reread actor/target membership at service validation boundaries. Candidate names come from the separate configured group. Non-managers route to the configured default manager, keeping ResponsibleRM empty; managers retain configured eligible-RM selection. Request Title is email subject. Do not infer any other default assignment. Config/status/business history remain separate; no silent schema changes.


## P1-12 confirmed registration rules

Owner-confirmed P1-12 decisions: a non-manager may register a letter without an RM; leave ResponsibleRM empty and route CurrentAssignee to the manager email configured by DefaultAssignmentManagerEmail for later RM assignment. A non-manager cannot inject an RM ID. For manager registrations the existing required eligible-RM choice is retained, with CurrentAssignee = ResponsibleRM. Required Letr-Requests.Title is the email subject and stays unchanged when the RequestNumber is assigned. Initial Main/Detail status still comes from the validated registration configuration; no new unassigned status code is invented. Register Activity Title is Register - RequestNumber, as documented by P1-13. Preserve original attempt IDs/time, enforced RequestGUID uniqueness, exact ETags and unknown-outcome reconciliation. Never reset assignment/status during retry or log letter content. See docs/Phase1/P1-12-Request-Service.md relative to the solution root.


## Default assignment manager — 2026-11-04 10:22:32 +04:00

Non-manager registration leaves ResponsibleRM empty and sets CurrentAssignee to the existing manager resolved from Application_Config (Title LETTER, ConfigKey DefaultAssignmentManagerEmail). That manager must complete RM assignment later; this does not make the manager the ResponsibleRM. Manager registrations still require an eligible selected RM and set both people fields to that RM. The email must resolve to exactly one readable existing site person and direct member of the configured RMAssignerGroupName group. Missing/blank/duplicate/malformed configuration, an unresolved/guest account or ineligible manager blocks non-manager creation before POST; no user is ensured and no address is hardcoded. Existing request recovery preserves saved assignment and status, even after configuration changes. Engineering waiting-state unassignment remains separate. The later manager assignment action and its business activity/history remain pending P1-25. P1-13 now implements only the initial Register event as a standalone service, without assignment UI.

Required Application_Config row: `LETTER | DefaultAssignmentManagerEmail | <chosen manager email>`. This is a value in the existing Title/ConfigKey/ConfigValue columns; no new column or web-part property. Owner must supply the real email and verify live. Runtime request service is standalone; current preview does not submit.


## P1-13 current implementation — 2026-11-04 10:38:43 +04:00

P1-13 standalone LetterActivityService now implements the initial Register event and exact-GUID recovery only. Clean production TypeScript/lint/webpack and all 182 offline tests passed without final warnings: 40 new Activity-service cases plus 142 prior tests. Packaging completed for solution 1.0.0.12; live acceptance is pending. Title is Register - RequestNumber; request Title remains email subject. ActionBy is the actual registrar, separately from AssignedTo (saved initial CurrentAssignee: default manager or chosen RM). Preserve original ActivityGUID/RecordGUID/CorrelationGUID, actor/time, comments and initial snapshot across retries. Metadata schemaVersion 1/event Register stores initial Main/Detail, current assignee, optional ResponsibleRM and deadline. No new fields or ActivityCategory decision. Enforced event-GUID uniqueness is a prerequisite; cross-list atomicity and arbitrary-GUID deduplication are not claimed. UI/coordinator, uploads, live acceptance, later RM assignment and transition history remain pending. P1-14 document service is next. See docs/Phase1/P1-13-Activity-Service.md relative to the solution root and the primary architecture/function index.


## P1-14 / P1-15 current implementation — 2026-11-04 11:14:31 +04:00

Owner confirms upload configuration values added; actual limits/required flag were not supplied or agent-queried. LETTER uses AllowedUploadExtensions (.pdf,.docx,.xls,.xlsx,.msg), MaxUploadFileSizeMB, MaxUploadFileCount and RequireRegistrationDocument; values are runtime reads without defaults. RequestNumber folders, real UAE-clock names, owner-approved wait-on-pre-send-collision, no-overwrite uploads, original-name/link metadata, exact ETags and known-file receipt/content recovery are implemented. Unknown binary receipt requires manual reconciliation and never automatic re-upload. P1-15 coordinates create → number → documents → Register, retains original identities/time/initial state and saved references, and reports complete only after all receipts. Checkpoints are in memory; no UI integration, durable ledger, schema/permission changes, later assignment/transition or agent live writes. 226 offline tests passed, including 42 upload/config/coordinator cases and two new pre-POST snapshot tests. Clean production TypeScript/lint/webpack passed; package 0.0.14 / solution 1.0.0.13. Verifier v1.5 regression checks passed in Windows PowerShell 5.1 and PowerShell 7. No agent live SharePoint writes, uploads, browser submission or deployment. Next P1-16 landing register. See the primary architecture, docs/Phase1/P1-14-Document-Service.md and docs/Phase1/P1-15-Registration-Coordinator.md relative to solution root.


## Current Home entry and dialog — 2026-11-04 12:08:30 +04:00

Owner authorized replacing the Request Form with a new Home component plus New Letter dialog, completing P1-16–P1-18 implementation/offline scope. Home GUID deb59a6e-7e65-417a-bcbc-8119d5f9ccf8; Request Form GUID 8841bf05-0af0-4bc0-87fb-c511514856ff explicitly retired, not reused. Preserve solution/feature/Sample GUIDs and future identities. Home reads exact-key Application_Config guidance; does not edit/provision settings or hide role-read failures as non-manager results. Register uses approved neutral counts/filters and server paging; explicit dialog submit alone invokes business writes via coordinator. Retain partial attempts/files and block duplicate/unknown uploads; stage/file-count observers cannot change business outcomes. Shared CSS remains /SiteAssets/MADA-Style/mada-theme.css; native dialog uses layout-only SCSS because no shared dialog layout class exists. 276 offline tests passed with clean production TypeScript/lint/webpack. Package 0.0.16 / solution 1.0.0.15. New Home and Sample only; no agent SharePoint deployment, page edits or live registration writes. Browser/tenant acceptance pending. Next P1-19 details; owner must deploy/add Home to a new page and verify live. See docs/Phase1/P1-16-Home-Register-Dialog.md and primary HTML/function hub relative to solution root.


## RequireRegistrationDocument capitalization — 2026-11-04 12:58:33 +04:00

2026-11-04 12:58:33 +04:00. RequireRegistrationDocument now compares text case-insensitively in Home guidance, shared upload policy parsing and verifier v1.6. true/True/TRUE and false/False/FALSE are accepted and normalize to the same Boolean; missing/blank/yes/no/1/0 remain invalid. No SharePoint value/schema edits. 283 offline tests and clean production build/lint passed; PowerShell 5.1/7 regression checks passed. Package 0.0.17 / solution 1.0.0.16; live acceptance pending.


## Receipt-based upload verification — 2026-11-05 08:54:20 +04:00

Owner authorized removing byte-for-byte and source/stored-size equality checks for all permitted upload types. SharePoint MSG expansion previously blocked metadata and later PDFs. Use confirmed receipt, retained exact target and UniqueId, valid nonempty stored length for nonempty source, source policy checks and exact metadata/ETag readback. No binary integrity claim, /$value download, blind unknown-receipt replay, wizard or draft schema. Stage-specific safe diagnostics now identify upload/receipt/metadata failures. 2026-11-05 08:54:20 +04:00: Receipt-based verification offline complete. Final production TypeScript/lint/webpack passed without reported warnings and all 303 tests in 17 suites passed. Mixed-file regression models Arabic original MSG 993792 bytes becoming 1004544 stored bytes, followed by two PDFs; confirms all metadata links and no repeated uploads on retry. Invalid/empty stored length, changed receipt identity and conflicting request links remain rejected. No /$value download or source/stored size equality remains for any permitted extension. An initial test-fixture padStart compatibility issue was corrected before the final clean pass. Production packaging succeeded: package 0.0.20 / solution 1.0.0.19. Owner mixed-file browser retest pending; no agent live writes/deployment or reconciliation of old requests.


## Central request prefixes — 2026-11-05 09:14:41 +04:00

Use only Application_Config LETTER keys InvestorRequestNumberPrefix and InitiativeRequestNumberPrefix. No hardcoded runtime CLR fallback or web-part prefix property. Shared RequestNumbering owns syntax and formatting; existing stored prefixes remain valid after config changes, while numbering selects by saved IsInitiative for new assignments. Both keys required before first request POST; no silent renames, separate counters or schema changes. 2026-11-05 09:14:41 +04:00: Configurable prefixes offline verified. Final 322 tests in 18 suites passed, clean production TypeScript/lint/webpack passed without reported warnings, and production packaging succeeded for package 0.0.21 / solution 1.0.0.20. Windows PowerShell offline verifier regression passed (exit 0; intentionally invalid fixtures report Fail). Initial fixture/config-count, mock-order and verifier editing issues were corrected before the final pass. Both LETTER prefix rows must be populated before deployment; owner list changes and live Investor/Initiative numbering acceptance remain pending. No agent SharePoint writes, config edits or deployment.


## P1-19 Workbench — 2026-11-05 10:24:33 +04:00

Existing Home handles strict same-page letterId routes before landing setup mounts. LetterNavigation helpers validate/query/build links; LetterWorkbench uses only narrow request/status read ports and no business write controls. Use shared MADA classes and dd-layout-only SCSS. Explicit data-interception=off on entry/back anchors follows SharePoint hyperlink guidance. No additional web-part identities, page config, schema, draft recovery, document/history listing or full Workbench actions. P1-20 automatic registration success navigation remains pending. 2026-11-05 10:24:33 +04:00: P1-19 implemented and offline verified. Final 352 tests in 20 suites passed; production TypeScript/lint/webpack completed without reported warnings, and production packaging succeeded for package 0.0.23 / solution 1.0.0.22. Tests cover strict query parsing, same-page links/back URL, explicit SharePoint full-navigation attributes, read-only/Arabic/escaped fields, inactive/unknown/unavailable status labels, missing/inaccessible error, Refresh, no registration setup/writes on details routes, and ignored late responses. Initial test-fixture lint issues were corrected before the final pass. Home/Sample component and solution/feature GUIDs preserved. No agent tenant deployment, page edits or live business operations. Owner browser acceptance remains pending. P1-20 success navigation is next; not implemented by this step.


## P1-20 explicit success navigation — 2026-11-05 11:12:14 +04:00

Owner explicitly rejects auto redirection after registration. Retain success dialog with View New Request Details and Go to Home links; first uses saved item ID, second reloads Home. No navigation timers/location.assign/history mutation or duplicate registration writes. Focus success links and include anchors in keyboard trapping; incomplete results retain recovery and do not expose success choices. Existing Home callback refreshes register once. 2026-11-05 11:12:14 +04:00: P1-20 complete for implementation/offline scope with owner-directed manual navigation. Final 356 tests in 20 suites passed; production TypeScript/lint/webpack completed without reported warnings and packaging succeeded for package 0.0.24 / solution 1.0.0.23. Tests cover unchanged URL after success, same-page saved-ID details/Home destinations, full-navigation attributes, one Home refresh, no extra business writes after a prevented click, keyboard focus/cycling, missing-ID fallback and no success links/refresh for partial results. Existing success-observer failure protection remains tested. No automatic redirect or navigation timer. No agent live writes or deployment; owner browser acceptance remains pending.


## P1-25 current implementation — 2026-11-05 14:13:42 +04:00

P1-25 now implements the latest owner-approved Team workflow; supersedes historical no-transition/read-only Workbench statements. All pending Engineering/Vendor/Investor states RETAIN current RM. Managers register to an explicit RM (RM_PREPARING) or manager (REGISTERED); non-managers go to default manager REGISTERED. RM selects information-request manager from configured assigner group. Use LetterTeamWorkflow coordinator only; WorkflowOperation is owner-created optional plain Note with append disabled. Exact ETag claim/close/create/finalize, original-actor durable resume; never automatically clear/steal checkpoints or claim cross-item atomicity. ActivityMetadata schemaVersion 2 stores TeamAction before/after snapshots; initial Register metadata remains version 1. Only bounded ActionEndDate closure mutates prior work history; do not close comments/logs. Source functions documented under Functions/classes/LetterTeamWorkflow.html and Functions/modules/LetterTeamActions.html. 383 offline tests in 22 suites passed; clean production TypeScript/lint/webpack passed without reported warnings. Production package 0.0.25 / solution 1.0.0.24 created; Home and Sample GUIDs and solution/feature identities unchanged. Home bundle mada-letter-home-web-part_9a0f5deb4d02efa005c2.js. Artifact SHA256 93706A4BFFD1BDDA11FA3C1C67D707A7424B7E272617B7E80DC3FE040F1D04C1. No agent tenant writes or deployment. Verifier v1.9 includes WorkflowOperation; its separate PowerShell regression rerun was declined and not executed. Prior v1.8 evidence is not claimed as v1.9 validation.

## Owner-run list verification policy

The owner runs the list/column verification PowerShell script and shares its output. After creating or updating it, ask the owner to execute scripts/verification/Verify-LetterManagementPhase1.ps1 and paste the output. Do not execute that script or its offline PowerShell regression script on the owner's behalf, or request permission to run them, unless the owner explicitly changes this instruction. Review supplied results and distinguish owner-run evidence from agent-executed checks. This restriction does not prohibit appropriate SPFx build, lint or application tests.


## Mandatory solution release ledger

For every solution/package version change, update docs/Solution-Version-History.md (solution-root-relative) with changes/reason, versions, actual known Dubai date/time, executed verification and separate owner deployment/acceptance status. Preserve history and explicit gaps; never invent commit references or deployment results. Keep the primary HTML solution-version-history section and change history linked/aligned. Documentation-only changes do not bump the application version.


## Progress Update segmentation proposal — 2026-11-06 11:25:25 +04:00

Owner requests closing the current pending activity and creating a Progress Update successor with the same status/assignment/deadline snapshots and equal old-end/new-start timestamp. Aggregate segments by status for waiting-time reporting. This revises earlier append-without-closing guidance for this application only. DESIGN ONLY; implementation ON HOLD until explicit owner authorization after first-round testing. See docs/Phase1/Progress-Update-Segmentation-Proposal.md (solution-root-relative). No runtime changes or new columns assumed.


## Progress Update availability clarification — 2026-11-06 11:29:24 +04:00

The planned Progress Update must be available to the currently assigned RM regardless of current status, including RM_PREPARING; do not restrict it to pending states. Keep status/assignee/RM/deadline unchanged, close/open work segments at one boundary and classify duration using the saved status. Actor/assignment permissions still apply; manager/non-RM authorship remains undecided. Implementation is ON HOLD. See docs/Phase1/Progress-Update-Segmentation-Proposal.md (solution-root-relative).


## Phase 2 authoritative scope — 2026-11-06 12:20:04 +04:00

Read docs/Phase2/Phase2-Instructions.md and docs/Phase2/Phase2-Documentation.html (solution-root-relative) before Phase 2 work. They include mandatory response content, first-manager-controlled per-letter approval depth, static configured sequential approvers, return/restart rules, HTML preview, approved PDF and Progress Update activity segmentation. This supersedes the earlier blanket Progress Update hold for Phase 2 scope; current task authorizes documentation/setup planning only, not immediate runtime implementation. New columns, PDF engine and attachment-link contract require explicit design/provisioning review. Owner will add the listed config/status rows and run future verification scripts. Preserve P1 baseline 1.0.0.27, identities, recorded evidence and deferred verification limits; maintain release ledger and function docs for actual source changes.


## Finalized Phase 2 request approval plan and separate PDF — 2026-11-09 08:15:23 +04:00

Follow docs/Phase2/Phase2-Finalized-Business-Rules.md (solution-root-relative). At request creation snapshot three level approvers/delegates from master config into request-owned plan; subsequent routing reads saved plan, never silently refreshes active routes from master. ResponsibleRM explicitly delegates the active task via a separate same-level button to the captured alternate; audit true actors and use durable concurrency/recovery. Approval completes with recorded approved GUID/version and cleared CurrentAssignee, retained RM. PDF is a separate approved-version action and verification; output failure never reverses approval. Supersedes earlier conflicting proposals. ApprovalPlan schema is proposed and not yet provisioned; current task is documentation only.


## P2-04 implemented ProgressUpdate — 2026-11-09 08:51:21 +04:00

ProgressUpdate is delivered as an assigned-person-only Team action; same business snapshot, required note, new Progress-category work segment, close prior ActionEndDate once at new start. It is now an allowlisted work activity: do not exclude it as a standalone comment. Other no-op actions still rejected. Existing version-1 checkpoint shape remains compatible; approval/round envelope changes are not implemented. Solution 1.0.0.28, 408 tests/production build/package passed, live acceptance pending. Maintain P2-04 function/handover docs and release ledger. Owner-only list-verifier execution rule remains.


## P2-05 response editor — 2026-11-09 09:20:34 +04:00

P2-05 implements a Workbench response editor: one Letr-Response item linked by RequestNoId; ResponseGUID is stable and ResponseNo uses the request number (no separate response sequence). Title is Response - RequestNumber. Assigned eligible ResponsibleRM alone may save during active IN_PROGRESS / RM_PREPARING. All other states/people receive read-only sanitized content. Basic paragraphs, emphasis and lists, Arabic text and UAE history timestamps are supported; paste is plain text. No approval, PDF or supporting-document workflow is added.

Each explicit save freshly checks actor, direct candidate-group membership, active status pairing, versioning and the editor's exact response ETag. It claims Letr-Requests.WorkflowOperation with exact request ETag, using a bounded version-1 ResponseSave envelope (actor, request GUID, stable response GUID and desired sanitized HTML). Cooperative Team actions block on that claim and offer response recovery in the response section, not the Team resume button. One response write is issued; identity plus canonical body readback precedes exact claim clearing. Unknown writes are never automatically replayed. A missing/conflicting receipt requires administrator reconciliation and can leave the request blocked; no timeout, automatic claim deletion or speculative duplicate creation. Lost finalization can be reconciled by the original still-eligible actor. Save does not change business status, assignment, deadlines, approval plan or work activity timers. Cross-list atomicity and protection from direct list edits are not claimed; SharePoint permissions remain required.

Keep response writes in LetterResponseService, never React. SharePoint version history, fixed basic HTML allowlist and exact ETags are mandatory. No automatic unknown-write replay, new response duplicates, status bypass or direct historical restore. P2-04 is owner-confirmed. 443 application tests/build/package 1.0.0.29 passed; P2-05 owner browser acceptance pending. See docs/Phase2/P2-05-Response-Editor.md (solution root relative).


## Word paste support — 2026-11-09

Latest owner-authorized behavior supersedes P2-05 plain-text-only paste: preserve only supported semantic Word structure/formatting through responseClipboardHtml and cleanResponseHtml; never insert raw clipboard HTML. Component-scoped rich content rules restore lists across editor/read-only/history. Do not remove sanitization, copy arbitrary Office styles/brand palettes or modify SharePoint global styles. No reusable rich-content class exists in the shared theme; propose mada-rich-content for future shared CSS. Solution 1.0.0.30 / npm 0.0.31; 451 tests/build/package passed; owner browser verification pending.


## Sequential approvals delivered — 2026-11-09 11:43:07 +04:00

Follow docs/Phase2/P2-08-P2-09-Sequential-Approvals.md (solution-root-relative). Production captures all 3 primary/delegate pairs once during registration preparation, writes the plan atomically with request, and retains it on retries; never refresh existing request routes from master settings. Legacy initialization is explicit manager-only. Depth unset prevents submission, not registration. Use ApprovalWorkflow Approval/version-2 checkpoint and unique-GUID history; retain Team/Response checkpoints and their own recovery. Approval work events must remain in Team allowlist; Configure audits and final approval are closed events. Final approved request is unassigned with retained RM/exact version; PDF remains separate and unimplemented. UI uses verified shared classes only; no SharePoint navigation CSS. Owner runs list verification scripts; no live writes/deployment by agent. 507 tests/build/package 1.0.0.33 passed; tenant acceptance pending.


## Document generation hold — 9 Nov 2026, 11:53 UAE

Owner instruction: all document generation is ON HOLD, including PDF and Word. The output format is undecided. Do not implement generation, select an engine, or develop an output template until the owner explicitly resumes that work. Approval remains independent and may complete without a generated document. Existing supporting-document uploads, response editing, version history and approval actions remain in scope. This supersedes earlier instructions to implement approved PDF output as the final Phase 2 step. Template-dependent preview work also stays pending; existing response viewing is unaffected.


### 1.0.0.35 — Configurable RM approval delegates (2026-11-09 UAE)

AllowRMApprovalDelegates in LETTER Application_Config accepts Yes/No case-insensitively with surrounding whitespace/newlines trimmed. Missing means No; invalid values fail clearly. Primary approvers remain direct manager-group members. With Yes, captured delegates may be direct manager or RM-group members. Only explicit same-level delegation grants an assigned captured RM delegate approval/return authority; no general manager, setup or RM-assignment rights. Fresh membership and flag checks apply on action and recovery; disabling the flag blocks RM delegate decisions. Captured request identities remain unchanged. Document generation remains on hold. 523 tests in 31 suites and clean production TypeScript/lint/webpack passed. Packaging succeeded for solution 1.0.0.35 / npm 0.0.36; owner acceptance pending.


### 1.0.0.36 — Unified Team and approval actions (2026-11-09 UAE)

Workbench now uses one Team actions section with grouped action choices and one shared Action note. Work status/progress, assignment/information, approval submission/decisions and setup/delegation appear only when their existing service permits them. Recipient/depth controls are conditional. Delegation is selected intentionally and requires a reason and confirmation. Approval detail/people remain visible in a collapsible summary inside the section. Both action families already append Letr-Activity; approval plan and checkpoint remain on Letr-Requests. Existing Team/Approval coordinators, exact approval ETags, original-actor recovery, version checks and scoped RM delegate rules remain unchanged. Shared single-flight busy control blocks response editing during either action, and failed actions reread response/checkpoint state. Response recovery remains in Letter response; other recovery appears in this unified section. No new storage, workflow transitions, list columns or document generation. 532 application tests in 32 suites and production TypeScript/lint/webpack/package passed. Solution 1.0.0.36 / npm 0.0.37. Owner browser acceptance pending.


### 1.0.0.37 — P2-11 Request history (2026-11-09 UAE)

P2-11 now displays a read-only Request history timeline in the Workbench. Letr-Activity entries are scoped to LETTER, saved request GUID and lookup ID after a fresh request-access read. Latest ActionDate first, ID descending for ties, 50 entries per page with Load older activities. Shows actor, comments, main/detail before/after, assignment, available response version/approval level, start and end in Asia/Dubai (UTC+04:00). Register/schema-1, Team/schema-2 and Approval/schema-3 snapshots are supported; malformed/missing metadata retains base fields with a visible fallback. Names come from expanded stored person fields; configured status titles fall back to saved codes. Refresh is explicit and successful Workbench actions reload history. Failed older pages retain visible entries; stale reads are ignored and duplicate IDs merged. Cursor endpoint/filter/order/select/expand/page size are validated. No raw HTML/JSON rendering, request/activity writes, schema changes or document generation. Failed history reads use safe Application_Logs diagnostics. SharePoint list permissions remain authoritative. 546 tests in 34 suites and clean production TypeScript/lint/webpack/package passed. Solution 1.0.0.37 / npm 0.0.38. Owner browser acceptance pending.


### 1.0.0.38 — History duration and presentation (2026-11-09 UAE)

History reads the owner-created calculated numeric ActivityDurationMinutes for completed activities. If absent/invalid, uses ActionEndDate minus existing ActionDate. Open activities ignore the calculated value and use current browser time, refreshed every minute without HTTP or list writes. Shared ActivityDuration helpers format whole elapsed calendar minutes into weeks (7 days), days (24 hours), hours and minutes; under one minute has an explicit label and invalid/future intervals are unavailable. This is elapsed calendar time, not working-time or RM performance totals. Comments render as escaped italic quotations; field labels are bold with normal values. Manual verifier now expects ActivityDurationMinutes:Calculated; owner executes it. Formula intended: ([ActionEndDate]-[ActionDate])*1440, with optional blank guard for open rows; no field/formula changed by the application. 558 tests in 35 suites and clean production TypeScript/lint/webpack/package passed. Solution 1.0.0.38 / npm 0.0.39. Owner browser acceptance and manual column verification pending.


### 1.0.0.39 — P2-06 supporting documents and P2-07 content preview (2026-11-09 UAE)

Owner confirmed P2-06 uses existing ActivityMetadata JSON for multiple supporting-file identities, and P2-07 is a content-only browser preview. No new list/columns/config keys, letterhead/template, PDF/Word generation or file creation for preview. Unified Team actions offers optional existing request-folder file selection and multiple new files beside the shared note. Apply preflights fresh action eligibility, file ownership/version and configured limits, uploads using the existing no-overwrite RequestNumber/timestamp naming and OriginalFileName rules, then hands verified snapshots to the existing Team/Approval coordinator. Metadata extension: supportingDocuments = schemaVersion 1 plus files; each file has fileGuid, libraryId, itemId, name, originalName, version, path and role Supporting. Primary response RelatedItemGUID/RelatedVersion are unchanged. File references are validated before claims and on recovery; existing checkpoint versions remain backward-compatible. History displays supporting links with the version recorded at the action; links open current files and do not guarantee immutable historical downloads or protection from external deletion/editing.

Uploads and action persistence are not atomic. Pre-action uploads retain original actor, input, Blobs, target names and verified receipts in this page only; retry uses the same batch and rechecks current eligibility. Incomplete uploads block action submission. After action dispatch, an uncertain outcome is not automatically replayed: inspect history and use its original durable Team/Approval recovery if present. Leaving/refreshing loses unsent Blobs and pre-action memory; verified uploaded files remain in the request folder and can be selected later after reconciliation. No orphan deletion, automatic re-upload, activity backfill, lock stealing or binary equality checks are added. During actions, navigation/editing is guarded; a beforeunload warning protects retained work. Existing request permissions remain authoritative.

Preview response captures the current unsaved draft or saved body on explicit click, sanitizes it with cleanResponseHtml and opens a native modal using shared MADA styling/scoped rich-content layout. It labels unsaved versus saved version, closes by Close preview or Escape and restores trigger focus. It does not save, restore a historical version, change dirty state, submit for approval, generate/print/convert/upload a document or perform template work.

581 tests in 38 suites and clean production TypeScript/lint/webpack passed without reported warnings. Solution 1.0.0.39 / npm 0.0.40. Packaging passed; owner browser acceptance pending. This supersedes template-dependent preview hold only for the explicitly authorized content-only preview. All document generation remains on hold.


### 1.0.0.40 — Slightly stronger pale-blue canvas (2026-11-09 UAE)

Owner requested slightly stronger blue background, not a dark theme. Home and Workbench application roots now use the existing shared --mada-blue-light token through scoped LetterSurface.module.scss. White shared cards remain distinct against the stronger pale-blue canvas. No hardcoded palette, central/shared CSS edit, SharePoint global selector, button color change or workflow/storage change. Shared stylesheet loading remains unchanged; no SiteAssets CSS upload is needed. Source-only visual change: production TypeScript/lint/webpack and packaging passed; functional regression tests were not rerun for this CSS-only adjustment. npm 0.0.41. Owner visual acceptance pending.


### 1.0.0.41 — Shared pastel secondary buttons (2026-11-09 UAE)

Secondary buttons now reuse verified existing mada-btn-pastel-* shared classes: teal refresh/recheck; lavender preview/history; slate close/navigation/pagination; rose discard/clear; green load an older response into a new revision/setup; cream retained recovery/delegation; light-blue formatting/default secondary tools. Primary Apply/Save/Register actions remain blue. Removed white secondary modifier rather than composing conflicting modifiers. Labels, permissions, event handlers, dialogs, storage and workflows are unchanged; no new CSS palette or shared stylesheet edits. Owner visual acceptance pending. npm 0.0.42. Production TypeScript/lint/webpack and packaging passed; functional tests were not rerun for this class-only styling change.


### 1.0.0.42 — Explicit response editing and single-body rendering (2026-11-09 UAE)

Letter response now starts read-only even for an eligible assigned RM. Edit response explicitly opens formatting/editor controls, closes auxiliary history and focuses the editor. Successful Save returns to read-only. Cancel edit confirms only dirty changes, discards local edits and restores the last loaded saved body without a SharePoint write. Existing role/status/ETag checks and response recovery remain in LetterResponseService. Pending claims cannot be silently discarded. Historical Use this content as a new revision remains an explicit edit entry, not an automatic restore.

Editor and display use distinct React keys, so unmanaged contentEditable nodes are not reused as a saved-body container. Only one current/retained body is rendered; a locked retained draft gets a warning instead of a second duplicate body. Paste requires an editor-owned start/end range and remembered selections require both endpoints inside the editor. Workbench contains one LetterResponsePanel mount. Regression tests verify one panel/editor after repeated Word paste and parent dirty-state rerenders. The exact duplicate cards shown in the owner screenshot have not been reproduced in the tenant; browser acceptance remains required and no unproven root cause is claimed.

586 tests in 38 suites and clean production TypeScript/lint/webpack passed. Solution 1.0.0.42 / npm 0.0.43. Packaging passed; owner browser acceptance pending. No schema, workflow transition or document generation changes.


## Authoritative SiteAssets reference — 2026-11-10 UAE

Use the solution-root SiteAssets/ folder as the authoritative local reference for site-hosted CSS, images and document templates. Preserve its relative folder names/casing under the target SharePoint site SiteAssets library. Inspect SiteAssets/MADA-Style/mada-theme.css and its adjacent mada-pastel-extension.css before styling changes; the old css/ reference location is superseded. Runtime assets remain site-hosted, not automatically bundled or provisioned by SPFx. The owner maintains/uploads the matching site structure. Do not implement document generation merely because a Word template is present.


## Temporary Word generation authorization — 2026-11-10 11:04:09 +04:00

User authorized current saved-response Word generation for any user with existing read/upload permissions, from ApprovedWordTemplatePath to the request folder. This supersedes the earlier generation hold only for this test scope. Keep the common renderer parameterized by template/content, without SharePoint dependencies; app service owns retrieval/upload/recovery. No PDF or approval-state wiring yet. See [Word generation test handover](../docs/Phase2/P2-Word-Generation-Test.md).



# Mandatory SiteAssets and Search Stylesheet Architecture

Extend the root AGENTS.md, src/AGENTS.md and relevant architecture documentation with the following permanent styling requirements.

## 1. Authoritative local SiteAssets folder

Maintain the following structure at the solution root:

- SiteAssets/MADA-Style/mada-theme.css
- SiteAssets/MADA-Style/mada-pastel-extension.css
- SiteAssets/MADA-Style/MADA-Theme-Usage.md
- SiteAssets/MADA-Style/mada-search.css

Inspect the corresponding authoritative SiteAssets files in MADA_LetterManagement and MADA_WorkDashboard.

Copy the approved common reference files into CentralSearch without modifying their contents.

Preserve their original filenames, folder structure and casing.

Do not overwrite existing files without checking their contents and identifying differences.

## 2. Search-specific stylesheet

Create a dedicated stylesheet:

`SiteAssets/MADA-Style/mada-search.css`

This stylesheet must extend the existing MADA Media theme rather than introduce an independent application theme.

Reuse the existing shared CSS variables, typography, colors, spacing, borders, buttons, form controls and component classes.

The Search stylesheet will eventually contain application-specific styles for:

- Search input layout.
- Advanced search filters.
- Investor selection.
- Search result cards.
- Email metadata presentation.
- Search result highlighting.
- Refiner panels.
- Search result categories.
- Pagination layouts.
- Responsive search layouts.
- Loading and empty-result presentation where shared classes are insufficient.

Both Communication Search and future Global Search must reuse this stylesheet.

Do not implement Global Search functionality during Phase 1.

## 3. CSS scoping

Every Search application must be wrapped in the existing `.mada-app` class.

Introduce an application-specific `.mada-search` wrapper to scope Search-specific styling.

Scope new Search CSS rules under `.mada-app.mada-search` or an equivalent verified application boundary.

Do not introduce global selectors that affect SharePoint or other MADA applications.

Do not duplicate existing shared styles.

Do not invent common CSS variable names.

Inspect the actual common stylesheet before using its classes or variables.

## 4. Runtime stylesheet loading

Runtime assets must be loaded from the current SharePoint site's SiteAssets library.

Common stylesheet:

`/SiteAssets/MADA-Style/mada-theme.css`

Search-specific stylesheet:

`/SiteAssets/MADA-Style/mada-search.css`

Inspect how mada-theme.css currently references mada-pastel-extension.css.

Preserve the existing dependency-loading mechanism.

Ensure the common theme is loaded before the Search-specific stylesheet.

Reuse the existing guarded web-part initialization theme-loader pattern.

Do not load stylesheets directly inside React components.

Prevent duplicate stylesheet loading when multiple Search web parts are present.

Handle stylesheet-loading failures gracefully.

Do not hardcode DEV or PROD site URLs.

## 5. Common CSS ownership

The common mada-theme.css and mada-pastel-extension.css remain centrally maintained shared references.

Do not modify them to implement Search-specific requirements.

If a new style would benefit multiple MADA applications, report it as a proposed common stylesheet enhancement.

Search-specific styles belong in mada-search.css.

Avoid unnecessary component-level SCSS where the shared or Search-specific stylesheet can provide the required styling.

## 6. Deployment responsibility

The solution-root SiteAssets folder is the authoritative local reference for SharePoint-hosted assets.

The owner will upload the required files to the corresponding SharePoint SiteAssets folder in DEV and PROD.

Do not automatically upload or provision these files through SPFx deployment.

Maintain a documented SiteAssets deployment checklist.

## 7. Current authorization

Update the development instructions and architecture documentation.

Copy the approved shared CSS reference files and create the initial mada-search.css scaffold.

Do not implement Search UI components or speculative CSS layouts until the Communication Search implementation is authorized.

Do not modify runtime source, increment versions, build packages or deploy to SharePoint during this activity.

---------------

# Correction — Search Stylesheet Architecture

Update root AGENTS.md, src/AGENTS.md and the relevant architecture and theme documentation with the following approved CSS architecture.

## Authoritative SiteAssets structure

Maintain the following files under the solution-root SiteAssets/MADA-Style folder:

- mada-theme.css
- mada-pastel-extension.css
- MADA-Theme-Usage.md
- mada-search.css

Copy the existing authoritative common theme files from the established MADA solutions without modifying their contents.

## Stylesheet inheritance

Create mada-search.css as the application-specific stylesheet for CentralSearch.

The first CSS statement must be:

```css
@import url("./mada-theme.css");
```

All Search-specific CSS rules must follow this import.

The existing mada-theme.css remains the authoritative common theme and must not be modified.

Preserve its existing imports and dependencies, including the pastel extension where applicable.

Do not add any reference to mada-search.css inside mada-theme.css.

## Runtime loading

Both Communication Search and future Global Search web parts must load only:

`/SiteAssets/MADA-Style/mada-search.css`

The common theme and its existing dependencies will be loaded through the CSS import chain.

Do not separately load mada-theme.css from the Search web parts.

Reuse the existing guarded stylesheet-loading pattern during web-part initialization, adapting it to load mada-search.css.

Prevent duplicate stylesheet loading when multiple Search web parts are present.

Resolve the stylesheet URL using the current SharePoint site context.

## Styling rules

- Wrap the application in `.mada-app.mada-search`.
- Reuse verified common CSS classes and variables.
- Keep all Search-specific styles scoped to the Search application.
- Do not duplicate common theme rules.
- Do not introduce independent brand colors or palettes.
- Do not modify the existing common theme files.
- Use mada-search.css for application-specific layouts and components where common styles are insufficient.
- Both Search web parts must reuse the same stylesheet.

## Deployment

The owner will upload mada-search.css and its required common theme dependencies to the corresponding SharePoint SiteAssets/MADA-Style folder.

Maintain the same relative file paths in DEV and PROD.

## Current authorization

Update the instruction files and architecture documentation, copy the authoritative common reference files and create the initial mada-search.css scaffold.

Do not implement runtime Search functionality, increment versions, build packages or deploy anything yet.

This instruction supersedes any previous requirement to load mada-theme.css and mada-search.css separately.
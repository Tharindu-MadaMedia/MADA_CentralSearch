# Integrate Central Application Access Tracking – COMMON-BL-00009

## RULE NO. 1: SIMPLICITY IS THE REQUIREMENT

This is a small supporting enhancement. Each application only needs to invoke the existing MADA_Common access tracking method when its landing page initializes.

Do not introduce local tracking services, additional frameworks or unnecessary abstractions.

## 1. Install MADA_Common 2.14.0

The updated development package is available at:

`D:/Development/SPFx/Packages/mada-common-2.14.0.tgz`

Installation of this package is approved.

Follow the existing dependency management convention.

Verify the installed version and preserve all existing MADA_Common integrations.

Do not upgrade unrelated dependencies.

## 2. Existing Shared Functionality

MADA_Common now provides MadaUserAccessService with the following public method:

```typescript
trackAccess(request: IMadaUserAccessRequest): Promise<void>
```

Example:

```typescript
const userAccess = new MadaUserAccessService({
    webUrl,
    transport,
    config,
    logger
});

void userAccess.trackAccess({
    application: 'ACTION',
    applicationUrl: landingPageUrl
});
```

Refer to the existing implementation guide:

`D:/Development/SPFx/MADA_Common/docs/USER_ACCESS_TRACKING.md`

Use the actual installed public API.

Do not replicate the tracking logic within the consuming application.

## 3. Integration Requirement

Identify all existing business application landing pages within the current solution.

Integrate the shared access tracking method once during each application's landing-page initialization.

Use:

- The existing application identifier.
- The actual canonical application landing-page URL.
- The existing authenticated SharePoint context.
- Existing configuration, transport and logging instances.

Use the correct central SharePoint web context containing the configured Application-UserAccess list.

Do not hardcode environment-specific URLs.

Do not introduce additional application identifiers if suitable identifiers already exist.

If multiple application web parts are hosted on the same page, preserve the agreed one-record-per-user-per-URL behaviour.

## 4. Existing Configuration

The central configuration is:

| Title | ConfigKey | ConfigValue |
|---|---|---|
| COMMON | UserAccess.Enabled | True |
| COMMON | UserAccess.ListName | Application-UserAccess |
| COMMON | UserAccess.UpdateIntervalHours | 4 |

MADA_Common handles configuration retrieval, timestamp comparison, record creation and conditional updates.

The consuming application must not duplicate this logic.

## 5. Expected Behaviour

- Tracking must not block or delay normal application loading.
- Tracking must run once per application landing-page initialization.
- Tracking failures must not interrupt business functionality.
- No tracking-related error messages should be displayed to users.
- Do not invoke tracking on every React render, filter change, refresh operation or record navigation.
- Preserve existing application functionality and permissions.

The shared service handles the four-hour interval and UAE calendar-day comparison.

## 6. Restrictions

- No MADA_Common source changes.
- No new SharePoint lists or columns.
- No additional configuration entries.
- No Power Automate changes.
- No new UI.
- No Application Usage reporting web part at this stage.
- No workflow changes.
- No unnecessary refactoring.
- No local tracking or retry mechanisms.

## 7. Validation

Verify:

- MADA_Common 2.14.0 is installed correctly.
- Each applicable application landing page invokes the shared service.
- Correct application identifiers and URLs are passed.
- Tracking is not repeatedly invoked during component rendering.
- Tracking failures do not affect normal application functionality.
- Existing application functionality remains unchanged.

Run focused tests, existing regression tests and the full SPFx non-packaging production build.

Clearly distinguish local validation from live SharePoint validation.

## 8. Documentation and Project Tracking

Update the existing functional documentation, business functionality inventory, test coverage and project status records according to the established MADA maintenance standard.

Create or update the relevant application-owned backlog item for the integration.

Reference COMMON-BL-00009 as the shared dependency.

Do not close backlog items without owner approval.

## 9. Expected Report

Provide:

- Installed MADA_Common version.
- Applications integrated.
- Application identifiers used.
- Landing-page initialization points.
- Files modified.
- Test and build results.
- Outstanding DEV validation requirements.

Do not generate a deployment package until separately instructed.

RULE NO. 1: SIMPLICITY IS THE REQUIREMENT.

Proceed directly with implementation.
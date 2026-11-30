The reported failure is an expected version assertion mismatch resulting from the approved MADA_Common upgrade from 2.0.0 to 2.1.0.

You are authorized to correct this specific issue and continue with the previously approved implementation.

### 1. Correct the version assertion

Review `tests/communication-search.test.cjs`, particularly line 47.

- Confirm that the failing assertion is specifically checking the expected MADA_Common version.
- Update the expected version from `2.0.0` to `2.1.0`.
- Assess whether the expected version can be obtained from the declared package dependency while retaining meaningful validation against the installed package and runtime version helper.
- Do not weaken, remove, skip or bypass the test.

### 2. Review other version references

Search the entire solution for references to MADA_Common `2.0.0`.

Update applicable active dependency references, test assertions, runtime expectations and current integration documentation.

Preserve historical references describing previous releases, archived packages and earlier implementation decisions.

Do not perform a blind global replacement.

### 3. Repeat integration validation

Run the complete existing test suite, TypeScript compilation and applicable lint checks.

Confirm that the existing standalone Communication Search remains compatible with MADA_Common 2.1.0.

If any genuine functional regression is identified, stop and report it.

### 4. Continue the approved implementation

Once integration validation passes, continue with the existing approved instructions in:

`doc/GlobalSearch/GS-PostProduction-fix.md`

Implement:

- GS-01 — Enhanced keyword and metadata matching.
- GS-02 — Date display and filtering correction, where sufficiently supported by evidence.
- GS-03 — Investor refinement counts.
- GS-04 — Repository result counts.
- GS-05 — Investor-centric search without requiring a keyword.

Follow all previously approved requirements, architectural decisions and scope restrictions.

Do not repeat the completed assessment.

### 5. Final validation

Run all applicable automated tests and regression checks.

Update the relevant documentation and activity tracker.

Report the version assertion correction separately from the functional enhancements.

Do not increment the solution version, generate a distributable SPFx package, modify live SharePoint configuration, deploy, commit or push.

Stop after implementation and local validation, and provide the consolidated implementation report.
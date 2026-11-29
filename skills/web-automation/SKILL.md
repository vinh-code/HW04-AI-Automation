---
name: web-automation
description: Convert specified web UI test cases into data-driven Playwright tests, execute them across Chromium, Firefox and WebKit, and collect attributable reports and defect evidence. Use for feature-level browser automation where expected behavior and a runnable test environment are available.
---

# Web Automation

1. Read the feature requirement and test design. Make a case matrix with IDs, source, preconditions, inputs and observable expected results. Preserve expected behavior when the existing UI contradicts it. Document out-of-scope cases and cases blocked by prerequisites.
2. Inspect the actual page before selecting controls. Prefer accessible names and placeholders in the relevant form, table or row. When labels lack input associations, anchor the fallback to the actual markup. Run a representative case before multiplying the pattern.
3. Put case data in CSV or JSON. Seed deterministic test data for expensive or brittle preconditions, then exercise the feature under test through the browser. Give mutable records distinct identifiers or reset an isolated SUT to avoid shared state between tests.
4. Check outcomes and unintended side effects with suitable assertions. Examples include the target URL, error text, control state, exact calculated amounts, and whether unrelated rows remain present. Synchronize on an observable state or the response triggered by the UI interaction.
5. Run the complete feature on every requested browser. Generate one HTML report per feature–browser run with the operator's required identifier and ISO timestamp. Count case IDs separately from test executions.
6. Inspect failures before assigning a cause. Record expected and actual behavior with the failing case ID, browsers, and screenshot. Keep a separate note for automation defects and environmental failures. Record any draft-to-final corrections in the AI audit when applicable.

For the HW04 repository, run `npm run setup` and install Playwright browsers once. Then run `npm test -- FR-09` for an example feature or `npm test` for the full suite. Read `evidence/runs/manifest.json` for recorded counts. Set `HW04_OUTPUT=.sut/demo` to preserve the submission reports during a demo.

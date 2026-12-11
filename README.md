# JavaScript Utility Library - focused unit tests

[![Unit tests and coverage](ADD_GITHUB_ACTIONS_BADGE_URL)](ADD_GITHUB_ACTIONS_URL)
[![Coverage Status](ADD_COVERALLS_BADGE_URL)](ADD_COVERALLS_REPORT_URL)

This repository contains focused unit tests for the supplied **JavaScript Utility Library**. The test scope is intentionally limited to the ten most important functions for the application described below. The entire library is not tested.

> Before submission, replace the GitHub and Coveralls placeholders above with the public repository, Actions and Coveralls URLs. Add real screenshots to `docs/evidence/` after the remote pipeline and coverage upload have completed.

## Application selected

The selected application is a conceptual **online order-processing and fulfilment system**. It accepts customer orders, validates customer contact and numeric input, calculates order amounts, and prepares orders for processing. The application itself is not implemented because the assignment asks only for a use case and tests of the selected library functions.

The ten tested functions support these requirements:

- Customer registration: validate an email address (`isEmail`).
- Order input: reject non-finite numeric values (`isFiniteNumber`).
- Order totals and adjustments: add, subtract, multiply and divide amounts (`add`, `subtract`, `multiply`, `divide`).
- Order operations: group orders by status, separate orders by a rule, transform order records, and filter orders (`groupBy`, `partition`, `map`, `filter`).

## MoSCoW prioritisation

The MoSCoW categories are applied to the library's 47 source files based on the selected application's needs. **Must have** means required for a safe minimum order workflow; **Should have** means important for usability, support or the next iteration; **Could have** means useful as an optional extension; **Won't have** means outside the scope of this particular application, not that the source file is defective.

| Priority | Source files | Reason for the application |
|---|---|---|
| **Must have** | `arrays/filterArrayUtils.js`, `arrays/sortArrayUtils.js`, `collections/groupCollectionUtils.js`, `math/basicMathUtils.js`, `objects/pathObjectUtils.js`, `strings/trimUtils.js`, `validation/emailValidationUtils.js`, `validation/numberValidationUtils.js` | Filtering and ordering records, grouping and splitting orders, reliable arithmetic, access to nested order data, input normalisation, and customer/number validation. |
| **Should have** | `arrays/basicArrayUtils.js`, `arrays/searchArrayUtils.js`, `arrays/transformArrayUtils.js`, `collections/arrayCollectionUtils.js`, `collections/frequencyCollectionUtils.js`, `collections/mapCollectionUtils.js`, `collections/setCollectionUtils.js`, `dates/addDateUtils.js`, `dates/basicDateUtils.js`, `dates/compareDateUtils.js`, `dates/formatDateUtils.js`, `logic/guardUtils.js`, `logic/rangeUtils.js`, `math/numberUtils.js`, `math/roundingUtils.js`, `misc/fileUtils.js`, `misc/formatUtils.js`, `misc/idUtils.js`, `objects/basicObjectUtils.js`, `objects/compareObjectUtils.js`, `objects/mergeObjectUtils.js`, `objects/transformObjectUtils.js`, `strings/caseUtils.js`, `strings/formatUtils.js`, `strings/searchUtils.js`, `strings/splitUtils.js`, `validation/passwordValidationUtils.js`, `validation/stringValidationUtils.js` | Useful for routine data handling, identifiers, display formatting, extra validation, reports and a more complete user/account workflow. The minimum selected use case can operate without every one of these helpers. |
| **Could have** | `conversion/numberConversionUtils.js`, `conversion/stringConversionUtils.js`, `conversion/timeConversionUtils.js`, `logic/booleanUtils.js`, `logic/comparisonUtils.js`, `math/advancedMathUtils.js`, `math/statisticsUtils.js`, `misc/colorUtils.js`, `misc/urlUtils.js` | Optional export/import conversions, richer decision logic, sales analysis, dashboard presentation and link handling. |
| **Won't have** | `conversion/temperatureUtils.js`, `logic/truthTableUtils.js` | Temperature conversion and truth-table generation are not required for this online order-processing scope. They could be prioritised differently for another application. |

### Ten selected functions

The ten functions were selected from the Must-have files. The collection and arithmetic files are fully covered because all four functions in each file directly support core order handling. One email-validation function and one number-validation function were selected as the most relevant entry checks. The remaining functions in those two validation files, and all other source files, were excluded to respect the assignment's focused scope.

| No. | Function | Source file | Why it was selected |
|---:|---|---|---|
| 1 | `add` | `src/math/basicMathUtils.js` | Calculate subtotals and combined amounts. |
| 2 | `subtract` | `src/math/basicMathUtils.js` | Calculate discounts and remaining balances. |
| 3 | `multiply` | `src/math/basicMathUtils.js` | Calculate line totals from unit price and quantity. |
| 4 | `divide` | `src/math/basicMathUtils.js` | Calculate per-unit amounts and allocations. |
| 5 | `groupBy` | `src/collections/groupCollectionUtils.js` | Collect orders by status, warehouse or another key. |
| 6 | `partition` | `src/collections/groupCollectionUtils.js` | Separate orders into two operational groups. |
| 7 | `map` | `src/collections/groupCollectionUtils.js` | Convert order records into display or processing data. |
| 8 | `filter` | `src/collections/groupCollectionUtils.js` | Select orders that meet a processing condition. |
| 9 | `isEmail` | `src/validation/emailValidationUtils.js` | Check customer email input before accepting an order. |
| 10 | `isFiniteNumber` | `src/validation/numberValidationUtils.js` | Reject NaN and infinite values from order input/calculations. |

## Unit testing approach

The suite contains **85 individual test cases** across ten selected functions. Test cases cover normal inputs, boundary values, negative values, empty arrays, duplicate group keys, missing grouping properties, special object-property names, callback invocation and arguments, non-mutation of source arrays, malformed email addresses, invalid types, `NaN`, and positive/negative `Infinity`.

The project uses Node.js's built-in `node:test` runner and `node:assert/strict`. This avoids a separate test-runner dependency and works with the Node.js runtime. The `c8` package is used in CI to produce text and LCOV coverage reports for Coveralls.

Run the tests locally:

```bash
npm test
```

Generate a local coverage report after installing dependencies:

```bash
npm install
npm run coverage
```

The automated workflow runs on pushes to `main`. It uses Node.js 24, installs the package dependencies, runs the test suite with c8, and uploads `coverage/lcov.info` to Coveralls. The Coveralls step uses GitHub Actions' built-in `GITHUB_TOKEN`; no repository token is committed to source control.

## Test scope and exclusions

The suite directly imports and tests four source files:

- `src/collections/groupCollectionUtils.js` - all four exported functions.
- `src/math/basicMathUtils.js` - all four exported functions.
- `src/validation/emailValidationUtils.js` - `isEmail` only.
- `src/validation/numberValidationUtils.js` - `isFiniteNumber` only.

The other **43 of the 47 source files** are not directly tested. They were excluded because the assignment requires prioritising ten functions rather than attempting to test every library function. The three other functions in `emailValidationUtils.js` and the three other functions in `numberValidationUtils.js` are also outside the selected ten-function scope.

Coverage is therefore a measure of the selected files/functions, not evidence that the whole library has comprehensive coverage. The c8 report should be interpreted alongside this scope statement.

## Findings and fixes

The first run against the supplied, unmodified source produced **44 passing and 41 failing tests**. The failing tests exposed seven defects in the selected functions. The defects were documented as issue drafts in `docs/issue-reports.md` and corrected in this repository. After the fixes, the local test run completed with **85 passing and 0 failing tests**.

The fixes are limited to the selected functions:

- `add` now adds its operands.
- `divide` now divides the first operand by the second operand.
- `isEmail` now checks a practical email-address format and rejects invalid types and common malformed forms.
- `groupBy` now accumulates every item in an array for its group key and safely handles special object-property names.
- `partition` now sends predicate failures to the second returned array.
- `map` now applies the supplied callback.
- `filter` now applies the supplied predicate.

The issue descriptions are prepared locally. They must be submitted to the public GitHub Issues tracker and the actual issue links added before final submission; local Markdown drafts are not public issue reports.

## Results and production-readiness assessment

**Local verification:** 85 tests passed and 0 failed on Node.js `v22.16.0` in the available local environment. Node's built-in coverage output reported 100% line, branch and function coverage for `groupCollectionUtils.js` and `basicMathUtils.js`. The two validation files include non-selected exports, so their whole-file results were 89.86% lines / 40.00% functions for `emailValidationUtils.js` and 83.78% lines / 25.00% functions for `numberValidationUtils.js`. Those lower file-level figures reflect the functions intentionally left outside the ten-function scope. The GitHub Actions workflow is configured to run on Node.js 24. The local environment could not reach the npm registry, so c8 could not be installed and an LCOV report could not be generated locally.

**Remote verification still required:** the workflow must be pushed to a public GitHub repository, run successfully on GitHub Actions, and upload an LCOV report to Coveralls. The final Coveralls percentage and remote success status must be recorded only after those services have actually run. Screenshots of the real workflow, test log and Coveralls report must be saved in `docs/evidence/`.

**Final verdict:** the supplied library, as originally provided, is **not ready for production use in the selected order-processing application**. The selected functions include defects that could cause incorrect order calculations, incorrect order grouping/filtering, and rejection of valid customer email addresses. The corrected versions of the ten selected functions pass the focused local suite, but this does not establish that the remaining library functions are production-ready. Additional testing, code review and validation of the excluded functions would be required before the library could be approved for production.

## Repository and evidence links

- Public GitHub repository: `ADD_PUBLIC_GITHUB_REPOSITORY_URL`
- GitHub Actions overview: `ADD_GITHUB_ACTIONS_URL`
- GitHub Issues: `ADD_GITHUB_ISSUES_URL`
- Coveralls report: `ADD_COVERALLS_REPORT_URL`

These URLs are placeholders until the repository and services have been configured. Do not submit the README with placeholders remaining.

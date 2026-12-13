# EV Charging Session Quality and Billing Monitor

[![Coverage Status](https://coveralls.io/repos/github/Parthmangukiya1999/Deployment/badge.svg?branch=main)](https://coveralls.io/github/Parthmangukiya1999/Deployment?branch=main)

## 1. Project Overview

This repository contains focused unit tests for a supplied JavaScript Utility Library. The library is evaluated in the context of a conceptual application called **EV Charging Session Quality and Billing Monitor**.

The application processes electric vehicle charging session records. Its intended responsibilities include validating charging measurements, checking session dates, calculating energy consumption and charging costs, grouping sessions by charging station, and identifying invalid records.

The complete application has not been implemented. The purpose of this project is to prioritise the supplied utility library and test functions that are relevant to the selected application.

## 2. Application Requirements

The selected application has the following main requirements:

- Validate numerical charging measurements.
- Check whether charging session dates are in the correct chronological order.
- Calculate energy consumption from meter readings.
- Calculate charging costs using energy consumption and the applicable tariff.
- Aggregate energy consumption across multiple sessions.
- Group charging sessions by station ID.
- Separate valid and invalid session records.
- Transform session records for reporting.
- Filter records according to specified conditions.

## 3. MoSCoW Prioritisation

The 47 JavaScript source files were classified using the MoSCoW method.

| Priority | Number of files | Description |
|---|---:|---|
| Must Have | 5 | Essential charging-session processing, validation and billing functionality. |
| Should Have | 31 | Important supporting data-processing and reporting functionality. |
| Could Have | 10 | Optional functionality for future improvements. |
| Won't Have | 1 | Functionality outside the current application scope. |
| **Total** | **47** | |

The detailed file-by-file prioritisation and justification are available in `docs/prioritization.md`.

## 4. Selected Critical Functions

Ten critical functions were selected for focused unit testing:

| No. | Function | Purpose |
|---:|---|---|
| 1 | `isFiniteNumber()` | Validate numerical measurements. |
| 2 | `inRange()` | Check acceptable measurement ranges. |
| 3 | `isBefore()` | Check session date order. |
| 4 | `subtract()` | Calculate energy consumption. |
| 5 | `multiply()` | Calculate charging costs. |
| 6 | `sum()` | Aggregate energy consumption. |
| 7 | `groupBy()` | Group sessions by charging station. |
| 8 | `partition()` | Separate valid and invalid sessions. |
| 9 | `map()` | Transform session records. |
| 10 | `filter()` | Filter session records. |

The main testing effort focuses on these critical functions. Additional tests cover supporting array and collection utilities, as well as selected validation functions, to improve test coverage and check boundary conditions.

## 5. Testing Approach

The project uses:

- **Mocha** as the test runner.
- **Chai** for assertions.
- **C8** for code coverage reporting.
- **GitHub Actions** for automated testing.
- **Coveralls** for publishing coverage results.

The main unit-test suite contains **63 test cases**. It covers normal inputs, invalid values, boundary conditions, numerical calculations, validation functions and array/collection operations.

The test files are organised as follows:

- `test/validation/validation.test.js`
- `test/arrays/array-utils.test.js`

### Run the tests locally

Install dependencies:

```bash
npm ci
```

Run the main unit-test suite:

```bash
npm test
```

Generate a coverage report:

```bash
npm run coverage
```

### Regression tests

Additional regression tests are located in:

`test/regression/date-regression.test.js`

These tests investigate three defects identified in the supplied utility library:

- `isSameDay()` incorrectly compares weekdays instead of complete calendar dates.
- `differenceInDays()` uses incorrect arithmetic when converting milliseconds into days.
- `contains()` incorrectly returns false when the matching element is at index 0.

Run the regression tests separately:

```bash
npm run test:regression
```

The three regression tests currently fail because the original library functions return incorrect results. These failures are intentional evidence of the identified defects. The original source code has not been modified.

The regression tests are kept separate from the main passing unit-test suite so that the normal CI workflow remains successful while the defects are documented.

## 6. Test Results and Coverage

The latest local verification produced the following results:

| Measurement | Result |
|---|---:|
| Main unit tests passed | 63 |
| Main unit tests failed | 0 |
| Regression tests passed | 0 |
| Regression tests failed | 3 |
| Statement coverage (local C8) | 27.29% |
| Branch coverage (local C8) | 65.76% |
| Function coverage (local C8) | 47.12% |
| Line coverage (local C8) | 27.29% |
| Coveralls coverage (separate uploaded report) | 29.37% |

The Coveralls result is from the latest uploaded build:

[Coveralls build 49147437076](https://coveralls.io/builds/49147437076)

The overall local coverage report includes all 47 JavaScript source files. Many files are outside the selected testing scope and therefore have no direct test coverage. The overall percentage should be interpreted in the context of the application requirements and the MoSCoW prioritisation.

Coverage percentages indicate which parts of the source code were executed during testing. They do not prove that every function behaves correctly, as demonstrated by the separately identified `contains()` defect.

### Regression test results

The regression test run produced:

- 0 passing
- 3 failing

All three failures reproduce defects in the supplied library. Details and reproduction steps are documented in `docs/defect-investigation.md`.

## 7. Continuous Integration and Coveralls

GitHub Actions is configured to run the main unit-test suite and generate coverage whenever changes are pushed to the `main` branch.

The workflow:

1. Checks out the repository.
2. Sets up Node.js 24.
3. Installs dependencies using `npm ci`.
4. Runs the unit tests and generates coverage.
5. Uploads the LCOV coverage report to Coveralls.

The workflow configuration is located at:

`.github/workflows/test.yml`

Coveralls integration uses the GitHub Actions token. No personal access token is stored in the repository.

The latest verified GitHub Actions run completed successfully:

[View GitHub Actions](https://github.com/Parthmangukiya1999/Deployment/actions)

The successful workflow included dependency installation, unit-test execution, coverage generation and the Coveralls upload step.

## 8. Defect Investigation

Three defects were identified in the supplied utility library.

**Defect 1: `isSameDay()`**

This function compares weekday values rather than complete calendar dates. As a result, different dates falling on the same weekday may be incorrectly treated as the same day.

[Issue #1 - Incorrect isSameDay() result](https://github.com/Parthmangukiya1999/Deployment/issues/1)

**Defect 2: `differenceInDays()`**

This function uses incorrect arithmetic when converting a time difference from milliseconds into days, producing an incorrect result.

[Issue #2 - Incorrect differenceInDays() calculation](https://github.com/Parthmangukiya1999/Deployment/issues/2)

**Defect 3: `contains()`**

This function uses an index comparison that excludes index 0. Consequently, it returns false even when the requested value is the first element in the array.

The defect was reproduced using a separate regression test.
[Issue #3 - contains() returns false for index 0](https://github.com/Parthmangukiya1999/Deployment/issues/3)

Further details and reproduction steps are available in `docs/defect-investigation.md`.

## 9. Project Limitations

This project focuses on unit testing selected utility functions rather than implementing a complete EV charging application.

The tests do not establish that all 47 source files are defect-free. Overall coverage is limited because many functions were not selected for direct testing.

The application-specific validation ranges are not based on regulatory or manufacturer-specific limits. Currency rounding, payment processing and real charging-station integration are outside the current scope.

The three identified defects remain in the original supplied library and have not been corrected as part of this testing assignment.

## 10. Repository Links

- [Public GitHub Repository](https://github.com/Parthmangukiya1999/Deployment)
- [GitHub Actions](https://github.com/Parthmangukiya1999/Deployment/actions)
- [GitHub Issues](https://github.com/Parthmangukiya1999/Deployment/issues)
- [Coveralls Coverage Report](https://coveralls.io/github/Parthmangukiya1999/Deployment)

## 11. Evidence

Screenshots of the successful GitHub Actions workflow, local unit-test execution and Coveralls report should be included in the final assignment documentation.

The evidence should correspond to the latest submitted commit, including the successful workflow run and the latest Coveralls build.
# Defect Investigation

## Overview

During testing of the supplied JavaScript Utility Library, three defects were identified in the date and array utility functions.

The defects were reproduced using separate regression tests in `test/regression/date-regression.test.js`.

The original library source code was not modified. The regression tests are kept separate from the main unit-test suite so that the normal GitHub Actions workflow can continue to verify the passing tests.

## Defect 1: Incorrect isSameDay() result

**Function:** `isSameDay()`

**File:** `library/src/dates/compareDateUtils.js`

**Problem:**

The function compares the weekday values of two dates instead of comparing their complete calendar dates.

**Test scenario:**

- First date: 7 December 2026
- Second date: 14 December 2026
- Expected result: `false`
- Actual result: `true`

**Impact:**

Different calendar dates that fall on the same weekday may incorrectly be treated as the same day. This can affect date comparisons and charging-session validation.

**Regression test:**

`test/regression/date-regression.test.js`

**GitHub issue:**

https://github.com/Parthmangukiya1999/Deployment/issues/1

## Defect 2: Incorrect differenceInDays() calculation

**Function:** `differenceInDays()`

**File:** `library/src/dates/compareDateUtils.js`

**Problem:**

The function uses incorrect arithmetic when converting a difference in milliseconds into days.

**Test scenario:**

- First date: 2 December 2026
- Second date: 1 December 2026
- Expected result: `1` day
- Actual result: `7464960000`

**Impact:**

Applications using this function may calculate incorrect session durations and produce unreliable date-based results.

**Regression test:**

`test/regression/date-regression.test.js`

**GitHub issue:**

https://github.com/Parthmangukiya1999/Deployment/issues/2

## Defect 3: Incorrect contains() result for index 0

**Function:** `contains()`

**File:** `library/src/arrays/searchArrayUtils.js`

**Problem:**

The function uses an index comparison that excludes index `0`.

The current implementation is:

```javascript
return arr.indexOf(value) > 0;
```

Consequently, a matching value at the first position of an array is incorrectly reported as not present.

**Test scenario:**

```javascript
contains(["Station-A", "Station-B"], "Station-A");
```

- Expected result: `true`
- Actual result: `false`

**Impact:**

Valid values, such as charging station IDs or session identifiers, may incorrectly be treated as missing when they occur at the first position in an array. This can affect searching and filtering operations.

**Suggested correction:**

```javascript
return arr.indexOf(value) !== -1;
```

**Regression test:**

`test/regression/date-regression.test.js`

**GitHub issue:**

https://github.com/Parthmangukiya1999/Deployment/issues/3

## Regression Test Results

The regression test command was:

```bash
npm run test:regression
```

The latest result was:

- 0 passing
- 3 failing

Each failing test reproduces one of the three identified defects in the supplied library.

The failures are intentional. They demonstrate that the original functions do not produce the expected results for the tested scenarios.

The regression tests are kept separate from the normal test suite so that the main CI workflow can continue to verify the selected passing unit tests.

## Limitations

The identified defects have not been fixed in the supplied library. The regression tests demonstrate the incorrect behaviour and provide reproducible evidence for the reported issues.

The findings are limited to the tested scenarios and do not establish that the remaining utility library functions are defect-free.
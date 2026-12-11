# Defect Investigation

## Overview

During testing of the supplied date utility library, two defects were identified in `compareDateUtils.js`.

The defects were reproduced using separate regression tests.

The original library source code was not modified.



## Defect 1: Incorrect isSameDay() result


**Function:** `isSameDay()`
**File:** `library/src/dates/compareDateUtils.js`



**Problem:**

The function compares the weekday values of two dates instead of comparing their complete calendar dates.



**Test scenario:**

- First date: 7 December 2026
- Second date: 14 December 2026
- Expected result: false
- Actual result: true

**Impact:**

Different calendar dates that fall on the same weekday may incorrectly be treated as the same day.



**Regression test:**

`test/regression/date-regression.test.js`



**GitHub issue:**

https://github.com/Parthmangukiya1999/Deployment/issues/1



## Defect 2: Incorrect differenceInDays() calculation

**Function:** `differenceInDays()`


**File:** `library/src/dates/compareDateUtils.js`



**Problem:**

The function uses incorrect arithmetic when converting a

difference in milliseconds into days.



**Test scenario:**
- First date: 2 December 2026
- Second date: 1 December 2026
- Expected result: 1 day
- Actual result: 7464960000


**Impact:**

Applications using this function may calculate incorrect session durations and produce unreliable date-based results.



**Regression test:**

`test/regression/date-regression.test.js`



**GitHub issue:**

https://github.com/Parthmangukiya1999/Deployment/issues/2


## Regression Test Results

The regression test command was:

`npm run test:regression`


Result:
- 0 passing
- 2 failing

Both failures reproduce the expected defects in the supplied library.

The regression tests are kept separate from the normal test suite so that the main CI workflow can continue to verify the selected passing unit tests.


## Limitations

The identified defects have not been fixed in the supplied library. The regression tests demonstrate the incorrect behaviour and provide reproducible evidence for the reported issues.
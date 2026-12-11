
# MoSCoW Prioritisation

## 1. Application

**Application name:** EV Charging Session Quality and Billing Monitor

The application processes electric vehicle charging session records. It validates charging measurements, checks session dates, calculates energy consumption and charging costs, and identifies invalid records.

The MoSCoW method is used to prioritise the 47 JavaScript source files according to their importance to the selected application.

## 2. MoSCoW Method

- **Must Have:** Functions essential for the main application requirements.
- **Should Have:** Important supporting functions that improve the application.
- **Could Have:** Optional functions that may be useful in future development.
- **Won't Have:** Functions excluded from the current application scope.

The Won't Have category does not mean that the functions are defective or useless. They are simply not required for this application.

## 3. Must Have – 5 Files

These files support the essential charging-session processing, validation and billing operations.

| Source file | Justification |
|---|---|
| collections/groupCollectionUtils.js | Groups, separates, transforms and filters charging session records. |
| dates/compareDateUtils.js | Compares session start and end dates. |
| math/basicMathUtils.js | Calculates energy consumption and charging costs. |
| math/statisticsUtils.js | Calculates total energy consumption across multiple sessions. |
| validation/numberValidationUtils.js | Checks numerical measurements and acceptable ranges. |

## 4. Should Have – 31 Files

These files provide additional data processing, reporting and supporting functionality.

| Source file | Justification |
|---|---|
| arrays/basicArrayUtils.js | Basic operations on charging session arrays. |
| arrays/filterArrayUtils.js | Additional filtering of measurement data. |
| arrays/searchArrayUtils.js | Searches for charging session records. |
| arrays/sortArrayUtils.js | Sorts charging records and measurements. |
| arrays/transformArrayUtils.js | Transforms measurement arrays. |
| collections/arrayCollectionUtils.js | Provides additional collection operations. |
| collections/frequencyCollectionUtils.js | Analyses repeated charging statuses and errors. |
| collections/mapCollectionUtils.js | Supports lookup of charging station information. |
| conversion/numberConversionUtils.js | Converts numerical values. |
| conversion/stringConversionUtils.js | Converts imported string data. |
| conversion/timeConversionUtils.js | Converts charging session durations. |
| dates/addDateUtils.js | Calculates reporting dates and periods. |
| dates/basicDateUtils.js | Extracts date components. |
| dates/formatDateUtils.js | Formats dates for reports. |
| logic/booleanUtils.js | Combines validation results. |
| logic/comparisonUtils.js | Compares charging measurements. |
| logic/guardUtils.js | Checks required values. |
| logic/rangeUtils.js | Supports additional range operations. |
| math/numberUtils.js | Provides additional numerical operations. |
| math/roundingUtils.js | Rounds calculated billing values. |
| misc/formatUtils.js | Formats measurements and report values. |
| misc/idUtils.js | Handles charging session identifiers. |
| objects/basicObjectUtils.js | Manages charging session objects. |
| objects/compareObjectUtils.js | Compares charging session records. |
| objects/pathObjectUtils.js | Accesses nested session properties. |
| strings/caseUtils.js | Normalises station names and labels. |
| strings/formatUtils.js | Formats text in reports. |
| strings/searchUtils.js | Searches station and session identifiers. |
| strings/splitUtils.js | Processes imported text records. |
| strings/trimUtils.js | Removes unwanted spaces from imported data. |
| validation/stringValidationUtils.js | Validates station identifiers and text fields. |

## 5. Could Have – 10 Files

These files may support optional features and future improvements.

| Source file | Justification |
|---|---|
| collections/setCollectionUtils.js | Additional duplicate checking and set operations. |
| conversion/temperatureUtils.js | Could support future battery-temperature monitoring. |
| math/advancedMathUtils.js | Provides advanced mathematical calculations. |
| misc/colorUtils.js | Could support dashboard visualisation. |
| misc/fileUtils.js | Optional file handling for imports and exports. |
| misc/urlUtils.js | Handles external service URLs. |
| objects/mergeObjectUtils.js | Combines information from different data sources. |
| objects/transformObjectUtils.js | Provides additional object transformations. |
| validation/emailValidationUtils.js | Could support email notifications. |
| validation/passwordValidationUtils.js | Could support administrator accounts. |

## 6. Won't Have – 1 File

| Source file | Justification |
|---|---|
| logic/truthTableUtils.js | Truth-table generation is not needed for the current charging-session monitoring and billing requirements. |

## 7. Selection of the Ten Critical Functions

The assignment requires extensive unit testing of ten selected functions rather than testing the entire library.

The following functions were selected from the Must Have source files.

| No. | Function | Source file | Application requirement |
|---|---|---|---|
| 1 | isFiniteNumber() | validation/numberValidationUtils.js | Numerical validation |
| 2 | inRange() | validation/numberValidationUtils.js | Range validation |
| 3 | isBefore() | dates/compareDateUtils.js | Session date validation |
| 4 | subtract() | math/basicMathUtils.js | Energy consumption calculation |
| 5 | multiply() | math/basicMathUtils.js | Charging cost calculation |
| 6 | sum() | math/statisticsUtils.js | Energy aggregation |
| 7 | groupBy() | collections/groupCollectionUtils.js | Charging station grouping |
| 8 | partition() | collections/groupCollectionUtils.js | Valid and invalid session separation |
| 9 | map() | collections/groupCollectionUtils.js | Session record transformation |
| 10 | filter() | collections/groupCollectionUtils.js | Session record filtering |

## 8. Justification for Function Selection

The selected functions cover the main requirements of the EV Charging Session Quality and Billing Monitor.

The validation functions check whether charging measurements are acceptable. The date function checks the chronological order of charging sessions.

The mathematical functions calculate delivered energy, charging costs and total energy consumption.

The collection functions organise charging session records, separate valid and invalid data, transform records and filter information for reporting.

The remaining functions and source files are excluded from direct testing because the assignment requires a focused test scope of ten critical functions.

All 47 source files have been assigned a MoSCoW priority, while only the selected ten functions will receive extensive unit testing.

# Application Requirements

## 1. Application Name

EV Charging Session Quality and Billing Monitor

## 2. Application Description

The EV Charging Session Quality and Billing Monitor is a
conceptual application designed to process electric vehicle
charging session records.

The application monitors charging measurements, validates
session information, calculates energy consumption and
charging costs, and identifies potentially invalid records.

It can help charging station operators review charging
session data, identify incorrect measurements and prepare
billing and operational reports.

The application is a testing scenario only. The complete
application will not be implemented. Instead, selected
functions from the supplied JavaScript Utility Library
will be tested to determine whether they support the
application's requirements.

## 3. Application Objectives

The main objectives are:

- Validate numerical charging measurements.
- Check charging session start and end dates.
- Calculate energy consumed during each charging session.
- Calculate the cost of each charging session.
- Aggregate energy consumption across multiple sessions.
- Group charging sessions by charging station.
- Separate valid and invalid session records.
- Transform and filter charging session data for reporting.

## 4. Example Charging Session Data

A charging session contains information such as:

- Session ID
- Charging station ID
- Session start time
- Session end time
- Starting energy meter reading (kWh)
- Ending energy meter reading (kWh)
- Electricity tariff (currency per kWh)

## 5. Functional Requirements

FR-01: Numerical Validation

The application must verify that charging measurements
and electricity tariffs contain finite numerical values.

FR-02: Range Validation

The application must check whether numerical readings
fall within configured acceptable ranges.

FR-03: Date Validation

The application must verify that a charging session
starts before it ends.

FR-04: Energy Consumption Calculation

The application must calculate delivered energy by
subtracting the starting meter reading from the
ending meter reading.

FR-05: Charging Cost Calculation

The application must calculate charging costs by
multiplying the delivered energy by the electricity tariff.

FR-06: Energy Aggregation

The application must calculate the total energy
consumption across multiple charging sessions.

FR-07: Session Grouping

The application must group charging sessions according
to their charging station ID.

FR-08: Session Quality Classification

The application must separate valid and invalid
charging session records according to defined validation
rules.

FR-09: Session Data Transformation

The application must transform charging session
records into structured information suitable for reports.

FR-10: Session Filtering

The application must filter charging session records
according to selected conditions.

## 6. Non-functional Requirements

- The utility functions should produce predictable results.
- Invalid numerical values should not be accepted as valid
  charging measurements.
- Calculations should preserve numerical accuracy.
- Collection operations should process session records
  consistently.
- The tests should cover normal inputs, boundary values
  and invalid inputs.

## 7. Scope and Limitations

This assignment focuses on unit testing ten selected
functions from the supplied JavaScript Utility Library.

The complete EV charging monitoring application will
not be developed.

The remaining library functions will be prioritised
using the MoSCoW method but will not all be tested.

The application uses configurable validation ranges.
It does not define regulatory or manufacturer-specific
charging limits.

Currency rounding and actual payment processing are
outside the selected ten-function test scope.
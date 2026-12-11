
const { expect } = require("chai");

let emailUtils;
let numberUtils;
let stringUtils;
let dateUtils;
let mathUtils;

describe("EV Charging Session - Validation Utilities", function () {
  before(async function () {
    emailUtils = await import(
      "../../library/src/validation/emailValidationUtils.js"
    );
    numberUtils = await import(
      "../../library/src/validation/numberValidationUtils.js"
    );
    stringUtils = await import(
      "../../library/src/validation/stringValidationUtils.js"
    );
    dateUtils = await import(
      "../../library/src/dates/compareDateUtils.js"
   );
    mathUtils = await import(
      "../../library/src/math/basicMathUtils.js"
);
  });

  describe("Number validation", function () {
    it("should accept a finite number", function () {
      expect(numberUtils.isFiniteNumber(25.5)).to.equal(true);
    });

    it("should reject Infinity as a measurement", function () {
      expect(numberUtils.isFiniteNumber(Infinity)).to.equal(false);
    });

    it("should accept an integer", function () {
      expect(numberUtils.isInteger(100)).to.equal(true);
    });

    it("should reject a decimal as an integer", function () {
      expect(numberUtils.isInteger(12.5)).to.equal(false);
    });

    it("should accept a value at the inclusive range boundaries", function () {
      expect(numberUtils.inRange(0, 0, 100)).to.equal(true);
      expect(numberUtils.inRange(100, 0, 100)).to.equal(true);
    });

    it("should reject a value outside the configured range", function () {
      expect(numberUtils.inRange(101, 0, 100)).to.equal(false);
    });
  });

  describe("String validation", function () {
    it("should identify an empty or whitespace-only string", function () {
      expect(stringUtils.isEmptyString("")).to.equal(true);
      expect(stringUtils.isEmptyString("   ")).to.equal(true);
    });

    it("should accept alphabetic characters only", function () {
      expect(stringUtils.isAlphabetic("ChargingStation")).to.equal(true);
      expect(stringUtils.isAlphabetic("Station123")).to.equal(false);
    });

    it("should accept numeric characters only", function () {
      expect(stringUtils.isNumeric("12345")).to.equal(true);
      expect(stringUtils.isNumeric("12A45")).to.equal(false);
    });

    it("should accept alphanumeric identifiers", function () {
      expect(stringUtils.isAlphanumeric("Station123")).to.equal(true);
      expect(stringUtils.isAlphanumeric("Station-123")).to.equal(false);
    });
  });

  describe("Email validation", function () {
    it("should accept a valid email address", function () {
      expect(emailUtils.isEmail("user@example.com")).to.equal(true);
    });

    it("should reject an email address without a domain extension", function () {
      expect(emailUtils.isEmail("user@example")).to.equal(false);
    });
  });
});
describe("Date comparison", function () {
  it("should identify when a session starts before it ends", function () {
    const start = new Date("2026-12-10T10:00:00");
    const end = new Date("2026-12-10T11:00:00");

    expect(dateUtils.isBefore(start, end)).to.equal(true);
  });

  it("should return false when the first date is later", function () {
    const start = new Date("2026-12-10T11:00:00");
    const end = new Date("2026-12-10T10:00:00");

    expect(dateUtils.isBefore(start, end)).to.equal(false);
  });
});

describe("Energy calculation", function () {
  it("should calculate energy consumed from meter readings", function () {
    const startMeter = 1250;
    const endMeter = 1285;

    const energyConsumed = mathUtils.subtract(endMeter, startMeter);

    expect(energyConsumed).to.equal(35);
  });

  it("should return zero when meter readings are equal", function () {
    expect(mathUtils.subtract(1250, 1250)).to.equal(0);
  });
});

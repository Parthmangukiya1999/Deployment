
const { expect } = require("chai");

let emailUtils;
let numberUtils;
let stringUtils;
let dateUtils;
let mathUtils;
let statisticsUtils;
let collectionUtils;

describe("EV Charging Session - Utility Tests", function () {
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

    statisticsUtils = await import(
      "../../library/src/math/statisticsUtils.js"
    );

    collectionUtils = await import(
      "../../library/src/collections/groupCollectionUtils.js"
    );
  });

  // 1. Number validation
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

    it("should accept values at inclusive range boundaries", function () {
      expect(numberUtils.inRange(0, 0, 100)).to.equal(true);
      expect(numberUtils.inRange(100, 0, 100)).to.equal(true);
    });

    it("should reject a value outside the configured range", function () {
      expect(numberUtils.inRange(101, 0, 100)).to.equal(false);
    });

    // Additional edge-case tests

    it("should reject NaN as a finite number", function () {
      expect(numberUtils.isFiniteNumber(NaN)).to.equal(false);
    });

    it("should reject negative Infinity", function () {
      expect(numberUtils.isFiniteNumber(-Infinity)).to.equal(false);
    });

    it("should reject numeric strings as finite numbers", function () {
      expect(numberUtils.isFiniteNumber("25")).to.equal(false);
    });

    it("should reject a value below the configured minimum", function () {
      expect(numberUtils.inRange(-1, 0, 100)).to.equal(false);
    });
  });

  // 2. String validation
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

  // 3. Email validation
  describe("Email validation", function () {
    it("should accept a valid email address", function () {
      expect(emailUtils.isEmail("user@example.com")).to.equal(true);
    });

    it("should reject an email address without a domain extension", function () {
      expect(emailUtils.isEmail("user@example")).to.equal(false);
    });
  });

  // 4. Date comparison
  describe("Date comparison", function () {
    it("should identify when a session starts before it ends", function () {
      const start = new Date("2026-12-10T10:00:00Z");
      const end = new Date("2026-12-10T11:00:00Z");

      expect(dateUtils.isBefore(start, end)).to.equal(true);
    });

    it("should return false when the first date is later", function () {
      const start = new Date("2026-12-10T11:00:00Z");
      const end = new Date("2026-12-10T10:00:00Z");

      expect(dateUtils.isBefore(start, end)).to.equal(false);
    });

    // Additional boundary test

    it("should return false when both dates are equal", function () {
      const start = new Date("2026-12-10T10:00:00Z");
      const end = new Date("2026-12-10T10:00:00Z");

      expect(dateUtils.isBefore(start, end)).to.equal(false);
    });
  });

  // 5. Energy and billing calculations
  describe("Energy and billing calculations", function () {
    it("should calculate energy consumed from meter readings", function () {
      const startMeter = 1250;
      const endMeter = 1285;

      expect(mathUtils.subtract(endMeter, startMeter)).to.equal(35);
    });

    it("should return zero when meter readings are equal", function () {
      expect(mathUtils.subtract(1250, 1250)).to.equal(0);
    });

    it("should calculate charging cost using energy and tariff", function () {
      expect(mathUtils.multiply(35, 0.25)).to.equal(8.75);
    });

    it("should return zero cost when energy consumption is zero", function () {
      expect(mathUtils.multiply(0, 0.25)).to.equal(0);
    });
  });

  // 6. Energy aggregation
  describe("Energy aggregation", function () {
    it("should calculate the total energy across sessions", function () {
      expect(statisticsUtils.sum([35, 20, 45])).to.equal(100);
    });

    it("should calculate a total containing negative adjustments", function () {
      expect(statisticsUtils.sum([50, -10, 5])).to.equal(45);
    });

    // Additional edge-case tests

    it("should calculate a total containing decimal energy values", function () {
      expect(statisticsUtils.sum([10.5, 20.25, 4.25])).to.equal(35);
    });

    it("should calculate the total of a single session", function () {
      expect(statisticsUtils.sum([35])).to.equal(35);
    });
  });

  // 7. Charging station grouping
  describe("Charging station grouping", function () {
    const sessions = [
      { stationId: "ST01", energy: 35 },
      { stationId: "ST02", energy: 20 },
      { stationId: "ST01", energy: 45 }
    ];

    it("should group charging sessions by station ID", function () {
      const result = collectionUtils.groupBy(sessions, "stationId");

      expect(result.ST01).to.have.lengthOf(2);
      expect(result.ST02).to.have.lengthOf(1);
      expect(result.ST01[0].energy).to.equal(35);
    });

    it("should return an empty object for an empty session list", function () {
      expect(collectionUtils.groupBy([], "stationId")).to.deep.equal({});
    });

    // Additional grouping test

    it("should group sessions across multiple charging stations", function () {
      const multipleSessions = [
        { stationId: "ST01", energy: 20 },
        { stationId: "ST02", energy: 30 },
        { stationId: "ST03", energy: 40 },
        { stationId: "ST01", energy: 10 }
      ];

      const result = collectionUtils.groupBy(
        multipleSessions,
        "stationId"
      );

      expect(Object.keys(result)).to.have.lengthOf(3);
      expect(result.ST01).to.have.lengthOf(2);
      expect(result.ST02).to.have.lengthOf(1);
      expect(result.ST03).to.have.lengthOf(1);
    });
  });

  // 8. Valid and invalid session separation
  describe("Valid and invalid session separation", function () {
    const sessions = [
      { id: 1, energy: 35 },
      { id: 2, energy: -5 },
      { id: 3, energy: 20 }
    ];

    it("should separate sessions using a validation condition", function () {
      const [valid, invalid] = collectionUtils.partition(
        sessions,
        session => session.energy >= 0
      );

      expect(valid.map(session => session.id)).to.deep.equal([1, 3]);
      expect(invalid.map(session => session.id)).to.deep.equal([2]);
    });

    it("should return two empty groups for an empty session list", function () {
      expect(
        collectionUtils.partition([], session => session.energy >= 0)
      ).to.deep.equal([[], []]);
    });
  });

  // 9. Session record transformation
  describe("Session record transformation", function () {
    it("should transform session records into report values", function () {
      const sessions = [
        { id: 1, energy: 35 },
        { id: 2, energy: 20 }
      ];

      const result = collectionUtils.map(
        sessions,
        session => ({
          sessionId: session.id,
          energyKWh: session.energy
        })
      );

      expect(result).to.deep.equal([
        { sessionId: 1, energyKWh: 35 },
        { sessionId: 2, energyKWh: 20 }
      ]);
    });

    it("should return an empty array when transforming an empty list", function () {
      expect(collectionUtils.map([], session => session)).to.deep.equal([]);
    });
  });

  // 10. Session record filtering
  describe("Session record filtering", function () {
    const sessions = [
      { id: 1, energy: 35 },
      { id: 2, energy: -5 },
      { id: 3, energy: 20 }
    ];

    it("should filter sessions with positive energy consumption", function () {
      const result = collectionUtils.filter(
        sessions,
        session => session.energy > 0
      );

      expect(result.map(session => session.id)).to.deep.equal([1, 3]);
    });

    it("should return an empty array when no sessions match", function () {
      const result = collectionUtils.filter(
        sessions,
        session => session.energy > 100
      );

      expect(result).to.deep.equal([]);
    });
  });
});

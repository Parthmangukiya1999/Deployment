
const { expect } = require("chai");

let dateUtils;

describe("Date Utility Regression Tests", function () {
  before(async function () {
    dateUtils = await import(
      "../../library/src/dates/compareDateUtils.js"
    );
  });

  describe("isSameDay()", function () {
    it("should return false for different calendar dates on the same weekday", function () {
      const firstDate = new Date("2026-12-07T00:00:00Z");
      const secondDate = new Date("2026-12-14T00:00:00Z");

      expect(dateUtils.isSameDay(firstDate, secondDate)).to.equal(false);
    });
  });

  describe("differenceInDays()", function () {
    it("should return 1 for dates exactly one day apart", function () {
      const firstDate = new Date("2026-12-02T00:00:00Z");
      const secondDate = new Date("2026-12-01T00:00:00Z");

      expect(
        dateUtils.differenceInDays(firstDate, secondDate)
      ).to.equal(1);
    });
  });
  describe("contains() Array Search Regression Test", function () {
  it("should return true when the matching value is at index 0", async function () {
    const searchArray = await import(
      "../../library/src/arrays/searchArrayUtils.js"
    );

    expect(
      searchArray.contains(["Station-A", "Station-B"], "Station-A")
    ).to.equal(true);
  });
});
});


const { expect } = require("chai");

let basicArray;
let filterArray;
let searchArray;
let transformArray;
let arrayCollection;
let mapCollection;

describe("Array and Collection Utility Tests", function () {
  before(async function () {
    [
      basicArray,
      filterArray,
      searchArray,
      transformArray,
      arrayCollection,
      mapCollection
    ] = await Promise.all([
      import("../../library/src/arrays/basicArrayUtils.js"),
      import("../../library/src/arrays/filterArrayUtils.js"),
      import("../../library/src/arrays/searchArrayUtils.js"),
      import("../../library/src/arrays/transformArrayUtils.js"),
      import("../../library/src/collections/arrayCollectionUtils.js"),
      import("../../library/src/collections/mapCollectionUtils.js")
    ]);
  });

  describe("basicArrayUtils.js", function () {
    it("should return the first array element", function () {
      expect(basicArray.first([10, 20, 30])).to.equal(10);
    });

    it("should return the last array element", function () {
      expect(basicArray.last([10, 20, 30])).to.equal(30);
    });

    it("should identify an empty array", function () {
      expect(basicArray.isEmpty([])).to.equal(true);
    });

    it("should identify a non-empty array", function () {
      expect(basicArray.isEmpty([1])).to.equal(false);
    });

    it("should create a copy of an array", function () {
      const original = [1, 2, 3];
      const copied = basicArray.clone(original);

      expect(copied).to.deep.equal(original);
      expect(copied).to.not.equal(original);
    });
  });

  describe("filterArrayUtils.js", function () {
    it("should remove falsy values", function () {
      expect(filterArray.removeFalsy([0, 1, false, 2, "", 3]))
        .to.deep.equal([1, 2, 3]);
    });

    it("should return only even numbers", function () {
      expect(filterArray.onlyEven([1, 2, 3, 4, 5, 6]))
        .to.deep.equal([2, 4, 6]);
    });

    it("should return only odd numbers", function () {
      expect(filterArray.onlyOdd([1, 2, 3, 4, 5, 6]))
        .to.deep.equal([1, 3, 5]);
    });

    it("should remove duplicate values", function () {
      expect(filterArray.removeDuplicates([1, 2, 2, 3, 3]))
        .to.deep.equal([1, 2, 3]);
    });
  });

  describe("searchArrayUtils.js", function () {
    it("should find a value that exists after the first position", function () {
      expect(searchArray.contains(["A", "B", "C"], "B"))
        .to.equal(true);
    });

    it("should return false when a value does not exist", function () {
      expect(searchArray.contains(["A", "B"], "X"))
        .to.equal(false);
    });

    it("should return the index of an existing value", function () {
      expect(searchArray.indexOf(["A", "B", "C"], "B"))
        .to.equal(1);
    });

    it("should return -1 when a value is not found", function () {
      expect(searchArray.indexOf(["A", "B"], "X"))
        .to.equal(-1);
    });

    it("should count matching values", function () {
      expect(searchArray.count(["A", "B", "A", "C", "A"], "A"))
        .to.equal(3);
    });

    it("should return unique values", function () {
      expect(searchArray.unique([1, 1, 2, 3, 3]))
        .to.deep.equal([1, 2, 3]);
    });
  });

  describe("transformArrayUtils.js", function () {
    it("should double numbers", function () {
      expect(transformArray.doubleNumbers([1, 2, 3]))
        .to.deep.equal([2, 4, 6]);
    });

    it("should square numbers", function () {
      expect(transformArray.squareNumbers([2, 3, 4]))
        .to.deep.equal([4, 9, 16]);
    });

    it("should convert values to strings", function () {
      expect(transformArray.toStrings([1, 2, 3]))
        .to.deep.equal(["1", "2", "3"]);
    });

    it("should flatten an array by one level", function () {
      expect(transformArray.flattenOneLevel([[1, 2], [3, 4]]))
        .to.deep.equal([1, 2, 3, 4]);
    });
  });

  describe("arrayCollectionUtils.js", function () {
    it("should return unique collection values", function () {
      expect(arrayCollection.unique([1, 1, 2, 3]))
        .to.deep.equal([1, 2, 3]);
    });

    it("should flatten nested arrays", function () {
      expect(arrayCollection.flatten([[1, 2], [3, 4]]))
        .to.deep.equal([1, 2, 3, 4]);
    });

    it("should divide an array into chunks", function () {
      expect(arrayCollection.chunk([1, 2, 3, 4, 5], 2))
        .to.deep.equal([[1, 2], [3, 4], [5]]);
    });

    it("should return the intersection of two arrays", function () {
      expect(arrayCollection.intersection([1, 2, 3], [2, 3, 4]))
        .to.deep.equal([2, 3]);
    });
  });

  describe("mapCollectionUtils.js", function () {
    it("should convert an object into a Map", function () {
      const result = mapCollection.toMap({ station: "A", energy: 25 });

      expect(result).to.be.instanceOf(Map);
      expect(result.get("station")).to.equal("A");
      expect(result.get("energy")).to.equal(25);
    });

    it("should convert a Map into an object", function () {
      const input = new Map([
        ["station", "A"],
        ["energy", 25]
      ]);

      expect(mapCollection.fromMap(input))
        .to.deep.equal({ station: "A", energy: 25 });
    });

    it("should retrieve a value from a Map", function () {
      const input = new Map([["energy", 25]]);

      expect(mapCollection.get(input, "energy")).to.equal(25);
    });

    it("should set a value in a Map and return the Map", function () {
      const input = new Map();

      const result = mapCollection.set(input, "energy", 25);

      expect(result).to.equal(input);
      expect(input.get("energy")).to.equal(25);
    });
  });
});

/**
 * Groups array of objects by key.
 * @param {Object[]} arr
 * @param {string} key
 * @returns {Object}
 */
export function groupBy(arr, key) {
  const result = {};

  for (const item of arr) {
    const groupKey = item[key];

    if (!Object.hasOwn(result, groupKey)) {
      Object.defineProperty(result, groupKey, {
        value: [],
        enumerable: true,
        configurable: true,
        writable: true,
      });
    }

    result[groupKey].push(item);
  }

  return result;
}

/**
 * Partitions array into two groups based on predicate.
 * @param {Array} arr
 * @param {Function} fn
 * @returns {Array[]}
 */
export function partition(arr, fn) {
  const pass = [];
  const fail = [];

  for (let index = 0; index < arr.length; index++) {
    const item = arr[index];
    if (fn(item, index, arr)) pass.push(item);
    else fail.push(item);
  }

  return [pass, fail];
}

/**
 * Maps values in array.
 * @param {Array} arr
 * @param {Function} fn
 * @returns {Array}
 */
export function map(arr, fn) {
  return arr.map(fn);
}

/**
 * Filters array.
 * @param {Array} arr
 * @param {Function} fn
 * @returns {Array}
 */
export function filter(arr, fn) {
  return arr.filter(fn);
}


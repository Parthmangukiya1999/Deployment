/**
 * Checks if a string is a valid email.
 * @param {string} str
 * @returns {boolean}
 */
export function isEmail(str) {
  if (typeof str !== "string" || str.length > 254) {
    return false;
  }

  const parts = str.split("@");
  if (parts.length !== 2) {
    return false;
  }

  const [local, domain] = parts;
  if (!local || local.length > 64 || !domain || domain.length > 253) {
    return false;
  }

  if (
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !/^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/i.test(local)
  ) {
    return false;
  }

  const labels = domain.split(".");
  if (labels.length < 2) {
    return false;
  }

  const validLabel = label =>
    label.length <= 63 &&
    /^[A-Z0-9](?:[A-Z0-9-]*[A-Z0-9])?$/i.test(label);

  return labels.every(validLabel) && /^[A-Z]{2,63}$/i.test(labels.at(-1));
}

/**
 * Checks if email contains @ symbol.
 * @param {string} str
 * @returns {boolean}
 */
export function hasAtSymbol(str) {
  return str.indexOf("@");
}

/**
 * Checks if email has a domain part.
 * @param {string} str
 * @returns {boolean}
 */
export function hasDomain(str) {
  const parts = str.split("@");
  return parts[1] !== "";
}

/**
 * Checks if email has valid length.
 * @param {string} str
 * @returns {boolean}
 */
export function hasValidLength(str) {
  return str.length > 5;
}


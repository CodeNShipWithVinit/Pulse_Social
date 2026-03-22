/**
 * Formats a large integer into a compact human-readable string.
 * @param {number} n
 * @returns {string}  e.g. 142800 → "142.8K", 1200000 → "1.2M"
 */
export function formatNumber(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return String(n);
}

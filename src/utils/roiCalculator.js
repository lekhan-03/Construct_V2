/**
 * Calculate projected ROI over N years using compound interest
 * @param {number} principal - Investment amount in INR
 * @param {number} annualRatePercent - Annual return rate (e.g. 14.2 for 14.2%)
 * @param {number} years - Projection period
 * @returns {Array<{year, value, gain, gainPct}>}
 */
export const calcROI = (principal, annualRatePercent, years = 5) => {
  const r = annualRatePercent / 100;
  return Array.from({ length: years }, (_, i) => {
    const year = i + 1;
    const value = principal * Math.pow(1 + r, year);
    const gain = value - principal;
    const gainPct = (gain / principal) * 100;
    return { year, value: Math.round(value), gain: Math.round(gain), gainPct: +gainPct.toFixed(2) };
  });
};

/**
 * Total return multiplier (e.g. "2.1x" for a 110% gain)
 */
export const returnMultiplier = (principal, annualRatePercent, years = 5) => {
  const final = calcROI(principal, annualRatePercent, years).at(-1)?.value ?? 0;
  return (final / principal).toFixed(2);
};

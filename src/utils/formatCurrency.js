/**
 * Format a number as Indian Rupees (₹)
 * e.g. formatINR(10000000) → "₹1,00,00,000"
 */
export const formatINR = (value, compact = false) => {
  if (value === null || value === undefined) return '—';
  if (compact) {
    if (value >= 1_00_00_000) return `₹${(value / 1_00_00_000).toFixed(1)} Cr`;
    if (value >= 1_00_000) return `₹${(value / 1_00_000).toFixed(1)} L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatINRCompact = (value) => formatINR(value, true);

export function formatMoney(amount: number, decimalPlaces: number = 2): string {
  if (typeof amount !== 'number' || isNaN(amount)) return '';

  const clampedDecimalPlaces = Math.min(decimalPlaces, 8);
  const fixed = amount.toFixed(clampedDecimalPlaces);
  const [integer, fraction = ''] = fixed.split('.');

  const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  // If decimalPlaces <= 2, return fixed with all zeros
  if (clampedDecimalPlaces <= 2) {
    return `${formattedInteger}.${fraction}`;
  }

  // If decimalPlaces >= 3, trim insignificant trailing zeroes
  const trimmedFraction = fraction.replace(/(?:0+)$/, '');

  return trimmedFraction ? `${formattedInteger}.${trimmedFraction}` : formattedInteger;
}

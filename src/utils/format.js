// Formats a number as USD currency, optionally with a trailing unit like "/mo"
export const formatPrice = (price, unit = '') => {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(price);
  return `${formatted}${unit}`;
};

export const formatNumber = (num) => new Intl.NumberFormat('en-US').format(num);

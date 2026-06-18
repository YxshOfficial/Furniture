export const formatPrice = (price) =>
  `$${Number(price).toLocaleString('en-US')}`;

export const getDiscountPercent = (price, originalPrice) => {
  if (!originalPrice) return null;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export const cn = (...classes) => classes.filter(Boolean).join(' ');

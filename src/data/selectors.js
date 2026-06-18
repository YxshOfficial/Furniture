import { PRODUCTS } from './index.js';

export const getProductById = (id) => PRODUCTS.find((p) => p.id === Number(id));
export const getProductBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);
export const getProductsByCategory = (category) =>
  PRODUCTS.filter((p) => p.category === category);
export const getBestSellers = () => PRODUCTS.filter((p) => p.isBestSeller);
export const getNewArrivals = () => PRODUCTS.filter((p) => p.isNew);
export const getFeatured = () => PRODUCTS.filter((p) => p.discount).slice(0, 8);

export const getRelated = (product, limit = 4) =>
  PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, limit);

export const searchProducts = (query) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.tags.some((t) => t.includes(q))
  );
};

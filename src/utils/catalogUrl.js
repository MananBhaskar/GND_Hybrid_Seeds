export const toUrlSlug = (value = '') => String(value)
  .trim()
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

export const productUrl = (product) => `/products/${toUrlSlug(product.name)}`;

export const varietyUrl = (product, variety) =>
  `${productUrl(product)}/${toUrlSlug(variety.name)}`;

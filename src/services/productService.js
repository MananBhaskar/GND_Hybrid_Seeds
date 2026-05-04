import { productsData as legacyProductsData, staticProductsData } from '../data/products';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
let productsRequest = null;

const getAdminHeaders = () => ({
  'Content-Type': 'application/json',
  'x-admin-token': localStorage.getItem('adminToken') || '',
});

const resolveImageUrl = (image) => {
  if (!image || image.startsWith('data:') || image.startsWith('http') || image.startsWith('/')) {
    return image;
  }

  return image;
};

const normalizeProduct = (product) => ({
  ...product,
  id: product.id || product._id,
  image: product.image || '/seed_bag.png',
  varietiesList: product.varietiesList || [],
});

export const mergeProducts = (customProducts = []) => {
  const staticIds = new Set(staticProductsData.map((product) => String(product.id)));
  const legacyCustomProducts = legacyProductsData.filter((product) => !staticIds.has(String(product.id)));
  const productsById = new Map(
    staticProductsData.map((product) => [
      String(product.id),
      {
        ...product,
        varietiesList: [...(product.varietiesList || [])],
      },
    ])
  );

  const normalizedProducts = [...legacyCustomProducts, ...customProducts].map(normalizeProduct);
  const standaloneProducts = normalizedProducts.filter((product) => !product.baseProductId);
  const extensionProducts = normalizedProducts.filter((product) => product.baseProductId);

  standaloneProducts.forEach((product) => {
    productsById.set(String(product.id), {
      ...product,
      varieties: product.varietiesList?.length === 1
        ? '1 Variety'
        : `${product.varietiesList?.length || 0} Varieties`,
    });
  });

  extensionProducts.forEach((product) => {
    const baseProduct = productsById.get(String(product.baseProductId));
    if (!baseProduct) {
      return;
    }

    baseProduct.varietiesList = [
      ...(baseProduct.varietiesList || []),
      ...(product.varietiesList || []),
    ];
    baseProduct.varieties = baseProduct.varietiesList.length === 1
        ? '1 Variety'
        : `${baseProduct.varietiesList.length} Varieties`;
  });

  return [...productsById.values()];
};

export const fetchProducts = async () => {
  if (productsRequest) {
    return productsRequest;
  }

  productsRequest = fetch(`${apiUrl}/products`, {
    credentials: 'include',
  })
    .then(async (response) => {
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not load products.');
      }

      return mergeProducts(result.products || []);
    })
    .catch((error) => {
      productsRequest = null;
      throw error;
    });

  return productsRequest;
};

export const refreshProducts = () => {
  productsRequest = null;
  return fetchProducts();
};

export const uploadImage = async (image) => {
  if (!image?.startsWith('data:')) {
    return resolveImageUrl(image);
  }

  const response = await fetch(`${apiUrl}/uploads/image`, {
    method: 'POST',
    credentials: 'include',
    headers: getAdminHeaders(),
    body: JSON.stringify({ image }),
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not upload image.');
  }

  return result.url;
};

export const createProduct = async (product) => {
  const response = await fetch(`${apiUrl}/products`, {
    method: 'POST',
    credentials: 'include',
    headers: getAdminHeaders(),
    body: JSON.stringify(product),
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not save product.');
  }

  productsRequest = null;
  return result.product;
};

export const addVarietyToProduct = async (productId, payload) => {
  const response = await fetch(`${apiUrl}/products/${productId}/varieties`, {
    method: 'POST',
    credentials: 'include',
    headers: getAdminHeaders(),
    body: JSON.stringify(payload),
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not add variety.');
  }

  productsRequest = null;
  return result.product;
};

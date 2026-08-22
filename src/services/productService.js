import { productsData as legacyProductsData, staticProductsData } from '../data/products';
import { apiUrl } from '../config/api';

let productsRequest = null;

const getAdminHeaders = () => ({
  'Content-Type': 'application/json',
  'x-admin-token': localStorage.getItem('adminToken') || '',
});

const parseJsonResponse = async (response, fallbackMessage) => {
  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    return response.json();
  }

  const message = (await response.text()).trim();
  return {
    success: false,
    message: message || `${fallbackMessage} Server returned ${response.status}.`,
  };
};

const resolveImageUrl = (image) => {
  if (!image || image.startsWith('data:') || image.startsWith('http') || image.startsWith('/')) {
    return image;
  }

  return image;
};

const normalizeProduct = (product) => ({
  ...product,
  id: product.id || product._id,
  image: Object.prototype.hasOwnProperty.call(product, 'image') ? product.image : '',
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
    if (product.isDeleted) {
      return;
    }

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

    if (product.isDeleted) {
      productsById.delete(String(product.baseProductId));
      return;
    }

    // Product extensions store edits to built-in crops, which otherwise only
    // exist in the frontend catalog.
    // Delete operations on built-in products create an extension record only
    // to store deleted variety IDs. Its legacy placeholders must not replace
    // the built-in product metadata.
    if (product.name && product.name !== 'Existing Product') {
      baseProduct.name = product.name;
    }
    if (product.category && product.category !== 'Existing Product') {
      baseProduct.category = product.category;
    }
    if (product.image && product.image !== '/seed_bag.png') {
      baseProduct.image = product.image;
    }

    const deletedVarietyIds = new Set((product.deletedVarietyIds || []).map(String));
    baseProduct.varietiesList = (baseProduct.varietiesList || []).filter(
      (variety) => !deletedVarietyIds.has(String(variety.varietyId))
    );

    // An extension can override a built-in variety. Keep one entry per ID so
    // saving an edit replaces the old variety instead of displaying both.
    const varietiesById = new Map(
      (baseProduct.varietiesList || []).map((variety) => [String(variety.varietyId), variety])
    );
    (product.varietiesList || []).forEach((variety) => {
      if (!deletedVarietyIds.has(String(variety.varietyId))) {
        varietiesById.set(String(variety.varietyId), variety);
      }
    });
    baseProduct.varietiesList = [...varietiesById.values()];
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
  const result = await parseJsonResponse(response, 'Could not upload image.');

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
  const result = await parseJsonResponse(response, 'Could not add variety.');

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not add variety.');
  }

  productsRequest = null;
  return result.product;
};

export const deleteProduct = async (productId) => {
  const response = await fetch(`${apiUrl}/products/${productId}`, {
    method: 'DELETE',
    credentials: 'include',
    headers: getAdminHeaders(),
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not delete product.');
  }

  productsRequest = null;
  return result;
};

export const deleteVarietyFromProduct = async (productId, varietyId) => {
  const response = await fetch(`${apiUrl}/products/${productId}/varieties/${varietyId}`, {
    method: 'DELETE',
    credentials: 'include',
    headers: getAdminHeaders(),
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not delete variety.');
  }

  productsRequest = null;
  return result;
};

export const updateProduct = async (productId, payload) => {
  const response = await fetch(`${apiUrl}/products/${productId}`, {
    method: 'PUT',
    credentials: 'include',
    headers: getAdminHeaders(),
    body: JSON.stringify(payload),
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not update product.');
  }

  productsRequest = null;
  return result.product;
};

export const updateVariety = async (productId, varietyId, payload) => {
  const response = await fetch(`${apiUrl}/products/${productId}/varieties/${varietyId}`, {
    method: 'PUT',
    credentials: 'include',
    headers: getAdminHeaders(),
    body: JSON.stringify(payload),
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not update variety.');
  }

  productsRequest = null;
  return result;
};

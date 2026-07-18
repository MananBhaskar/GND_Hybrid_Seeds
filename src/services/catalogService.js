import { apiUrl } from '../config/api';
import { upload } from '@vercel/blob/client';

const getAdminHeaders = () => ({
  'Content-Type': 'application/json',
  'x-admin-token': localStorage.getItem('adminToken') || '',
});

const parseJsonResponse = async (response, fallbackMessage) => {
  const contentType = response.headers.get('content-type') || '';

  if (contentType.includes('application/json')) {
    return response.json();
  }

  return {
    success: false,
    message: `${fallbackMessage} Server returned ${response.status}.`,
  };
};

export const getCatalog = async () => {
  const response = await fetch(`${apiUrl}/catalog`, {
    credentials: 'include',
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not load catalog.');
  }

  return result.catalog;
};

export const getCatalogDownloadUrl = () => `${apiUrl}/catalog/download`;

export const downloadCatalog = async () => {
  // This endpoint redirects Vercel Blob-hosted catalogs. Navigating to it lets
  // the browser follow the redirect normally; fetching it requires CORS headers
  // from the Blob domain and fails for visitors.
  const link = document.createElement('a');

  link.href = getCatalogDownloadUrl();
  link.download = 'GND-Hybrid-Seeds-Catalog.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
};

const uploadFileToBlob = async (file, { onProgress, onStatus } = {}) => {
  onStatus?.('Uploading PDF to Vercel Blob...');
  onProgress?.(0);

  const safeName = file.name.replace(/[^\w.\-]+/g, '-');
  const blob = await upload(`catalog/${Date.now()}-${safeName}`, file, {
    access: 'public',
    handleUploadUrl: `${apiUrl}/catalog/blob-upload`,
  });

  onProgress?.(100);
  return {
    url: blob.url,
    pathname: blob.pathname,
    contentType: blob.contentType || file.type,
    size: blob.size || file.size,
  };
};

export const uploadCatalog = async ({ file, originalName, onProgress, onStatus }) => {
  const blob = file instanceof File ? await uploadFileToBlob(file, { onProgress, onStatus }) : null;
  onStatus?.('Saving catalog details...');
  const response = await fetch(`${apiUrl}/catalog`, {
    method: 'POST',
    credentials: 'include',
    headers: getAdminHeaders(),
    body: JSON.stringify(blob ? { blob, originalName } : { file, originalName }),
  });
  const result = await parseJsonResponse(response, 'Could not update catalog.');

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not update catalog.');
  }

  return result.catalog;
};

import { apiUrl } from '../config/api';

const getAdminHeaders = () => ({
  'Content-Type': 'application/json',
  'x-admin-token': localStorage.getItem('adminToken') || '',
});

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
const staticCatalogUrl = '/catalog.pdf';

const getFilenameFromHeader = (header) => {
  const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(header || '');
  return match ? decodeURIComponent(match[1]) : 'GND-Hybrid-Seeds-Catalog.pdf';
};

export const downloadCatalog = async () => {
  let response;

  try {
    response = await fetch(getCatalogDownloadUrl(), {
      credentials: 'include',
    });
  } catch {
    response = await fetch(staticCatalogUrl);
  }

  if (!response.ok) {
    const fallbackResponse = await fetch(staticCatalogUrl);

    if (fallbackResponse.ok) {
      response = fallbackResponse;
    }
  }

  if (!response.ok) {
    let message = `Could not download catalog. Server returned ${response.status}.`;

    try {
      const result = await response.json();
      message = result.message || message;
    } catch {
      // The platform can return an HTML error page when the API route is missing.
    }

    throw new Error(message);
  }

  const blob = await response.blob();
  const downloadUrl = window.URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = downloadUrl;
  link.download = getFilenameFromHeader(response.headers.get('content-disposition'));
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(downloadUrl);
};

export const uploadCatalog = async ({ file, originalName }) => {
  const response = await fetch(`${apiUrl}/catalog`, {
    method: 'POST',
    credentials: 'include',
    headers: getAdminHeaders(),
    body: JSON.stringify({ file, originalName }),
  });
  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not update catalog.');
  }

  return result.catalog;
};

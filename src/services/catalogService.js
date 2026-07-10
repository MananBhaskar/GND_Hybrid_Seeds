import { apiUrl } from '../config/api';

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

const getUploadSignature = async () => {
  const response = await fetch(`${apiUrl}/catalog/upload-signature`, {
    method: 'POST',
    credentials: 'include',
    headers: getAdminHeaders(),
  });
  const result = await parseJsonResponse(response, 'Could not prepare catalog upload.');

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not prepare catalog upload.');
  }

  return result;
};

const uploadFileToCloudinary = async (file, { onProgress, onStatus } = {}) => {
  onStatus?.('Preparing Cloudinary upload...');
  const signature = await getUploadSignature();
  const formData = new FormData();

  formData.append('file', file);
  formData.append('api_key', signature.apiKey);
  formData.append('timestamp', signature.timestamp);
  formData.append('public_id', signature.publicId);
  formData.append('signature', signature.signature);

  onStatus?.('Uploading PDF to Cloudinary...');

  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();

    request.open('POST', signature.uploadUrl);
    request.timeout = 5 * 60 * 1000;

    request.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress?.(Math.round((event.loaded / event.total) * 100));
      }
    };

    request.onload = () => {
      let result;

      try {
        result = JSON.parse(request.responseText || '{}');
      } catch {
        reject(new Error(`Cloudinary returned an invalid response. Status ${request.status}.`));
        return;
      }

      if (request.status < 200 || request.status >= 300) {
        reject(new Error(result.error?.message || `Could not upload catalog to Cloudinary. Status ${request.status}.`));
        return;
      }

      onProgress?.(100);
      resolve({
        url: result.secure_url,
        publicId: result.public_id,
        resourceType: result.resource_type,
      });
    };

    request.onerror = () => reject(new Error('Cloudinary upload failed. Please check your internet connection and try again.'));
    request.ontimeout = () => reject(new Error('Cloudinary upload timed out. Please try again on a stronger connection.'));
    request.send(formData);
  });
};

export const uploadCatalog = async ({ file, originalName, onProgress, onStatus }) => {
  const cloudinary = file instanceof File ? await uploadFileToCloudinary(file, { onProgress, onStatus }) : null;
  onStatus?.('Saving catalog details...');
  const response = await fetch(`${apiUrl}/catalog`, {
    method: 'POST',
    credentials: 'include',
    headers: getAdminHeaders(),
    body: JSON.stringify(cloudinary ? { cloudinary, originalName } : { file, originalName }),
  });
  const result = await parseJsonResponse(response, 'Could not update catalog.');

  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Could not update catalog.');
  }

  return result.catalog;
};

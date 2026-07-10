import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, FileText, Upload } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import { downloadCatalog, getCatalog, uploadCatalog } from '../../services/catalogService';
import './Admin.css';

const maxCatalogSize = 75 * 1024 * 1024;

function AdminCatalog() {
  const navigate = useNavigate();
  const [catalog, setCatalog] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const toastMessage = successMsg || errorMsg;
  const toastType = successMsg ? 'success' : 'error';

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      navigate('/admin/login');
      return;
    }

    getCatalog()
      .then(setCatalog)
      .catch((error) => setErrorMsg(error.message || 'Could not load catalog.'))
      .finally(() => setIsLoading(false));
  }, [navigate]);

  useEffect(() => {
    if (!toastMessage) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setSuccessMsg('');
      setErrorMsg('');
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setErrorMsg('');
    setSuccessMsg('');
    setUploadProgress(0);
    setUploadStatus('');

    if (!file) {
      setSelectedFile(null);
      return;
    }

    if (file.type !== 'application/pdf') {
      setSelectedFile(null);
      setErrorMsg('Please select a PDF file.');
      return;
    }

    if (file.size > maxCatalogSize) {
      setSelectedFile(null);
      setErrorMsg('Catalog PDF must be 75MB or smaller.');
      return;
    }

    setSelectedFile(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setUploadProgress(0);
    setUploadStatus('');

    if (!selectedFile) {
      setErrorMsg('Please choose a PDF catalog before saving.');
      return;
    }

    setIsSaving(true);
    try {
      const nextCatalog = await uploadCatalog({
        file: selectedFile,
        originalName: selectedFile.name,
        onProgress: setUploadProgress,
        onStatus: setUploadStatus,
      });

      setCatalog(nextCatalog);
      setSelectedFile(null);
      event.target.reset();
      setSuccessMsg('Catalog updated successfully.');
      setUploadProgress(0);
      setUploadStatus('');
    } catch (error) {
      setErrorMsg(error.message || 'Could not update catalog.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownload = async () => {
    try {
      await downloadCatalog();
    } catch (error) {
      setErrorMsg(error.message || 'Could not download catalog.');
    }
  };

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <div className="admin-content">
        {toastMessage && (
          <div className={`admin-toast ${toastType}`} role="status" aria-live="polite">
            {toastMessage}
          </div>
        )}

        <div className="admin-header">
          <h1>Catalog</h1>
          <p>Upload the PDF that visitors download from the website navbar.</p>
        </div>

        <div className="admin-product-grid">
          <div className="admin-add-product-box form-wide">
            <div className="catalog-current">
              <div className="catalog-file-icon">
                <FileText size={28} />
              </div>
              <div>
                <h3>Current Catalog</h3>
                {isLoading ? (
                  <p>Loading catalog...</p>
                ) : catalog ? (
                  <>
                    <p>{catalog.originalName}</p>
                    <span>Updated {new Date(catalog.updatedAt).toLocaleDateString()}</span>
                  </>
                ) : (
                  <p>No catalog uploaded yet.</p>
                )}
              </div>
              {catalog && (
                <button type="button" onClick={handleDownload} className="btn btn-outline catalog-download-link">
                  <Download size={18} /> Download
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="admin-form catalog-form">
              <h3 className="section-title">Replace Catalog PDF</h3>
              <div className="form-group">
                <label>Catalog PDF <span className="req">*</span></label>
                <input type="file" accept="application/pdf" onChange={handleFileChange} />
              </div>

              {selectedFile && (
                <div className="selected-catalog-file">
                  <FileText size={18} />
                  <span>{isSaving && uploadStatus ? `${uploadStatus} ${uploadProgress ? `${uploadProgress}%` : ''}` : selectedFile.name}</span>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-large w-full" disabled={isSaving || !selectedFile}>
                <Upload size={18} /> {isSaving ? `${uploadProgress ? `${uploadProgress}%` : 'Uploading...'}` : 'Save Catalog'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminCatalog;

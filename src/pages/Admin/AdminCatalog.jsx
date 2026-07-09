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
  const [fileData, setFileData] = useState('');
  const [isPreparingFile, setIsPreparingFile] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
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

    if (!file) {
      setSelectedFile(null);
      setFileData('');
      setIsPreparingFile(false);
      return;
    }

    if (file.type !== 'application/pdf') {
      setSelectedFile(null);
      setFileData('');
      setIsPreparingFile(false);
      setErrorMsg('Please select a PDF file.');
      return;
    }

    if (file.size > maxCatalogSize) {
      setSelectedFile(null);
      setFileData('');
      setIsPreparingFile(false);
      setErrorMsg('Catalog PDF must be 75MB or smaller.');
      return;
    }

    setSelectedFile(file);
    setFileData('');
    setIsPreparingFile(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      setFileData(reader.result || '');
      setIsPreparingFile(false);
    };
    reader.onerror = () => {
      setSelectedFile(null);
      setFileData('');
      setIsPreparingFile(false);
      setErrorMsg('Could not read this PDF. Please choose the file again.');
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (isPreparingFile) {
      setErrorMsg('Please wait while the PDF is prepared for upload.');
      return;
    }

    if (!fileData || !selectedFile) {
      setErrorMsg('Please choose a PDF catalog before saving.');
      return;
    }

    setIsSaving(true);
    try {
      const nextCatalog = await uploadCatalog({
        file: fileData,
        originalName: selectedFile.name,
      });

      setCatalog(nextCatalog);
      setSelectedFile(null);
      setFileData('');
      setIsPreparingFile(false);
      event.target.reset();
      setSuccessMsg('Catalog updated successfully.');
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
                  <span>{isPreparingFile ? `Preparing ${selectedFile.name}...` : selectedFile.name}</span>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-large w-full" disabled={isSaving || isPreparingFile || !fileData}>
                <Upload size={18} /> {isSaving ? 'Uploading...' : 'Save Catalog'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminCatalog;

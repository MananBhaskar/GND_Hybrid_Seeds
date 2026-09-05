import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { Edit3, ImageOff, Trash2 } from 'lucide-react';
import {
  addVarietyToProduct,
  createProduct,
  deleteProduct,
  deleteVarietyFromProduct,
  fetchProducts,
  refreshProducts,
  uploadImage,
  updateVariety,
  updateProduct,
} from '../../services/productService';
import { productsData as fallbackProductsData } from '../../data/products';
import './Admin.css';

const maxVarietyImages = 10;
const cropCategoryOptions = ['F1 hybrid', 'O.P', 'Supe Selection'];

const emptyProduct = {
  name: '',
  category: 'Crops',
  image: '',
};

const makeEmptyVariety = (cropName = '', image = '') => ({
  varietyId: `v_custom_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
  name: '',
  type: '',
  cropName,
  image,
  images: image ? [image] : [],
  benefits: [''],
  Parameters: [{ label: '', value: '' }],
  ObservableTraits: [{ label: '', value: '' }],
});

const cleanStringArray = (items) => items.map((item) => item.trim()).filter(Boolean);

const cleanDetailArray = (items) =>
  items
    .map((item) => ({
      label: item.label.trim(),
      value: item.value.trim(),
    }))
    .filter((item) => item.label || item.value);

const normalizeCropName = (name = '') =>
  String(name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');

const findDuplicateCrop = (products, cropName, excludedProductId = null) => {
  const normalizedCropName = normalizeCropName(cropName);

  if (!normalizedCropName) {
    return null;
  }

  return products.find((item) => (
    normalizeCropName(item.name) === normalizedCropName &&
    String(item.id) !== String(excludedProductId) &&
    !item.isDeleted
  ));
};

function VarietyEditor({
  variety,
  title,
  onChange,
  onRemove,
  onImageChange,
  canRemove = true,
  showCropName = true,
}) {
  const updateArrayItem = (arrayName, index, value) => {
    const nextItems = [...variety[arrayName]];
    nextItems[index] = value;
    onChange({ ...variety, [arrayName]: nextItems });
  };

  const addArrayItem = (arrayName, value) => {
    onChange({ ...variety, [arrayName]: [...variety[arrayName], value] });
  };

  const removeArrayItem = (arrayName, index) => {
    onChange({ ...variety, [arrayName]: variety[arrayName].filter((_, itemIndex) => itemIndex !== index) });
  };

  const updateDetailItem = (arrayName, index, field, value) => {
    const nextItems = [...variety[arrayName]];
    nextItems[index] = { ...nextItems[index], [field]: value };
    onChange({ ...variety, [arrayName]: nextItems });
  };

  return (
    <div className="variety-block">
      <div className="variety-header flex-between">
        <h4>{title} {variety.name && `- ${variety.name}`}</h4>
        {canRemove && (
          <button type="button" className="icon-btn danger" onClick={onRemove} aria-label="Remove variety">
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <div className="form-row">
        <div className="form-group flex-1">
          <label>Variety Name <span className="req">*</span></label>
          <input
            type="text"
            value={variety.name}
            onChange={(event) => onChange({ ...variety, name: event.target.value })}
            placeholder="e.g. Red Chief"
            required
          />
        </div>
        <div className="form-group flex-1">
          <label>Type of Variety <span className="req">*</span></label>
          <select
            value={(variety.type || '').trim()}
            onChange={(event) => onChange({ ...variety, type: event.target.value })}
            required
          >
            <option value="">Select type of variety</option>
            <option value="O.P">O.P</option>
            <option value="F1 Hybrid">F1 Hybrid</option>
            <option value="Super Selection">Super Selection</option>
          </select>
        </div>
        {showCropName && (
          <div className="form-group flex-1">
            <label>Crop Name</label>
            <input
              type="text"
              value={variety.cropName}
              onChange={(event) => onChange({ ...variety, cropName: event.target.value })}
              placeholder="Defaults to crop name"
            />
          </div>
        )}
      </div>

      <div className="form-group">
        <label>
          Variety Images <span className="form-note">({(variety.images || []).length}/{maxVarietyImages})</span>
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={onImageChange}
          disabled={(variety.images || []).length >= maxVarietyImages}
          style={{ border: 'none', padding: 0 }}
        />
        {(variety.images || []).length >= maxVarietyImages && (
          <p className="helper-text">Maximum {maxVarietyImages} images can be attached to a variety.</p>
        )}
        <div className="admin-multi-image-list">
          {(variety.images || []).map((img, idx) => (
            <div key={idx} className="admin-image-item">
              <img src={img} alt={`preview-${idx}`} className="admin-image-preview" />
              <button type="button" className="icon-btn sm danger" onClick={() => onChange({ ...variety, images: variety.images.filter((_, i) => i !== idx) })} aria-label="Remove image">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {!(variety.images || []).length && (
            <div className="admin-image-empty" aria-label="No image selected">
              <ImageOff size={28} />
              <span>No image selected</span>
            </div>
          )}
        </div>
      </div>

      <div className="dynamic-array-section">
        <div className="flex-between">
          <label>Benefits & Advantages</label>
          <button type="button" className="text-btn" onClick={() => addArrayItem('benefits', '')}>+ Add Benefit</button>
        </div>
        {variety.benefits.map((benefit, index) => (
          <div key={index} className="dynamic-row">
            <input
              type="text"
              value={benefit}
              onChange={(event) => updateArrayItem('benefits', index, event.target.value)}
              placeholder="e.g. High tolerance to heat"
            />
            <button type="button" className="icon-btn sm danger" onClick={() => removeArrayItem('benefits', index)}>
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="dynamic-array-section">
        <div className="flex-between">
          <label>Parameters</label>
          <button type="button" className="text-btn" onClick={() => addArrayItem('Parameters', { label: '', value: '' })}>+ Add Parameter</button>
        </div>
        {variety.Parameters.map((param, index) => (
          <div key={index} className="dynamic-row">
            <input
              type="text"
              value={param.label}
              onChange={(event) => updateDetailItem('Parameters', index, 'label', event.target.value)}
              placeholder="Label (e.g. First Harvest)"
              className="flex-1"
            />
            <input
              type="text"
              value={param.value}
              onChange={(event) => updateDetailItem('Parameters', index, 'value', event.target.value)}
              placeholder="Value (e.g. 60 Days)"
              className="flex-2"
            />
            <button type="button" className="icon-btn sm danger" onClick={() => removeArrayItem('Parameters', index)}>
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <div className="dynamic-array-section">
        <div className="flex-between">
          <label>Observable Traits</label>
          <button type="button" className="text-btn" onClick={() => addArrayItem('ObservableTraits', { label: '', value: '' })}>+ Add Trait</button>
        </div>
        {variety.ObservableTraits.map((trait, index) => (
          <div key={index} className="dynamic-row">
            <input
              type="text"
              value={trait.label}
              onChange={(event) => updateDetailItem('ObservableTraits', index, 'label', event.target.value)}
              placeholder="Label (e.g. Color)"
              className="flex-1"
            />
            <input
              type="text"
              value={trait.value}
              onChange={(event) => updateDetailItem('ObservableTraits', index, 'value', event.target.value)}
              placeholder="Value (e.g. Dark Red)"
              className="flex-2"
            />
            <button type="button" className="icon-btn sm danger" onClick={() => removeArrayItem('ObservableTraits', index)}>
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminAddProduct() {
  const navigate = useNavigate();
  const [products, setProducts] = useState(fallbackProductsData);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [selectedManageProductId, setSelectedManageProductId] = useState('');
  const [product, setProduct] = useState(emptyProduct);
  const [singleVariety, setSingleVariety] = useState(makeEmptyVariety());
  const [editingVariety, setEditingVariety] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const toastMessage = successMsg || errorMsg;
  const toastType = successMsg ? 'success' : 'error';

  const selectedProduct = useMemo(
    () => products.find((item) => String(item.id) === String(selectedProductId)),
    [products, selectedProductId]
  );

  const selectedManageProduct = useMemo(
    () => products.find((item) => String(item.id) === String(selectedManageProductId)),
    [products, selectedManageProductId]
  );

  useEffect(() => {
    setEditingProduct(null);
    setEditingVariety(null);
  }, [selectedManageProductId]);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      navigate('/admin/login');
      return;
    }

    fetchProducts()
      .then(setProducts)
      .catch((error) => {
        console.error(error);
      });
  }, [navigate]);

  useEffect(() => {
    if (!selectedProduct) {
      return;
    }

    setSingleVariety((currentVariety) => ({
      ...currentVariety,
      cropName: selectedProduct.name,
      image: currentVariety.image || '',
    }));
  }, [selectedProduct]);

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

  const handleImageUpload = (event, callback) => {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const image = new Image();
      image.onload = () => {
        const maxDimension = 1600;
        const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.width * scale));
        canvas.height = Math.max(1, Math.round(image.height * scale));
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/jpeg', 0.8));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleProductChange = (event) => {
    const { name, value } = event.target;
    setProduct((currentProduct) => ({ ...currentProduct, [name]: value }));
  };

  const normalizeVariety = (variety, fallbackCropName, fallbackImage) => ({
    ...variety,
    cropName: variety.cropName || fallbackCropName,
    // An explicit empty images array means the admin removed every image.
    // Only legacy records without an images array inherit a fallback image.
    images: Array.isArray(variety.images) ? variety.images : (variety.image ? [variety.image] : (fallbackImage ? [fallbackImage] : [])),
    image: Array.isArray(variety.images) ? (variety.images[0] || '') : (variety.image || fallbackImage || '/seed_bag.png'),
    benefits: cleanStringArray(variety.benefits),
    Parameters: cleanDetailArray(variety.Parameters),
    ObservableTraits: cleanDetailArray(variety.ObservableTraits),
  });

  const prepareVarietyForSave = async (variety, fallbackCropName, fallbackImage) => {
    const normalizedVariety = normalizeVariety(variety, fallbackCropName, fallbackImage);

    // upload all images (data: URLs) and resolve to URLs
    const images = [];
    for (const img of (normalizedVariety.images || []).slice(0, maxVarietyImages)) {
      const url = await uploadImage(img);
      images.push(url);
    }

    return {
      ...normalizedVariety,
      images: images.slice(0, maxVarietyImages),
      image: images[0] || '',
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsSaving(true);

    try {
      if (!product.name.trim()) {
        throw new Error('Crop name is required.');
      }

      const duplicateCrop = findDuplicateCrop(products, product.name);
      if (duplicateCrop) {
        throw new Error(`Crop with this name already exists: ${duplicateCrop.name}.`);
      }

      const productImage = product.image ? await uploadImage(product.image) : '';
      const savedProduct = await createProduct({
        ...product,
        name: product.name.trim(),
        image: productImage,
        features: [],
        varietiesList: [],
        existingCropNames: products.filter((item) => !item.isDeleted).map((item) => item.name),
      });

      setProducts((currentProducts) => [...currentProducts, { ...savedProduct, id: savedProduct.id || savedProduct._id }]);
      setProduct(emptyProduct);
      setSuccessMsg('Crop saved successfully. Add its varieties below.');
    } catch (error) {
      setErrorMsg(error.message || 'Could not save crop details.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddVariety = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsSaving(true);

    try {
      if (!selectedProduct) {
        throw new Error('Please select an existing crop.');
      }

      if (!singleVariety.name) {
        throw new Error('Variety name is required.');
      }

      const varietyNameTrimmed = singleVariety.name.trim().toLowerCase();
      const varietyExists = selectedProduct.varietiesList?.some(
        (v) => v.name.trim().toLowerCase() === varietyNameTrimmed
      );
      if (varietyExists) {
        throw new Error('Variety already exists!');
      }

      const variety = await prepareVarietyForSave(singleVariety, selectedProduct.name, selectedProduct.image);

      await addVarietyToProduct(selectedProduct.id, {
        productName: selectedProduct.name,
        productImage: selectedProduct.image,
        variety,
      });

      const refreshedProducts = await refreshProducts();
      setProducts(refreshedProducts);
      setSingleVariety(makeEmptyVariety(selectedProduct.name));
      setSuccessMsg(`New variety added to ${selectedProduct.name}.`);
    } catch (error) {
      setErrorMsg(error.message || 'Could not add variety.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProduct = async () => {
    if (!selectedManageProduct) {
      setErrorMsg('Please select a crop to delete.');
      return;
    }

    const confirmed = window.confirm(`Delete ${selectedManageProduct.name} and all of its varieties?`);
    if (!confirmed) {
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');
    setIsSaving(true);

    try {
      await deleteProduct(selectedManageProduct.id);
      const refreshedProducts = await refreshProducts();
      setProducts(refreshedProducts);
      setSelectedManageProductId('');
      if (String(selectedProductId) === String(selectedManageProduct.id)) {
        setSelectedProductId('');
        setSingleVariety(makeEmptyVariety());
      }
      setSuccessMsg(`${selectedManageProduct.name} deleted successfully.`);
    } catch (error) {
      setErrorMsg(error.message || 'Could not delete crop.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteVariety = async (variety) => {
    if (!selectedManageProduct) {
      return;
    }

    const confirmed = window.confirm(`Delete ${variety.name} from ${selectedManageProduct.name}?`);
    if (!confirmed) {
      return;
    }

    setErrorMsg('');
    setSuccessMsg('');
    setIsSaving(true);

    try {
      await deleteVarietyFromProduct(selectedManageProduct.id, variety.varietyId);
      const refreshedProducts = await refreshProducts();
      setProducts(refreshedProducts);
      setSuccessMsg(`${variety.name} deleted successfully.`);
    } catch (error) {
      setErrorMsg(error.message || 'Could not delete variety.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStartEditVariety = (variety) => {
    setEditingProduct(null);
    setEditingVariety({ ...variety });
  };

  const handleCancelEdit = () => {
    setEditingVariety(null);
  };

  const handleSaveEditVariety = async () => {
    if (!editingVariety || !selectedManageProduct) return;
    setErrorMsg('');
    setSuccessMsg('');
    setIsSaving(true);

    try {
      if (!editingVariety.name) {
        throw new Error('Variety name is required.');
      }

      const varietyNameTrimmed = editingVariety.name.trim().toLowerCase();
      const varietyExists = selectedManageProduct.varietiesList?.some(
        (v) => v.varietyId !== editingVariety.varietyId && v.name.trim().toLowerCase() === varietyNameTrimmed
      );
      if (varietyExists) {
        throw new Error('Another variety with this name already exists!');
      }

      const prepared = await prepareVarietyForSave(editingVariety, selectedManageProduct.name, selectedManageProduct.image);
      await updateVariety(selectedManageProduct.id, prepared.varietyId || editingVariety.varietyId, {
        variety: prepared,
        productName: selectedManageProduct.name,
        productImage: selectedManageProduct.image,
      });

      const refreshed = await refreshProducts();
      setProducts(refreshed);
      setEditingVariety(null);
      setSuccessMsg('Variety updated successfully.');
    } catch (error) {
      setErrorMsg(error.message || 'Could not update variety.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStartEditProduct = () => {
    if (!selectedManageProduct) return;
    setEditingVariety(null);
    setEditingProduct({ ...selectedManageProduct });
  };

  const handleCancelEditProduct = () => setEditingProduct(null);

  const handleSaveEditProduct = async () => {
    if (!editingProduct) return;
    setErrorMsg('');
    setSuccessMsg('');
    setIsSaving(true);

    try {
      if (!editingProduct.name.trim()) {
        throw new Error('Crop name is required.');
      }

      const duplicateCrop = findDuplicateCrop(products, editingProduct.name, selectedManageProduct.id);
      if (duplicateCrop) {
        throw new Error(`Another crop with this name already exists: ${duplicateCrop.name}.`);
      }

      const image = editingProduct.image;
      const uploadedImage = image && image.startsWith && image.startsWith('data:') ? await uploadImage(image) : image;

      await updateProduct(selectedManageProduct.id, {
        name: editingProduct.name.trim(),
        category: editingProduct.category,
        image: uploadedImage,
        existingCropNames: products
          .filter((item) => String(item.id) !== String(selectedManageProduct.id) && !item.isDeleted)
          .map((item) => item.name),
      });

      const refreshed = await refreshProducts();
      setProducts(refreshed);
      setEditingProduct(null);
      setSuccessMsg('Crop updated successfully.');
    } catch (error) {
      setErrorMsg(error.message || 'Could not update crop.');
    } finally {
      setIsSaving(false);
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
          <h1>Crops & Varieties</h1>
          <p>Add crops or append new varieties to crops that already exist.</p>
        </div>

        <div className="admin-product-grid">
          <div className="admin-add-product-box form-wide">
            <form onSubmit={handleSubmit} className="admin-form">
              <h3 className="section-title">Add Crop</h3>
              <div className="form-row">
                <div className="form-group flex-1">
                  <label>Crop Name <span className="req">*</span></label>
                  <input type="text" name="name" value={product.name} onChange={handleProductChange} placeholder="e.g. Tomato" required />
                </div>
              </div>

              <div className="form-group">
                <label>Crop Main Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => handleImageUpload(event, (image) => setProduct({ ...product, image }))}
                  style={{ border: 'none', padding: 0 }}
                />
                {product.image && <img src={product.image} alt="Crop preview" className="admin-image-preview" />}
              </div>

              <div className="form-actions mt-4">
                <button type="submit" className="btn btn-primary btn-large w-full" disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save Crop'}
                </button>
              </div>
            </form>
          </div>

          <div className="admin-add-product-box form-wide">
            <form onSubmit={handleAddVariety} className="admin-form">
              <h3 className="section-title">Add Variety</h3>
              <div className="form-group">
                <label>Crop <span className="req">*</span></label>
                <select
                  value={selectedProductId}
                  onChange={(event) => {
                    const nextProductId = event.target.value;
                    const nextProduct = products.find((item) => String(item.id) === String(nextProductId));
                    setSelectedProductId(nextProductId);
                    setSingleVariety(makeEmptyVariety(nextProduct?.name || ''));
                  }}
                  required
                >
                  <option value="" disabled hidden>Select crop</option>
                  {products.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </select>
              </div>

              {selectedProduct && (
                <VarietyEditor
                  title={`New ${selectedProduct.name} Variety`}
                  variety={singleVariety}
                  onChange={setSingleVariety}
                  onRemove={() => setSingleVariety(makeEmptyVariety(selectedProduct.name))}
                  onImageChange={(event) =>
                    handleImageUpload(event, (image) => setSingleVariety({ ...singleVariety, images: [...(singleVariety.images || []), image] }))
                  }
                  canRemove={false}
                  showCropName={false}
                />
              )}

              <div className="form-actions mt-4">
                <button type="submit" className="btn btn-primary btn-large w-full" disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Add Variety'}
                </button>
              </div>
            </form>
          </div>

          <div className="admin-add-product-box form-wide">
            <div className="admin-form">
              <h3 className="section-title">Manage Crops & Varieties</h3>
              <div className="form-group">
                <label>Crop</label>
                <select
                  value={selectedManageProductId}
                  onChange={(event) => setSelectedManageProductId(event.target.value)}
                >
                  <option value="" disabled hidden>Select crop to manage</option>
                  {products.map((item) => (
                    <option key={item.id} value={item.id}>{item.name}</option>
                  ))}
                </select>
              </div>

              {!selectedManageProduct && (
                <div className="manage-empty-state">
                  <strong>Select a crop to manage</strong>
                  <span>Update crop details, edit varieties, or remove outdated entries from one clean workspace.</span>
                </div>
              )}

              {selectedManageProduct && (
                <>
                  <div className="manage-product-header">
                    <div className="manage-product-summary">
                      <img
                        src={selectedManageProduct.image || '/no-image.svg'}
                        alt={selectedManageProduct.name}
                        className="manage-product-thumb"
                      />
                      <div>
                        <strong>{selectedManageProduct.name}</strong>
                        <span>
                          {selectedManageProduct.category || 'Uncategorized'} - {selectedManageProduct.varietiesList?.length || 0} varieties
                        </span>
                      </div>
                    </div>
                    <div className="manage-actions">
                      <button type="button" className="btn btn-secondary btn-sm" onClick={handleStartEditProduct} disabled={isSaving}>
                        <Edit3 size={15} /> Edit Crop
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={handleDeleteProduct} disabled={isSaving}>
                        <Trash2 size={15} /> Delete
                      </button>
                    </div>
                  </div>

                  {editingProduct && (
                    <div className="edit-product-panel">
                      <h4>Edit Crop</h4>
                      <div className="form-group">
                        <label>Crop Name <span className="req">*</span></label>
                        <input type="text" value={editingProduct.name || ''} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} required />
                      </div>

                      <div className="form-group">
                        <label>Category</label>
                        <select value={editingProduct.category || ''} onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}>
                          <option value="" disabled hidden>Select Category</option>
                          {cropCategoryOptions.map((category) => (
                            <option key={category} value={category}>{category}</option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label>Main Image</label>
                        <input type="file" accept="image/*" onChange={(event) => handleImageUpload(event, (image) => setEditingProduct({ ...editingProduct, image }))} style={{ border: 'none', padding: 0 }} />
                        {editingProduct.image && (
                          <div className="admin-image-item crop-image-item">
                            <img src={editingProduct.image} alt="Crop preview" className="admin-image-preview" />
                            <button
                              type="button"
                              className="icon-btn sm danger"
                              onClick={() => setEditingProduct({ ...editingProduct, image: '' })}
                              disabled={isSaving}
                              aria-label="Remove crop image"
                              title="Remove crop image"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="form-actions">
                        <button type="button" className="btn btn-primary" onClick={handleSaveEditProduct} disabled={isSaving}>Save</button>
                        <button type="button" className="btn btn-outline" onClick={handleCancelEditProduct} disabled={isSaving}>Cancel</button>
                      </div>
                    </div>
                  )}

                  {selectedManageProduct.varietiesList?.length ? (
                    <div className="variety-delete-list">
                      {selectedManageProduct.varietiesList.map((variety) => (
                        <React.Fragment key={variety.varietyId}>
                          <div className="variety-delete-row">
                            <div className="variety-row-copy">
                              <strong>{variety.name}</strong>
                              <span>{variety.type || variety.cropName}</span>
                            </div>
                            <div className="manage-row-actions">
                              <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleStartEditVariety(variety)} disabled={isSaving}>
                                <Edit3 size={15} /> Edit
                              </button>
                              <button
                                type="button"
                                className="icon-btn danger"
                                onClick={() => handleDeleteVariety(variety)}
                                disabled={isSaving}
                                aria-label={`Delete ${variety.name}`}
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </div>

                          {String(editingVariety?.varietyId) === String(variety.varietyId) && (
                            <div className="edit-variety-panel">
                              <h4>Edit Variety</h4>
                              <VarietyEditor
                                title={`Edit ${editingVariety.name || ''}`}
                                variety={editingVariety}
                                onChange={setEditingVariety}
                                onRemove={() => setEditingVariety(null)}
                                onImageChange={(event) => handleImageUpload(event, (image) => setEditingVariety({ ...editingVariety, images: [...(editingVariety.images || []), image] }))}
                              />
                              <div className="form-actions">
                                <button type="button" className="btn btn-primary" onClick={handleSaveEditVariety} disabled={isSaving}>Save</button>
                                <button type="button" className="btn btn-outline" onClick={handleCancelEdit} disabled={isSaving}>Cancel</button>
                              </div>
                            </div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  ) : (
                    <p className="no-varieties-text">No varieties available for this crop.</p>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminAddProduct;

import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { Plus, Trash2 } from 'lucide-react';
import { addVarietyToProduct, createProduct, fetchProducts, refreshProducts, uploadImage } from '../../services/productService';
import { productsData as fallbackProductsData } from '../../data/products';
import './Admin.css';

const emptyProduct = {
  name: '',
  category: '',
  image: '',
  features: [''],
  varietiesList: [],
};

const makeEmptyVariety = (cropName = '', image = '') => ({
  varietyId: `v_custom_${Date.now()}_${Math.floor(Math.random() * 10000)}`,
  name: '',
  type: '',
  cropName,
  image,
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

function VarietyEditor({
  variety,
  title,
  onChange,
  onRemove,
  onImageChange,
  canRemove = true,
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
          <label>Type of Seed</label>
          <input
            type="text"
            value={variety.type}
            onChange={(event) => onChange({ ...variety, type: event.target.value })}
            placeholder="e.g. F1 Hybrid"
          />
        </div>
        <div className="form-group flex-1">
          <label>Crop Name</label>
          <input
            type="text"
            value={variety.cropName}
            onChange={(event) => onChange({ ...variety, cropName: event.target.value })}
            placeholder="Defaults to product name"
          />
        </div>
      </div>

      <div className="form-group">
        <label>Variety Image</label>
        <input type="file" accept="image/*" onChange={onImageChange} style={{ border: 'none', padding: 0 }} />
        {variety.image && (
          <img src={variety.image} alt="Variety preview" className="admin-image-preview" />
        )}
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
  const [mode, setMode] = useState('new-product');
  const [products, setProducts] = useState(fallbackProductsData);
  const [selectedProductId, setSelectedProductId] = useState('');
  const [product, setProduct] = useState(emptyProduct);
  const [singleVariety, setSingleVariety] = useState(makeEmptyVariety());
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const selectedProduct = useMemo(
    () => products.find((item) => String(item.id) === String(selectedProductId)),
    [products, selectedProductId]
  );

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
      image: currentVariety.image || selectedProduct.image || '',
    }));
  }, [selectedProduct]);

  const handleImageUpload = (event, callback) => {
    const file = event.target.files[0];
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => callback(reader.result);
    reader.readAsDataURL(file);
  };

  const handleProductChange = (event) => {
    const { name, value } = event.target;
    setProduct((currentProduct) => ({ ...currentProduct, [name]: value }));
  };

  const updateFeature = (index, value) => {
    const features = [...product.features];
    features[index] = value;
    setProduct({ ...product, features });
  };

  const addFeature = () => {
    setProduct({ ...product, features: [...product.features, ''] });
  };

  const removeFeature = (index) => {
    setProduct({ ...product, features: product.features.filter((_, itemIndex) => itemIndex !== index) });
  };

  const addVariety = () => {
    setProduct((currentProduct) => ({
      ...currentProduct,
      varietiesList: [
        ...currentProduct.varietiesList,
        makeEmptyVariety(currentProduct.name, currentProduct.image),
      ],
    }));
  };

  const updateVariety = (index, nextVariety) => {
    const varietiesList = [...product.varietiesList];
    varietiesList[index] = nextVariety;
    setProduct({ ...product, varietiesList });
  };

  const removeVariety = (index) => {
    setProduct({ ...product, varietiesList: product.varietiesList.filter((_, itemIndex) => itemIndex !== index) });
  };

  const normalizeVariety = (variety, fallbackCropName, fallbackImage) => ({
    ...variety,
    cropName: variety.cropName || fallbackCropName,
    image: variety.image || fallbackImage || '/seed_bag.png',
    benefits: cleanStringArray(variety.benefits),
    Parameters: cleanDetailArray(variety.Parameters),
    ObservableTraits: cleanDetailArray(variety.ObservableTraits),
  });

  const prepareVarietyForSave = async (variety, fallbackCropName, fallbackImage) => {
    const normalizedVariety = normalizeVariety(variety, fallbackCropName, fallbackImage);

    return {
      ...normalizedVariety,
      image: await uploadImage(normalizedVariety.image),
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');
    setIsSaving(true);

    try {
      if (mode === 'new-product') {
        if (!product.name || !product.category) {
          throw new Error('Product name and category are required.');
        }

        const productImage = await uploadImage(product.image || '/seed_bag.png');
        const varietiesList = await Promise.all(
          product.varietiesList.map((variety) =>
            prepareVarietyForSave(variety, product.name, productImage)
          )
        );

        const savedProduct = await createProduct({
          ...product,
          image: productImage,
          features: cleanStringArray(product.features),
          varietiesList,
        });

        setProducts((currentProducts) => [...currentProducts, { ...savedProduct, id: savedProduct.id || savedProduct._id }]);
        setProduct(emptyProduct);
        setSuccessMsg('Product and varieties saved successfully.');
      } else {
        if (!selectedProduct) {
          throw new Error('Please select an existing product.');
        }

        const variety = await prepareVarietyForSave(singleVariety, selectedProduct.name, selectedProduct.image);

        await addVarietyToProduct(selectedProduct.id, {
          productName: selectedProduct.name,
          productImage: selectedProduct.image,
          variety,
        });

        const refreshedProducts = await refreshProducts();
        setProducts(refreshedProducts);
        setSingleVariety(makeEmptyVariety(selectedProduct.name, selectedProduct.image));
        setSuccessMsg(`New variety added to ${selectedProduct.name}.`);
      }
    } catch (error) {
      setErrorMsg(error.message || 'Could not save product details.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Products & Varieties</h1>
          <p>Add complete crop products or append new varieties to products that already exist.</p>
        </div>

        <div className="admin-add-product-box form-wide">
          <div className="admin-mode-tabs">
            <button
              type="button"
              className={mode === 'new-product' ? 'active' : ''}
              onClick={() => setMode('new-product')}
            >
              New Product
            </button>
            <button
              type="button"
              className={mode === 'add-variety' ? 'active' : ''}
              onClick={() => setMode('add-variety')}
            >
              Add Variety
            </button>
          </div>

          {successMsg && <div className="admin-success">{successMsg}</div>}
          {errorMsg && <div className="admin-error">{errorMsg}</div>}

          <form onSubmit={handleSubmit} className="admin-form">
            {mode === 'new-product' ? (
              <>
                <h3 className="section-title">1. Base Product Information</h3>
                <div className="form-row">
                  <div className="form-group flex-1">
                    <label>Product Name <span className="req">*</span></label>
                    <input type="text" name="name" value={product.name} onChange={handleProductChange} placeholder="e.g. Tomato" required />
                  </div>
                  <div className="form-group flex-1">
                    <label>Category <span className="req">*</span></label>
                    <select name="category" value={product.category} onChange={handleProductChange} required>
                      <option value="" disabled hidden>Select Category</option>
                      <option value="Vegetables">Vegetables</option>
                      <option value="Cereals">Cereals</option>
                      <option value="Pulses">Pulses</option>
                      <option value="Oilseeds">Oilseeds</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Product Main Image</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => handleImageUpload(event, (image) => setProduct({ ...product, image }))}
                    style={{ border: 'none', padding: 0 }}
                  />
                  {product.image && <img src={product.image} alt="Product preview" className="admin-image-preview" />}
                </div>

                <div className="dynamic-array-section">
                  <div className="flex-between">
                    <label>Product Highlights</label>
                    <button type="button" className="text-btn" onClick={addFeature}>+ Add Highlight</button>
                  </div>
                  {product.features.map((feature, index) => (
                    <div key={index} className="dynamic-row">
                      <input
                        type="text"
                        value={feature}
                        onChange={(event) => updateFeature(index, event.target.value)}
                        placeholder="e.g. Suitable for open field cultivation"
                      />
                      <button type="button" className="icon-btn sm danger" onClick={() => removeFeature(index)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>

                <hr className="divider" />

                <div className="flex-between align-center section-header">
                  <h3 className="section-title">2. Product Varieties</h3>
                  <button type="button" className="btn btn-outline-primary btn-sm flex-center" onClick={addVariety}>
                    <Plus size={16} /> Add Variety
                  </button>
                </div>

                {product.varietiesList.length === 0 && (
                  <p className="no-varieties-text">No varieties added yet. You can save the product now or add varieties first.</p>
                )}

                {product.varietiesList.map((variety, index) => (
                  <VarietyEditor
                    key={variety.varietyId}
                    title={`Variety #${index + 1}`}
                    variety={variety}
                    onChange={(nextVariety) => updateVariety(index, nextVariety)}
                    onRemove={() => removeVariety(index)}
                    onImageChange={(event) =>
                      handleImageUpload(event, (image) => updateVariety(index, { ...variety, image }))
                    }
                  />
                ))}
              </>
            ) : (
              <>
                <h3 className="section-title">Select Existing Product</h3>
                <div className="form-group">
                  <label>Product <span className="req">*</span></label>
                  <select
                    value={selectedProductId}
                    onChange={(event) => {
                      const nextProductId = event.target.value;
                      const nextProduct = products.find((item) => String(item.id) === String(nextProductId));
                      setSelectedProductId(nextProductId);
                      setSingleVariety(makeEmptyVariety(nextProduct?.name || '', nextProduct?.image || ''));
                    }}
                    required
                  >
                    <option value="" disabled hidden>Select product</option>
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
                    onRemove={() => setSingleVariety(makeEmptyVariety(selectedProduct.name, selectedProduct.image))}
                    onImageChange={(event) =>
                      handleImageUpload(event, (image) => setSingleVariety({ ...singleVariety, image }))
                    }
                    canRemove={false}
                  />
                )}
              </>
            )}

            <div className="form-actions mt-4">
              <button type="submit" className="btn btn-primary btn-large w-full" disabled={isSaving}>
                {isSaving ? 'Saving...' : mode === 'new-product' ? 'Save Product' : 'Add Variety'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminAddProduct;

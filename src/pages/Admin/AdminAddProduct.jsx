import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { Plus, Trash2 } from 'lucide-react';
import './Admin.css';

function AdminAddProduct() {
  const navigate = useNavigate();
  const [successMsg, setSuccessMsg] = useState('');
  
  // Product State
  const [product, setProduct] = useState({
    name: '',
    category: '', // e.g. 'Cereals', 'Vegetables'
    image: '',
    varietiesList: []
  });

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      navigate('/admin/login');
    }
  }, [navigate]);

  // Handle Product Top-Level Field Changes
  const handleProductChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  // --- Image Upload Helper ---
  const handleImageUpload = (e, callback) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProductImageChange = (e) => {
    handleImageUpload(e, (base64) => {
      setProduct((prev) => ({ ...prev, image: base64 }));
    });
  };

  // --- Variety Management Operations ---
  const addVariety = () => {
    setProduct({
      ...product,
      varietiesList: [
        ...product.varietiesList,
        {
          varietyId: `v_custom_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
          name: '',
          type: '',
          cropName: product.name, // defaults to product name
          image: '',
          benefits: [],
          Parameters: [],
          ObservableTraits: []
        }
      ]
    });
  };

  const removeVariety = (vIndex) => {
    const newList = [...product.varietiesList];
    newList.splice(vIndex, 1);
    setProduct({ ...product, varietiesList: newList });
  };

  const handleVarietyChange = (vIndex, field, value) => {
    const newList = [...product.varietiesList];
    newList[vIndex][field] = value;
    setProduct({ ...product, varietiesList: newList });
  };

  const handleVarietyImageChange = (vIndex, e) => {
    handleImageUpload(e, (base64) => {
      const newList = [...product.varietiesList];
      newList[vIndex].image = base64;
      setProduct({ ...product, varietiesList: newList });
    });
  };

  // --- Dynamic String Array Operations (Benefits & Traits) ---
  const addStringArrayItem = (vIndex, arrayName) => {
    const newList = [...product.varietiesList];
    newList[vIndex][arrayName].push('');
    setProduct({ ...product, varietiesList: newList });
  };
  
  const removeStringArrayItem = (vIndex, arrayName, itemIndex) => {
    const newList = [...product.varietiesList];
    newList[vIndex][arrayName].splice(itemIndex, 1);
    setProduct({ ...product, varietiesList: newList });
  };

  const handleStringArrayChange = (vIndex, arrayName, itemIndex, value) => {
    const newList = [...product.varietiesList];
    newList[vIndex][arrayName][itemIndex] = value;
    setProduct({ ...product, varietiesList: newList });
  };

  // --- Dynamic Object Array Operations (Parameters) ---
  const addParameter = (vIndex) => {
    const newList = [...product.varietiesList];
    newList[vIndex].Parameters.push({ label: '', value: '' });
    setProduct({ ...product, varietiesList: newList });
  };

  const removeParameter = (vIndex, pIndex) => {
    const newList = [...product.varietiesList];
    newList[vIndex].Parameters.splice(pIndex, 1);
    setProduct({ ...product, varietiesList: newList });
  };

  const handleParameterChange = (vIndex, pIndex, field, value) => {
    const newList = [...product.varietiesList];
    newList[vIndex].Parameters[pIndex][field] = value;
    setProduct({ ...product, varietiesList: newList });
  };

  // --- Dynamic Object Array Operations (Observable Traits) ---
  const addTrait = (vIndex) => {
    const newList = [...product.varietiesList];
    newList[vIndex].ObservableTraits.push({ label: '', value: '' });
    setProduct({ ...product, varietiesList: newList });
  };

  const removeTrait = (vIndex, tIndex) => {
    const newList = [...product.varietiesList];
    newList[vIndex].ObservableTraits.splice(tIndex, 1);
    setProduct({ ...product, varietiesList: newList });
  };

  const handleTraitChange = (vIndex, tIndex, field, value) => {
    const newList = [...product.varietiesList];
    newList[vIndex].ObservableTraits[tIndex][field] = value;
    setProduct({ ...product, varietiesList: newList });
  };


  // --- Submit Logic ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!product.name || !product.category) {
      alert("Product name and category are required.");
      return;
    }

    const existingCustomProducts = JSON.parse(localStorage.getItem('admin_added_products')) || [];
    
    // Formatting new product to match JSON data structure
    const newProduct = {
      id: Date.now(),
      name: product.name,
      varieties: `${product.varietiesList.length} Varieties`,
      image: product.image || '/seed_bag.png',
      features: [], // We could allow setting product-level features, leaving empty for simplicity
      varietiesList: product.varietiesList.map(v => ({
        ...v,
        image: v.image || product.image || '/seed_bag.png',
        cropName: v.cropName || product.name
      }))
    };

    localStorage.setItem('admin_added_products', JSON.stringify([...existingCustomProducts, newProduct]));
    
    setSuccessMsg('Product and its varieties added successfully!');
    setProduct({
      name: '', category: '', image: '', varietiesList: []
    });
    
    setTimeout(() => setSuccessMsg(''), 5000);
  };


  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Add New Product & Varieties</h1>
          <p>Create a complete product profile including its specific varieties and technical metrics.</p>
        </div>

        <div className="admin-add-product-box form-wide">
          {successMsg && (
            <div style={{ padding: '1rem', backgroundColor: '#dcfce3', color: '#166534', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid #bbf7d0' }}>
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="admin-form">
            
            {/* ------- MAIN PRODUCT ------- */}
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
              <input type="file" accept="image/*" onChange={handleProductImageChange} style={{ border: 'none', padding: 0 }} />
              {product.image && <img src={product.image} alt="Preview" style={{ display: 'block', marginTop: '10px', height: '80px', borderRadius: '4px', border: '1px solid #ddd' }} />}
            </div>

            <hr className="divider" />


            {/* ------- VARIETIES ------- */}
            <div className="flex-between align-center section-header">
              <h3 className="section-title">2. Product Varieties</h3>
              <button type="button" className="btn btn-outline-primary btn-sm flex-center" onClick={addVariety}>
                <Plus size={16} /> Add Variety
              </button>
            </div>

            {product.varietiesList.length === 0 && (
              <p className="no-varieties-text">No varieties added yet. Click the button above to start adding.</p>
            )}

            {product.varietiesList.map((variety, vIndex) => (
              <div key={variety.varietyId} className="variety-block">
                <div className="variety-header flex-between">
                  <h4>Variety #{vIndex + 1} {variety.name && `- ${variety.name}`}</h4>
                  <button type="button" className="icon-btn danger" onClick={() => removeVariety(vIndex)}><Trash2 size={18} /></button>
                </div>

                <div className="form-row">
                  <div className="form-group flex-1">
                    <label>Variety Name</label>
                    <input type="text" value={variety.name} onChange={(e) => handleVarietyChange(vIndex, 'name', e.target.value)} placeholder="e.g. Red Chief" required />
                  </div>
                  <div className="form-group flex-1">
                    <label>Type of Seed</label>
                    <input type="text" value={variety.type} onChange={(e) => handleVarietyChange(vIndex, 'type', e.target.value)} placeholder="e.g. F1 Hybrid" />
                  </div>
                  <div className="form-group flex-1">
                    <label>Crop Name Override</label>
                    <input type="text" value={variety.cropName} onChange={(e) => handleVarietyChange(vIndex, 'cropName', e.target.value)} placeholder="Defaults to product name" />
                  </div>
                </div>

                <div className="form-group">
                  <label>Variety Image</label>
                  <input type="file" accept="image/*" onChange={(e) => handleVarietyImageChange(vIndex, e)} style={{ border: 'none', padding: 0 }} />
                  {variety.image && <img src={variety.image} alt="Preview" style={{ display: 'block', marginTop: '10px', height: '80px', borderRadius: '4px', border: '1px solid #ddd' }} />}
                  {!variety.image && <small style={{ display: 'block', marginTop: '4px', color: '#64748b' }}>If left blank, it will inherit the parent product image.</small>}
                </div>

                {/* Benefits Array */}
                <div className="dynamic-array-section">
                  <div className="flex-between">
                    <label>Benefits & Advantages</label>
                    <button type="button" className="text-btn" onClick={() => addStringArrayItem(vIndex, 'benefits')}>+ Add Benefit</button>
                  </div>
                  {variety.benefits.map((benefit, i) => (
                    <div key={i} className="dynamic-row">
                      <input type="text" value={benefit} onChange={(e) => handleStringArrayChange(vIndex, 'benefits', i, e.target.value)} placeholder="e.g. High tolerance to heat" />
                      <button type="button" className="icon-btn sm danger" onClick={() => removeStringArrayItem(vIndex, 'benefits', i)}><Trash2 size={16}/></button>
                    </div>
                  ))}
                </div>

                {/* Technical Specs Array */}
                <div className="dynamic-array-section">
                  <div className="flex-between">
                    <label>Technical Specifications (Parameters)</label>
                    <button type="button" className="text-btn" onClick={() => addParameter(vIndex)}>+ Add Parameter</button>
                  </div>
                  {variety.Parameters.map((param, pIndex) => (
                    <div key={pIndex} className="dynamic-row">
                      <input type="text" value={param.label} onChange={(e) => handleParameterChange(vIndex, pIndex, 'label', e.target.value)} placeholder="Label (e.g. First Harvest)" className="flex-1" />
                      <input type="text" value={param.value} onChange={(e) => handleParameterChange(vIndex, pIndex, 'value', e.target.value)} placeholder="Value (e.g. 60 Days)" className="flex-2" />
                      <button type="button" className="icon-btn sm danger" onClick={() => removeParameter(vIndex, pIndex)}><Trash2 size={16}/></button>
                    </div>
                  ))}
                </div>

                {/* Observable Traits Array */}
                <div className="dynamic-array-section">
                  <div className="flex-between">
                    <label>Observable Traits (Physical Features)</label>
                    <button type="button" className="text-btn" onClick={() => addTrait(vIndex)}>+ Add Trait</button>
                  </div>
                  {variety.ObservableTraits.map((trait, tIndex) => (
                    <div key={tIndex} className="dynamic-row">
                      <input type="text" value={trait.label} onChange={(e) => handleTraitChange(vIndex, tIndex, 'label', e.target.value)} placeholder="Label (e.g. Color)" className="flex-1" />
                      <input type="text" value={trait.value} onChange={(e) => handleTraitChange(vIndex, tIndex, 'value', e.target.value)} placeholder="Value (e.g. Dark Red)" className="flex-2" />
                      <button type="button" className="icon-btn sm danger" onClick={() => removeTrait(vIndex, tIndex)}><Trash2 size={16}/></button>
                    </div>
                  ))}
                </div>

              </div>
            ))}

            <div className="form-actions mt-4">
              <button type="submit" className="btn btn-primary btn-large w-full">Save Complete Product to Database</button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}

export default AdminAddProduct;

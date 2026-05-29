import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData as fallbackProductsData } from '../../data/products';
import { fetchProducts } from '../../services/productService';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import './VarietyDetails.css';

function VarietyDetails() {
  const { id, varietyId } = useParams();
  const [activeTab, setActiveTab] = useState('benefits'); // 'benefits', 'technical', 'physical'
  const [products, setProducts] = useState(fallbackProductsData);
  const [selectedImage, setSelectedImage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  const product = products.find(p => String(p.id) === String(id));
  const variety = product?.varietiesList?.find(v => v.varietyId === varietyId);
  const galleryImages = variety
    ? (Array.isArray(variety.images) && variety.images.length ? variety.images : [variety.image || product?.image || '/seed_bag.png'])
    : [];

  useEffect(() => {
    if (galleryImages.length > 0) {
      setSelectedImage(galleryImages[0]);
    }
  }, [galleryImages.length, galleryImages[0]]);

  useEffect(() => {
    let isMounted = true;

    fetchProducts()
      .then((loadedProducts) => {
        if (isMounted) {
          setProducts(loadedProducts);
        }
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (!variety && isLoading) {
    return (
      <div className="product-not-found">
        <h2>Loading Variety...</h2>
      </div>
    );
  }

  if (!variety) {
    return (
      <div className="product-not-found">
        <h2>Variety Not Found</h2>
        <Link to={`/products/${id}`} className="btn btn-primary">Back to Product</Link>
      </div>
    );
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'benefits':
        return (
          <ul className="tab-list">
            {(variety.benefits || []).map((benefit, idx) => (
              <li key={idx}><CheckCircle size={20} color="var(--primary-green)" className="tab-icon" /> {benefit}</li>
            ))}
          </ul>
        );
      case 'technical':
        const specs = variety.Parameters || variety.technicalSpecifications || [];
        return (
          <div className="tech-specs-grid">
            {specs.map((spec, idx) => (
              <div key={idx} className="tech-spec-item">
                <span className="spec-label">{spec.label}</span>
                <span className="spec-value">{spec.value}</span>
              </div>
            ))}
          </div>
        );
      case 'physical':
        const features = variety.ObservableTraits || variety.Observabletraits || variety.physicalFeatures || [];
        const isObjectFormat = features.length > 0 && typeof features[0] === 'object';

        if (isObjectFormat) {
          return (
            <div className="tech-specs-grid">
              {features.map((feature, idx) => (
                <div key={idx} className="tech-spec-item">
                  <span className="spec-label">{feature.label}</span>
                  <span className="spec-value">{feature.value}</span>
                </div>
              ))}
            </div>
          );
        }

        return (
          <ul className="tab-list">
            {features.map((feature, idx) => (
              <li key={idx}>
                <CheckCircle size={20} color="var(--primary-green)" className="tab-icon" /> {feature}
              </li>
            ))}
          </ul>
        );
      default:
        return null;
    }
  };

  return (
    <div className="variety-details-page">
      <div className="variety-container">
        <Link to={`/products/${id}`} className="back-link" style={{ alignSelf: 'flex-start', marginBottom: '-2rem', padding: '0.6rem', borderRadius: '50%', background: 'var(--primary-green)', color: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ArrowLeft size={20} />
        </Link>
        {/* Top Section */}
        <div className="variety-top">
          <div className="variety-image-box">
          <div className="variety-thumbnail-panel">
            {galleryImages.map((src, idx) => (
              <button
                key={idx}
                type="button"
                className={`thumb-button ${src === selectedImage ? 'active' : ''}`}
                onClick={() => setSelectedImage(src)}
                aria-label={`Show image ${idx + 1}`}
              >
                <img src={src} alt={`${variety.name} thumbnail ${idx + 1}`} />
              </button>
            ))}
          </div>

          <div className="variety-main-image">
            <img src={selectedImage || galleryImages[0] || '/seed_bag.png'} alt={variety.name} />
          </div>
        </div>
          <div className="variety-intro">
            <h1>{variety.name}</h1>

            <div className="variety-table-box" style={{ marginTop: '2rem' }}>
              <h3>Product Overview</h3>
              <table className="overview-table">
                <tbody>
                  <tr>
                    <td><strong>Variety Name</strong></td>
                    <td>{variety.name}</td>
                  </tr>
                  <tr>
                    <td><strong>Type of Product</strong></td>
                    <td>{variety.type}</td>
                  </tr>
                  <tr>
                    <td><strong>Crop Name</strong></td>
                    <td>{variety.cropName}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Bottom Section (Tabs only) */}
        <div className="variety-bottom">
          {/* Tabs */}
          <div className="variety-tabs-box">
            <div className="tabs-header">
              <button
                className={`tab-btn ${activeTab === 'benefits' ? 'active' : ''}`}
                onClick={() => setActiveTab('benefits')}
              >
                Benefits
              </button>
              <button
                className={`tab-btn ${activeTab === 'technical' ? 'active' : ''}`}
                onClick={() => setActiveTab('technical')}
              >
                {variety.Parameters ? 'Parameters' : 'Technical Specifications'}
              </button>
              <button
                className={`tab-btn ${activeTab === 'physical' ? 'active' : ''}`}
                onClick={() => setActiveTab('physical')}
              >
                {(variety.ObservableTraits || variety.Observabletraits) ? 'Observable Traits' : 'Physical Features'}
              </button>
            </div>

            <div className="tab-content">
              {renderTabContent()}

              {/* Static Disclaimer */}
              <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
                <p style={{ fontSize: '0.85rem', color: '#64748b', fontStyle: 'italic', margin: 0, lineHeight: 1.6 }}>
                  <strong style={{ color: 'var(--black)' }}>Disclaimer:</strong> The technical specifications, physical features, and benefits mentioned above are based on standard cultivation practices under optimum environmental conditions. Actual field performance may vary depending on local soil quality, climate anomalies, and specific farming techniques.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* View More Button at Bottom */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
          <Link to={`/contact`} className="btn btn-primary" style={{ fontWeight: '600', padding: '1rem 3rem' }}>
            Contact Us for More Information
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VarietyDetails;

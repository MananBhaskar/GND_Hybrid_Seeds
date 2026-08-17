import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productsData as fallbackProductsData } from '../../data/products';
import { fetchProducts } from '../../services/productService';
import { productUrl, toUrlSlug } from '../../utils/catalogUrl';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import './VarietyDetails.css';

function VarietyDetails() {
  const { id, varietyId, productSlug, varietySlug } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('benefits'); // 'benefits', 'technical', 'physical'
  const [products, setProducts] = useState(fallbackProductsData);
  const [isLoading, setIsLoading] = useState(true);

  const product = productSlug
    ? products.find((item) => toUrlSlug(item.name) === productSlug)
    : id
    ? products.find((item) => String(item.id) === String(id))
    : products.find((item) => item.varietiesList?.some((itemVariety) => String(itemVariety.varietyId) === String(varietyId)));
  const variety = product?.varietiesList?.find((item) => (
    varietySlug ? toUrlSlug(item.name) === varietySlug : String(item.varietyId) === String(varietyId)
  ));
  const mainImg = variety?.image || product?.image || '/seed_bag.png';
  const images = Array.isArray(variety?.images) && variety.images.length ? variety.images : [mainImg];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate(product ? productUrl(product) : '/products', { replace: true });
  };

  useEffect(() => {
    if (images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [images.length]);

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
        <Link to={product ? productUrl(product) : '/products'} className="btn btn-primary">Back to Products</Link>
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
        <button type="button" onClick={goBack} className="back-link" aria-label="Back to product" style={{ alignSelf: 'flex-start', marginBottom: '-2rem', padding: '0.6rem', borderRadius: '50%', background: 'var(--primary-green)', color: 'white', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <ArrowLeft size={20} />
        </button>
        {/* Top Section */}
        <div className="variety-top">
          <div className="variety-image-gallery">
            <div className="variety-thumbnails">
              {images.map((img, idx) => (
                <div
                  key={idx}
                  className={`thumbnail ${idx === currentImageIndex ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(idx)}
                >
                  <img src={img} alt={`${variety.name} thumbnail ${idx + 1}`} />
                </div>
              ))}
            </div>
            <div className="variety-main-image">
              <img src={images[currentImageIndex]} alt={variety.name} />
            </div>
          </div>
          <div className="variety-intro">
            <h1>{variety.name}</h1>

            <div className="variety-table-box" style={{ marginTop: '2rem' }}>
              <h3>GND Hybrid Seeds</h3>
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


import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from '../../data/products';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import './VarietyDetails.css';

function VarietyDetails() {
  const { id, varietyId } = useParams();
  const [activeTab, setActiveTab] = useState('benefits'); // 'benefits', 'technical', 'physical'

  const product = productsData.find(p => p.id === parseInt(id));
  const variety = product?.varietiesList?.find(v => v.varietyId === varietyId);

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
            {variety.benefits.map((benefit, idx) => (
              <li key={idx}><CheckCircle size={20} color="var(--primary-green)" className="tab-icon" /> {benefit}</li>
            ))}
          </ul>
        );
      case 'technical':
        return (
          <div className="tech-specs-grid">
            {variety.technicalSpecifications.map((spec, idx) => (
              <div key={idx} className="tech-spec-item">
                <span className="spec-label">{spec.label}</span>
                <span className="spec-value">{spec.value}</span>
              </div>
            ))}
          </div>
        );
      case 'physical':
        return (
          <ul className="tab-list">
            {variety.physicalFeatures.map((feature, idx) => (
              <li key={idx}><CheckCircle size={20} color="var(--primary-green)" className="tab-icon" /> {feature}</li>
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
            <img src={variety.image || product.image || "/seed_bag.png"} alt={variety.name} />
          </div>
          <div className="variety-intro">
            <h1>{variety.name}</h1>
            <p className="variety-traits">{variety.traits}</p>
            <p className="variety-desc">{variety.description}</p>

          </div>
        </div>

        {/* Bottom Section */}
        <div className="variety-bottom">
          {/* Left Table */}
          <div className="variety-table-box">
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


          {/* Right Tabs */}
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
                Technical Specifications
              </button>
              <button
                className={`tab-btn ${activeTab === 'physical' ? 'active' : ''}`}
                onClick={() => setActiveTab('physical')}
              >
                Physical Features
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
          <Link to={`/products/${id}`} className="btn btn-primary" style={{ fontWeight: '600', padding: '1rem 3rem' }}>
            View More Varieties of {product.name}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VarietyDetails;

import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from '../../data/products';
import { ArrowLeft } from 'lucide-react';
import './ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();
  const product = productsData.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h2>Product Not Found</h2>
        <Link to="/products" className="btn btn-primary">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="products-page">
      {/* Product Hero Header */}
      <section className="products-hero" style={{ 
        backgroundImage: "linear-gradient(to right, rgba(13, 106, 53, 0.9), rgba(13, 106, 53, 0.7)), url('https://images.unsplash.com/photo-1595856728068-07e5f1d02c91?q=80&w=1920&auto=format&fit=crop')",
        paddingBottom: '4rem'
      }}>
        <div className="products-hero-content">
          <Link to="/products" className="btn btn-outline-white" style={{ marginBottom: '2rem', padding: '0.4rem 1rem' }}>
            <ArrowLeft size={16} /> Back to Products
          </Link>
          
          <div style={{ display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '20px', flexShrink: 0 }}>
               <img src={product.image} alt={product.name} style={{ width: '150px', height: '150px', objectFit: 'contain' }} />
            </div>
            <div style={{ flex: 1, minWidth: '300px' }}>
              <span className="badge" style={{ marginBottom: '1rem', backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.4)' }}>
                {product.varieties} Available
              </span>
              <h1 style={{ fontSize: '3rem' }}>{product.name}</h1>
              <p style={{ maxWidth: '800px', fontSize: '1.15rem' }}>{product.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Varieties Grid */}
      <section className="section flagship">
        <div className="section-header text-center">
          <h2>Available Varieties</h2>
          <p>Explore the specific varieties of {product.name} engineered for ultimate farming success.</p>
        </div>

        <div className="product-grid">
          {product.varietiesList && product.varietiesList.map((variety, idx) => (
            <div key={idx} className="product-card">
              <div className="product-image-wrap">
                <img src={product.image} alt={variety.name} className="product-img" />
              </div>
              <h4>{variety.name}</h4>
              <p style={{ minHeight: '60px', marginBottom: '1.5rem', color: 'var(--text-gray)', fontSize: '0.95rem' }}>
                {variety.traits}
              </p>
              <Link to={`/products/${product.id}/variety/${variety.varietyId}`} className="btn btn-primary full-width">View More</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;

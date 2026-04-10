import React from 'react';
import { Link } from 'react-router-dom';
import { productsData } from '../../data/products';
import './Products.css';

function Products() {
  return (
    <div className="products-page">
      {/* Products Hero */}
      <section className="products-hero" style={{ 
        backgroundImage: "linear-gradient(to right, rgba(13, 106, 53, 0.8), rgba(13, 106, 53, 0.4)), url('https://images.unsplash.com/photo-1595856728068-07e5f1d02c91?q=80&w=1920&auto=format&fit=crop')" 
      }}>
        <div className="products-hero-content">
          <h1>Our Premium Products</h1>
          <p>Explore our extensive range of high-yielding, disease-resistant seeds<br/>designed for maximum agricultural success.</p>
        </div>
      </section>

      {/* Products List */}
      <section className="section flagship">
        <div className="section-header text-center">
          <h2>Explore Our Seed Collection</h2>
          <p>Browse through our collection to find the perfect match for your farm.<br/>Each variety is engineered for success in Indian climates.</p>
        </div>

        <div className="product-grid">
          {productsData.map(product => (
            <Link key={product.id} to={`/products/${product.id}`} className="product-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} className="product-img" />
              </div>
              <h4>{product.name}</h4>
              <p style={{ minHeight: 'auto', marginBottom: '1.5rem', fontWeight: '600', color: 'var(--primary-green)' }}>
                {product.varieties} available
              </p>
              <div className="btn btn-primary full-width">View More</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Products;

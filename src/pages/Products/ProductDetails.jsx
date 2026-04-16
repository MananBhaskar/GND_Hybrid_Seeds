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
                <img src={variety.image || product.image} alt={variety.name} className="product-img" />
              </div>
              <h4 style={{ marginBottom: '1rem' }}>{variety.name}</h4>
              <Link to={`/products/${product.id}/variety/${variety.varietyId}`} className="btn btn-primary full-width">View More</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;

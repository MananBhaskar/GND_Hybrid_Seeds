import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProducts } from '../../services/productService';
import { toUrlSlug, varietyUrl } from '../../utils/catalogUrl';
import { ArrowLeft } from 'lucide-react';
import './ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  // Wait for the merged catalogue so edited varieties never flash back to
  // their hardcoded versions before the API response arrives.
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const product = products.find((item) => String(item.id) === String(id) || toUrlSlug(item.name) === id);

  const goBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate('/products', { replace: true });
  };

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

  if (!product && isLoading) {
    return (
      <div className="product-not-found">
        <h2>Loading Product...</h2>
      </div>
    );
  }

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
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem 0' }}>
        <button type="button" onClick={goBack} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-green)', textDecoration: 'none', fontWeight: '600', padding: '0.5rem 1rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
          <ArrowLeft size={20} /> Back to Products
        </button>
      </div>

      {/* Varieties Grid */}
      <section className="section flagship" style={{ paddingTop: '2rem' }}>
        <div className="section-header text-center">
          <h2>Available Varieties</h2>
          <p>Explore the specific varieties of {product.name} engineered for ultimate farming success.</p>
        </div>

        <div className="product-grid">
          {product.varietiesList && product.varietiesList.map((variety, idx) => (
            <div key={idx} className="sub-product-card">
              <div className="sub-product-image-wrap">
                <img src={variety.images?.[0] || variety.image || '/no-image.svg'} alt={variety.name} className="sub-product-img" />
              </div>
              <h4>{variety.name}</h4>

              <Link to={varietyUrl(product, variety)} className="btn btn-primary full-width">View More</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;

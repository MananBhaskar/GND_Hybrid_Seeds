import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData as fallbackProductsData } from '../../data/products';
import { fetchProducts } from '../../services/productService';
import { ArrowLeft } from 'lucide-react';
import './ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();
  const [products, setProducts] = useState(fallbackProductsData);
  const [isLoading, setIsLoading] = useState(true);
  const product = products.find(p => String(p.id) === String(id));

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
        <Link
          to="/products"
          className="back-link"
          title="Back to Products"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0.6rem',
            borderRadius: '50%',
            background: 'green',
            color: '#fff',
            width: '40px',
            height: '40px',
            textDecoration: 'none',
            marginBottom: '2rem'
          }}
        >
          <ArrowLeft size={20} color="white" />
        </Link>
      </div>

      {/* Varieties Grid */}
      <section >
        <div className=" text-center">
          <h2>Available Varieties</h2>
          <p>Explore the specific varieties of {product.name} engineered for ultimate farming success.</p>
        </div>

        <div className="product-grid">
          {product.varietiesList && product.varietiesList.map((variety, idx) => (
            <div key={idx} className="product-card">
              <div className="product-image-wrap">
                <img src={variety.image || product.image} alt={variety.name} className="product-img" />
              </div>
              <h4>{variety.name}</h4>
              <p className="request-price">Request for Price</p>
              <Link to={`/products/${product.id}/variety/${variety.varietyId}`} className="btn btn-primary full-width">View More</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ProductDetails;

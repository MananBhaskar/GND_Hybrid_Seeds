import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsData as fallbackProductsData } from '../../data/products';
import { fetchProducts } from '../../services/productService';
import { productUrl } from '../../utils/catalogUrl';
import './Products.css';

function Products() {
  const [products, setProducts] = useState(fallbackProductsData);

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
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="products-page main-products-page">
      {/* Products Hero */}


      {/* Products List */}
      <section className="section flagship">
        <div className="section-header text-center">
          <h2>Explore Our Seed Collection</h2>
          <p>Browse through our collection to find the perfect match for your farm.<br />Each variety is engineered for success in Indian climates.</p>
        </div>

        <div className="product-grid">
          {[...products]
            .sort((first, second) => (first.name || '').localeCompare(second.name || '', undefined, { sensitivity: 'base' }))
            .map((product) => (
            <Link key={product.id} to={productUrl(product)} className="product-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} className="product-img" />
              </div>
              <h4>{product.name}</h4>
              <p style={{ minHeight: 'auto', marginBottom: '1.5rem', fontWeight: '600', color: 'var(--primary-green)' }}>
                {product.varietiesList?.length === 1 
                  ? '1 Variety available' 
                  : `${product.varietiesList?.length || 0} Varieties available`}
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

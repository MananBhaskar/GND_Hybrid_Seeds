import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Quote, ShieldCheck, Star, Sprout, ThumbsUp } from 'lucide-react';
import { fetchProducts } from '../services/productService';
import { productUrl } from '../utils/catalogUrl';

const testimonials = [
  {
    id: 1,
    name: 'Kulwinder Singh',
    location: 'Punjab',
    text: 'The GND  Summerdeep variety has transformed my farm. The yield was incredible and the plants were highly disease-resistant.',
    avatar: '/default-avatar.svg',
  },
  {
    id: 2,
    name: 'Sukhbir Singh',
    location: 'Punjab',
    text: "I've been using GND Seeds for the past 3 years. The Tomato gave us double the yield compared to local varieties.",
    avatar: '/default-avatar.svg',
  },
  {
    id: 3,
    name: 'Amrit Rathor',
    location: 'Maharashtra',
    text: 'Excellent germination rates! The Chili seeds provided consistent growth and a fantastic harvest.',
    avatar: '/default-avatar.svg',
  },
];

const featuredCropNames = ['Cauliflower', 'Water melon', 'Radish', 'Bhindi', 'Tomato', 'Cucumber'];

const getFeaturedCrops = (products) => featuredCropNames
  .map((cropName) => products.find((product) => product.name?.trim().toLowerCase() === cropName.toLowerCase()))
  .filter(Boolean)
  .sort((firstProduct, secondProduct) => firstProduct.name.localeCompare(secondProduct.name));

function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [fade, setFade] = useState(true);
  const [carouselIndex, setCarouselIndex] = useState(0);
  // Do not render the bundled catalogue while the saved catalogue is loading.
  const [flagshipProducts, setFlagshipProducts] = useState([]);
  const [isProductsLoading, setIsProductsLoading] = useState(true);

  const [itemsPerPage, setItemsPerPage] = useState(3);
  const maxIndex = Math.max(0, flagshipProducts.length - itemsPerPage);

  useEffect(() => {
    const updateItemsPerPage = () => {
      setItemsPerPage(window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3);
    };

    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  useEffect(() => {
    let isMounted = true;

    fetchProducts()
      .then((products) => {
        if (isMounted) {
          setFlagshipProducts(getFeaturedCrops(products));
        }
      })
      .catch((error) => {
        console.error(error);
      })
      .finally(() => {
        if (isMounted) {
          setIsProductsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    setCarouselIndex((currentIndex) => Math.min(currentIndex, maxIndex));
  }, [maxIndex]);

  const nextSlide = () => {
    setCarouselIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
  };

  const prevSlide = () => {
    setCarouselIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
        setFade(true);
      }, 400);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const goToTestimonial = (idx) => {
    setFade(false);
    setTimeout(() => {
      setActiveTestimonial(idx);
      setFade(true);
    }, 400);
  };

  return (
    <div className="home-content">
      <header className="hero">
        <div className="hero-content">
          <div className="badge">High-Yield Seeds specifically formulated</div>
          <h1>Sowing the Seeds<br />of a <span className="highlight-text">Greener</span>, High-<br />Yielding Future</h1>
          <p>
            Experience excellence in each harvest. We bring premium
            seeds that yield the best results for your farm.
          </p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary lg">Explore Our Seeds <span>{'>'}</span></Link>
            <Link to="/contact" className="btn btn-white lg text-dark">Contact Us</Link>
          </div>
        </div>
      </header>

      <section className="section optimized-varieties">
        <div className="section-header text-center">
          <h2>Our Premium Seed Varieties</h2>
          <p>Discover high-performance seeds designed for superior yield, strong resistance, and healthy crop growth, ideal for both traditional and modern farming practices.</p>
        </div>

        {isProductsLoading ? (
          <div className="product-carousel" aria-live="polite">
            <p>Loading seed varieties...</p>
          </div>
        ) : (
          <>
            <div className="product-carousel">
              <button type="button" className="carousel-btn left" onClick={prevSlide} aria-label="Previous products">{'<'}</button>

          <div className="carousel-viewport">
            <div
              className="carousel-track"
              style={{
                display: 'flex',
                gap: 'var(--carousel-gap)',
                transition: 'transform 0.4s ease-in-out',
                transform: `translateX(calc(-${carouselIndex} * ((100% - ${(itemsPerPage - 1)} * var(--carousel-gap)) / ${itemsPerPage} + var(--carousel-gap))))`,
              }}
            >
              {flagshipProducts.map((product) => (
                <div
                  key={product.id}
                  className="product-card"
                  style={{ flex: `0 0 calc((100% - ${(itemsPerPage - 1)} * var(--carousel-gap)) / ${itemsPerPage})` }}
                >
                  <div className="product-image-wrap">
                    <img src={product.image} alt={product.name} className="product-img" />
                  </div>
                  <h4>{product.name}</h4>
                  <Link to={productUrl(product)} className="btn btn-primary full-width">View More</Link>
                </div>
              ))}
            </div>
          </div>

              <button type="button" className="carousel-btn right" onClick={nextSlide} aria-label="Next products">{'>'}</button>
            </div>
            <div className="carousel-dots">
              {[...Array(maxIndex + 1)].map((_, idx) => (
                <span
                  key={idx}
                  className={`dot ${idx === carouselIndex ? 'active' : ''}`}
                  onClick={() => setCarouselIndex(idx)}
                />
              ))}
            </div>
          </>
        )}
      </section>

      <section className="section engineered-success">
        <div className="engineered-content">
          <h2>Engineered for the Indian<br />Farmer's Success</h2>

          <div className="feature-list">
            <div className="feature-item">
              <div className="icon-box green"><Sprout size={20} color="white" /></div>
              <div className="feature-text">
                <h4>Superior Germination Rate</h4>
                <p>Our seeds undergo rigorous testing to ensure a high germination percentage, giving you more plants per packet.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="icon-box green"><ShieldCheck size={20} color="white" /></div>
              <div className="feature-text">
                <h4>Disease Resistant</h4>
                <p>We develop strains that naturally repel common pests, reducing the need for strong chemical pesticides.</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="icon-box green"><ThumbsUp size={20} color="white" /></div>
              <div className="feature-text">
                <h4>Less Impedance</h4>
                <p>Designed to thrive in varying soil conditions, promising steady and reliable growth rates early.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="engineered-image">
          <img src="/Enginerr_image.png" alt="Scientist in field" />
          <div className="floating-badge">
            <span className="badge-number">10k+</span>
            <span className="badge-text">Farmers across 15 Indian States</span>
          </div>
        </div>
      </section>

      <section className="section testimonial">
        <Quote className="quote-icon" size={48} color="#e5e7eb" fill="#e5e7eb" />
        <div className={`testimonial-slide ${fade ? 'testimonial-visible' : 'testimonial-hidden'}`}>
          <div className="testimonial-stars">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={20} fill="#f59e0b" color="#f59e0b" />
            ))}
          </div>
          <p className="quote-text">"{testimonials[activeTestimonial].text}"</p>
          <div className="author">
            <img
              className="author-img"
              src={testimonials[activeTestimonial].avatar}
              alt={testimonials[activeTestimonial].name}
            />
            <div className="author-info">
              <strong>{testimonials[activeTestimonial].name}</strong>
              <span>{testimonials[activeTestimonial].location}</span>
            </div>
          </div>
        </div>
        <div className="testimonial-dots">
          {testimonials.map((_, idx) => (
            <span
              key={idx}
              className={`dot ${idx === activeTestimonial ? 'active' : ''}`}
              onClick={() => goToTestimonial(idx)}
            />
          ))}
        </div>
      </section>

      <section className="cta-banner">
        <h2>Boost Your Harvest with GND Seeds</h2>
        <p>Trusted by thousands of Indian farmers for better growth, higher yield, and reliable performance.</p>
        <p className="contact-email" style={{ color: 'var(--light-green)', marginTop: '0.5rem', marginBottom: '2rem' }}>
          Contact us at <a href="mailto:gnd.hybrid.seeds@gmail.com">gnd.hybrid.seeds@gmail.com</a>
        </p>
        <div className="cta-actions">
          <Link to="/contact" className="btn btn-danger lg">Contact Us Now {'>'}</Link>
        </div>
      </section>
    </div>
  );
}

export default Home;

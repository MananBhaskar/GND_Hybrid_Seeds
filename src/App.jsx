import React from 'react';
import './App.css';
import { Leaf, Download, Search, Menu, Quote, ShieldCheck, ThumbsUp, Sprout, ArrowRight } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <img src="/gnd_logo.png" alt="GND Hybrid Seeds" className="logo-icon" />
          </div>
          <ul className="nav-links">
            <li><a href="#" className="active">Home</a></li>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Our Seeds</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
          <div className="nav-actions">
            <button className="btn btn-outline text-black border-none">Start Planting</button>
            <button className="btn btn-primary">Download Catalog <Download /></button>
            <Menu className="mobile-menu" size={24} />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <div className="badge">🌱 High-Yield Seeds specifically formulated</div>
          <h1>Sowing the Seeds<br />of a <span className="highlight-text">Greener</span>, High-<br />Yielding Future</h1>
          <p>
            Experience excellence in each harvest. We bring premium
            seeds that yield the best results for your farm.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary lg">Explore Our Seeds <span>›</span></button>
            <button className="btn btn-white lg text-dark">Contact Us</button>
          </div>
        </div>
      </header>

      {/* Scientifically Optimized Varieties */}
      <section className="section optimized-varieties">
        <div className="section-header text-center">
          <h2>Our Flagship Varieties</h2>
          <p>Explore top-rated seeds that push the boundaries of yield and <br />resistance. Perfect for your conventional or modern farm setup.</p>
        </div>

        <div className="product-carousel">
          <div className="carousel-btn left">‹</div>

          <div className="product-grid">
            <div className="product-card">
              <div className="product-image-wrap">
                <img src="/seed_bag.png" alt="Super Gold Tomato" className="product-img" />
              </div>
              <h4>GND Super Gold Tomato</h4>
              <p>High yielding tomatoes characterized by vibrant colors and remarkable disease resistance, making them perfect for markets.</p>
              <button className="btn btn-primary full-width">View More </button>
            </div>
            <div className="product-card">
              <div className="product-image-wrap">
                <img src="/seed_bag.png" alt="Pro-Yield Maize" className="product-img" />
              </div>
              <h4>GND Pro-Yield Maize</h4>
              <p>Drought-tolerant maize variety with strong stalks and heavy ears, providing steady output for challenging environments.</p>
              <button className="btn btn-primary full-width">View More </button>
            </div>
            <div className="product-card">
              <div className="product-image-wrap">
                <img src="/seed_bag.png" alt="Emerald Chili" className="product-img" />
              </div>
              <h4>GND Emerald Chili</h4>
              <p>Produces an abundance of spicy, green chilies with excellent shelf life. Highly sought after by both local grids and export markets.</p>
              <button className="btn btn-primary full-width">View More </button>
            </div>
          </div>

          <div className="carousel-btn right">›</div>
        </div>
        <div className="carousel-dots">
          <span className="dot active"></span>
          <span className="dot"></span>
        </div>
      </section>

      {/* Engineered for Success */}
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
          <img src="https://images.unsplash.com/photo-1599813358983-4a1d3032d169?q=80&w=800&auto=format&fit=crop" alt="Scientist in field" />
          <div className="floating-badge">
            <span className="badge-number">10k+</span>
            <span className="badge-text">Farmers across 15 Indian States</span>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section testimonial">
        <Quote className="quote-icon" size={48} color="#e5e7eb" fill="#e5e7eb" />
        <p className="quote-text">
          "GND Seeds helped me double my vegetable harvest this<br />
          year! The resistance to heat and pests was remarkable. My<br />
          family's income has truly transformed."
        </p>
        <div className="author">
          <img className="author-img" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" alt="Ravi Varma" />
          <div className="author-info">
            <strong>Ravi Varma</strong>
            <span>Maharashtra, India</span>
          </div>
        </div>
      </section>

      {/* Flagship Varieties */}
      <section className="section flagship">
        <div className="section-header text-center">
          <h2>Our Flagship Varieties</h2>
          <p>Explore top-rated seeds that push the boundaries of yield and <br />resistance. Perfect for your conventional or modern farm setup.</p>
        </div>

        <div className="product-carousel">
          <div className="carousel-btn left">‹</div>

          <div className="product-grid">
            <div className="product-card">
              <div className="product-image-wrap">
                <img src="/seed_bag.png" alt="Super Gold Tomato" className="product-img" />
              </div>
              <h4>GND Super Gold Tomato</h4>
              <p>High yielding tomatoes characterized by vibrant colors and remarkable disease resistance, making them perfect for markets.</p>
              <button className="btn btn-primary full-width">View More </button>
            </div>
            <div className="product-card">
              <div className="product-image-wrap">
                <img src="/seed_bag.png" alt="Pro-Yield Maize" className="product-img" />
              </div>
              <h4>GND Pro-Yield Maize</h4>
              <p>Drought-tolerant maize variety with strong stalks and heavy ears, providing steady output for challenging environments.</p>
              <button className="btn btn-primary full-width">View More </button>
            </div>
            <div className="product-card">
              <div className="product-image-wrap">
                <img src="/seed_bag.png" alt="Emerald Chili" className="product-img" />
              </div>
              <h4>GND Emerald Chili</h4>
              <p>Produces an abundance of spicy, green chilies with excellent shelf life. Highly sought after by both local grids and export markets.</p>
              <button className="btn btn-primary full-width">View More </button>
            </div>
          </div>

          <div className="carousel-btn right">›</div>
        </div>
        <div className="carousel-dots">
          <span className="dot active"></span>
          <span className="dot"></span>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <h2>Ready to Transform Your Yield?</h2>
        <p>Join thousands of successful Indian farmers who trust GND Seeds to increase their harvest.</p>
        <p className="contact-email" style={{ color: "var(--light-green)", marginTop: "0.5rem", marginBottom: "2rem" }}>Contact us at info@gndseeds.com</p>
        <div className="cta-actions">
          <button className="btn btn-danger lg">Contact Us Now ›</button>
          <button className="btn btn-outline-white lg">Locate a Store near you</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo" style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem', gap: '0.5rem' }}>
              <Leaf className="logo-icon green-text" size={32} />
              <div className="logo-text">
                <strong style={{ color: 'var(--primary-green)' }}>GND Hybrid Seeds</strong>
              </div>
            </div>
            <p>Cultivating trust. Growing progress.<br />Experience the difference quality<br />seeds make in your agricultural journey.</p>
            <div className="social-links">
              <span className="social-icon">IN</span>
              <span className="social-icon">FB</span>
            </div>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#">Home</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Our Seeds</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Products</h4>
            <ul>
              <li><a href="#">Vegetables</a></li>
              <li><a href="#">Cereals</a></li>
              <li><a href="#">Seasonal Fruits</a></li>
              <li><a href="#">Consultancy</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>Information</h4>
            <ul>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
              <li><a href="#">Company Handbook</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2024 GND Hybrid Seeds. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

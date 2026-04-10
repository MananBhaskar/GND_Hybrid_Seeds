import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Sprout, Leaf, FlaskConical, PackageCheck } from 'lucide-react';
import './About.css';

function About() {
  // Scroll to top when page opens
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      {/* 1. HERO SECTION */}
      <section className="about-hero">
        <div className="hero-content">
          <span className="welcome-badge">Welcome to GND</span>
          <h1>Our Journey:<br /><span>From Soil to Success</span></h1>
          <p className="hero-desc">
            Empowering Indian Farmers with Quality and Innovation to cultivate a greener, more prosperous future.
          </p>
          <div className="hero-actions">
            <button className="btn btn-red" style={{ padding: '0.8rem 2rem', fontWeight: 600, borderRadius: '8px' }}>Our Story</button>
            <button className="btn btn-white" style={{ padding: '0.8rem 2rem', fontWeight: 600, borderRadius: '8px' }}>Our Impact</button>
          </div>
        </div>
      </section>

      {/* 2. COMMITMENT SECTION */}
      <section className="commitment-section">
        <div className="commitment-images">
          <img
            src="https://images.unsplash.com/photo-1595841696677-64df866c1f10?q=80&w=800&auto=format&fit=crop"
            alt="Farmer inspecting crop"
            className="farmer-img"
          />
          <div className="years-box">
            <h2>30+</h2>
            <p>Years of Excellence<br />in Agri-research</p>
          </div>
        </div>
        <div className="commitment-text">
          <h2>Rooted in Commitment,<br />Cultivating Prosperity</h2>
          <p>
            At GND Hybrid Seeds, we believe that the strength of a nation lies in the hands of its farmers. Our journey began with a simple yet profound vision: to bring the highest quality seeds to every agricultural corner of India and beyond.
          </p>
          <p>
            We specialize in developing high-yield, resilient varieties that are specifically tailored for diverse agro-climatic zones. GND isn't just a business for us; it's a monumental technical pursuit. We are resolutely dedicated to soil health, environmental sustainability, and the farmer's long-term prosperity.
          </p>

          <div className="commitment-points">
            <div className="point-item">
              <h4><ShieldCheck size={20} color="var(--primary-green)" /> Purity Guaranteed</h4>
              <p>Every single seed variety passes through rigorous genetic purity audits.</p>
            </div>
            <div className="point-item">
              <h4><Leaf size={20} color="var(--primary-green)" /> Sustainable Growth</h4>
              <p>Innovations aimed at reducing water dependency and pesticide usage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROCESS SECTION */}
      <section className="process-section">
        <h2>Scientific Precision in Every Seed</h2>
        <p>From the lab to the final harvest, our production standards follow a strict methodology to ensure that our seeds perform flawlessly, regardless of environmental stresses.</p>

        <div className="process-grid">
          <div className="process-card">
            <div className="icon-box">
              <Sprout size={28} />
            </div>
            <h3>Seed Selection</h3>
            <p>We handpick best-in-class parental lines based on deep marker-assisted trait screening to ensure high vigor and vitality.</p>
            <img src="https://images.unsplash.com/photo-1628183610931-155700874e0d?q=80&w=600&auto=format&fit=crop" alt="Seed selection lab" />
          </div>

          <div className="process-card">
            <div className="icon-box">
              <FlaskConical size={28} />
            </div>
            <h3>Rigorous Testing</h3>
            <p>Another sequence of advanced tests verify germination rates, moisture tolerance, and disease resistance matrices.</p>
            <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop" alt="Laboratory testing" />
          </div>

          <div className="process-card">
            <div className="icon-box">
              <PackageCheck size={28} />
            </div>
            <h3>Quality Packaging</h3>
            <p>Seeds are sealed dynamically using climate-resistant materials to maintain peak moisture content.</p>
            <img src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=600&auto=format&fit=crop" alt="Seed packaging" />
          </div>
        </div>
      </section>

      {/* 4. IMPACT SECTION */}
      <section className="impact-section">
        <div className="impact-text">
          <h2>Cultivating Change Across India</h2>
          <p>From the fertile plains of Punjab to the tropical fields of Tamil Nadu, GND Hybrid Seeds is a trusted partner for over 2 million farmers. We are reshaping the landscape of domestic agriculture by delivering reliable, highly adaptable seed varieties across the nation.</p>

          <div className="stats-grid">
            <div className="stat-item">
              <h3>22+</h3>
              <p>States Reached</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Distributor Network</p>
            </div>
            <div className="stat-item">
              <h3>15M</h3>
              <p>Hectares Planted</p>
            </div>
            <div className="stat-item">
              <h3>98%</h3>
              <p>Satisfaction Rate</p>
            </div>
          </div>
        </div>

        <div className="impact-map">
          <div className="map-card">
            <h4>North / West</h4>
            <p>Resilience</p>
          </div>
          <div className="map-card">
            <h4>Central India</h4>
            <p>Productivity</p>
          </div>
          <div className="map-card">
            <h4>South India</h4>
            <p>Vitality</p>
          </div>
        </div>
      </section>

      {/* 5. VISION SECTION */}
      <section className="vision-section">
        <div className="vision-content">
          <h2>The Future of Farming is<br /><span>Smarter, Greener, Faster.</span></h2>
          <p className="vision-quote">
            "Our vision is to redefine the Indian agricultural landscape by integrating cutting-edge biotechnology with ground-level wisdom, ensuring that every farmer has the tools to feed a growing nation with dignity and success."
          </p>

          <div className="founder-profile">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop" alt="Dr R.K. Shivanand" />
            <div className="founder-info">
              <h4>Dr. R.K. Shivanand</h4>
              <p>Founder & Lead Scientist</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;

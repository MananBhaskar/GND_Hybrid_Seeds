import React, { useEffect } from 'react';
import { ShieldCheck, Sprout, Leaf, FlaskConical, PackageCheck, Check } from 'lucide-react';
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

          <h1>Our Journey:<br /><span>From Soil to Success</span></h1>
          <p className="hero-desc">
            Empowering Indian Farmers with Quality and Innovation to cultivate a greener, more prosperous future.
          </p>

        </div>
      </section>

      {/* MEMORIAL SECTION */}
      <section className="memorial-section">
        <div className="memorial-container">
          <div className="memorial-image-col">
            <div className="memorial-image-wrapper">
              <img src="/mandeep_singh_dhanoa.jpg" alt="Late S. Mandeep Singh Dhanoa" className="memorial-img" />
            </div>
          </div>
          <div className="memorial-text-col">
            <span className="memorial-badge">Honoring Our Legacy</span>
            <h2>In Memory of Late S. Mandeep Singh Dhanoa</h2>
            
            <p className="memorial-highlight">
              GND Hybrid Seeds was founded with a clear vision—to develop and provide quality hybrid seeds that help farmers achieve better productivity, superior crop quality, and greater profitability.
            </p>
            
            <p className="memorial-body-text">
              The foundation of this vision was laid by Late S. Mandeep Singh Dhanoa and his wife, Ranjeet Kaur Dhanoa, the Founders of GND Hybrid Seeds.
            </p>
            
            <p className="memorial-body-text">
              His contribution to cauliflower breeding became the foundation upon which GND Hybrid Seeds continues to build its identity. His knowledge, dedication, and passion for agriculture remain an inspiration for the entire organization.
            </p>
          </div>
        </div>
      </section>

      {/* CONTINUING VISION SECTION */}
      <section className="continuing-vision-section">
        <div className="vision-container">
          <span className="vision-badge">Our Commitment</span>
          <h2>Our Continuing Vision</h2>
          
          <p className="vision-lead">
            Today, GND Hybrid Seeds carries forward his vision by focusing on research, innovation, quality, and farmer-oriented seed development. The company strives to develop and deliver hybrid seeds with desirable traits such as:
          </p>

          <div className="vision-traits-grid">
            <div className="trait-card">
              <div className="trait-icon-wrapper"><Check size={20} /></div>
              <h4>High yield potential</h4>
            </div>
            <div className="trait-card">
              <div className="trait-icon-wrapper"><Check size={20} /></div>
              <h4>Excellent crop quality</h4>
            </div>
            <div className="trait-card">
              <div className="trait-icon-wrapper"><Check size={20} /></div>
              <h4>Uniformity and consistency</h4>
            </div>
            <div className="trait-card">
              <div className="trait-icon-wrapper"><Check size={20} /></div>
              <h4>Strong adaptability</h4>
            </div>
            <div className="trait-card">
              <div className="trait-icon-wrapper"><Check size={20} /></div>
              <h4>Suitable maturity</h4>
            </div>
            <div className="trait-card">
              <div className="trait-icon-wrapper"><Check size={20} /></div>
              <h4>Superior quality seed</h4>
            </div>
            <div className="trait-card highlight">
              <div className="trait-icon-wrapper"><Check size={20} /></div>
              <h4>Better performance under diverse growing conditions</h4>
            </div>
          </div>

          <div className="vision-quote-wrapper">
            <blockquote className="vision-quote-card">
              <p>For GND Hybrid Seeds, every seed represents a commitment to the farmer.</p>
            </blockquote>
          </div>
        </div>
      </section>

      {/* 2. COMMITMENT SECTION */}
      <section className="commitment-section">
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
          </div>

          <div className="process-card">
            <div className="icon-box">
              <FlaskConical size={28} />
            </div>
            <h3>Rigorous Testing</h3>
            <p>Another sequence of advanced tests verify germination rates, moisture tolerance, and disease resistance matrices.</p>
          </div>

          <div className="process-card">
            <div className="icon-box">
              <PackageCheck size={28} />
            </div>
            <h3>Quality Packaging</h3>
            <p>Seeds are sealed dynamically using climate-resistant materials to maintain peak moisture content.</p>
          </div>
        </div>
      </section>

      {/* 4. IMPACT SECTION */}
      <section className="impact-section">
        <div className="impact-text">
          <h2>Cultivating Change Across India</h2>

          <p>
            From the fertile plains of Punjab to the tropical fields of Tamil Nadu,
            GND Hybrid Seeds is a trusted partner for over 2 million farmers.
            We are reshaping the landscape of domestic agriculture by delivering
            reliable, highly adaptable seed varieties across the nation.
          </p>
        </div>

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
      </section>

    </div>
  );
}

export default About;

import React from 'react';
import { Instagram, Facebook, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <div className="logo-footer">
            <img src="/gnd_logo.png" alt="GND Hybrid Seeds" />
          </div>
          <p>Revolutionizing Indian agriculture<br />through world-class hybrid seed<br />technology and farmer-first solutions.</p>
          <div className="social-links">
            <a href="#"><Instagram size={20} /></a>
            <a href="#"><Facebook size={20} /></a>
            <a href="#"><Mail size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="#">About Us</Link></li>
            <li><Link to="#">Products</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Legal</h4>
          <ul>
            <li><Link to="#">Privacy Policy</Link></li>
            <li><Link to="#">Terms of Service</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>


      </div>
      <div className="footer-content">

        {/* existing footer-brand */}
        {/* existing quick links */}
        {/* existing legal */}

        <div className="footer-map">
          <iframe
            title="GND Hybrid Seeds Location"
            src="https://www.google.com/maps?q=Booth%20No.%2012,%20Basant%20City%20EX-2,%20Village%20Threeke,%20Ludhiana,%20Punjab&output=embed"
            width="100%"
            height="220"
            style={{
              border: 0,
              borderRadius: "16px"
            }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

      </div>
      <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", fontSize: "0.8rem", color: "var(--text-gray)", borderTop: "1px solid var(--border-color)", paddingTop: "1.5rem", marginTop: "1rem" }}>
        <p>© 2026 GND Hybrid Seeds India. All rights reserved.</p>
        <p>ISO 9001:2015 Certified &nbsp;&nbsp;|&nbsp;&nbsp; Made in India</p>
      </div>

    </footer>
  );
}

export default Footer;

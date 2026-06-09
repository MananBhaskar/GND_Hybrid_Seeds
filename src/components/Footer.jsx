import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';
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
            <a href="https://www.instagram.com/_gndhybridseeds_?igsh=MTRkbGRmZTZ5Mm96dA=="><Instagram size={20} /></a>
            <a href="mailto:[gnd.hybrid.seeds@gmail.com]"><Mail size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Legal</h4>
          <ul>
            <li><Link to="#">Privacy Policy</Link></li>
            <li><Link to="#">Terms of Service</Link></li>

          </ul>
        </div>

        <div className="footer-map">
          <iframe
            title="GND Hybrid Seeds location"
            src="https://www.google.com/maps?q=GND%20Hybrid%20Seeds%20Basant%20City%20Ludhiana%20Punjab&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 GND Hybrid Seeds India. All rights reserved.</p>
        <p>ISO 9001:2015 Certified &nbsp;&nbsp;|&nbsp;&nbsp; Made in India</p>
      </div>
    </footer>
  );
}

export default Footer;

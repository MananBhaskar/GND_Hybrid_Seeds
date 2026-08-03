import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { downloadCatalog } from '../services/catalogService';

function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleCatalogDownload = async () => {
    try {
      await downloadCatalog();
    } catch (error) {
      window.alert(error.message || 'Could not download catalog.');
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <Link to="/" onClick={closeMobileMenu}>
            <img src="/gnd_logo.png" alt="GND Hybrid Seeds" className="logo-icon" />
          </Link>
        </div>
        <ul className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <li><Link to="/" className={currentPath === '/' ? 'active' : ''} onClick={closeMobileMenu}>Home</Link></li>
          <li><Link to="/about" className={currentPath === '/about' ? 'active' : ''} onClick={closeMobileMenu}>About Us</Link></li>
          <li><Link to="/products" className={currentPath === '/products' ? 'active' : ''} onClick={closeMobileMenu}>Products</Link></li>
          <li><Link to="/contact" className={currentPath === '/contact' ? 'active' : ''} onClick={closeMobileMenu}>Contact Us</Link></li>
          <li className="mobile-catalog-download">
            <button type="button" className="btn btn-primary" onClick={handleCatalogDownload}>
              Download Catalog <Download size={18} />
            </button>
          </li>
        </ul>
        <div className="nav-actions">
          <button type="button" className="btn btn-primary" style={{ backgroundColor: '#0a5229' }} onClick={handleCatalogDownload}>
            Download Catalog <Download />
          </button>
          <div className="mobile-menu" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

import React from 'react';
import { Download, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <Link to="/">
            <img src="/gnd_logo.png" alt="GND Hybrid Seeds" className="logo-icon" />
          </Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/" className={currentPath === '/' ? 'active' : ''}>Home</Link></li>
          <li><Link to="/about" className={currentPath === '/about' ? 'active' : ''}>About Us</Link></li>
          <li><Link to="/products" className={currentPath === '/products' ? 'active' : ''}>Products</Link></li>
          <li><Link to="/contact" className={currentPath === '/contact' ? 'active' : ''}>Contact Us</Link></li>
        </ul>
        <div className="nav-actions">
          <button className="btn btn-outline text-black border-none" style={{ fontWeight: 600 }}>Seed Catalog</button>
          <button className="btn btn-primary" style={{ backgroundColor: '#0a5229' }}>Downlad Catalog <Download /></button>
          <Menu className="mobile-menu" size={24} />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';
import Products from './pages/Products/Products';
import ProductDetails from './pages/Products/ProductDetails';
import VarietyDetails from './pages/Products/VarietyDetails';
import AdminLogin from './pages/Admin/AdminLogin';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminAddProduct from './pages/Admin/AdminAddProduct';
import AdminCatalog from './pages/Admin/AdminCatalog';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productSlug/:varietySlug" element={<VarietyDetails />} />
          <Route path="/p/:id" element={<ProductDetails />} />
          <Route path="/v/:varietyId" element={<VarietyDetails />} />
          {/* Keep the original URLs available for previously shared links. */}
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/products/:id/variety/:varietyId" element={<VarietyDetails />} />
          <Route path="/contact" element={<Contact />} />
          
          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/add-product" element={<AdminAddProduct />} />
          <Route path="/admin/catalog" element={<AdminCatalog />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

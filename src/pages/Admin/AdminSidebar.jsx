import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PackagePlus, LogOut } from 'lucide-react';
import './Admin.css';

function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('adminAuth');
    navigate('/admin/login');
  };

  return (
    <div className="admin-sidebar">
      <h3>Admin Panel</h3>
      <div className="admin-nav">
        <NavLink 
          to="/admin/dashboard" 
          className={({ isActive }) => isActive ? "admin-nav-item active" : "admin-nav-item"}
        >
          <LayoutDashboard size={20} />
          Contact Submissions
        </NavLink>
        <NavLink 
          to="/admin/add-product" 
          className={({ isActive }) => isActive ? "admin-nav-item active" : "admin-nav-item"}
        >
          <PackagePlus size={20} />
          Add Product
        </NavLink>
      </div>
      
      <button onClick={handleLogout} className="logout-btn">
        <LogOut size={20} />
        Log Out
      </button>
    </div>
  );
}

export default AdminSidebar;

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { FileText, LayoutDashboard, PackagePlus, LogOut } from 'lucide-react';
import './Admin.css';

function AdminSidebar() {
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  const handleLogout = async () => {
    try {
      await fetch(`${apiUrl}/admin/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error(error);
    }

    localStorage.removeItem('adminAuth');
    localStorage.removeItem('adminToken');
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
          Products & Varieties
        </NavLink>
        <NavLink
          to="/admin/catalog"
          className={({ isActive }) => isActive ? "admin-nav-item active" : "admin-nav-item"}
        >
          <FileText size={20} />
          Catalog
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

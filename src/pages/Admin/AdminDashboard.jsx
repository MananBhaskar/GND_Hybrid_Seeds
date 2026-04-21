import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

function AdminDashboard() {
  const [submissions, setSubmissions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth) {
      navigate('/admin/login');
      return;
    }

    const data = JSON.parse(localStorage.getItem('contact_submissions')) || [];
    setSubmissions(data);
  }, [navigate]);

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Contact Submissions</h1>
          <p>View all inquiries submitted through the contact page.</p>
        </div>

        <div className="admin-table-container">
          {submissions.length === 0 ? (
            <div className="empty-state">
              <h3>No submissions yet</h3>
              <p>When users fill out the contact form, their details will appear here.</p>
            </div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Phone / Email</th>
                  <th>State</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub) => (
                  <tr key={sub.id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{new Date(sub.date).toLocaleDateString()}</td>
                    <td><strong>{sub.name}</strong></td>
                    <td>
                      <div>{sub.phone}</div>
                      <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{sub.email}</div>
                    </td>
                    <td>{sub.state}</td>
                    <td style={{ maxWidth: '300px' }}>{sub.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

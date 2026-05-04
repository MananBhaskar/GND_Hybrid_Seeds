import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import './Admin.css';

const statusFilters = [
  { value: 'pending', label: 'Pending' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'resolved', label: 'Resolved' },
];

const legacyStatusMap = {
  new: 'pending',
  contacted: 'ongoing',
  closed: 'resolved',
};

const getInquiryStatus = (status) => legacyStatusMap[status] || status || 'pending';

function AdminDashboard() {
  const [submissions, setSubmissions] = useState([]);
  const [activeStatus, setActiveStatus] = useState('pending');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  const adminToken = localStorage.getItem('adminToken') || '';

  const fetchSubmissions = useCallback(async () => {
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch(`${apiUrl}/inquiries`, {
        credentials: 'include',
        headers: {
          'x-admin-token': adminToken,
        },
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not load contact submissions.');
      }

      setSubmissions(result.inquiries || []);
    } catch (requestError) {
      setError(requestError.message || 'Could not load contact submissions.');
    } finally {
      setIsLoading(false);
    }
  }, [adminToken, apiUrl]);

  useEffect(() => {
    const auth = localStorage.getItem('adminAuth');
    if (!auth || !adminToken) {
      localStorage.removeItem('adminAuth');
      localStorage.removeItem('adminToken');
      navigate('/admin/login');
      return;
    }

    fetchSubmissions();
  }, [adminToken, fetchSubmissions, navigate]);

  const statusCounts = useMemo(() => {
    return statusFilters.reduce((counts, filter) => {
      counts[filter.value] = submissions.filter((sub) => getInquiryStatus(sub.status) === filter.value).length;
      return counts;
    }, {});
  }, [submissions]);

  const filteredSubmissions = useMemo(() => {
    return submissions.filter((sub) => getInquiryStatus(sub.status) === activeStatus);
  }, [activeStatus, submissions]);

  const handleStatusChange = async (id, status) => {
    const previousSubmissions = submissions;

    setSubmissions((currentSubmissions) =>
      currentSubmissions.map((sub) => (sub._id === id ? { ...sub, status } : sub))
    );
    setError('');

    try {
      const response = await fetch(`${apiUrl}/inquiries/${id}/status`, {
        method: 'PATCH',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-token': adminToken,
        },
        body: JSON.stringify({ status }),
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not update inquiry status.');
      }

      setSubmissions((currentSubmissions) =>
        currentSubmissions.map((sub) => (sub._id === id ? result.inquiry : sub))
      );
    } catch (requestError) {
      setSubmissions(previousSubmissions);
      setError(requestError.message || 'Could not update inquiry status.');
    }
  };

  return (
    <div className="admin-dashboard-layout">
      <AdminSidebar />
      <div className="admin-content">
        <div className="admin-header">
          <h1>Contact Submissions</h1>
          <p>View all inquiries submitted through the contact page.</p>
        </div>

        <div className="status-filter-bar" aria-label="Filter inquiries by status">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`status-filter-btn ${activeStatus === filter.value ? 'active' : ''}`}
              onClick={() => setActiveStatus(filter.value)}
            >
              <span>{filter.label}</span>
              <strong>{statusCounts[filter.value] || 0}</strong>
            </button>
          ))}
        </div>

        {error && <div className="admin-error admin-dashboard-error">{error}</div>}

        <div className="admin-table-container">
          {isLoading ? (
            <div className="empty-state">
              <h3>Loading submissions...</h3>
              <p>Fetching the latest contact inquiries from the backend.</p>
            </div>
          ) : filteredSubmissions.length === 0 ? (
            <div className="empty-state">
              <h3>No {activeStatus} inquiries</h3>
              <p>When inquiries are marked {activeStatus}, they will appear here.</p>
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
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredSubmissions.map((sub) => (
                  <tr key={sub._id}>
                    <td style={{ whiteSpace: 'nowrap' }}>{new Date(sub.createdAt).toLocaleDateString()}</td>
                    <td><strong>{sub.fullName}</strong></td>
                    <td>
                      <div>{sub.phone}</div>
                      <div style={{ color: '#64748b', fontSize: '0.85rem' }}>{sub.email}</div>
                    </td>
                    <td>{sub.state}</td>
                    <td style={{ maxWidth: '300px' }}>{sub.message}</td>
                    <td>
                      <select
                        className={`status-select ${getInquiryStatus(sub.status)}`}
                        value={getInquiryStatus(sub.status)}
                        onChange={(event) => handleStatusChange(sub._id, event.target.value)}
                      >
                        {statusFilters.map((filter) => (
                          <option key={filter.value} value={filter.value}>
                            {filter.label}
                          </option>
                        ))}
                      </select>
                    </td>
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

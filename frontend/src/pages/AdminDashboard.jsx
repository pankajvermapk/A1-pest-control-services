import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';
import './AdminDashboard.css';

const TABS = ['Bookings', 'Reviews', 'Services', 'Gallery'];

const AdminDashboard = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('Bookings');
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [services, setServices] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, completed: 0 });

  useEffect(() => {
    if (!isAdmin) { navigate('/admin/login'); return; }
    loadAll();
  }, [isAdmin]);

  const loadAll = async () => {
    const [b, r, s, g] = await Promise.all([
      API.get('/bookings'),
      API.get('/reviews/admin/all'),
      API.get('/services'),
      API.get('/gallery'),
    ]);
    setBookings(b.data.bookings);
    setStats({
      total: b.data.total,
      pending: b.data.bookings.filter(x => x.status === 'Pending').length,
      confirmed: b.data.bookings.filter(x => x.status === 'Confirmed').length,
      completed: b.data.bookings.filter(x => x.status === 'Completed').length,
    });
    setReviews(r.data);
    setServices(s.data);
    setGallery(g.data);
  };

  const updateBookingStatus = async (id, status) => {
    await API.patch(`/bookings/${id}/status`, { status });
    toast.success('Status updated');
    loadAll();
  };

  const deleteBooking = async (id) => {
    if (!window.confirm('Delete this booking?')) return;
    await API.delete(`/bookings/${id}`);
    toast.success('Deleted');
    loadAll();
  };

  const approveReview = async (id) => {
    await API.patch(`/reviews/${id}/approve`);
    toast.success('Review approved');
    loadAll();
  };

  const deleteReview = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    await API.delete(`/reviews/${id}`);
    toast.success('Deleted');
    loadAll();
  };

  const seedServices = async () => {
    await API.post('/services/seed/init');
    toast.success('Services seeded!');
    loadAll();
  };

  const seedAdmin = async () => {
    await API.post('/auth/seed-admin');
    toast.success('Done');
  };

  return (
    <div className="admin-page">
      <div className="admin-header">
        <div className="container">
          <h1>🐛 Admin Dashboard</h1>
          <p>Welcome, {user?.name}</p>
        </div>
      </div>

      <div className="container admin-body">
        {/* Stats */}
        <div className="stats-grid">
          {[
            { label: 'Total Bookings', val: stats.total, color: 'blue' },
            { label: 'Pending', val: stats.pending, color: 'orange' },
            { label: 'Confirmed', val: stats.confirmed, color: 'green' },
            { label: 'Completed', val: stats.completed, color: 'gray' },
          ].map(s => (
            <div className={`stat-card stat-${s.color}`} key={s.label}>
              <div className="stat-val">{s.val}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="admin-tabs">
          {TABS.map(t => (
            <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
              {t}
              {t === 'Reviews' && reviews.filter(r => !r.isApproved).length > 0 && (
                <span className="badge-dot">{reviews.filter(r => !r.isApproved).length}</span>
              )}
            </button>
          ))}
        </div>

        {/* Bookings Tab */}
        {tab === 'Bookings' && (
          <div className="admin-table-wrap card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Service</th>
                  <th>Date & Time</th>
                  <th>Property</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b._id}>
                    <td>
                      <strong>{b.name}</strong><br />
                      <a href={`tel:${b.phone}`}>{b.phone}</a><br />
                      <small>{b.address}</small>
                    </td>
                    <td>{b.service}</td>
                    <td>{new Date(b.date).toLocaleDateString('en-IN')}<br />{b.timeSlot}</td>
                    <td>{b.propertyType}</td>
                    <td>
                      <span className={`status-badge status-${b.status.toLowerCase()}`}>{b.status}</span>
                    </td>
                    <td>
                      <select className="status-select" value={b.status} onChange={e => updateBookingStatus(b._id, e.target.value)}>
                        {['Pending', 'Confirmed', 'Completed', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
                      </select>
                      <button className="btn-icon delete" onClick={() => deleteBooking(b._id)}>🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {bookings.length === 0 && <p className="empty">No bookings yet.</p>}
          </div>
        )}

        {/* Reviews Tab */}
        {tab === 'Reviews' && (
          <div className="admin-table-wrap card">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Rating</th>
                  <th>Comment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map(r => (
                  <tr key={r._id} className={!r.isApproved ? 'pending-row' : ''}>
                    <td><strong>{r.name}</strong><br /><small>{r.service}</small></td>
                    <td>{'⭐'.repeat(r.rating)}</td>
                    <td>{r.comment}</td>
                    <td>
                      <span className={`status-badge ${r.isApproved ? 'status-confirmed' : 'status-pending'}`}>
                        {r.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td>
                      {!r.isApproved && (
                        <button className="btn btn-primary btn-xs" onClick={() => approveReview(r._id)}>Approve</button>
                      )}
                      <button className="btn-icon delete" onClick={() => deleteReview(r._id)}>🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {reviews.length === 0 && <p className="empty">No reviews yet.</p>}
          </div>
        )}

        {/* Services Tab */}
        {tab === 'Services' && (
          <div>
            <button className="btn btn-primary" style={{ marginBottom: 20 }} onClick={seedServices}>
              🌱 Seed Default Services
            </button>
            <div className="admin-table-wrap card">
              <table className="admin-table">
                <thead>
                  <tr><th>Icon</th><th>Name</th><th>Slug</th><th>Pricing (₹)</th><th>Active</th></tr>
                </thead>
                <tbody>
                  {services.map(s => (
                    <tr key={s._id}>
                      <td style={{ fontSize: '1.5rem' }}>{s.icon}</td>
                      <td><strong>{s.name}</strong></td>
                      <td><code>{s.slug}</code></td>
                      <td>
                        {s.pricing?.residential && <div>🏠 ₹{s.pricing.residential}</div>}
                        {s.pricing?.commercial && <div>🏢 ₹{s.pricing.commercial}</div>}
                      </td>
                      <td>{s.isActive ? '✅' : '❌'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {services.length === 0 && <p className="empty">No services. Click "Seed Default Services" to add.</p>}
            </div>
          </div>
        )}

        {/* Gallery Tab */}
        {tab === 'Gallery' && (
          <div className="admin-table-wrap card">
            <table className="admin-table">
              <thead>
                <tr><th>Title</th><th>Category</th><th>Image URL</th><th>Active</th></tr>
              </thead>
              <tbody>
                {gallery.map(g => (
                  <tr key={g._id}>
                    <td>{g.title}</td>
                    <td>{g.category}</td>
                    <td><a href={g.imageUrl} target="_blank" rel="noreferrer">View</a></td>
                    <td>{g.isActive ? '✅' : '❌'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            {gallery.length === 0 && <p className="empty">No gallery items.</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;

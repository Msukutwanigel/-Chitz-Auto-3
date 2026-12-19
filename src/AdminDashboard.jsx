import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { USE_MOCK, API_BASE } from './config';
import { MOCK_REQUESTS, MOCK_CARS } from './mockData';
import usePageTitle from './usePageTitle';
import './AdminDashboard.css';

const carImageForRequest = (carName) => {
  const car = MOCK_CARS?.find((c) => `${c.make} ${c.model}` === carName);
  return car?.imageUrl || 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000';
};

function AdminDashboard() {
  usePageTitle('Admin Dashboard');

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const knownIds = useRef(new Set());
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!user || !token || user.role !== 'admin') {
      navigate('/');
      return;
    }

    if (USE_MOCK) {
      setRequests(MOCK_REQUESTS);
      setLoading(false);
      return;
    }

    fetch(`${API_BASE}/api/requests`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (res) => {
        if (!res.ok) throw new Error((await res.json()).message || 'Failed to load');
        return res.json();
      })
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setRequests(list);
        list.forEach((r) => knownIds.current.add(r._id));
      })
      .catch((err) => {
        setError(err.message);
        toast.error(err.message);
      })
      .finally(() => setLoading(false));
  }, [user, token, navigate]);

  useEffect(() => {
    if (!user || !token || user.role !== 'admin' || USE_MOCK) return;

    const poll = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/requests`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) return;
        const data = await res.json();
        const list = Array.isArray(data) ? data : [];

        const fresh = list.filter((r) => !knownIds.current.has(r._id));
        if (fresh.length > 0) {
          fresh.forEach((r) => {
            toast.success(`New ${r.action} request from ${r.userName} for ${r.carName}`, {
              duration: 6000,
            });
            knownIds.current.add(r._id);
          });
          setRequests(list);
        }
      } catch {
        // ignore poll errors
      }
    };

    const id = setInterval(poll, 30000);
    return () => clearInterval(id);
  }, [user, token]);

  const updateStatus = async (id, status) => {
    if (USE_MOCK) {
      setRequests(requests.map((r) => (r._id === id ? { ...r, status } : r)));
      setSelectedRequest(null);
      toast.success(`Request ${status.toLowerCase()}`);
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/requests/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Update failed');
      setRequests(requests.map((r) => (r._id === id ? { ...r, status } : r)));
      setSelectedRequest(null);
      toast.success(`Request ${status.toLowerCase()}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  const logout = () => {
    if (!confirm('Are you sure you want to logout?')) return;
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('token');
    toast.success('Logged out');
    navigate('/');
  };

  const goToAddCar = () => {
    navigate('/');
    setTimeout(() => {
      document.getElementById('inventory')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const stats = {
    total: requests.length,
    pending: requests.filter((r) => r.status === 'Pending').length,
    approved: requests.filter((r) => r.status === 'Approved').length,
    rejected: requests.filter((r) => r.status === 'Rejected').length,
  };

  let filtered = requests;
  if (activeTab !== 'all') {
    filtered = filtered.filter((r) => r.status.toLowerCase() === activeTab);
  }
  if (actionFilter !== 'all') {
    filtered = filtered.filter((r) => r.action === actionFilter);
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (r) =>
        r.userName?.toLowerCase().includes(q) ||
        r.carName?.toLowerCase().includes(q)
    );
  }
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'newest') return b._id > a._id ? 1 : -1;
    if (sortBy === 'oldest') return a._id > b._id ? 1 : -1;
    if (sortBy === 'name') return (a.userName || '').localeCompare(b.userName || '');
    return 0;
  });

  const getInitials = (name) =>
    name
      ? name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
      : '?';

  return (
    <div className="admin-wrapper">
      <div className="admin-container">
        <div className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage rental and purchase requests</p>
          </div>
          <div className="admin-actions">
            <button onClick={goToAddCar} className="btn-admin btn-success">
              ➕ Add New Car
            </button>
            <Link to="/" className="btn-admin btn-ghost">🏠 Home</Link>
            <button onClick={() => window.location.reload()} className="btn-admin btn-ghost">
              🔄 Refresh
            </button>
            <button onClick={logout} className="btn-admin btn-danger">🚪 Logout</button>
          </div>
        </div>

        <div className="admin-stats">
          <div className="stat-box total" onClick={() => setActiveTab('all')}>
            <div className="stat-box-icon">📊</div>
            <p className="stat-box-label">Total Requests</p>
            <p className="stat-box-value">{stats.total}</p>
          </div>
          <div className="stat-box pending" onClick={() => setActiveTab('pending')}>
            <div className="stat-box-icon">⏳</div>
            <p className="stat-box-label">Pending</p>
            <p className="stat-box-value">{stats.pending}</p>
          </div>
          <div className="stat-box approved" onClick={() => setActiveTab('approved')}>
            <div className="stat-box-icon">✅</div>
            <p className="stat-box-label">Approved</p>
            <p className="stat-box-value">{stats.approved}</p>
          </div>
          <div className="stat-box rejected" onClick={() => setActiveTab('rejected')}>
            <div className="stat-box-icon">❌</div>
            <p className="stat-box-label">Rejected</p>
            <p className="stat-box-value">{stats.rejected}</p>
          </div>
        </div>

        <div className="admin-filters">
          <input
            type="text"
            placeholder="🔍 Search by customer or car…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="filter-search"
            aria-label="Search requests"
          />
          <select
            value={actionFilter}
            onChange={(e) => setActionFilter(e.target.value)}
            className="filter-select"
            aria-label="Filter by action"
          >
            <option value="all">All Actions</option>
            <option value="Rent">Rent</option>
            <option value="Buy">Buy</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
            aria-label="Sort requests"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="name">Customer Name</option>
          </select>
        </div>

        <div className="admin-tabs">
          <button className={`admin-tab ${activeTab === 'all' ? 'active' : ''}`} onClick={() => setActiveTab('all')}>
            All ({stats.total})
          </button>
          <button className={`admin-tab ${activeTab === 'pending' ? 'active' : ''}`} onClick={() => setActiveTab('pending')}>
            Pending ({stats.pending})
          </button>
          <button className={`admin-tab ${activeTab === 'approved' ? 'active' : ''}`} onClick={() => setActiveTab('approved')}>
            Approved ({stats.approved})
          </button>
          <button className={`admin-tab ${activeTab === 'rejected' ? 'active' : ''}`} onClick={() => setActiveTab('rejected')}>
            Rejected ({stats.rejected})
          </button>
        </div>

        {loading && (
          <div className="requests-card" style={{ padding: '40px', textAlign: 'center', color: '#64748b' }}>
            Loading requests…
          </div>
        )}
        {error && (
          <div className="requests-card" style={{ padding: '40px', textAlign: 'center', color: '#ef4444' }}>
            {error}
          </div>
        )}

        {!loading && !error && (
          <>
            {filtered.length === 0 ? (
              <div className="admin-empty">
                <div className="admin-empty-icon">📭</div>
                <h3>No requests found</h3>
                <p>Try adjusting your filters or search query</p>
              </div>
            ) : (
              <div className="requests-card">
                <table className="requests-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Car</th>
                      <th>Action</th>
                      <th>Credentials</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((req) => (
                      <tr key={req._id}>
                        <td>
                          <div className="customer-cell">
                            <div className="customer-avatar">{getInitials(req.userName)}</div>
                            <div>
                              <p className="customer-name">{req.userName || 'Unknown'}</p>
                              <p className="customer-email">{req.credentials?.phone || 'No phone'}</p>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img
                              src={carImageForRequest(req.carName)}
                              alt={req.carName}
                              style={{ width: '56px', height: '40px', objectFit: 'cover', borderRadius: '6px' }}
                              onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000';
                              }}
                            />
                            <span>{req.carName}</span>
                          </div>
                        </td>
                        <td>
                          <span className={`badge badge-${req.action === 'Rent' ? 'rent' : 'buy'}`}>
                            {req.action === 'Rent' ? '🔑' : '💰'} {req.action}
                          </span>
                        </td>
                        <td style={{ fontSize: '0.8rem', color: '#64748b' }}>
                          ID: {req.credentials?.idNumber || '—'}
                          <br />
                          Lic: {req.credentials?.licenseNumber || '—'}
                        </td>
                        <td>
                          <span className={`badge badge-${req.status.toLowerCase()}`}>
                            {req.status === 'Pending' && '⏳ '}
                            {req.status === 'Approved' && '✅ '}
                            {req.status === 'Rejected' && '❌ '}
                            {req.status}
                          </span>
                        </td>
                        <td>
                          <div className="table-actions">
                            {req.status === 'Pending' ? (
                              <>
                                <button className="btn-action btn-approve" onClick={() => updateStatus(req._id, 'Approved')}>
                                  ✓ Approve
                                </button>
                                <button className="btn-action btn-reject" onClick={() => updateStatus(req._id, 'Rejected')}>
                                  ✕ Reject
                                </button>
                              </>
                            ) : (
                              <button className="btn-action btn-view" onClick={() => setSelectedRequest(req)}>
                                👁 View
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {!loading && !error && filtered.length > 0 && (
          <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.85rem', marginTop: '20px' }}>
            Showing {filtered.length} of {requests.length} requests
          </p>
        )}

        {selectedRequest && (
          <div className="modal-overlay" onClick={() => setSelectedRequest(null)}>
            <div className="modal-box" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Request Details</h3>
                <button className="modal-close" onClick={() => setSelectedRequest(null)}>✕</button>
              </div>
              <div className="modal-body">
                <div className="detail-row">
                  <span className="detail-label">Customer</span>
                  <span className="detail-value">{selectedRequest.userName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Car</span>
                  <span className="detail-value">{selectedRequest.carName}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Action</span>
                  <span className="detail-value">{selectedRequest.action}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status</span>
                  <span className={`badge badge-${selectedRequest.status.toLowerCase()}`}>
                    {selectedRequest.status}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">ID Number</span>
                  <span className="detail-value">{selectedRequest.credentials?.idNumber || '—'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Driver's License</span>
                  <span className="detail-value">{selectedRequest.credentials?.licenseNumber || '—'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Address</span>
                  <span className="detail-value">{selectedRequest.credentials?.address || '—'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Phone</span>
                  <span className="detail-value">{selectedRequest.credentials?.phone || '—'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Date</span>
                  <span className="detail-value">{selectedRequest.credentials?.date || '—'}</span>
                </div>
              </div>
              <div className="modal-footer">
                {selectedRequest.status === 'Pending' ? (
                  <>
                    <button className="btn-admin btn-danger" onClick={() => updateStatus(selectedRequest._id, 'Rejected')}>
                      Reject Request
                    </button>
                    <button className="btn-admin btn-success" onClick={() => updateStatus(selectedRequest._id, 'Approved')}>
                      Approve Request
                    </button>
                  </>
                ) : (
                  <button className="btn-admin btn-ghost" onClick={() => setSelectedRequest(null)}>
                    Close
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
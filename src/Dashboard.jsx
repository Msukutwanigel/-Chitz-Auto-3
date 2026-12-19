import { useEffect, useState, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { USE_MOCK, API_BASE } from './config';
import usePageTitle from './usePageTitle';
import './Dashboard.css';

function Dashboard() {
  usePageTitle('My Dashboard');

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  const token = localStorage.getItem('token');
  const [savedCars, setSavedCars] = useState(
    JSON.parse(localStorage.getItem('savedCars')) || []
  );
  const [myRequests, setMyRequests] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);

  useEffect(() => {
    if (!user || !token || user.role === 'admin') navigate('/');
  }, [user, token, navigate]);

  const fetchMyRequests = useCallback(async () => {
    if (!token || !user || user.role === 'admin') return;
    try {
      const res = await fetch(`${API_BASE}/api/requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const data = await res.json();
      const mine = (Array.isArray(data) ? data : []).filter(
        (r) => r.userName === user.name
      );

      const stored = JSON.parse(localStorage.getItem('myRequestsStatus') || '{}');
      mine.forEach((r) => {
        const prev = stored[r._id];
        if (prev && prev !== r.status && (r.status === 'Approved' || r.status === 'Rejected')) {
          toast.success(
            `Your request for ${r.carName} was ${r.status.toLowerCase()}!`,
            { duration: 6000 }
          );
        }
        stored[r._id] = r.status;
      });
      localStorage.setItem('myRequestsStatus', JSON.stringify(stored));
      setMyRequests(mine);
    } finally {
      setLoadingRequests(false);
    }
  }, [token, user]);

  useEffect(() => {
    fetchMyRequests();
    const id = setInterval(fetchMyRequests, 30000);
    return () => clearInterval(id);
  }, [fetchMyRequests]);

  if (!user) return <div className="dashboard-loading">Loading…</div>;

  const rentCars = savedCars.filter((c) => c.action === 'Rent');
  const buyCars = savedCars.filter((c) => c.action === 'Buy');

  const removeCar = (id) => {
    const next = savedCars.filter((c) => c._id !== id);
    setSavedCars(next);
    localStorage.setItem('savedCars', JSON.stringify(next));
    toast.success('Car removed from selection');
  };

  const submitRequest = async (e, action) => {
    e.preventDefault();
    const car = savedCars.find((c) => c.action === action);
    if (!car) return;
    const formData = new FormData(e.target);

    if (USE_MOCK) {
      toast.success(`${action} request submitted!`);
      const next = savedCars.filter((c) => c._id !== car._id);
      setSavedCars(next);
      localStorage.setItem('savedCars', JSON.stringify(next));
      return;
    }

    try {
      const body = {
        carId: car._id,
        carName: `${car.make} ${car.model}`,
        action,
        userName: user.name,
      };
      if (action === 'Rent') {
        body.credentials = {
          idNumber: formData.get('idNumber'),
          licenseNumber: formData.get('licenseNumber'),
          address: formData.get('address'),
          phone: formData.get('phone'),
          date: formData.get('date'),
        };
      }
      const res = await fetch(`${API_BASE}/api/requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const err = await res.json();
        toast.error(err.message || 'Submission failed');
        return;
      }
      toast.success(`${action} request submitted!`);
      const next = savedCars.filter((c) => c._id !== car._id);
      setSavedCars(next);
      localStorage.setItem('savedCars', JSON.stringify(next));
      fetchMyRequests();
    } catch {
      toast.error('Server error');
    }
  };

  const logout = () => {
    if (!confirm('Are you sure you want to logout?')) return;
    localStorage.removeItem('loggedInUser');
    localStorage.removeItem('token');
    toast.success('Logged out');
    navigate('/');
  };

  const initials = user.name
    ? user.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  const stats = {
    total: savedCars.length,
    pending: myRequests.filter((r) => r.status === 'Pending').length,
    approved: myRequests.filter((r) => r.status === 'Approved').length,
    rejected: myRequests.filter((r) => r.status === 'Rejected').length,
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="dashboard-welcome">
            <h1>My Dashboard</h1>
            <p>Manage your rentals and purchases</p>
          </div>
          <div className="dashboard-actions">
            <Link to="/" className="btn-nav btn-home">← Back to Home</Link>
            <button onClick={logout} className="btn-nav btn-logout">Logout</button>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-avatar">{initials}</div>
          <div className="profile-info">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
          <span className="profile-badge">✓ Active Member</span>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon blue">🚗</div>
            <p className="stat-label">Selected</p>
            <p className="stat-value">{stats.total}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon amber">⏳</div>
            <p className="stat-label">Pending</p>
            <p className="stat-value">{stats.pending}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">✅</div>
            <p className="stat-label">Approved</p>
            <p className="stat-value">{stats.approved}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple">❌</div>
            <p className="stat-label">Rejected</p>
            <p className="stat-value">{stats.rejected}</p>
          </div>
        </div>

        <div className="section-header">
          <h2>
            My Requests
            {myRequests.length > 0 && <span className="section-badge">{myRequests.length}</span>}
          </h2>
        </div>

        {loadingRequests ? (
          <div className="empty-state"><p>Loading your requests…</p></div>
        ) : myRequests.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <h3>No requests yet</h3>
            <p>Pick a car from the inventory and submit a rent or buy request</p>
            <button onClick={() => navigate('/')}>Browse Inventory</button>
          </div>
        ) : (
          <div className="selected-cars">
            {myRequests.map((r) => (
              <div key={r._id} className="car-row">
                <div className="car-row-info">
                  <h4>{r.carName}</h4>
                  <p>{r.action}</p>
                </div>
                <span className={`car-action-badge ${r.action.toLowerCase()}`}>{r.action}</span>
                <span className={`car-action-badge ${r.status.toLowerCase()}`} style={{ marginLeft: '8px' }}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="section-header" style={{ marginTop: '32px' }}>
          <h2>
            Selected Cars
            {savedCars.length > 0 && <span className="section-badge">{savedCars.length}</span>}
          </h2>
        </div>

        {savedCars.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🚙</div>
            <h3>No cars selected yet</h3>
            <p>Browse our inventory and pick a car to rent or buy</p>
            <button onClick={() => navigate('/')}>Browse Inventory</button>
          </div>
        ) : (
          <div className="selected-cars">
            {savedCars.map((car) => (
              <div key={car._id} className="car-row">
                {car.imageUrl && (
                  <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="car-row-img" />
                )}
                <div className="car-row-info">
                  <h4>{car.make} {car.model}</h4>
                  <p>${car.price?.toLocaleString()}</p>
                </div>
                <span className={`car-action-badge ${car.action.toLowerCase()}`}>{car.action}</span>
                <button onClick={() => removeCar(car._id)} className="car-remove-btn">Remove</button>
              </div>
            ))}
          </div>
        )}

        {rentCars.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <div className="section-header"><h2>Complete Your Rental</h2></div>
            <div className="rental-form-container">
              <div className="rental-form-banner">
                <span className="rental-form-banner-icon">📝</span>
                <div>
                  <h3>Rental Credentials Required</h3>
                  <p>Fill in your details to submit the rental request</p>
                </div>
              </div>
              <form onSubmit={(e) => submitRequest(e, 'Rent')}>
                <div className="form-grid">
                  <div className="form-field">
                    <label>ID / Passport Number *</label>
                    <input name="idNumber" placeholder="e.g. 63-1234567" required />
                  </div>
                  <div className="form-field">
                    <label>Driver's License *</label>
                    <input name="licenseNumber" placeholder="e.g. DL-ABC-1234" required />
                  </div>
                  <div className="form-field full-width">
                    <label>Home Address *</label>
                    <input name="address" placeholder="e.g. 123 Main St, Harare" required />
                  </div>
                  <div className="form-field">
                    <label>Phone Number *</label>
                    <input name="phone" placeholder="e.g. +263 77 123 4567" required />
                  </div>
                  <div className="form-field">
                    <label>Rental Start Date *</label>
                    <input type="date" name="date" required />
                  </div>
                </div>
                <button type="submit" className="form-submit-btn">Submit Rental Request →</button>
              </form>
            </div>
          </div>
        )}

        {buyCars.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <div className="section-header"><h2>Complete Your Purchase</h2></div>
            <div className="rental-form-container">
              <div className="rental-form-banner">
                <span className="rental-form-banner-icon">💳</span>
                <div>
                  <h3>Purchase Request</h3>
                  <p>Confirm your interest in buying this vehicle</p>
                </div>
              </div>
              <form onSubmit={(e) => submitRequest(e, 'Buy')}>
                <button type="submit" className="form-submit-btn">Submit Purchase Request →</button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
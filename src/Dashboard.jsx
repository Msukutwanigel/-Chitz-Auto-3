import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { USE_MOCK, API_BASE } from './config';
import './Dashboard.css';

function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  const token = localStorage.getItem('token');
  const savedCars = JSON.parse(localStorage.getItem('savedCars')) || [];

  useEffect(() => {
    if (!user || !token || user.role === 'admin') navigate('/');
  }, [user, token, navigate]);

  if (!user) return <div className="dashboard-loading">Loading…</div>;

  const rentCars = savedCars.filter((c) => c.action === 'Rent');
  const buyCars = savedCars.filter((c) => c.action === 'Buy');

  const removeCar = (id) => {
    localStorage.setItem('savedCars', JSON.stringify(savedCars.filter((c) => c._id !== id)));
    toast.success('Car removed from selection');
    window.location.reload();
  };

  const submitRental = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const rented = savedCars.find((c) => c.action === 'Rent');
    if (!rented) return;

    if (USE_MOCK) {
      toast.success('Rental request submitted!');
      localStorage.setItem('savedCars', JSON.stringify(savedCars.filter((c) => c.action !== 'Rent')));
      setTimeout(() => window.location.reload(), 1200);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          carId: rented._id,
          carName: `${rented.make} ${rented.model}`,
          action: 'Rent',
          userName: user.name,
          credentials: {
            idNumber: formData.get('idNumber'),
            licenseNumber: formData.get('licenseNumber'),
            address: formData.get('address'),
            phone: formData.get('phone'),
            date: formData.get('date'),
          },
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        toast.error(err.message || 'Submission failed');
        return;
      }
      toast.success('Rental request submitted!');
      localStorage.setItem('savedCars', JSON.stringify(savedCars.filter((c) => c.action !== 'Rent')));
      setTimeout(() => window.location.reload(), 1200);
    } catch {
      toast.error('Server error');
    }
  };

  const submitPurchase = async (e) => {
    e.preventDefault();
    const bought = savedCars.find((c) => c.action === 'Buy');
    if (!bought) return;

    if (USE_MOCK) {
      toast.success('Purchase request submitted!');
      localStorage.setItem('savedCars', JSON.stringify(savedCars.filter((c) => c.action !== 'Buy')));
      setTimeout(() => window.location.reload(), 1200);
      return;
    }

    try {
      const res = await fetch(`${API_BASE}/api/requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          carId: bought._id,
          carName: `${bought.make} ${bought.model}`,
          action: 'Buy',
          userName: user.name,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        toast.error(err.message || 'Submission failed');
        return;
      }
      toast.success('Purchase request submitted!');
      localStorage.setItem('savedCars', JSON.stringify(savedCars.filter((c) => c.action !== 'Buy')));
      setTimeout(() => window.location.reload(), 1200);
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

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <div className="dashboard-welcome">
            <h1>My Dashboard</h1>
            <p>Manage your rentals and purchases</p>
          </div>
          <div className="dashboard-actions">
            <Link to="/" className="btn-nav btn-home">
              ← Back to Home
            </Link>
            <button onClick={logout} className="btn-nav btn-logout">
              Logout
            </button>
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
            <p className="stat-label">Total Selected</p>
            <p className="stat-value">{savedCars.length}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon amber">🔑</div>
            <p className="stat-label">Rentals</p>
            <p className="stat-value">{rentCars.length}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon green">💰</div>
            <p className="stat-label">Purchases</p>
            <p className="stat-value">{buyCars.length}</p>
          </div>
          <div className="stat-card">
            <div className="stat-icon purple">📅</div>
            <p className="stat-label">Member Since</p>
            <p className="stat-value" style={{ fontSize: '1.2rem' }}>
              {new Date().getFullYear()}
            </p>
          </div>
        </div>

        <div className="section-header">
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
                <span className={`car-action-badge ${car.action.toLowerCase()}`}>
                  {car.action}
                </span>
                <button onClick={() => removeCar(car._id)} className="car-remove-btn">
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {rentCars.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <div className="section-header">
              <h2>Complete Your Rental</h2>
            </div>
            <div className="rental-form-container">
              <div className="rental-form-banner">
                <span className="rental-form-banner-icon">📝</span>
                <div>
                  <h3>Rental Credentials Required</h3>
                  <p>Fill in your details to submit the rental request</p>
                </div>
              </div>

              <form onSubmit={submitRental}>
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
                <button type="submit" className="form-submit-btn">
                  Submit Rental Request →
                </button>
              </form>
            </div>
          </div>
        )}

        {buyCars.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <div className="section-header">
              <h2>Complete Your Purchase</h2>
            </div>
            <div className="rental-form-container">
              <div className="rental-form-banner">
                <span className="rental-form-banner-icon">💳</span>
                <div>
                  <h3>Purchase Request</h3>
                  <p>Confirm your interest in buying this vehicle</p>
                </div>
              </div>

              <form onSubmit={submitPurchase}>
                <button type="submit" className="form-submit-btn">
                  Submit Purchase Request →
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
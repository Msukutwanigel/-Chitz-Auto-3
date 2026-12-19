import ThemeToggle from './ThemeToggle';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { USE_MOCK, API_BASE } from './config';
import { MOCK_CARS } from './mockData';
import SkeletonCard from './SkeletonCard';
import LocationSection from './LocationSection';
import ContactSection from './ContactSection';
import BackToTop from './BackToTop';
import usePageTitle from './usePageTitle';
import './App.css';

const API_URL = `${API_BASE}/api/cars`;

function App() {
  usePageTitle('Home');

  const [cars, setCars] = useState([]);
  const [newMake, setNewMake] = useState('');
  const [newModel, setNewModel] = useState('');
  const [newRentPrice, setNewRentPrice] = useState('');
  const [newSalePrice, setNewSalePrice] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploadMode, setUploadMode] = useState('url');
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedCar, setSelectedCar] = useState(null);
  const [search, setSearch] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');

  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  const token = localStorage.getItem('token');
  const isAdmin = user && user.role === 'admin' && token;

  const fetchCars = async () => {
    setLoading(true);
    setErrorMsg('');
    if (USE_MOCK) {
      setCars(MOCK_CARS);
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(API_URL);
      if (!res.ok) {
        setErrorMsg(`Server responded ${res.status}`);
        setCars([]);
        return;
      }
      const data = await res.json();
      setCars(Array.isArray(data) ? data : []);
    } catch {
      setErrorMsg('Cannot reach backend. Please try again later.');
      setCars([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file (JPG, PNG, etc.)');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image is too large. Please use an image under 2 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => setNewImageUrl(reader.result);
    reader.readAsDataURL(file);
  };

  const handleAddCar = async (e) => {
    e.preventDefault();

    const errs = {};
    if (!newMake.trim()) errs.make = 'Make is required';
    if (!newModel.trim()) errs.model = 'Model is required';
    if (!newRentPrice || Number(newRentPrice) <= 0)
      errs.rentPrice = 'Enter a valid rent price';
    if (newSalePrice && Number(newSalePrice) < 0)
      errs.salePrice = 'Sale price cannot be negative';

    setFormErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const defaultImage =
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop';

    const salePriceNum = Number(newSalePrice);
    const rentPriceNum = Number(newRentPrice);

    const carPayload = {
      make: newMake.trim(),
      model: newModel.trim(),
      rentPrice: rentPriceNum,
      salePrice: salePriceNum,
      description: newDescription.trim(),
      imageUrl: newImageUrl || defaultImage,
      isAvailable: true,
      isForSale: Boolean(salePriceNum && salePriceNum > 0),
    };

    if (USE_MOCK) {
      const newCar = { _id: 'm' + Date.now(), ...carPayload };
      setCars([newCar, ...cars]);
      resetForm();
      toast.success('Car added successfully!');
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(carPayload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || err.message || 'Add failed');
        return;
      }
      resetForm();
      fetchCars();
      toast.success('Car added successfully!');
    } catch {
      toast.error('Server error');
    }
  };

  const resetForm = () => {
    setNewMake('');
    setNewModel('');
    setNewRentPrice('');
    setNewSalePrice('');
    setNewDescription('');
    setNewImageUrl('');
    setUploadMode('url');
    setFormErrors({});
  };

  const handleDelete = async (id) => {
    if (!confirm('Remove this car?')) return;
    if (USE_MOCK) {
      setCars(cars.filter((c) => c._id !== id));
      toast.success('Car removed');
      return;
    }
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        toast.error('Delete failed');
        return;
      }
      fetchCars();
      toast.success('Car removed');
    } catch {
      toast.error('Server error');
    }
  };

  const handleAction = (car, action) => {
    if (!user) {
      toast.error('Please login first.');
      setTimeout(() => (window.location.href = '/login'), 1200);
      return;
    }
    const saved = JSON.parse(localStorage.getItem('savedCars')) || [];
    if (!saved.find((c) => c._id === car._id)) {
      localStorage.setItem('savedCars', JSON.stringify([...saved, { ...car, action }]));
      toast.success(`Added to dashboard! Complete ${action} there.`);
    } else {
      toast.error('Already selected.');
    }
  };

  const filteredCars = cars.filter((car) => {
    const matchesSearch = `${car.make} ${car.model}`.toLowerCase().includes(search.toLowerCase());
    const rentPrice = car.rentPrice ?? car.price ?? 0;
    const matchesPrice =
      priceFilter === 'all' ||
      (priceFilter === 'under5k' && rentPrice < 5000) ||
      (priceFilter === '5k-15k' && rentPrice >= 5000 && rentPrice <= 15000) ||
      (priceFilter === 'over15k' && rentPrice > 15000);
    return matchesSearch && matchesPrice;
  });

  return (
    <div className="website-wrapper">
      <nav className="navbar">
        <h1 className="logo">🏎 Chitz Auto</h1>
        <div className="nav-links">
          <a href="#about">About Us</a>
          <a href="#inventory">Inventory</a>
          <a href="#location">Location</a>
          <a href="#contact">Contact</a>
          <ThemeToggle />
          {user ? (
            user.role === 'admin' ? (
              <Link to="/admin" className="login-btn" style={{ backgroundColor: '#10b981' }}>
                Admin Dashboard
              </Link>
            ) : (
              <Link to="/dashboard" className="login-btn">
                My Dashboard
              </Link>
            )
          ) : (
            <Link to="/login" className="login-btn">
              Login
            </Link>
          )}
        </div>
      </nav>

      <header className="hero-section">
        <div className="hero-content">
          <h2>Drive Your Dream Car Today</h2>
          <p>Premium vehicles, unbeatable prices, and a service you can trust.</p>
          <button
            className="cta-btn"
            onClick={() => document.getElementById('inventory').scrollIntoView({ behavior: 'smooth' })}
          >
            View Inventory
          </button>
        </div>
      </header>

      <section id="about" className="about-section">
        <h2>Our Mission</h2>
        <p>
          At Chitz Auto Dealership, our mission is to provide our community with reliable, high-quality vehicles at transparent prices.
        </p>
      </section>

      <section id="inventory" className="inventory-section">
        <h2>Available Inventory</h2>

        {isAdmin && (
          <form className="car-form" onSubmit={handleAddCar} noValidate>
            <input
              value={newMake}
              onChange={(e) => setNewMake(e.target.value)}
              placeholder="Make"
            />
            {formErrors.make && <span className="field-error">{formErrors.make}</span>}

            <input
              value={newModel}
              onChange={(e) => setNewModel(e.target.value)}
              placeholder="Model"
            />
            {formErrors.model && <span className="field-error">{formErrors.model}</span>}

            <input
              type="number"
              value={newRentPrice}
              onChange={(e) => setNewRentPrice(e.target.value)}
              placeholder="Rent Price ($/day)"
            />
            {formErrors.rentPrice && <span className="field-error">{formErrors.rentPrice}</span>}

            <input
              type="number"
              value={newSalePrice}
              onChange={(e) => setNewSalePrice(e.target.value)}
              placeholder="Sale Price ($)"
            />
            {formErrors.salePrice && <span className="field-error">{formErrors.salePrice}</span>}

            <input
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              placeholder="Description"
              style={{ flexBasis: '100%' }}
            />

            <div style={{ flexBasis: '100%', marginBottom: '8px' }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <button
                  type="button"
                  onClick={() => setUploadMode('url')}
                  style={{
                    padding: '6px 14px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '6px',
                    background: uploadMode === 'url' ? '#3b82f6' : 'white',
                    color: uploadMode === 'url' ? 'white' : '#334155',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                  }}
                >
                  🔗 Paste URL
                </button>
                <button
                  type="button"
                  onClick={() => setUploadMode('file')}
                  style={{
                    padding: '6px 14px',
                    border: '1px solid #cbd5e1',
                    borderRadius: '6px',
                    background: uploadMode === 'file' ? '#3b82f6' : 'white',
                    color: uploadMode === 'file' ? 'white' : '#334155',
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                  }}
                >
                  📁 Upload File
                </button>
              </div>

              {uploadMode === 'url' ? (
                <input
                  type="text"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="Paste image URL (e.g. https://images.unsplash.com/photo-...)"
                  style={{ width: '100%', boxSizing: 'border-box' }}
                />
              ) : (
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  style={{ width: '100%', boxSizing: 'border-box', padding: '8px' }}
                />
              )}

              {newImageUrl && (
                <div style={{ marginTop: '10px', textAlign: 'center' }}>
                  <img
                    src={newImageUrl}
                    alt="Preview"
                    style={{ maxWidth: '200px', maxHeight: '120px', borderRadius: '8px', border: '2px solid #e2e8f0' }}
                    onError={(e) => (e.target.style.display = 'none')}
                  />
                  <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '4px 0 0 0' }}>Image preview</p>
                </div>
              )}
            </div>

            <button type="submit">Add Car</button>
          </form>
        )}

        <div style={{ maxWidth: '1000px', margin: '0 auto 32px auto', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="🔍 Search by make or model…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              flex: 1,
              minWidth: '240px',
              padding: '14px 18px',
              border: '1.5px solid #e2e8f0',
              borderRadius: '10px',
              fontSize: '1rem',
              outline: 'none',
            }}
          />
          <select
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
            style={{
              padding: '14px 18px',
              border: '1.5px solid #e2e8f0',
              borderRadius: '10px',
              fontSize: '1rem',
              background: 'white',
              cursor: 'pointer',
            }}
          >
            <option value="all">All Prices</option>
            <option value="under5k">Under $5,000</option>
            <option value="5k-15k">$5,000 – $15,000</option>
            <option value="over15k">Over $15,000</option>
          </select>
        </div>{loading && (
  <ul className="car-list">
    {Array.from({ length: 6 }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </ul>
)}
        {errorMsg && <p style={{ textAlign: 'center', color: '#ef4444' }}>{errorMsg}</p>}
        {!loading && !errorMsg && filteredCars.length === 0 && (
          <p style={{ textAlign: 'center', color: '#64748b' }}>
            {search || priceFilter !== 'all' ? 'No cars match your filters.' : 'No cars available yet.'}
          </p>
        )}

        <ul className="car-list">
          {Array.isArray(filteredCars) &&
            filteredCars.map((car) => {
              const rentPrice = car.rentPrice ?? car.price ?? 0;
              const salePrice = car.salePrice ?? car.price ?? 0;
              return (
                <li key={car._id} className="car-card">
                  {car.imageUrl && (
                    <img
                      src={car.imageUrl}
                      alt={`${car.make} ${car.model}`}
                      onClick={() => setSelectedCar(car)}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover',
                        borderRadius: '10px',
                        marginBottom: '12px',
                        cursor: 'pointer',
                      }}
                      onError={(e) => {
                        e.target.src =
                          'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop';
                      }}
                    />
                  )}

                  <div className="car-info">
                    <h3>{car.make} {car.model}</h3>
                  </div>

                  {car.description && (
                    <p style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: 1.5, margin: '0 0 12px 0', minHeight: '60px' }}>
                      {car.description}
                    </p>
                  )}

                  <div style={{ display: 'flex', gap: '10px', marginBottom: '12px', padding: '10px', background: '#f8fafc', borderRadius: '8px' }}>
                    <div style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Rent / day</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#f59e0b' }}>${rentPrice}</div>
                    </div>
                    <div style={{ width: '1px', background: '#e2e8f0' }} />
                    <div style={{ flex: 1, textAlign: 'center' }}>
                      <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase' }}>Buy</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#3b82f6' }}>${salePrice}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                    <button
                      onClick={() => handleAction(car, 'Rent')}
                      style={{ flex: 1, backgroundColor: '#f59e0b', color: 'white', border: 'none', padding: '10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Rent
                    </button>
                    <button
                      onClick={() => handleAction(car, 'Buy')}
                      style={{ flex: 1, backgroundColor: '#3b82f6', color: 'white', border: 'none', padding: '10px', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Buy
                    </button>
                  </div>

                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(car._id)}
                      style={{ backgroundColor: '#ef4444', color: 'white', border: 'none', padding: '10px', borderRadius: '6px', width: '100%', cursor: 'pointer', fontWeight: 600 }}
                    >
                      🗑️ Remove Car
                    </button>
                  )}
                </li>
              );
            })}
        </ul>

        {!loading && !errorMsg && filteredCars.length > 0 && (
          <p style={{ textAlign: 'center', color: '#64748b', fontSize: '0.85rem', marginTop: '20px' }}>
            Showing {filteredCars.length} of {cars.length} cars
          </p>
        )}
      </section>

            <LocationSection />
      <ContactSection />

      <footer className="footer">
        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#inventory">Inventory</a>
          <a href="#location">Location</a>
          <a href="#contact">Contact</a>
          <a href="/privacy.html">Privacy Policy</a>
        </div>
        <p>© 2026 Chitz Auto Dealership. All rights reserved.</p>
      </footer>

      <BackToTop />

      {selectedCar && (
        <div
          onClick={() => setSelectedCar(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
            zIndex: 9999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: '20px',
              maxWidth: '700px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
            }}
          >
            <div style={{ position: 'relative' }}>
              <img
                src={selectedCar.imageUrl}
                alt={selectedCar.model}
                style={{ width: '100%', height: '350px', objectFit: 'cover', borderRadius: '20px 20px 0 0' }}
              />
              <button
                onClick={() => setSelectedCar(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'rgba(0,0,0,0.6)',
                  color: 'white',
                  border: 'none',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  cursor: 'pointer',
                  fontSize: '1.2rem',
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ padding: '32px' }}>
              <h2 style={{ margin: '0 0 8px 0', fontSize: '1.8rem' }}>
                {selectedCar.make} {selectedCar.model}
              </h2>
              <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Rent / day</p>
                  <p style={{ margin: 0, fontSize: '1.8rem', color: '#f59e0b', fontWeight: 800 }}>${selectedCar.rentPrice ?? selectedCar.price ?? 0}</p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Buy</p>
                  <p style={{ margin: 0, fontSize: '1.8rem', color: '#3b82f6', fontWeight: 800 }}>${selectedCar.salePrice ?? selectedCar.price ?? 0}</p>
                </div>
              </div>
              <p style={{ color: '#334155', lineHeight: 1.7, marginBottom: '24px' }}>{selectedCar.description}</p>
              <div style={{ display: 'flex', gap: '12px' }}>
                <button
                  onClick={() => { handleAction(selectedCar, 'Rent'); setSelectedCar(null); }}
                  style={{ flex: 1, padding: '14px', background: '#f59e0b', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '1rem' }}
                >
                  🔑 Rent This Car
                </button>
                <button
                  onClick={() => { handleAction(selectedCar, 'Buy'); setSelectedCar(null); }}
                  style={{ flex: 1, padding: '14px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', fontSize: '1rem' }}
                >
                  💰 Buy This Car
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
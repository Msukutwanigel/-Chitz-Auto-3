import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './App.css';

const API_URL = 'http://localhost:5000/api/cars';

function Inventory() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  const userString = localStorage.getItem('loggedInUser');
  const user = userString ? JSON.parse(userString) : null;

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setCars(Array.isArray(data) ? data : data.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleAction = (car, action) => {
    if (!user) {
      alert("Please login to rent or buy a car.");
      navigate('/login');
      return;
    }
    
    const saved = JSON.parse(localStorage.getItem('savedCars')) || [];
    if (!saved.find(c => c._id === car._id)) {
      localStorage.setItem('savedCars', JSON.stringify([...saved, { ...car, action }]));
      alert(`Success! ${car.make} ${car.model} added to your dashboard.`);
      navigate('/dashboard');
    } else {
      alert("You have already selected this car.");
    }
  };

  return (
    <div className="website-wrapper" style={{ backgroundColor: '#f8fafc', minHeight: '100vh' }}>
      <nav className="navbar">
        <h1 className="logo">🚗 Chitz Auto</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/inventory" style={{ color: 'white', fontWeight: 'bold' }}>Inventory</Link>
          {user ? (
            <Link to={user.role === 'admin' ? '/admin' : '/dashboard'} className="login-btn">Dashboard</Link>
          ) : (
            <Link to="/login" className="login-btn">Login</Link>
          )}
        </div>
      </nav>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2.5rem', color: '#0f172a', marginBottom: '10px' }}>Explore Our Inventory</h2>
          <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Find the perfect car for your next journey.</p>
        </div>
        
        {loading ? (
          <div style={{ textAlign: 'center', fontSize: '1.5rem', color: '#64748b' }}>Loading cars...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '30px' }}>
            {cars.map(car => (
              <div key={car._id} style={{ backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #e2e8f0' }}>
                <div style={{ height: '200px', overflow: 'hidden' }}>
                  <img src={car.imageUrl || "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop"} alt={car.model} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '25px' }}>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: '1.4rem', color: '#0f172a' }}>{car.make} {car.model}</h3>
                  <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#3b82f6', margin: '0 0 20px 0' }}>${car.price}</p>
                  
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => handleAction(car, 'Rent')} style={{ flex: 1, backgroundColor: '#f59e0b', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}>Rent</button>
                    <button onClick={() => handleAction(car, 'Buy')} style={{ flex: 1, backgroundColor: '#3b82f6', color: 'white', border: 'none', padding: '12px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1rem' }}>Buy</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
export default Inventory;
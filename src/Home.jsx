import { useEffect, useState } from 'react';
import { API_BASE } from './config';
import SkeletonCard from './SkeletonCard';

const API_URL = `${API_BASE}/api/cars`;

const Home = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error('Failed to fetch cars');
        const data = await res.json();
        setCars(data);
      } catch (err) {
        console.error('Error fetching cars:', err);
        setError('Cannot reach backend. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchCars();
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <h1>Drive Your Dream Car Today</h1>
        <p>Premium vehicles, unbeatable prices, and a service you can trust.</p>
      </section>

      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          At Chitz Auto Dealership, our mission is to provide our community with
          reliable, high-quality vehicles at transparent prices.
        </p>
      </section>

      <section className="inventory-preview">
        <h2>Available Inventory</h2>
        {loading && (
          <div className="car-grid">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}
        {error && <p className="error">{error}</p>}
        {!loading && !error && (
          <div className="car-grid">
            {cars.map((car) => (
              <div className="car-card" key={car._id}>
                <img src={car.imageUrl} alt={`${car.make} ${car.model}`} />
                <h3>{car.make} {car.model}</h3>
                <p>${car.price}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
import { useEffect, useState } from 'react';
import { API_BASE } from './config';
import SkeletonCard from './SkeletonCard';

const API_URL = `${API_BASE}/api/cars`;

const Inventory = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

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

  const filtered = cars.filter((car) => {
    const text = `${car.make} ${car.model}`.toLowerCase();
    const matchesSearch = text.includes(search.toLowerCase());
    const matchesPrice = !maxPrice || Number(car.price) <= Number(maxPrice);
    return matchesSearch && matchesPrice;
  });

  return (
    <div className="inventory">
      <h2>Available Inventory</h2>
      <div className="filters">
        <input
          type="text"
          placeholder="Search by make or model"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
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
          {filtered.map((car) => (
            <div className="car-card" key={car._id}>
              <img src={car.imageUrl} alt={`${car.make} ${car.model}`} />
              <h3>{car.make} {car.model}</h3>
              <p>${car.price}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inventory;
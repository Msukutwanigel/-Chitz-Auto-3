import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { API_BASE } from './config';

const API_URL = `${API_BASE}/api/cars`;

const CarDetails = () => {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const res = await fetch(`${API_URL}/${id}`);
        if (!res.ok) throw new Error('Failed to fetch car');
        const data = await res.json();
        setCar(data);
      } catch (err) {
        console.error('Error fetching car:', err);
        setError('Failed to load car details');
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!car) return <p>Car not found</p>;

  return (
    <div className="car-details">
      <img src={car.imageUrl} alt={`${car.make} ${car.model}`} />
      <h2>{car.make} {car.model}</h2>
      <p>${car.price}</p>
      {car.description && <p>{car.description}</p>}
    </div>
  );
};

export default CarDetails;
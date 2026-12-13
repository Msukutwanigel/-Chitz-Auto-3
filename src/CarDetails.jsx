import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from './components/Navbar';

function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`http://localhost:5000/api/cars/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Car not found');
        return res.json();
      })
      .then((data) => {
        setCar(data.data || data); 
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="text-center py-20 text-xl font-bold">Loading car details...</div>;
  if (error) return <div className="text-center py-20 text-xl text-red-500 font-bold">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      
      <main className="max-w-5xl mx-auto px-4 py-12">
        <Link to="/" className="text-blue-600 font-bold hover:underline mb-6 inline-block">← Back to all cars</Link>
        
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
          
          <div className="md:w-1/2 h-80 md:h-auto bg-gray-200">
            <img 
              src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop" 
              alt={`${car.make} ${car.model}`} 
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <h1 className="text-4xl font-extrabold text-gray-900">{car.make} {car.model}</h1>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${car.isAvailable ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {car.isAvailable ? 'Available' : 'Unavailable'}
                </span>
              </div>
              
              <p className="text-gray-500 font-medium text-lg mb-6">{car.year} • {car.isForSale ? 'For Sale' : 'For Rent'}</p>
              
              <div className="border-t border-b border-gray-100 py-6 mb-6">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Description</h3>
                <p className="text-gray-700 leading-relaxed">{car.description || "No description provided."}</p>
              </div>
            </div>

            <div>
              <div className="flex items-end justify-between mb-6">
                <div>
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Price</p>
                  <p className="text-4xl font-black text-gray-900">${car.price}</p>
                </div>
              </div>
              
              <button className="w-full bg-blue-600 text-white p-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors shadow-md">
                {car.isForSale ? 'Buy This Car' : 'Rent This Car'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default CarDetails;
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // Make sure Link is imported
import Navbar from './components/Navbar';

function Home() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/cars')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setCars(data);
        else if (data && data.data) setCars(data.data);
        else setCars([]);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching cars:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <header className="bg-blue-900 text-white py-24 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">Find Your Perfect Ride.</h1>
          <p className="text-xl text-blue-100">
            At Chitz-Auto, our mission is to provide the most seamless, transparent, and reliable car buying and renting experience in the market. Your journey starts here.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">Available Cars</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {loading ? (
          <div className="text-center py-20"><p className="text-xl text-gray-500 animate-pulse">Loading cars...</p></div>
        ) : cars.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
            <p className="text-xl text-gray-500">No cars available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => (
              <div key={car._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="h-56 bg-gray-200 relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=1000&auto=format&fit=crop" 
                    alt={`${car.make} ${car.model}`} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className={`absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold shadow-sm backdrop-blur-sm ${car.isAvailable ? 'bg-green-500/90 text-white' : 'bg-red-500/90 text-white'}`}>
                    {car.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </div>

                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-extrabold text-gray-900">{car.make} {car.model}</h3>
                      <span className="text-sm text-gray-500 font-medium">{car.year || '2024'}</span>
                    </div>
                  </div>
                  
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2 h-10">{car.description || "No description provided."}</p>
                  
                  <div className="flex justify-between items-end border-t border-gray-100 pt-5">
                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold tracking-wider mb-1">Price</p>
                      <p className="text-2xl font-black text-gray-900">${car.price}</p>
                    </div>
                    {/* The Link to the details page */}
                    <Link to={`/cars/${car._id}`} className="bg-blue-50 text-blue-600 px-5 py-2.5 rounded-lg font-bold hover:bg-blue-600 hover:text-white transition-colors duration-300">
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default Home;
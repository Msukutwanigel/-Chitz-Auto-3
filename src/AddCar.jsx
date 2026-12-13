import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

function AddCar() {
  const [formData, setFormData] = useState({
    make: '', model: '', year: '', price: '', description: '', isAvailable: true, isForSale: false
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');

    // Get the token from local storage
    const token = localStorage.getItem('token');
    if (!token) {
      return setError('You must be logged in to add a car.');
    }

    try {
      const response = await fetch('http://localhost:5000/api/cars/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // Sends the VIP pass
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Car added successfully! Redirecting...');
        setTimeout(() => navigate('/'), 2000); // Go to homepage after 2s
      } else {
        setError(data.message || 'Failed to add car');
      }
    } catch (err) {
      setError('Failed to connect to server');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100 w-full max-w-lg">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Add a New Car</h2>
          <p className="text-gray-500 mt-2">List a vehicle on Chitz-Auto</p>
        </div>
        
        {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm font-medium">{error}</div>}
        {success && <div className="bg-green-100 text-green-700 p-3 rounded-lg mb-4 text-sm font-medium">{success}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Make</label>
              <input type="text" name="make" onChange={handleChange} required placeholder="e.g. Toyota" className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Model</label>
              <input type="text" name="model" onChange={handleChange} required placeholder="e.g. Corolla" className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Year</label>
              <input type="number" name="year" onChange={handleChange} required placeholder="2024" className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div>
              <label className="block text-gray-700 text-sm font-bold mb-2">Price ($)</label>
              <input type="number" name="price" onChange={handleChange} required placeholder="5000" className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Description</label>
            <textarea name="description" onChange={handleChange} rows="3" placeholder="Clean car, low mileage..." className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
          </div>

          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="isForSale" checked={formData.isForSale} onChange={(e) => setFormData({...formData, isForSale: e.target.checked})} className="w-5 h-5 text-blue-600 rounded" />
              <span className="font-medium text-gray-700">For Sale</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="isForRent" checked={!formData.isForSale} onChange={(e) => setFormData({...formData, isForSale: !e.target.checked})} className="w-5 h-5 text-blue-600 rounded" />
              <span className="font-medium text-gray-700">For Rent</span>
            </label>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white p-3.5 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-md mt-4">
            Publish Car
          </button>
        </form>
        
        <Link to="/" className="block text-center mt-6 text-gray-500 hover:text-gray-800">← Cancel and go back</Link>
      </div>
    </div>
  );
}

export default AddCar;
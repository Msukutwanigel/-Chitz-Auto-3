import { useState } from 'react';
import { API_BASE } from './config';

const API_URL = `${API_BASE}/api/cars`;

const AddCar = () => {
  const [form, setForm] = useState({
    make: '',
    model: '',
    price: '',
    imageUrl: '',
    description: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, price: Number(form.price) }),
      });
      if (!response.ok) throw new Error('Failed to add car');
      setMessage('Car added successfully!');
      setForm({ make: '', model: '', price: '', imageUrl: '', description: '' });
    } catch (err) {
      console.error('Error adding car:', err);
      setMessage('Failed to add car');
    }
  };

  return (
    <form className="add-car" onSubmit={handleSubmit}>
      <h2>Add Car</h2>
      <input name="make" placeholder="Make" value={form.make} onChange={handleChange} required />
      <input name="model" placeholder="Model" value={form.model} onChange={handleChange} required />
      <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
      <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} />
      <button type="submit">Add Car</button>
      {message && <p>{message}</p>}
    </form>
  );
};

export default AddCar;
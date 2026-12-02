import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function Registration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Registration failed.');

      localStorage.setItem('authToken', data.token);
      navigate('/details');
    } catch (requestError) {
      setError(requestError.message || 'Cannot connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h1>Create Account</h1>
        <p>Register to get started</p>
        {error && <p role="alert" style={{ color: '#dc2626' }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Create Password" value={formData.password} onChange={handleChange} minLength={6} required />
          <button type="submit" className="register-btn" disabled={loading}>
            {loading ? 'Registering...' : 'Register Now'}
          </button>
        </form>
        <p>Already registered? <button type="button" className="link" onClick={() => navigate('/login')}>Login Here</button></p>
      </div>
    </div>
  );
}

export default Registration;

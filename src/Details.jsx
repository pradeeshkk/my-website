import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function Details() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }
    fetch(`${API_URL}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Unable to load profile.');
        setUser(data.user);
      })
      .catch((err) => {
        setError(err.message);
        localStorage.removeItem('authToken');
        navigate('/login', { replace: true });
      });
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/', { replace: true });
  };

  if (error) return <div className="form-container"><div className="form-card"><h2>{error}</h2></div></div>;
  if (!user) return <div className="form-container"><div className="form-card"><p>Loading your details...</p></div></div>;

  return (
    <div className="form-container">
      <div className="details-card">
        <h1>Welcome, {user.name}!</h1>
        <h2>Your Profile Details</h2>
        <div className="detail-row"><strong>Name:</strong><span>{user.name}</span></div>
        <div className="detail-row"><strong>Email:</strong><span>{user.email}</span></div>
        <div className="detail-row"><strong>Phone:</strong><span>{user.phone}</span></div>
        <button className="register-btn" onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

export default Details;

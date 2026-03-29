import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminLogin() {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const response = await axios.post('http://localhost:5000/api/admin/login', credentials);
      localStorage.setItem('adminToken', response.data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100">
      <div className="glass-card" style={{maxWidth: '400px', width: '100%'}}>
        <h2 className="text-center mb-4">Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Username" 
            value={credentials.username} 
            onChange={(e) => setCredentials({...credentials, username: e.target.value})} 
            required 
            style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '15px', borderRadius: '15px', width: '100%', marginBottom: '15px'}} 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={credentials.password} 
            onChange={(e) => setCredentials({...credentials, password: e.target.value})} 
            required 
            style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '15px', borderRadius: '15px', width: '100%', marginBottom: '15px'}} 
          />
          {error && <div className="alert alert-danger">{error}</div>}
          <button type="submit" className="btn-gradient" style={{width: '100%'}}>Login</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;

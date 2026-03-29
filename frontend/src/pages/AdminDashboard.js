import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminDashboard() {
  const [contactCount, setContactCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin');
      return;
    }
    fetchContactCount();
  }, [navigate]);

  const fetchContactCount = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/contacts');
      setContactCount(response.data.length);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin');
  };

  return (
    <div style={{display: 'flex', minHeight: '100vh'}}>
      <div style={{width: '250px', background: 'var(--dark)', padding: '20px', borderRight: '1px solid rgba(255,255,255,0.1)'}}>
        <h4 style={{color: 'white', marginBottom: '30px', textAlign: 'center'}}>Admin Panel</h4>
        <ul style={{listStyle: 'none', padding: 0}}>
          <li style={{marginBottom: '10px'}}>
            <button 
              onClick={() => navigate('/admin/dashboard')} 
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'var(--gradient)',
                border: 'none',
                borderRadius: '10px',
                color: 'white',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <i className="fas fa-home me-2"></i> Dashboard
            </button>
          </li>
          <li style={{marginBottom: '10px'}}>
            <button 
              onClick={() => navigate('/admin/contacts')} 
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: '10px',
                color: 'white',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <i className="fas fa-envelope me-2"></i> Contacts
            </button>
          </li>
          <li style={{marginBottom: '10px'}}>
            <button 
              onClick={() => navigate('/admin/products')} 
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: '10px',
                color: 'white',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <i className="fas fa-box me-2"></i> Products
            </button>
          </li>
          <li style={{marginBottom: '10px'}}>
            <button 
              onClick={() => navigate('/')} 
              style={{
                width: '100%',
                padding: '12px 20px',
                background: 'rgba(255,255,255,0.05)',
                border: 'none',
                borderRadius: '10px',
                color: 'white',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <i className="fas fa-globe me-2"></i> View Website
            </button>
          </li>
          <li style={{marginTop: '30px'}}>
            <button 
              onClick={handleLogout} 
              style={{
                width: '100%',
                padding: '12px 20px',
                background: '#ff4757',
                border: 'none',
                borderRadius: '10px',
                color: 'white',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.3s'
              }}
            >
              <i className="fas fa-sign-out-alt me-2"></i> Logout
            </button>
          </li>
        </ul>
      </div>

      <div style={{flex: 1, padding: '20px'}}>
        <nav className="navbar navbar-dark" style={{background: 'var(--dark)', marginBottom: '30px', borderRadius: '15px'}}>
          <div className="container-fluid">
            <span className="navbar-brand">Dashboard</span>
          </div>
        </nav>

        <div className="container-fluid">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="stats-card" style={{cursor: 'pointer'}} onClick={() => navigate('/admin/contacts')}>
                <h2>{contactCount}</h2>
                <p>Total Messages</p>
                <small style={{color: '#94a3b8'}}>Click to view</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminContacts() {
  const [contacts, setContacts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin');
      return;
    }
    fetchContacts();
  }, [navigate]);

  const fetchContacts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/contacts');
      setContacts(response.data);
    } catch (error) {
      console.error('Error fetching contacts:', error);
    }
  };

  const deleteContact = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://localhost:5000/api/contacts/${id}`);
        fetchContacts();
      } catch (error) {
        console.error('Error deleting contact:', error);
      }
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
                background: 'rgba(255,255,255,0.05)',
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
                background: 'var(--gradient)',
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
            <span className="navbar-brand">Contacts</span>
          </div>
        </nav>

        <div className="container-fluid">
          <div className="glass-card">
            <h3 className="mb-4">All Contact Messages</h3>
            <div className="table-responsive">
              <table className="table table-dark table-hover">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.length === 0 ? (
                    <tr><td colSpan="7" className="text-center">No messages yet</td></tr>
                  ) : (
                    contacts.map(contact => (
                      <tr key={contact._id}>
                        <td>{contact.name}</td>
                        <td>{contact.email}</td>
                        <td>{contact.phone}</td>
                        <td>{contact.subject}</td>
                        <td>{contact.message.substring(0, 50)}...</td>
                        <td>{new Date(contact.createdAt).toLocaleDateString()}</td>
                        <td>
                          <button onClick={() => deleteContact(contact._id)} className="btn btn-sm btn-danger">Delete</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminContacts;

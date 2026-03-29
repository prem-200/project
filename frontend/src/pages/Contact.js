import React, { useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contact', formData);
      setStatus('success');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <>
      <Navbar />
      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Get In <span>Touch</span></h2>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="glass-card">
                <form onSubmit={handleSubmit} className="contact-form">
                  <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                  <input type="email" placeholder="Your Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                  <input type="tel" placeholder="Your Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
                  <input type="text" placeholder="Subject" value={formData.subject} onChange={(e) => setFormData({...formData, subject: e.target.value})} required />
                  <textarea rows="5" placeholder="Your Message" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} required></textarea>
                  <button type="submit" className="btn-gradient" style={{width: '100%'}}>Send Message</button>
                </form>
                {status === 'success' && <div className="alert alert-success mt-3">Message sent successfully!</div>}
                {status === 'error' && <div className="alert alert-danger mt-3">Error sending message. Please try again.</div>}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Contact;

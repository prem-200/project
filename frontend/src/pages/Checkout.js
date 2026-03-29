import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Checkout() {
  const [cart, setCart] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
    if (savedCart.length === 0) {
      navigate('/shop');
    }
  }, [navigate]);

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handlePayment = async (e) => {
    e.preventDefault();

    try {
      const orderData = {
        amount: total,
        currency: 'INR',
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        products: cart.map(item => ({
          productId: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        }))
      };

      const { data } = await axios.post('http://localhost:5000/api/payment/create-order', orderData);

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'Prem Software Solutions',
        description: 'Product Purchase',
        order_id: data.orderId,
        handler: async function (response) {
          try {
            await axios.post('http://localhost:5000/api/payment/verify-payment', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });

            localStorage.removeItem('cart');
            alert('Payment successful!');
            navigate('/shop');
          } catch (error) {
            alert('Payment verification failed!');
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone
        },
        theme: {
          color: '#6366f1'
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment initiation failed!');
    }
  };

  return (
    <>
      <Navbar />
      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Checkout</h2>
          <div className="row g-4">
            <div className="col-lg-8">
              <div className="glass-card">
                <h4 className="mb-4">Billing Details</h4>
                <form onSubmit={handlePayment}>
                  <div className="mb-3">
                    <input type="text" placeholder="Full Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="form-control" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '15px'}} />
                  </div>
                  <div className="mb-3">
                    <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required className="form-control" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '15px'}} />
                  </div>
                  <div className="mb-3">
                    <input type="tel" placeholder="Phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required className="form-control" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', padding: '15px'}} />
                  </div>
                  <button type="submit" className="btn-gradient w-100">Proceed to Payment</button>
                </form>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="glass-card">
                <h4 className="mb-4">Order Summary</h4>
                {cart.map(item => (
                  <div key={item._id} className="d-flex justify-content-between mb-3">
                    <span>{item.name} x {item.quantity}</span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
                <hr style={{borderColor: 'rgba(255,255,255,0.1)'}} />
                <div className="d-flex justify-content-between">
                  <h5>Total:</h5>
                  <h5 style={{color: 'var(--primary)'}}>₹{total}</h5>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Checkout;

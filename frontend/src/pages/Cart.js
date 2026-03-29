import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = cart.map(item =>
      item._id === id ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const clearCart = () => {
    if (window.confirm('Clear all items from cart?')) {
      setCart([]);
      localStorage.removeItem('cart');
    }
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar />
      <section className="page-section">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="section-title mb-0">Shopping <span>Cart</span></h2>
            {cart.length > 0 && (
              <button onClick={clearCart} className="btn btn-danger">
                <i className="fas fa-trash me-2"></i>Clear Cart
              </button>
            )}
          </div>

          {cart.length === 0 ? (
            <div className="glass-card text-center py-5">
              <i className="fas fa-shopping-cart fa-5x mb-4" style={{color: 'var(--primary)', opacity: 0.3}}></i>
              <h3>Your cart is empty</h3>
              <p className="text-muted">Add some products to get started!</p>
              <button onClick={() => navigate('/shop')} className="btn-gradient mt-3">
                Continue Shopping
              </button>
            </div>
          ) : (
            <div className="row g-4">
              <div className="col-lg-8">
                <div className="glass-card">
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h4>Cart Items ({totalItems})</h4>
                  </div>
                  {cart.map(item => (
                    <div key={item._id} className="d-flex gap-3 mb-4 pb-4" style={{borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
                      <img 
                        src={`http://localhost:5000${item.image}`} 
                        alt={item.name} 
                        style={{width: '100px', height: '100px', objectFit: 'cover', borderRadius: '15px'}} 
                      />
                      <div className="flex-grow-1">
                        <h5>{item.name}</h5>
                        <p className="text-muted mb-2">{item.description?.substring(0, 80)}...</p>
                        <div className="d-flex align-items-center gap-3">
                          <div className="d-flex align-items-center gap-2">
                            <button 
                              onClick={() => updateQuantity(item._id, item.quantity - 1)} 
                              className="btn btn-sm btn-outline-light"
                              style={{width: '30px', height: '30px', padding: 0}}
                            >
                              -
                            </button>
                            <span style={{minWidth: '30px', textAlign: 'center'}}>{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item._id, item.quantity + 1)} 
                              className="btn btn-sm btn-outline-light"
                              style={{width: '30px', height: '30px', padding: 0}}
                            >
                              +
                            </button>
                          </div>
                          <h5 className="mb-0" style={{color: 'var(--primary)'}}>₹{item.price * item.quantity}</h5>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeItem(item._id)} 
                        className="btn btn-sm btn-danger"
                        style={{height: 'fit-content'}}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-lg-4">
                <div className="glass-card">
                  <h4 className="mb-4">Order Summary</h4>
                  <div className="d-flex justify-content-between mb-3">
                    <span>Subtotal ({totalItems} items)</span>
                    <span>₹{total}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-3">
                    <span>Shipping</span>
                    <span className="text-success">Free</span>
                  </div>
                  <hr style={{borderColor: 'rgba(255,255,255,0.1)'}} />
                  <div className="d-flex justify-content-between mb-4">
                    <h5>Total</h5>
                    <h5 style={{color: 'var(--primary)'}}>₹{total}</h5>
                  </div>
                  <button 
                    onClick={() => navigate('/checkout')} 
                    className="btn-gradient w-100 mb-3"
                  >
                    Proceed to Checkout
                  </button>
                  <button 
                    onClick={() => navigate('/shop')} 
                    className="btn-outline-gradient w-100"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Cart;

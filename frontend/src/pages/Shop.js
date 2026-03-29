import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Shop() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchProducts();
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const addToCart = (product) => {
    const existingItem = cart.find(item => item._id === product._id);
    let newCart;
    
    if (existingItem) {
      newCart = cart.map(item =>
        item._id === product._id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      newCart = [...cart, { ...product, quantity: 1 }];
    }
    
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
    alert('Product added to cart!');
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <>
      <Navbar />
      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Our <span>Products</span></h2>
          <div className="row g-4">
            {products.length === 0 ? (
              <div className="col-12 text-center">
                <p className="text-muted">No products available</p>
              </div>
            ) : (
              products.map(product => (
                <div key={product._id} className="col-md-6 col-lg-4">
                  <div className="glass-card" style={{height: '100%', cursor: 'pointer'}} onClick={() => window.location.href = `/product/${product._id}`}>
                    <img src={`http://localhost:5000${product.image}`} alt={product.name} className="img-fluid rounded mb-3" style={{height: '200px', objectFit: 'cover', width: '100%'}} />
                    <h4>{product.name}</h4>
                    <p className="text-muted">{product.description.substring(0, 100)}...</p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <h3 style={{color: 'var(--primary)'}}>₹{product.price}</h3>
                      <button onClick={(e) => { e.stopPropagation(); addToCart(product); }} className="btn-gradient" style={{padding: '10px 20px'}}>
                        <i className="fas fa-shopping-cart me-2"></i>Add to Cart
                      </button>
                    </div>
                    <small className="text-muted">Stock: {product.stock}</small>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Shop;

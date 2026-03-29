import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function ProductDetail() {
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item._id === product._id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart!');
  };

  const buyNow = () => {
    addToCart();
    navigate('/checkout');
  };

  if (!product) return <div>Loading...</div>;

  return (
    <>
      <Navbar />
      <section className="page-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-6">
              <img src={`http://localhost:5000${product.image}`} alt={product.name} className="img-fluid rounded-4" style={{width: '100%', height: '500px', objectFit: 'cover'}} />
            </div>
            <div className="col-lg-6">
              <div className="glass-card">
                <h2>{product.name}</h2>
                <h3 style={{color: 'var(--primary)', marginTop: '20px'}}>₹{product.price}</h3>
                <p className="text-muted mt-3">{product.description}</p>
                <div className="mt-4">
                  <p><strong>Category:</strong> {product.category}</p>
                  <p><strong>Stock:</strong> {product.stock} available</p>
                </div>
                <div className="mt-4">
                  <label className="mb-2">Quantity:</label>
                  <input type="number" min="1" max={product.stock} value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value))} className="form-control mb-3" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', width: '100px'}} />
                </div>
                <div className="d-flex gap-3 mt-4">
                  <button onClick={addToCart} className="btn-outline-gradient">Add to Cart</button>
                  <button onClick={buyNow} className="btn-gradient">Buy Now</button>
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

export default ProductDetail;

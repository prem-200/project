import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: '',
    stock: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('adminToken')) {
      navigate('/admin');
      return;
    }
    fetchProducts();
  }, [navigate]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('description', formData.description);
      formDataToSend.append('price', formData.price);
      formDataToSend.append('category', formData.category);
      formDataToSend.append('stock', formData.stock);
      if (formData.image instanceof File) {
        formDataToSend.append('image', formData.image);
      }

      if (editingProduct) {
        await axios.put(`http://localhost:5000/api/products/${editingProduct._id}`, formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await axios.post('http://localhost:5000/api/products', formDataToSend, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }
      fetchProducts();
      resetForm();
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
      stock: product.stock
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({ name: '', description: '', price: '', image: '', category: '', stock: '' });
    setEditingProduct(null);
    setShowForm(false);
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
            <button onClick={() => navigate('/admin/dashboard')} style={{width: '100%', padding: '12px 20px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '10px', color: 'white', textAlign: 'left', cursor: 'pointer'}}>
              <i className="fas fa-home me-2"></i> Dashboard
            </button>
          </li>
          <li style={{marginBottom: '10px'}}>
            <button onClick={() => navigate('/admin/contacts')} style={{width: '100%', padding: '12px 20px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '10px', color: 'white', textAlign: 'left', cursor: 'pointer'}}>
              <i className="fas fa-envelope me-2"></i> Contacts
            </button>
          </li>
          <li style={{marginBottom: '10px'}}>
            <button onClick={() => navigate('/admin/products')} style={{width: '100%', padding: '12px 20px', background: 'var(--gradient)', border: 'none', borderRadius: '10px', color: 'white', textAlign: 'left', cursor: 'pointer'}}>
              <i className="fas fa-box me-2"></i> Products
            </button>
          </li>
          <li style={{marginBottom: '10px'}}>
            <button onClick={() => navigate('/')} style={{width: '100%', padding: '12px 20px', background: 'rgba(255,255,255,0.05)', border: 'none', borderRadius: '10px', color: 'white', textAlign: 'left', cursor: 'pointer'}}>
              <i className="fas fa-globe me-2"></i> View Website
            </button>
          </li>
          <li style={{marginTop: '30px'}}>
            <button onClick={handleLogout} style={{width: '100%', padding: '12px 20px', background: '#ff4757', border: 'none', borderRadius: '10px', color: 'white', textAlign: 'left', cursor: 'pointer'}}>
              <i className="fas fa-sign-out-alt me-2"></i> Logout
            </button>
          </li>
        </ul>
      </div>

      <div style={{flex: 1, padding: '20px'}}>
        <nav className="navbar navbar-dark" style={{background: 'var(--dark)', marginBottom: '30px', borderRadius: '15px'}}>
          <div className="container-fluid">
            <span className="navbar-brand">Products Management</span>
            <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
              <i className="fas fa-plus me-2"></i>{showForm ? 'Cancel' : 'Add Product'}
            </button>
          </div>
        </nav>

        <div className="container-fluid">
          {showForm && (
            <div className="glass-card mb-4">
              <h4 className="mb-3">{editingProduct ? 'Edit Product' : 'Add New Product'}</h4>
              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input type="text" placeholder="Product Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required className="form-control" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white'}} />
                  </div>
                  <div className="col-md-6">
                    <input type="number" placeholder="Price" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} required className="form-control" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white'}} />
                  </div>
                  <div className="col-md-6">
                    <input type="text" placeholder="Category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} required className="form-control" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white'}} />
                  </div>
                  <div className="col-md-6">
                    <input type="number" placeholder="Stock" value={formData.stock} onChange={(e) => setFormData({...formData, stock: e.target.value})} required className="form-control" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white'}} />
                  </div>
                  <div className="col-12">
                    <input type="file" accept="image/*" onChange={(e) => setFormData({...formData, image: e.target.files[0]})} className="form-control" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white'}} />
                  </div>
                  <div className="col-12">
                    <textarea placeholder="Description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required className="form-control" rows="3" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white'}}></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-success me-2">Save Product</button>
                    <button type="button" onClick={resetForm} className="btn btn-secondary">Cancel</button>
                  </div>
                </div>
              </form>
            </div>
          )}

          <div className="glass-card">
            <h4 className="mb-4">All Products ({products.length})</h4>
            <div className="table-responsive">
              <table className="table table-dark table-hover">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Price</th>
                    <th>Category</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length === 0 ? (
                    <tr><td colSpan="6" className="text-center">No products yet</td></tr>
                  ) : (
                    products.map(product => (
                      <tr key={product._id}>
                        <td><img src={`http://localhost:5000${product.image}`} alt={product.name} style={{width: '50px', height: '50px', objectFit: 'cover', borderRadius: '8px'}} /></td>
                        <td>{product.name}</td>
                        <td>₹{product.price}</td>
                        <td>{product.category}</td>
                        <td>{product.stock}</td>
                        <td>
                          <button onClick={() => handleEdit(product)} className="btn btn-sm btn-primary me-2">Edit</button>
                          <button onClick={() => handleDelete(product._id)} className="btn btn-sm btn-danger">Delete</button>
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

export default AdminProducts;

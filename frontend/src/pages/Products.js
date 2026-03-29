import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Products() {
  const features = [
    { icon: 'fa-file-invoice', title: 'GST Billing', desc: 'Fully GST compliant invoicing' },
    { icon: 'fa-receipt', title: 'Invoice Generation', desc: 'Professional invoice templates' },
    { icon: 'fa-users', title: 'Customer Management', desc: 'Complete customer database' },
    { icon: 'fa-boxes', title: 'Stock Management', desc: 'Real-time inventory tracking' },
    { icon: 'fa-chart-line', title: 'Reports & Analytics', desc: 'Detailed business insights' },
    { icon: 'fa-user-lock', title: 'Multi-User Login', desc: 'Role-based access control' },
    { icon: 'fa-cloud', title: 'Cloud Based', desc: 'Access from anywhere' },
    { icon: 'fa-shield-alt', title: 'Secure Database', desc: 'Bank-level security' }
  ];

  const plans = [
    { name: 'Basic', price: '₹5,999', features: ['Single User', 'GST Billing', 'Basic Reports', 'Email Support'] },
    { name: 'Pro', price: '₹12,999', features: ['5 Users', 'All Basic Features', 'Advanced Reports', 'Priority Support', 'Cloud Backup'], featured: true },
    { name: 'Enterprise', price: '₹24,999', features: ['Unlimited Users', 'All Pro Features', 'Custom Features', '24/7 Support', 'Free Updates'] }
  ];

  return (
    <>
      <Navbar />
      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Billing <span>Software</span></h2>
          <p className="text-center text-muted mb-5">Complete GST-compliant billing solution for your business</p>
          
          <div className="row g-4 mb-5">
            {features.map((feature, index) => (
              <div key={index} className="col-md-6 col-lg-3">
                <div className="glass-card text-center">
                  <i className={`fas ${feature.icon} fa-3x mb-3`} style={{color: 'var(--primary)'}}></i>
                  <h5>{feature.title}</h5>
                  <p className="text-muted">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <h3 className="section-title mt-5">Pricing <span>Plans</span></h3>
          <div className="row g-4">
            {plans.map((plan, index) => (
              <div key={index} className="col-lg-4">
                <div className={`pricing-card ${plan.featured ? 'featured' : ''}`}>
                  {plan.featured && <div className="badge bg-primary mb-3">Popular</div>}
                  <h4>{plan.name}</h4>
                  <div className="price">{plan.price}</div>
                  <p className="text-muted">One-time payment</p>
                  <ul className="list-unstyled mt-4">
                    {plan.features.map((f, i) => (
                      <li key={i} className="mb-2"><i className="fas fa-check text-success me-2"></i>{f}</li>
                    ))}
                  </ul>
                  <Link to="/contact" className={`btn ${plan.featured ? 'btn-gradient' : 'btn-outline-gradient'} w-100 mt-4`} style={{textDecoration: 'none'}}>Buy Now</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Products;

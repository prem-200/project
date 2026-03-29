import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Home() {
  useEffect(() => {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const increment = target / 100;
      
      const updateCounter = () => {
        const current = +counter.innerText;
        if (current < target) {
          counter.innerText = Math.ceil(current + increment);
          setTimeout(updateCounter, 20);
        } else {
          counter.innerText = target + '+';
        }
      };
      updateCounter();
    });
  }, []);

  return (
    <>
      <Navbar />
      <section className="hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1>Custom Software & Billing Solutions for Modern Businesses</h1>
              <p>We build scalable, secure and powerful business applications.</p>
              <div className="d-flex gap-3 flex-wrap">
                <Link to="/contact" className="btn-gradient">Get Quote</Link>
                <Link to="/products" className="btn-outline-gradient">View Software</Link>
              </div>
            </div>
            <div className="col-lg-6">
              <img src="https://via.placeholder.com/600x400/667eea/ffffff?text=Software+Development" alt="Hero" className="img-fluid rounded-4" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-5" style={{background: 'var(--dark)'}}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <div className="stats-card">
                <h2 className="counter" data-target="50">0</h2>
                <p className="mb-0">Projects Completed</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stats-card">
                <h2 className="counter" data-target="100">0</h2>
                <p className="mb-0">Happy Clients</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stats-card">
                <h2 className="counter" data-target="3">0</h2>
                <p className="mb-0">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <h2 className="section-title">Our <span>Services</span></h2>
          <div className="row g-4">
            {[
              { icon: 'fa-code', title: 'Web Development', desc: 'Custom web applications built with modern technologies like Laravel, React, and Node.js.' },
              { icon: 'fa-file-invoice', title: 'Billing Software', desc: 'GST-compliant billing solutions with inventory management and reporting features.' },
              { icon: 'fa-users', title: 'HRMS Software', desc: 'Complete HR management system for attendance, payroll, and employee management.' },
              { icon: 'fa-shopping-cart', title: 'E-commerce Systems', desc: 'Full-featured online stores with payment gateway integration and order management.' },
              { icon: 'fa-cogs', title: 'Custom ERP Solutions', desc: 'Tailored ERP systems to streamline your business operations and workflows.' },
              { icon: 'fa-mobile-alt', title: 'Mobile Apps', desc: 'Cross-platform mobile applications for iOS and Android devices.' }
            ].map((service, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="service-card">
                  <i className={`fas ${service.icon}`}></i>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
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

export default Home;

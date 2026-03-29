import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Services() {
  const services = [
    { icon: 'fa-code', title: 'Web Development', desc: 'Full-stack web development using Laravel, React, Node.js, and modern frameworks. We create responsive, scalable, and secure web applications tailored to your business needs.' },
    { icon: 'fa-file-invoice', title: 'Billing Software', desc: 'GST-compliant billing software with features like invoice generation, inventory management, customer database, payment tracking, and comprehensive reports. Cloud-based with multi-user support.' },
    { icon: 'fa-users', title: 'HRMS Software', desc: 'Complete HR management system including employee database, attendance tracking, leave management, payroll processing, performance reviews, and detailed analytics.' },
    { icon: 'fa-shopping-cart', title: 'E-commerce Systems', desc: 'Full-featured online stores with product catalog, shopping cart, payment gateway integration, order management, shipping integration, and customer accounts.' },
    { icon: 'fa-cogs', title: 'Custom ERP Solutions', desc: 'Tailored ERP systems to manage your entire business operations including inventory, sales, purchases, accounting, and reporting in one integrated platform.' },
    { icon: 'fa-mobile-alt', title: 'Mobile Apps', desc: 'Cross-platform mobile applications for iOS and Android using React Native and Flutter. Native performance with a single codebase.' }
  ];

  return (
    <>
      <Navbar />
      <section className="page-section">
        <div className="container">
          <h2 className="section-title">Our <span>Services</span></h2>
          <div className="row g-4">
            {services.map((service, index) => (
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

export default Services;

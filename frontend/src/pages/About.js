import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function About() {
  return (
    <>
      <Navbar />
      <section className="page-section">
        <div className="container">
          <div className="row align-items-center mb-5">
            <div className="col-lg-6">
              <img src="https://via.placeholder.com/500x500/667eea/ffffff?text=Prem" alt="Prem" className="img-fluid rounded-4" />
            </div>
            <div className="col-lg-6">
              <h2 className="section-title text-start">About <span>Prem</span></h2>
              <p className="lead">Full Stack Developer & Software Consultant</p>
              <p>With over 3 years of experience in software development, I specialize in creating custom business solutions that drive growth and efficiency. My expertise spans across modern web technologies, enterprise applications, and cloud-based systems.</p>
              <div className="row g-3 mt-4">
                <div className="col-6">
                  <div className="glass-card">
                    <h5>Expertise</h5>
                    <p className="mb-0 text-muted">Laravel, React, Node.js</p>
                  </div>
                </div>
                <div className="col-6">
                  <div className="glass-card">
                    <h5>Specialization</h5>
                    <p className="mb-0 text-muted">HRMS & ERP Systems</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <h3 className="section-title">Professional <span>Timeline</span></h3>
          <div className="row">
            <div className="col-lg-8 mx-auto">
              {[
                { year: '2021', title: 'Started Freelancing', desc: 'Began offering custom software development services to small and medium businesses.', icon: 'fa-graduation-cap' },
                { year: '2022', title: 'Expanded Services', desc: 'Launched HRMS and Billing Software products, serving 50+ clients.', icon: 'fa-code' },
                { year: '2024', title: 'Present', desc: 'Providing enterprise-level solutions with 100+ satisfied clients across India.', icon: 'fa-rocket' }
              ].map((item, index) => (
                <div key={index} className="glass-card mb-4">
                  <div className="d-flex align-items-start">
                    <div className="me-4">
                      <div className="rounded-circle d-flex align-items-center justify-content-center" style={{width: '60px', height: '60px', background: 'var(--gradient)'}}>
                        <i className={`fas ${item.icon} fa-2x text-white`}></i>
                      </div>
                    </div>
                    <div>
                      <h5>{item.year} - {item.title}</h5>
                      <p className="text-muted mb-0">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default About;

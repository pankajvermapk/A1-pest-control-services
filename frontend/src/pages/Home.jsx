import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import './Home.css';

const Home = () => {
  const [services, setServices] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    API.get('/services').then(r => setServices(r.data.slice(0, 6)));
    API.get('/reviews').then(r => setReviews(r.data.slice(0, 3)));
  }, []);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="container hero-content">
          <span className="badge">Delhi NCR's #1 Pest Control</span>
          <h1>Protect Your Home &<br />Business from Pests</h1>
          <p>Professional, safe, and guaranteed pest control services. Serving Delhi, Noida, Gurugram & Faridabad since 2010.</p>
          <div className="hero-actions">
            <Link to="/booking" className="btn btn-secondary">📅 Book Appointment</Link>
            <a href="tel:09911428592" className="btn btn-outline-white">📞 Call Now: 099114 28592</a>
          </div>
          <div className="hero-stats">
            <div><strong>10,000+</strong><span>Happy Customers</span></div>
            <div><strong>15+ Years</strong><span>Experience</span></div>
            <div><strong>100%</strong><span>Satisfaction</span></div>
            <div><strong>24/7</strong><span>Support</span></div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="section why-us">
        <div className="container">
          <div className="why-grid">
            {[
              { icon: '🛡️', title: 'Licensed & Certified', desc: 'Govt. certified pest control operators with proper training' },
              { icon: '✅', title: 'Guaranteed Results', desc: 'Free re-treatment if pests return within warranty period' },
              { icon: '🌿', title: 'Safe & Eco-Friendly', desc: 'WHO-approved chemicals, safe for kids, pets & elderly' },
              { icon: '⚡', title: 'Same Day Service', desc: 'Quick response and same-day bookings available' },
            ].map((item, i) => (
              <div className="why-card" key={i}>
                <span className="why-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section services-section">
        <div className="container">
          <span className="badge">What We Do</span>
          <h2 className="section-title">Our Pest Control Services</h2>
          <p className="section-sub">Complete pest management solutions for homes and businesses</p>
          <div className="services-grid">
            {services.map(s => (
              <Link to={`/services/${s.slug}`} className="service-card" key={s._id}>
                <span className="service-icon">{s.icon}</span>
                <h3>{s.name}</h3>
                <p>{s.description.slice(0, 80)}...</p>
                <div className="service-price">Starting ₹{s.pricing?.residential}</div>
                <div className="service-link">View Details →</div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/services" className="btn btn-primary">View All Services</Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      {reviews.length > 0 && (
        <section className="section reviews-section">
          <div className="container">
            <span className="badge">Testimonials</span>
            <h2 className="section-title">What Our Customers Say</h2>
            <div className="reviews-grid">
              {reviews.map(r => (
                <div className="review-card card" key={r._id}>
                  <div className="stars">{'⭐'.repeat(r.rating)}</div>
                  <p>"{r.comment}"</p>
                  <div className="reviewer">
                    <strong>{r.name}</strong>
                    {r.service && <span>{r.service}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: 'center', marginTop: 32 }}>
              <Link to="/reviews" className="btn btn-outline">See All Reviews</Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <h2>Ready to Get Rid of Pests?</h2>
          <p>Book a free inspection or call us now. Same-day service available!</p>
          <div className="cta-actions">
            <Link to="/booking" className="btn btn-secondary">Book Now</Link>
            <a href="tel:09911428592" className="btn btn-outline-white">📞 099114 28592</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import API from '../utils/api';
import './Services.css';

export const ServicesPage = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    API.get('/services').then(r => setServices(r.data));
  }, []);

  return (
    <div className="services-page">
      <div className="page-hero">
        <div className="container">
          <h1>Our Pest Control Services</h1>
          <p>Complete pest management solutions for homes, offices, and industries</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="services-list">
            {services.map(s => (
              <div className="service-detail-card card" key={s._id}>
                <div className="sdc-header">
                  <span className="sdc-icon">{s.icon}</span>
                  <div>
                    <h2>{s.name}</h2>
                    <p>{s.description}</p>
                  </div>
                </div>
                <div className="sdc-body">
                  <div className="sdc-features">
                    <h4>Features</h4>
                    <ul>
                      {s.features?.map((f, i) => <li key={i}>✅ {f}</li>)}
                    </ul>
                  </div>
                  <div className="sdc-pricing">
                    <h4>Pricing</h4>
                    {s.pricing?.residential && <div><span>Residential</span><strong>₹{s.pricing.residential}</strong></div>}
                    {s.pricing?.commercial && <div><span>Commercial</span><strong>₹{s.pricing.commercial}</strong></div>}
                    {s.pricing?.industrial && <div><span>Industrial</span><strong>₹{s.pricing.industrial}</strong></div>}
                    <Link to={`/booking?service=${s.name}`} className="btn btn-primary" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
                      Book This Service
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const ServiceDetailPage = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);

  useEffect(() => {
    API.get(`/services/${slug}`).then(r => setService(r.data)).catch(() => {});
  }, [slug]);

  if (!service) return <div className="loading">Loading...</div>;

  return (
    <div className="services-page">
      <div className="page-hero">
        <div className="container">
          <h1>{service.icon} {service.name}</h1>
          <p>{service.description}</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="service-detail-card card">
            <div className="sdc-body">
              <div className="sdc-features">
                <h4>What's Included</h4>
                <ul>
                  {service.features?.map((f, i) => <li key={i}>✅ {f}</li>)}
                </ul>
              </div>
              <div className="sdc-pricing">
                <h4>Pricing</h4>
                {service.pricing?.residential && <div><span>Residential</span><strong>₹{service.pricing.residential}</strong></div>}
                {service.pricing?.commercial && <div><span>Commercial</span><strong>₹{service.pricing.commercial}</strong></div>}
                {service.pricing?.industrial && <div><span>Industrial</span><strong>₹{service.pricing.industrial}</strong></div>}
                <Link to={`/booking?service=${service.name}`} className="btn btn-primary" style={{ marginTop: 16, width: '100%', justifyContent: 'center' }}>
                  Book Now
                </Link>
                <a href="tel:09911428592" className="btn btn-outline" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }}>
                  📞 Call for Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import API from '../utils/api';
import toast from 'react-hot-toast';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) return toast.error('Name and phone are required');
    setLoading(true);
    try {
      await API.post('/contact', form);
      toast.success('Message sent! We\'ll contact you shortly.');
      setForm({ name: '', phone: '', email: '', service: '', message: '' });
    } catch {
      toast.error('Failed to send. Please call us directly.');
    }
    setLoading(false);
  };

  return (
    <div className="contact-page">
      <div className="page-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>Get in touch for a free inspection or quote</p>
        </div>
      </div>

      <section className="section">
        <div className="container contact-layout">
          <div className="contact-info">
            <div className="card contact-card">
              <h3>📞 Call Us</h3>
              <a href="tel:09911428592" className="big-phone">099114 28592</a>
              <p>Available Mon–Sat: 8 AM – 8 PM<br />Sunday: 9 AM – 5 PM</p>
            </div>
            <div className="card contact-card">
              <h3>✉️ Email</h3>
              <a href="mailto:admin@a1pestcontrol.in">admin@a1pestcontrol.in</a>
            </div>
            <div className="card contact-card">
              <h3>📍 Service Areas</h3>
              <ul>
                {['Delhi (All Areas)', 'Noida & Greater Noida', 'Gurugram', 'Faridabad', 'Ghaziabad'].map(a => (
                  <li key={a}>✅ {a}</li>
                ))}
              </ul>
            </div>
            <div className="card contact-card highlight">
              <h3>⚡ Emergency Service</h3>
              <p>Need urgent pest control? Call us for same-day service!</p>
              <a href="tel:09911428592" className="btn btn-secondary" style={{ marginTop: 12, display: 'inline-block' }}>
                📞 Call Now
              </a>
            </div>
          </div>

          <div className="card contact-form-card">
            <h3>Send a Message</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Name *</label>
                  <input placeholder="Your name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input placeholder="9999999999" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="email@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Service Interested In</label>
                <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                  <option value="">Select a service</option>
                  {['Cockroach Control', 'Termite Treatment', 'Bed Bug Control', 'Mosquito Control', 'Rodent Control', 'General Pest Control'].map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows={4} placeholder="Describe your pest problem..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 14 }} disabled={loading}>
                {loading ? 'Sending...' : '📤 Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

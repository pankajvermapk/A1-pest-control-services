import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import API from '../utils/api';
import toast from 'react-hot-toast';
import './Booking.css';

const TIME_SLOTS = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];

const Booking = () => {
  const [params] = useSearchParams();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '',
    service: params.get('service') || '',
    date: '', timeSlot: '', propertyType: 'Residential', notes: '',
  });

  useEffect(() => {
    API.get('/services').then(r => setServices(r.data));
  }, []);

  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address || !form.service || !form.date || !form.timeSlot)
      return toast.error('Please fill all required fields');
    setLoading(true);
    try {
      await API.post('/bookings', form);
      toast.success('Booking confirmed! We will contact you soon.');
      setDone(true);
    } catch {
      toast.error('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  if (done) return (
    <div className="booking-success">
      <div className="success-card card">
        <div className="success-icon">✅</div>
        <h2>Booking Received!</h2>
        <p>Thank you <strong>{form.name}</strong>! Your booking for <strong>{form.service}</strong> on <strong>{form.date}</strong> at <strong>{form.timeSlot}</strong> has been received.</p>
        <p>Our team will contact you at <strong>{form.phone}</strong> to confirm.</p>
        <a href="tel:09911428592" className="btn btn-primary" style={{ marginTop: 20 }}>📞 Call Us: 099114 28592</a>
      </div>
    </div>
  );

  return (
    <div className="booking-page">
      <div className="page-hero">
        <div className="container">
          <h1>📅 Book an Appointment</h1>
          <p>Fill the form below and we'll confirm within 30 minutes</p>
        </div>
      </div>

      <section className="section">
        <div className="container booking-layout">
          <form className="booking-form card" onSubmit={handleSubmit}>
            <h3>Your Details</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Full Name *</label>
                <input placeholder="Rahul Sharma" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Phone Number *</label>
                <input placeholder="9999999999" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="email@example.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Full Address *</label>
              <input placeholder="House No, Street, Area, City" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>

            <h3 style={{ marginTop: 24 }}>Service Details</h3>
            <div className="form-row">
              <div className="form-group">
                <label>Select Service *</label>
                <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                  <option value="">Choose a service...</option>
                  {services.map(s => <option key={s._id} value={s.name}>{s.icon} {s.name}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Property Type *</label>
                <select value={form.propertyType} onChange={e => setForm({ ...form, propertyType: e.target.value })}>
                  <option>Residential</option>
                  <option>Commercial</option>
                  <option>Industrial</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Preferred Date *</label>
                <input type="date" min={today} value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Time Slot *</label>
                <select value={form.timeSlot} onChange={e => setForm({ ...form, timeSlot: e.target.value })}>
                  <option value="">Select time...</option>
                  {TIME_SLOTS.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Additional Notes</label>
              <textarea rows={3} placeholder="Any specific areas, concerns, or instructions..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 15 }} disabled={loading}>
              {loading ? 'Booking...' : '✅ Confirm Booking'}
            </button>
          </form>

          <div className="booking-info">
            <div className="info-card card">
              <h4>📞 Contact Us</h4>
              <a href="tel:09911428592" className="phone-link">099114 28592</a>
              <p>Available Mon–Sat: 8AM–8PM</p>
            </div>
            <div className="info-card card">
              <h4>ℹ️ What to Expect</h4>
              <ol>
                <li>Submit this form</li>
                <li>Get call from our team</li>
                <li>Technician visits on scheduled date</li>
                <li>Treatment done in 1–2 hours</li>
                <li>After-service certificate provided</li>
              </ol>
            </div>
            <div className="info-card card guarantee">
              <h4>🛡️ Our Guarantee</h4>
              <p>If pests return within the warranty period, we re-treat for free!</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;

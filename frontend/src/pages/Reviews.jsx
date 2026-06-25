import React, { useEffect, useState } from 'react';
import API from '../utils/api';
import toast from 'react-hot-toast';
import './Reviews.css';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({ name: '', rating: 5, comment: '', service: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    API.get('/reviews').then(r => setReviews(r.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.comment) return toast.error('Name and comment required');
    setSubmitting(true);
    try {
      await API.post('/reviews', form);
      toast.success('Review submitted! It will appear after approval.');
      setForm({ name: '', rating: 5, comment: '', service: '' });
    } catch {
      toast.error('Failed to submit. Try again.');
    }
    setSubmitting(false);
  };

  const avg = reviews.length ? (reviews.reduce((a, r) => a + r.rating, 0) / reviews.length).toFixed(1) : 0;

  return (
    <div className="reviews-page">
      <div className="page-hero">
        <div className="container">
          <h1>Customer Reviews</h1>
          <p>What our customers say about A1 Pest Control</p>
          {reviews.length > 0 && (
            <div className="avg-rating">
              <span className="avg-num">{avg}</span>
              <div>
                <div className="stars-big">{'⭐'.repeat(Math.round(avg))}</div>
                <span>{reviews.length} verified reviews</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <section className="section">
        <div className="container reviews-layout">
          <div>
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: 24 }}>All Reviews</h2>
            {reviews.length === 0 ? (
              <p style={{ color: 'var(--gray-600)' }}>No reviews yet. Be the first to review!</p>
            ) : (
              <div className="reviews-list">
                {reviews.map(r => (
                  <div className="review-item card" key={r._id}>
                    <div className="review-header">
                      <div className="reviewer-avatar">{r.name[0].toUpperCase()}</div>
                      <div>
                        <strong>{r.name}</strong>
                        <div className="stars">{'⭐'.repeat(r.rating)}</div>
                      </div>
                      <span className="review-date">{new Date(r.createdAt).toLocaleDateString('en-IN')}</span>
                    </div>
                    {r.service && <div className="review-service">Service: {r.service}</div>}
                    <p>{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="review-form card">
              <h3>Write a Review</h3>
              <p style={{ color: 'var(--gray-600)', fontSize: '0.9rem', marginBottom: 16 }}>Share your experience with others</p>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Your Name *</label>
                  <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label>Service Used</label>
                  <input value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} placeholder="e.g. Cockroach Control" />
                </div>
                <div className="form-group">
                  <label>Rating *</label>
                  <div className="star-select">
                    {[1,2,3,4,5].map(n => (
                      <button type="button" key={n} className={`star-btn ${form.rating >= n ? 'active' : ''}`} onClick={() => setForm({ ...form, rating: n })}>
                        ⭐
                      </button>
                    ))}
                    <span>{form.rating}/5</span>
                  </div>
                </div>
                <div className="form-group">
                  <label>Your Review *</label>
                  <textarea rows={4} value={form.comment} onChange={e => setForm({ ...form, comment: e.target.value })} placeholder="Tell others about your experience..." />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;

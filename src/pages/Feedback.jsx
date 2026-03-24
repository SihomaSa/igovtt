import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer } from '../components/Layout';

export default function Feedback() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(null);
  const [comment, setComment] = useState('');

  return (
    <div className="app-shell">
      <Topbar />
      <main className="page">
        <div className="feedback-page">
          <h2>We need your Feedback!</h2>

          <p style={{ fontWeight: 600, marginBottom: 12, fontSize: 14 }}>
            How would you rate your experience with our service?
          </p>

          <div className="rating-row">
            {[1, 2, 3, 4, 5].map(n => (
              <button
                key={n}
                className={`rating-btn${rating === n ? ' active' : ''}`}
                onClick={() => setRating(n)}
              >
                {n}
              </button>
            ))}
          </div>
          <div className="rating-labels">
            <span>Not Satisfied</span>
            <span>Very Satisfied</span>
          </div>

          <div style={{ marginTop: 28 }}>
            <p style={{ fontWeight: 600, marginBottom: 4, fontSize: 14 }}>
              Let us know more about your experience.
            </p>
            <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 12 }}>
              Did you accomplish what you intended to do in this session? Help us to understand what we can improve.
            </p>
            <textarea
              className="form-input"
              rows={4}
              placeholder="(Optional)"
              value={comment}
              onChange={e => setComment(e.target.value)}
              style={{ resize: 'vertical' }}
            />
          </div>
        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button
          className="btn btn-primary"
          disabled={!rating}
          style={{ opacity: rating ? 1 : 0.6 }}
          onClick={() => navigate('/thank-you')}
        >
          Submit
        </button>
        <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => navigate('/')}>
          Skip &amp; Home
        </button>
      </div>

      <Footer />
    </div>
  );
}

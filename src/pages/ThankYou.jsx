import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer } from '../components/Layout';

export default function ThankYou() {
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <Topbar />
      <main className="page">
        <div style={{ padding: '48px 20px 0', textAlign: 'center' }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'var(--red-light)', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontSize: 32, margin: '0 auto 24px'
          }}>
            
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 26, marginBottom: 16 }}>
            Thank You for Your Feedback!
          </h2>

          <p style={{ fontSize: 14, color: 'var(--gray-700)', lineHeight: 1.7, maxWidth: 360, margin: '0 auto 40px' }}>
            Your feedback is invaluable in helping us improve our services. We greatly appreciate your time and input.
            Your suggestions and comments contribute to making our processes better and more user-friendly.
          </p>
        </div>
      </main>

      <div style={{ padding: '0 20px 48px' }}>
        <button className="btn btn-primary" onClick={() => navigate('/tasklist')}>
          My Applications
        </button>
        <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => navigate('/')}>
          Home
        </button>
      </div>

      <Footer />
    </div>
  );
}

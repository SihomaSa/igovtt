import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer } from '../components/Layout';

const nextSteps = [
  'Application Review',
  '(Optional) Additional Requests',
  'Proof of payment',
  'Final Outcome',
  'Required documents (Certificate)',
];

export default function Submitted() {
  const navigate = useNavigate();

  return (
    <div className="app-shell">
      <Topbar />
      <main className="page">
        <div className="success-page">
          <div className="success-header">
            <h2>Application Submitted Successfully</h2>
            <p>Your application has been successfully submitted.</p>
          </div>

          <p style={{ fontWeight: 700, marginBottom: 12 }}>Below</p>
          <div className="next-steps">
            {nextSteps.map((s, i) => (
              <div key={i} className="next-step-item">
                <span>›</span>
                <span>{s}</span>
                <span className="chev" style={{ marginLeft: 'auto', color: 'var(--gray-300)' }}>›</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button className="btn btn-primary" onClick={() => navigate('/feedback')}>Start new application</button>
        <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => navigate('/tasklist')}>My Applications</button>
      </div>

      <Footer />
    </div>
  );
}

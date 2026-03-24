import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer } from '../components/Layout';

export default function BirNumber() {
  const navigate = useNavigate();
  const [bir, setBir] = useState('');

  return (
    <div className="app-shell">
      <Topbar />
      <main className="page">
        <div className="form-page">
          <h2>Identification</h2>
          <p className="form-section-title" style={{ marginTop: 16 }}>BIR number</p>
          <p style={{ fontSize: 13, color: 'var(--gray-500)', marginBottom: 16 }}>Please provide your BIR number</p>

          <div className="form-group">
            <label className="form-label">BIR number</label>
            <input
              type="text"
              className="form-input"
              placeholder="What is your BIR number?"
              value={bir}
              onChange={e => setBir(e.target.value)}
            />
          </div>
        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button
          className="btn btn-primary"
          disabled={!bir}
          onClick={() => navigate('/landlord')}
          style={{ opacity: bir ? 1 : 0.5 }}
        >
          Save &amp; Continue
        </button>
        <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => navigate('/tasklist')}>
          Task Overview
        </button>
      </div>

      <Footer />
    </div>
  );
}

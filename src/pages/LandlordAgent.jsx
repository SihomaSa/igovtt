import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer } from '../components/Layout';

export default function LandlordAgent() {
  const navigate = useNavigate();
  const [choice, setChoice] = useState('');

  return (
    <div className="app-shell">
      <Topbar />
      <main className="page">
        <div className="radio-page">
          <button
            onClick={() => navigate(-1)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-700)', fontSize: 14, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 4 }}
          >
            ← Back
          </button>

          <h2>Are you filing as a Landlord or Agent?</h2>
          <p className="radio-sub">Select which is applicable</p>

          <div className="radio-group">
            {['Agent', 'Landlord'].map(opt => (
              <label key={opt} className={`radio-option${choice === opt ? ' selected' : ''}`}>
                <input
                  type="radio"
                  name="role"
                  value={opt}
                  checked={choice === opt}
                  onChange={() => setChoice(opt)}
                />
                {opt}
              </label>
            ))}
          </div>

          <button
            className="btn btn-primary"
            disabled={!choice}
            style={{ opacity: choice ? 1 : 0.5 }}
            onClick={() => navigate('/personal-history')}
          >
            Next step
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}

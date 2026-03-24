import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer } from '../components/Layout';

export default function Consent() {
  const navigate = useNavigate();
  const [checked, setChecked] = useState(true);

  return (
    <div className="app-shell">
      <Topbar />
      <main className="page">
        <div className="consent-section">
          <h2>Consent for Seamless Interactions</h2>
          <p className="consent-intro">
            Enhance your interactions across services. Provide your consent to seamlessly share information between government services.
          </p>

          <div className="consent-select-header">
            <span>Select details to import</span>
            <button onClick={() => setChecked(true)}>Select All</button>
          </div>

          <div className="consent-checkbox-group">
            <div className="consent-checkbox">
              <input
                type="checkbox"
                id="personal"
                checked={checked}
                onChange={e => setChecked(e.target.checked)}
              />
              <label htmlFor="personal">Personal Information</label>
            </div>
            <ul className="consent-sub-list">
              <li>Home Address</li>
              <li>Phone Number</li>
              <li>BIR number</li>
              <li>Email Address</li>
              <li>Property information</li>
            </ul>
          </div>

          <div className="helps-box">
            <h4>How it Helps?</h4>
            <p style={{ marginBottom: 8 }}>This consent helps you:</p>
            <ul>
              <li>Streamlined processes and time savings.</li>
              <li>Accurate and up-to-date information.</li>
              <li>Improved user convenience and efficiency.</li>
            </ul>
            <p style={{ marginTop: 12, marginBottom: 8 }}>This consent helps us:</p>
            <ul>
              <li>Verify you as a landlord</li>
              <li>Enable seamless, authorized transactions.</li>
              <li>Enhance your overall experience.</li>
            </ul>
            <p className="helps-note">Your data is protected with top-notch security measures.</p>
            <p style={{ marginTop: 10 }}>
              More information: <span className="privacy-link">the privacy policy</span>
            </p>
          </div>
        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/tasklist')}
        >
          Agree
        </button>
        <button
          className="btn btn-outline"
          style={{ marginTop: 10 }}
          onClick={() => navigate('/tasklist')}
        >
          Continue without
        </button>
      </div>

      <Footer />
    </div>
  );
}

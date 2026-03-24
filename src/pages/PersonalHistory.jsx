import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer, Breadcrumb } from '../components/Layout';

export default function PersonalHistory() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', address: '', phone: '', email: '', idNumber: '' });

  function update(key, val) {
    setForm(prev => ({ ...prev, [key]: val }));
  }

  const allFilled = Object.values(form).every(v => v.trim() !== '');

  return (
    <div className="app-shell">
      <Topbar />
      <Breadcrumb items={[
        { label: (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z"/>
            <polyline points="9 21 9 12 15 12 15 21"/>
          </svg>
        ), onClick: () => navigate('/') },
        { label: 'Rental Surcharge Application', onClick: () => navigate('/tasklist') },
        { label: 'Professional Registration' },
      ]} />

      <main className="page">
        <div className="form-page">
          <h2>Personal History</h2>
          <p className="form-section-title">Your Professional History</p>
          <p className="form-section-sub">Please provide your history details</p>

          <div className="form-group">
            <label className="form-label">Name <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}>e.g. John Deo</span></label>
            <input className="form-input" placeholder="What is your name?" value={form.name} onChange={e => update('name', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Mailing Address</label>
            <input className="form-input" placeholder="Where did you live?" value={form.address} onChange={e => update('address', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Phone number <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}>e.g. 868777890</span></label>
            <input className="form-input" type="tel" placeholder="What is your contact?" value={form.phone} onChange={e => update('phone', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Email address</label>
            <input className="form-input" type="email" placeholder="What is your email address?" value={form.email} onChange={e => update('email', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Identification number</label>
            <input className="form-input" placeholder="What is your form of ID number (DP/PP/ID)" value={form.idNumber} onChange={e => update('idNumber', e.target.value)} />
          </div>

          <button className="add-more-btn">
            <span style={{ fontSize: 18 }}>+</span> Save and Add more
          </button>
        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/property-category')}
          style={{ opacity: allFilled ? 1 : 0.7 }}
        >
          Save
        </button>
        <button
          className="btn btn-outline"
          style={{ marginTop: 10 }}
        >
          Tasks overview
        </button>
      </div>

      <Footer />
    </div>
  );
}

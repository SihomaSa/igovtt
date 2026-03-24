import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer, Breadcrumb } from '../components/Layout';

export default function PropertyCategory() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ use: '', detail: '', location: '', ownerName: '', ownerAddress: '', ownerBir: '' });

  function update(k, v) { setForm(prev => ({ ...prev, [k]: v })); }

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
          <h2>Property Use Category</h2>
          <p className="form-section-title">Question details</p>

          <div className="form-group">
            <label className="form-label">Please state the use of property <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}>Example: Residential, Agricultural, Commercial, Mix</span></label>
            <input className="form-input" value={form.use} onChange={e => update('use', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Please state in more detail <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}>Example: Land Only, Office, Retail, Livestock, Residential/Commercial</span></label>
            <input className="form-input" value={form.detail} onChange={e => update('detail', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Location of Premises <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}>Address of property</span></label>
            <input className="form-input" value={form.location} onChange={e => update('location', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Property owner's name <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}>Example: John Joseph</span></label>
            <input className="form-input" value={form.ownerName} onChange={e => update('ownerName', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Property owner's address <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}>Location of residence</span></label>
            <input className="form-input" value={form.ownerAddress} onChange={e => update('ownerAddress', e.target.value)} />
          </div>

          <div className="form-group">
            <label className="form-label">Property owner's BIR number <span style={{ color: 'var(--gray-400)', fontWeight: 400 }}>12345-09</span></label>
            <input className="form-input" value={form.ownerBir} onChange={e => update('ownerBir', e.target.value)} />
          </div>
        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button className="btn btn-primary" onClick={() => navigate('/upload')}>Save & Continue</button>
        <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => navigate(-1)}>Tasks overview</button>
      </div>

      <Footer />
    </div>
  );
}

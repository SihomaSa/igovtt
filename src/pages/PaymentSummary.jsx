import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer, Breadcrumb } from '../components/Layout';

export default function PaymentSummary() {
  const navigate = useNavigate();
  const [rental, setRental] = useState('');
  const [dateRange, setDateRange] = useState('');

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
        { label: 'RSP', onClick: () => navigate('/service') },
        { label: 'Payment' },
      ]} />

      <main className="page">
        <div style={{ padding: '20px 20px 0' }}>
          <div className="form-group">
            <label className="form-label">Rental received</label>
            <input className="form-input" placeholder="Amount" value={rental} onChange={e => setRental(e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Date range</label>
            <input className="form-input" type="text" placeholder="e.g. Jan 2024 – Dec 2024" value={dateRange} onChange={e => setDateRange(e.target.value)} />
          </div>
        </div>

        <div className="payment-summary-box">
          <h4>Payment</h4>
          <p className="app-ref">Application #987654</p>
          <p style={{ fontSize: 13, color: 'var(--gray-700)' }}>This fee covers calculated surcharge</p>
          <p style={{ fontSize: 13, color: 'var(--gray-700)', marginBottom: 4 }}>Please review the details below:</p>
          <p style={{ fontWeight: 700, fontSize: 13 }}>Fee Amount:</p>

          <div className="fee-table">
            <div className="fee-row">
              <span>Rental Surcharge payment</span>
              <span>$40000 TTD</span>
            </div>
          </div>

          <div className="fee-row total">
            <span>Total</span>
            <span>$40000 TTD</span>
          </div>
        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button className="btn btn-primary" onClick={() => navigate('/card-payment')}>Proceed to Payment</button>
      </div>

      <Footer />
    </div>
  );
}

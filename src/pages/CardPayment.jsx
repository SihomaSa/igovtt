import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer, Breadcrumb } from '../components/Layout';

export default function CardPayment() {
  const navigate = useNavigate();
  const [payMethod, setPayMethod] = useState('credit');
  const [form, setForm] = useState({ name: '', card: '', expiry: '', cvv: '' });
  const [voucher, setVoucher] = useState('');

  function update(k, v) { setForm(prev => ({ ...prev, [k]: v })); }
  function fmt(val) { return val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19); }
  function fmtExp(val) { return val.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2').slice(0, 5); }

  const creditValid = form.name && form.card.replace(/\s/g, '').length === 16 && form.expiry.length === 5 && form.cvv.length >= 3;
  const govpayValid = voucher.trim().length > 0;
  const canProceed = payMethod === 'credit' ? creditValid : govpayValid;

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
        { label: '...' },
        { label: 'Make payment' },
      ]} />

      <main className="page">
        <div className="card-payment-box">

          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Payment</h3>

          {payMethod === 'credit' && (
            <>
              <p style={{ fontSize: 13, color: 'var(--gray-700)', marginBottom: 20 }}>
                Please pay amount suggested.
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <span style={{ fontSize: 14, color: 'var(--gray-700)' }}>Fee Amount:</span>
                <span style={{ fontSize: 22, fontWeight: 800, color: 'var(--gray-900)' }}>$400TT</span>
              </div>
            </>
          )}

          {/* Payment method radios */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
            {[
              { val: 'govpay', label: 'via GovPay' },
              { val: 'credit', label: 'Credit card' },
            ].map(opt => (
              <label key={opt.val} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: 14 }}>
                <input
                  type="radio"
                  name="payMethod"
                  value={opt.val}
                  checked={payMethod === opt.val}
                  onChange={() => setPayMethod(opt.val)}
                  style={{ accentColor: 'var(--red)', width: 18, height: 18 }}
                />
                {opt.label}
              </label>
            ))}
          </div>

          {/* ── GovPay voucher ── */}
          {payMethod === 'govpay' && (
            <>
              <p style={{ fontSize: 13, color: 'var(--gray-700)', marginBottom: 16 }}>
                Please enter voucher code from GovPay.
              </p>
              <div className="form-group">
                <label className="form-label">
                  Voucher code{' '}
                  <span style={{ fontWeight: 400, color: 'var(--gray-500)' }}>(Example: VCH-2024-8593)</span>
                </label>
                <input
                  className="form-input"
                  placeholder=""
                  value={voucher}
                  onChange={e => setVoucher(e.target.value)}
                />
              </div>
            </>
          )}

          {/* ── Credit card fields ── */}
          {payMethod === 'credit' && (
            <>
              <div className="form-group">
                <label className="form-label">Name on Card</label>
                <input className="form-input" placeholder="" value={form.name} onChange={e => update('name', e.target.value)} />
              </div>

              <div className="form-group">
                <label className="form-label">Card Number</label>
                <input
                  className="form-input"
                  placeholder=""
                  value={form.card}
                  onChange={e => update('card', fmt(e.target.value))}
                  maxLength={19}
                  inputMode="numeric"
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Expiry Date</label>
                  <input
                    className="form-input"
                    placeholder="MM/YY"
                    value={form.expiry}
                    onChange={e => update('expiry', fmtExp(e.target.value))}
                    maxLength={5}
                    inputMode="numeric"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    CVV
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
                    </svg>
                  </label>
                  <input
                    className="form-input"
                    placeholder=""
                    type="password"
                    value={form.cvv}
                    onChange={e => update('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
                    maxLength={4}
                    inputMode="numeric"
                  />
                </div>
              </div>
            </>
          )}

        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button
          className="btn btn-primary"
          disabled={!canProceed}
          style={{ opacity: canProceed ? 1 : 0.6 }}
          onClick={() => navigate('/submitted')}
        >
          {payMethod === 'govpay' ? 'Continue' : 'Pay Now'}
        </button>
        <button className="btn btn-outline" style={{ marginTop: 10 }} onClick={() => navigate(-1)}>
          Cancel
        </button>
      </div>

      <Footer />
    </div>
  );
}
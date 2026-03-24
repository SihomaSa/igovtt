import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer, Breadcrumb } from '../components/Layout';

const sections = [
  {
    title: 'Required Documents',
    content: (
      <ul style={{ paddingLeft: 18, lineHeight: 2 }}>
        <li>Title deed/certificate (pdf)</li>
        <li>Utility bill (pdf, jpg)</li>
        <li>Authorization Letter (Agent)</li>
        <li>Property Title</li>
      </ul>
    ),
  },
  {
    title: 'Required fees',
    content: <p>A Rental Surcharge Payment is calculated based on the rental income received. Fees vary by property type and rental value.</p>,
  },
  {
    title: 'Alternative Access and Support',
    content: <p>You can visit any ttconnect Service Centre or call 800-GOVTT for assistance with your application.</p>,
  },
  {
    title: 'Similar Services',
    content: (
      <ul style={{ paddingLeft: 18, lineHeight: 2 }}>
        <li>Property Tax Registration</li>
        <li>Land & Building Tax</li>
        <li>Business Levy</li>
      </ul>
    ),
  },
];

export default function ServiceDetail() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(null);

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
        { label: 'RSP' },
      ]} />

      <main className="page">
        <div className="page-heading">
          <h2>Rental Surcharge Payment<br />(LBS)</h2>
          <p className="sub">TAX that is applied to the income earned from renting residential and commercial properties.</p>
        </div>

        <div className="container">
          <div className="expand-list" style={{ marginTop: 20 }}>
            {sections.map((s, i) => (
              <div key={i} className="expand-item">
                <div
                  className={`expand-header${open === i ? ' open' : ''}`}
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span>{s.title}</span>
                  <span className="chev">›</span>
                </div>
                {open === i && <div className="expand-body">{s.content}</div>}
              </div>
            ))}
          </div>

          <div className="apply-box">
            <h3>Apply Online</h3>
            <button className="btn btn-primary" onClick={() => navigate('/consent')}>Start now</button>
            <button className="btn btn-outline" style={{ marginTop: 10 }}>Continue an existing application</button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

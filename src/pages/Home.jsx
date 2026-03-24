import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer } from '../components/Layout';

const popularServices = [
  "Senior Citizens' Pension",
  'e-Tax Service Access',
  'GATE e-Service ID Registrations',
  'New TTconnect ID applications',
];

const topics = [
  {
    title: "Senior Citizens' Pension",
    desc: "Senior citizens can apply to receive their pensions via Direct Deposit",
  },
  {
    title: 'e-Tax service access',
    desc: 'Clients with a ttconnect ID registered for e-Tax e-service can conduct their e-Tax transactions.',
  },
  {
    title: 'GATE e-Service ID Registrations',
    desc: 'Future leaders can visit ttconnect Service Centres or email to complete their GATE e-Service ID registrations essential support.',
    link: '/service',
  },
  {
    title: 'Rental Surcharge Payment (LBS)',
    desc: 'TAX that is applied to the income earned from renting residential and commercial properties.',
    link: '/service',
  },
];

const announcements = [
  { text: 'Emergency Contact Numbers Updated', isNew: true },
  { text: 'New Tax Filing Deadline:  May 1st', isNew: true },
  { text: 'Online Utility Bill Payments Active', isNew: false },
];

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [showPrev, setShowPrev] = useState(false);

  return (
    <div className="app-shell">
      <Topbar />

      <div className="header-banner">
        <div className="container">
          <h1>Welcome to iGovtt<br />e-Gov Portal</h1>
          <p>Your Gateway to Government Services!</p>
        </div>
      </div>

      <div className="search-wrap">
        <div className="container">
          <form className="search-box" onSubmit={e => e.preventDefault()}>
            <input
              type="text"
              placeholder="Search Services"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <button type="submit">🔍</button>
          </form>
        </div>
      </div>

      <main className="page">
        <div className="container">

          

          {showPrev && (
            <div className="service-links" style={{ marginBottom: 8 }}>
              {['Land Registry System Maintenance – Mar 10', 'BIR Office Closure – Public Holiday'].map((a, i) => (
                <div key={i} className="service-link" style={{ cursor: 'default', color: 'var(--gray-500)', fontWeight: 400 }}>
                  <span>→</span> {a}
                </div>
              ))}
            </div>
          )}

          {/* ── Popular Services ── */}
          <h2 className="section-title">Popular Services</h2>
          <div className="service-links">
            {popularServices.map((s, i) => (
              <button key={i} className="service-link" onClick={() => navigate('/service')}>
                <span>→</span> {s}
              </button>
            ))}
          </div>

          {/* ── Topics ── */}
          <h2 className="section-title">Topics</h2>
          <div className="topic-cards">
            {topics.map((t, i) => (
              <button key={i} className="topic-card" onClick={() => navigate(t.link || '/service')}>
                <div>
                  <h4>{t.title}</h4>
                  <p>{t.desc}</p>
                </div>
                <span className="chev">›</span>
              </button>
            ))}
          </div>
          {/* ── Announcements ── */}
          <h2 className="section-title">Announcements</h2>
          <div className="service-links" style={{ marginBottom: 8 }}>
            {announcements.map((a, i) => (
              <div key={i} className="service-link" style={{ cursor: 'default', justifyContent: 'space-between' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: 'var(--gray-900)' }}>→</span>
                  <span style={{ color: 'var(--gray-900)', fontWeight: 500 }}>{a.text}</span>
                </span>
                {a.isNew && (
                  <span style={{
                    fontSize: 10, fontWeight: 700, background: 'var(--red)',
                    color: 'white', borderRadius: 20, padding: '2px 8px',
                    flexShrink: 0, marginLeft: 8
                  }}>NEW</span>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() => setShowPrev(!showPrev)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: 13, fontWeight: 600, color: 'var(--red)',
              padding: '4px 0', marginBottom: 8,
              display: 'flex', alignItems: 'center', gap: 4
            }}
          >
            Previous announcement {showPrev ? '▲' : '▼'}
          </button>
        </div>
      </main>

      <Footer />
    </div>
  );
}
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer, Breadcrumb } from '../components/Layout';

function Badge({ status }) {
  const map = {
    'NOT STARTED': 'badge-not-started',
    'CANNOT START YET': 'badge-cannot',
    'DONE': 'badge-done',
  };
  return (
    <span className={`badge ${map[status] || 'badge-not-started'}`}>
      <span className="badge-dot" />
      {status}
    </span>
  );
}

const tasks = [
  { name: 'BIR NUMBER', status: 'NOT STARTED', desc: 'Provide your BIR number', route: '/bir' },
  { name: 'Identification', status: 'NOT STARTED', desc: 'Provide one form of Identification (ID, drivers permit, passport) -pdf, jpg', route: '/landlord' },
  {
    name: 'Title document & Utility bill',
    status: 'NOT STARTED',
    desc: null,
    list: ['Title deed/ certificate (pdf)', 'Utility bill (pdf,jpg)', 'Authorization Letter (Agent)', 'Property Title'],
    route: '/upload',
  },
];

export default function TaskList() {
  const navigate = useNavigate();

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
        { label: 'Applications' },
      ]} />

      <main className="page">
        <div className="tasklist">
          <h2>Rental Surcharge Payment Application task list</h2>
          <p className="tasklist-intro">
            For a successful application, please ensure all required documents and information are provided accurately for the registration form
          </p>

          <div className="tasklist-section">
            <div className="tasklist-section-title">1. Make application</div>
            {tasks.map((t, i) => (
              <div key={i} className="task-item" onClick={() => navigate(t.route)}>
                <div className="task-header">
                  <span className="task-name">{t.name}</span>
                  <Badge status={t.status} />
                </div>
                {t.desc && <p className="task-desc">{t.desc}</p>}
                {t.list && (
                  <div className="task-desc">
                    <ul>{t.list.map((li, j) => <li key={j}>{li}</li>)}</ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="tasklist-section">
            <div className="tasklist-section-title">2. Application review</div>
            <div className="task-item">
              <div className="task-header">
                <span className="task-name" style={{ color: 'var(--gray-500)' }}>Receive outcome</span>
                <Badge status="CANNOT START YET" />
              </div>
              <p className="task-desc">You'll be notified about the outcome by email.</p>
            </div>
          </div>
        </div>
      </main>
      <div style={{ padding: '0 20px 32px' }}>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/bir')}
        >
          Start now
        </button>
        <button
          className="btn btn-outline"
          style={{ marginTop: 10 }}
        >
          Continue an existing application
        </button>
      </div>
      <Footer />
    </div>
  );
}

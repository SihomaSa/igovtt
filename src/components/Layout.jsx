import React from 'react';
import { useNavigate } from 'react-router-dom';

export function Topbar({ showLogin = true }) {
  const navigate = useNavigate();
  return (
    <header className="topbar">
      <button className="topbar-logo" onClick={() => navigate('/')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
        
        <div className="logo-icon">
          <img 
            src="/images/LogoGov.png" 
            alt="iG Logo" 
            style={{ 
              width: '40px', 
              height: '40px',
              objectFit: 'contain'
            }} 
          />
        </div>
        <div className="logo-text">
          <strong>iGovTT</strong>
          <span>E-GOV PORTAL</span>
        </div>
      </button>
      <div className="topbar-right">
        {showLogin && (
          <button className="topbar-login" onClick={() => navigate('/login')}>Log In</button>
        )}
        <button className="hamburger" aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a href="#!">Contact Us</a>
        <span className="footer-sep">|</span>
        <a href="#!">Give Feedback</a>
        <span className="footer-sep">|</span>
        <a href="#!">Data Protection</a>
      </div>

      <div className="footer-bottom">
        <div className="footer-brand">
          <div className="logo-icon" style={{ width: 28, height: 28, fontSize: 11 }}>
            <img 
            src="/images/LogoGov.png" 
            alt="iG Logo" 
            style={{ 
              width: '40px', 
              height: '40px',
              objectFit: 'contain'
            }} 
          />
          </div>
          <span className="footer-copy">© iGovTT 2026</span>
        </div>

        <div className="footer-social">
          <a href="#!" aria-label="Phone">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.61 19a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 3.09 4.18 2 2 0 0 1 5.08 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L9.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
          </a>
          <a href="#!" aria-label="X / Twitter">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="#!" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="#!" aria-label="YouTube">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7s-.3-1.9-1.1-2.7c-1.1-1.1-2.3-1.1-2.8-1.2C16.2 3 12 3 12 3s-4.2 0-7.1.1c-.6.1-1.8.1-2.8 1.2C1.3 5.1 1 7 1 7S.7 9.1.7 11.2v1.9C.7 15.2 1 17.3 1 17.3s.3 1.9 1.1 2.7c1.1 1.1 2.5 1.1 3.1 1.2C7.2 21.3 12 21.3 12 21.3s4.2 0 7.1-.2c.6-.1 1.8-.1 2.8-1.2.8-.8 1.1-2.7 1.1-2.7s.3-2.1.3-4.2v-1.9C23.3 9.1 23 7 23 7zm-13.4 8.5V8.6l6.8 3.5-6.8 3.4z"/></svg>
          </a>
          <a href="#!" aria-label="Chat">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb">
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="sep">›</span>}
          {item.onClick
            ? <button onClick={item.onClick}>{item.label}</button>
            : <span>{item.label}</span>}
        </React.Fragment>
      ))}
    </nav>
  );
}

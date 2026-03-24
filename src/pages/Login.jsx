import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar } from '../components/Layout';

export default function Login() {
  const navigate = useNavigate();
  const [bir, setBir] = useState('');
  const [pass, setPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  function handleLogin(e) {
    e.preventDefault();
    if (!bir || !pass) {
      setError('Please enter your BIR number and password.');
      return;
    }
    setError('');
    navigate('/service');
  }

  return (
    <div className="login-page">
      <Topbar showLogin={false} />
      <div className="login-body">
        <div className="login-card">
          <h2>Log In to e-Gov Portal</h2>
          <p className="sub">Please choose a method</p>

          <div className="form-group">
            <select className="form-input form-select" defaultValue="egov">
              <option value="egov">e-Gov Password</option>
              <option value="ttconnect">TTconnect ID</option>
            </select>
            <p style={{ fontSize: 11, color: 'var(--gray-500)', marginTop: 6 }}>Secure authentication for e-gov services</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">ttConnect ID</label>
              <div className="input-icon-wrap">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                </svg>
                <input
                  type="text"
                  className="form-input"
                  placeholder=""
                  value={bir}
                  onChange={e => setBir(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">e-Gov Password</label>
              <div className="input-icon-wrap">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                  <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
                <input
                  type={showPass ? 'text' : 'password'}
                  className="form-input"
                  placeholder=""
                  value={pass}
                  onChange={e => setPass(e.target.value)}
                />
                <button
                  type="button"
                  className="icon-right"
                  onClick={() => setShowPass(!showPass)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                  {showPass ? (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19C7 19 2.73 15.11 1 12c.74-1.49 1.8-2.83 3.06-3.94M9.9 4.24A9.12 9.12 0 0 1 12 4c5 0 9.27 3.89 11 7-.57 1.15-1.3 2.21-2.18 3.13M1 1l22 22"/>
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="18" height="18">
                      <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>
                    </svg>
                  )}
                </button>
              </div>
              <div className="forgot">Forget password?</div>
            </div>

            {error && (
              <p style={{ color: 'var(--red)', fontSize: 13, marginBottom: 12 }}>{error}</p>
            )}

            <button type="submit" className="btn btn-primary">Enter</button>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/')}>Cancel</button>
          </form>
        </div>
      </div> 
    </div>
  );
}

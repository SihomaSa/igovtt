import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar } from '../components/Layout';

export default function Processing() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/payment-summary'), 3500);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="app-shell">
      <Topbar />
      <main className="processing-page">
        <div className="spinner" />
        <h3>Application documents are being checked.</h3>
        <p>Please wait! This process might take some time.<br />Don't close off screen.</p>
      </main>
    </div>
  );
}

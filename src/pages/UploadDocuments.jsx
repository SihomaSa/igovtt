import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Topbar, Footer } from '../components/Layout';

const initial = [
  { name: 'Deed' },
  { name: 'WASA BILL' },
  { name: 'ID CARD' },
  { name: 'authorization letter' },
];

const IconUpload = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="17 8 12 3 7 8"/>
    <line x1="12" y1="3" x2="12" y2="15"/>
  </svg>
);

const IconDownload = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
    <polyline points="7 10 12 15 17 10"/>
    <line x1="12" y1="15" x2="12" y2="3"/>
  </svg>
);

const IconTrash = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
);

export default function UploadDocuments() {
  const navigate = useNavigate();
  const [docs, setDocs] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const [justAdded, setJustAdded] = useState(null);

  function addFiles(files) {
    const newDocs = files.map(f => ({ name: f.name, isNew: true }));
    setDocs(prev => [...prev, ...newDocs]);
    setJustAdded(newDocs.map(f => f.name));
    setTimeout(() => setJustAdded(null), 3000);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer?.files || e.target.files || []);
    if (files.length) addFiles(files);
  }

  function removeDoc(i) {
    setDocs(prev => prev.filter((_, j) => j !== i));
  }

  return (
    <div className="app-shell">
      <Topbar />
      <main className="page">
        <div className="form-page">
          <h2>Upload Documents</h2>
          <p style={{ fontSize: 13, color: 'var(--gray-700)', margin: '8px 0 14px' }}>
            Please upload following documents (Max: 400 mb)
          </p>

          <ul style={{ paddingLeft: 20, fontSize: 13, lineHeight: 2.2, color: 'var(--gray-900)', marginBottom: 20 }}>
            <li>Title deed/certificate (jpg,pdf)</li>
            <li>Utility bill (jpg,pdf)</li>
            <li>Form of ID (pdf,jpg)</li>
            <li>Authorization letter</li>
          </ul>

          {/* Upload zone */}
          <label
            className="upload-zone"
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            style={{
              borderColor: dragging ? 'var(--red)' : 'var(--gray-300)',
              background: dragging ? 'var(--red-light)' : 'var(--white)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              padding: '24px 20px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
          >
            <span style={{ color: dragging ? 'var(--red)' : 'var(--gray-400)' }}>
              <IconUpload />
            </span>
            <span style={{ fontSize: 13, color: 'var(--gray-600)', fontWeight: 500 }}>
              Select a file to upload
            </span>
            <input type="file" multiple style={{ display: 'none' }} onChange={handleDrop} />
          </label>

          {/* Uploaded list */}
          {docs.length > 0 && (
            <div className="uploaded-list" style={{ marginTop: 20 }}>
              <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>Uploaded Documents</p>

              {docs.map((d, i) => {
                const isNew = justAdded && justAdded.includes(d.name);
                return (
                  <div
                    key={i}
                    className="uploaded-item"
                    style={{
                      background: isNew ? '#f0fff4' : 'transparent',
                      borderRadius: isNew ? 6 : 0,
                      padding: '10px 4px',
                      borderBottom: '1px solid var(--gray-200)',
                      transition: 'background 0.5s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
                      {isNew && (
                        <span style={{ color: '#28a745', fontSize: 12, fontWeight: 700 }}>✓</span>
                      )}
                      {d.name}
                    </span>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                      <button
                        title="Download"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-500)', display: 'flex' }}
                      >
                        <IconDownload />
                      </button>
                      <button
                        title="Delete"
                        onClick={() => removeDoc(i)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-500)', display: 'flex' }}
                      >
                        <IconTrash />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <div style={{ padding: '0 20px 32px' }}>
        <button className="btn btn-primary" onClick={() => navigate('/processing')}>
          Save &amp; Continue
        </button>
        <button
          className="btn btn-outline"
          style={{ marginTop: 10 }}
          onClick={() => navigate('/tasklist')}
        >
          Tasks Overview
        </button>
      </div>

      <Footer />
    </div>
  );
}
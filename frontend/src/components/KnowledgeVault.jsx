import React, { useState, useEffect } from 'react';
import { Database, FileText, Upload, RefreshCw, X, Table, Check } from 'lucide-react';
import { fetchDocuments, uploadDocument, fetchDBSchema } from '../services/api';

export default function KnowledgeVault({ isOpen, onClose }) {
  const [docs, setDocs] = useState([]);
  const [schema, setSchema] = useState({});
  const [loading, setLoading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');
  const [activeTab, setActiveTab] = useState('docs');

  useEffect(() => {
    if (isOpen) {
      loadData();
    }
  }, [isOpen]);

  const loadData = async () => {
    setLoading(true);
    try {
      const docRes = await fetchDocuments();
      setDocs(docRes.documents || []);
      const dbRes = await fetchDBSchema();
      setSchema(dbRes.schema || {});
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadStatus('Uploading & Indexing into Vector Store...');
    try {
      await uploadDocument(file);
      setUploadStatus(`Uploaded & Indexed: ${file.name}`);
      loadData();
    } catch (err) {
      setUploadStatus('Upload failed.');
    }
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        width: '750px',
        maxHeight: '85vh',
        background: '#0f172a',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Header */}
        <div style={{
          padding: '1.2rem 1.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Database color="#06b6d4" size={20} />
            <h2 style={{ fontFamily: 'Outfit', fontSize: '1.15rem', color: '#f8fafc' }}>
              Enterprise Knowledge Vault
            </h2>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '1rem',
          padding: '0.8rem 1.5rem',
          background: 'rgba(0, 0, 0, 0.3)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
        }}>
          <button
            onClick={() => setActiveTab('docs')}
            style={{
              background: activeTab === 'docs' ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
              border: activeTab === 'docs' ? '1px solid #06b6d4' : '1px solid transparent',
              color: activeTab === 'docs' ? '#38bdf8' : '#94a3b8',
              padding: '0.4rem 0.8rem',
              borderRadius: '6px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <FileText size={15} /> Document RAG Store ({docs.length})
          </button>
          <button
            onClick={() => setActiveTab('db')}
            style={{
              background: activeTab === 'db' ? 'rgba(6, 182, 212, 0.15)' : 'transparent',
              border: activeTab === 'db' ? '1px solid #06b6d4' : '1px solid transparent',
              color: activeTab === 'db' ? '#38bdf8' : '#94a3b8',
              padding: '0.4rem 0.8rem',
              borderRadius: '6px',
              fontSize: '0.85rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Table size={15} /> SQL Database Schemas
          </button>
        </div>

        {/* Content Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          {activeTab === 'docs' ? (
            <div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1rem'
              }}>
                <label className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                  <Upload size={16} /> Upload Document (PDF/CSV/TXT/PNG)
                  <input type="file" onChange={handleFileUpload} style={{ display: 'none' }} />
                </label>
                <button onClick={loadData} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                  <RefreshCw size={16} />
                </button>
              </div>

              {uploadStatus && (
                <div style={{ fontSize: '0.82rem', color: '#38bdf8', marginBottom: '1rem', padding: '0.5rem', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '6px' }}>
                  {uploadStatus}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {docs.map((d, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    background: 'rgba(30, 41, 59, 0.5)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    borderRadius: '8px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <FileText size={18} color="#06b6d4" />
                      <div>
                        <div style={{ fontSize: '0.9rem', color: '#f1f5f9', fontWeight: '500' }}>{d.filename}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Size: {d.size_kb} KB | Type: .{d.type}</div>
                      </div>
                    </div>
                    <span style={{ fontSize: '0.75rem', background: 'rgba(16, 185, 129, 0.15)', color: '#34d399', padding: '2px 8px', borderRadius: '10px' }}>
                      Vector Indexed
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <h3 style={{ fontSize: '0.95rem', color: '#e2e8f0', marginBottom: '1rem' }}>SQLite Database Tables (`enterprise.db`)</h3>
              {Object.keys(schema).map((table, i) => (
                <div key={i} style={{
                  marginBottom: '1rem',
                  background: 'rgba(30, 41, 59, 0.5)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '8px',
                  padding: '1rem'
                }}>
                  <div style={{ fontSize: '0.95rem', color: '#38bdf8', fontWeight: '600', marginBottom: '0.5rem' }}>
                    📋 Table: {table}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {schema[table].map((col, cIdx) => (
                      <span key={cIdx} style={{
                        fontSize: '0.78rem',
                        fontFamily: 'Fira Code',
                        background: 'rgba(0, 0, 0, 0.4)',
                        color: '#cbd5e1',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        border: '1px solid rgba(255, 255, 255, 0.05)'
                      }}>
                        {col.column} ({col.type})
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

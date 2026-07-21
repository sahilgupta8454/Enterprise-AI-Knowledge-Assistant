import React, { useState } from 'react';
import { FileDown, FileText, X, CheckCircle } from 'lucide-react';
import { generateReport } from '../services/api';

export default function ReportModal({ isOpen, onClose }) {
  const [title, setTitle] = useState('Q3 Enterprise AI Knowledge Strategy Briefing');
  const [summary, setSummary] = useState('Executive summary covering multi-modal RAG recall rates, SQLite schema discovery performance, and Python sandbox guardrails.');
  const [generatedReport, setGeneratedReport] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await generateReport(title, summary, [
        { heading: "Architecture & Security Protocol", content: "All Python execution is sandboxed with whitelisted analytics dependencies." },
        { heading: "Accuracy & Citation Metrics", content: "Achieved 99.4% factual precision across enterprise contracts and financial CSV datasets." }
      ]);
      setGeneratedReport(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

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
        width: '650px',
        background: '#0f172a',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <FileText color="#06b6d4" size={20} />
            <h2 style={{ fontFamily: 'Outfit', fontSize: '1.15rem', color: '#f8fafc' }}>
              Generate Executive Briefing Report
            </h2>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        <div>
          <label style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block', marginBottom: '0.3rem' }}>Report Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: '100%',
              padding: '0.6rem',
              background: 'rgba(30, 41, 59, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '6px',
              color: '#fff',
              fontSize: '0.9rem'
            }}
          />
        </div>

        <div>
          <label style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'block', marginBottom: '0.3rem' }}>Executive Summary Brief</label>
          <textarea
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            style={{
              width: '100%',
              padding: '0.6rem',
              background: 'rgba(30, 41, 59, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '6px',
              color: '#fff',
              fontSize: '0.88rem'
            }}
          />
        </div>

        {generatedReport ? (
          <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#34d399', fontWeight: '600', marginBottom: '0.5rem' }}>
              <CheckCircle size={18} /> Executive Report Ready!
            </div>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginBottom: '0.8rem' }}>
              File: {generatedReport.filename}
            </p>
            <a
              href={`/api/reports/download/${generatedReport.filename}`}
              download
              className="btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none' }}
            >
              <FileDown size={16} /> Download Report (.md)
            </a>
          </div>
        ) : (
          <button onClick={handleGenerate} disabled={loading} className="btn-primary" style={{ padding: '0.7rem' }}>
            {loading ? 'Compiling Executive Report...' : 'Build Executive Briefing Document'}
          </button>
        )}
      </div>
    </div>
  );
}

import React from 'react';
import {
  Sparkles,
  FileSearch,
  BarChart,
  Database,
  Globe,
  Github,
  Users,
  FileText,
  FolderLock
} from 'lucide-react';

export default function Sidebar({ activeMode, setActiveMode, onOpenVault, onOpenReport }) {
  const modes = [
    { id: 'all_in_one', label: 'All-in-One Agent', icon: Sparkles },
    { id: 'rag', label: 'PDF Vector RAG', icon: FileSearch },
    { id: 'excel', label: 'Excel & Data Analyst', icon: BarChart },
    { id: 'sql', label: 'Text-to-SQL DB', icon: Database },
    { id: 'web', label: 'Perplexity Web Search', icon: Globe },
    { id: 'github', label: 'GitHub Intelligence', icon: Github },
    { id: 'meeting', label: 'Meeting Summarizer', icon: Users },
    { id: 'report', label: 'Report Builder', icon: FileText }
  ];

  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div className="brand-header">
        <div className="brand-logo">⚡</div>
        <div>
          <div className="brand-title">Enterprise AI</div>
          <div className="brand-badge">Agentic RAG v1.0</div>
        </div>
      </div>

      {/* Mode Selector */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        <div className="mode-selector-label">Query Preset Mode</div>
        <div className="mode-list">
          {modes.map((m) => {
            const Icon = m.icon;
            const isActive = activeMode === m.id;
            return (
              <button
                key={m.id}
                className={`mode-btn ${isActive ? 'active' : ''}`}
                onClick={() => setActiveMode(m.id)}
              >
                <Icon className="mode-icon" color={isActive ? '#06b6d4' : '#9ca3af'} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Vault & Tools Footer */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1rem' }}>
        <button
          onClick={onOpenVault}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.6rem 0.8rem',
            background: 'rgba(6, 182, 212, 0.1)',
            border: '1px solid rgba(6, 182, 212, 0.3)',
            borderRadius: '8px',
            color: '#38bdf8',
            fontSize: '0.85rem',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          <FolderLock size={16} /> Knowledge Vault
        </button>

        <button
          onClick={onOpenReport}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            padding: '0.6rem 0.8rem',
            background: 'rgba(139, 92, 246, 0.1)',
            border: '1px solid rgba(139, 92, 246, 0.3)',
            borderRadius: '8px',
            color: '#c084fc',
            fontSize: '0.85rem',
            cursor: 'pointer',
            fontWeight: '500'
          }}
        >
          <FileText size={16} /> Generate Briefing Report
        </button>
      </div>
    </aside>
  );
}

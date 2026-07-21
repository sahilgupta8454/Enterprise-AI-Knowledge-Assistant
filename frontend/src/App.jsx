import React, { useEffect, useState } from 'react';
import { Send, Sparkles, Terminal, FileText, ExternalLink, Bot, User } from 'lucide-react';
import Sidebar from './components/Sidebar';
import AgentThoughtVisualizer from './components/AgentThoughtVisualizer';
import ChartRenderer from './components/ChartRenderer';
import KnowledgeVault from './components/KnowledgeVault';
import ReportModal from './components/ReportModal';
import { sendChatMessage } from './services/api';

const STORAGE_KEY = 'enterprise-ai-chat-history';

const getInitialMessages = () => {
  if (typeof window === 'undefined') return [];

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    const parsed = JSON.parse(saved);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
  } catch (error) {
    console.warn('Failed to load saved chat history:', error);
  }

  return [];
};

export default function App() {
  const [activeMode, setActiveMode] = useState('all_in_one');
  const [messages, setMessages] = useState(() => {
    const initialMessages = getInitialMessages();
    if (initialMessages.length > 0) {
      return initialMessages;
    }

    return [
      {
        role: 'assistant',
        content: 'Hello! I am your **Enterprise AI Knowledge Assistant**. Ask me anything across your PDFs, Excel files, Databases, Web search, GitHub, and Meeting transcripts!',
        tool_steps: []
      }
    ];
  });
  const [inputQuery, setInputQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVaultOpen, setIsVaultOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
  }, [messages]);

  const handleSend = async (queryText = null) => {
    const text = queryText || inputQuery;
    if (!text.trim() || loading) return;

    const userMsg = { role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setLoading(true);

    try {
      const res = await sendChatMessage(text, activeMode);
      const aiMsg = {
        role: 'assistant',
        content: res.answer,
        tool_steps: res.tool_steps || [],
        chart_data: res.chart_data,
        citations: res.citations || [],
        sql_info: res.sql_info
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (e) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: '⚠️ API Connection Error. Please ensure backend server (`python backend/main.py`) is running.',
          tool_steps: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    "Summarize the SLA uptime and contract penalties in sample_contract.txt",
    "Show sales breakdown by region as a bar chart from sample_sales.csv",
    "Find top 5 highest paid employees in Engineering from SQLite database",
    "Summarize key decisions and action items from Q3 product meeting transcript"
  ];

  const startNewChat = () => {
    setMessages([
      {
        role: 'assistant',
        content: 'Hello! I am your **Enterprise AI Knowledge Assistant**. Ask me anything across your PDFs, Excel files, Databases, Web search, GitHub, and Meeting transcripts!',
        tool_steps: []
      }
    ]);
    setInputQuery('');
  };

  return (
    <div className="app-container">
      <Sidebar
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        onOpenVault={() => setIsVaultOpen(true)}
        onOpenReport={() => setIsReportOpen(true)}
      />

      <main className="main-content">
        {/* Top Navbar */}
        <header className="top-navbar">
          <div className="active-mode-title">
            <Sparkles size={18} color="#06b6d4" />
            <span>Mode: {activeMode.toUpperCase().replace(/_/g, ' ')}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={startNewChat}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.5rem 0.8rem',
                borderRadius: '999px',
                border: '1px solid rgba(255,255,255,0.12)',
                background: 'rgba(15, 23, 42, 0.65)',
                color: '#e2e8f0',
                cursor: 'pointer'
              }}
            >
              <Terminal size={16} />
              <span>New Chat</span>
            </button>
            <div className="status-pill">
              <span className="status-dot"></span>
              <span>FastAPI Backend Active</span>
            </div>
          </div>
        </header>

        {/* Chat Stream Window */}
        <div className="chat-window">
          {messages.map((msg, idx) => (
            <div key={idx} className="message-card">
              <div className={`avatar ${msg.role === 'user' ? 'avatar-user' : 'avatar-ai'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>

              <div className="message-body">
                {/* Agent Thinking Stream */}
                {msg.tool_steps && msg.tool_steps.length > 0 && (
                  <AgentThoughtVisualizer steps={msg.tool_steps} />
                )}

                {/* Response Content */}
                <div className="message-text">
                  <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                </div>

                {/* SQL Result Table */}
                {msg.sql_info && msg.sql_info.data && (
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '0.8rem', borderRadius: '8px', overflowX: 'auto' }}>
                    <div style={{ fontSize: '0.78rem', color: '#06b6d4', fontFamily: 'Fira Code', marginBottom: '0.4rem' }}>
                      Executed: {msg.sql_info.sql}
                    </div>
                    <table style={{ width: '100%', fontSize: '0.82rem', borderCollapse: 'collapse' }}>
                      <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                          {msg.sql_info.columns.map((col, cIdx) => (
                            <th key={cIdx} style={{ padding: '4px 8px', textAlign: 'left', color: '#94a3b8' }}>{col}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {msg.sql_info.data.map((row, rIdx) => (
                          <tr key={rIdx} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                            {msg.sql_info.columns.map((col, cIdx) => (
                              <td key={cIdx} style={{ padding: '4px 8px', color: '#e2e8f0' }}>{row[col]}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {/* Plotly/Chart Render */}
                {msg.chart_data && <ChartRenderer chartData={msg.chart_data} />}

                {/* Web & Doc Citations */}
                {msg.citations && msg.citations.length > 0 && (
                  <div style={{ marginTop: '0.5rem' }}>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontWeight: '600' }}>Citations & Sources:</div>
                    {msg.citations.map((c, cIdx) => (
                      <span key={cIdx} className="citation-chip">
                        <ExternalLink size={11} /> {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Quick Prompts Bar if chat is short */}
          {messages.length <= 2 && (
            <div style={{ maxWidth: '850px', margin: '1rem auto 0 auto', width: '100%' }}>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '0.6rem', fontWeight: '600' }}>
                💡 Sample Enterprise Demo Queries:
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem' }}>
                {samplePrompts.map((p, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => handleSend(p)}
                    style={{
                      padding: '0.7rem 0.9rem',
                      background: 'rgba(30, 41, 59, 0.4)',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '8px',
                      color: '#cbd5e1',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    "{p}"
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="input-area">
          <div className="input-wrapper">
            <input
              type="text"
              className="query-input"
              placeholder={`Ask anything in ${activeMode.replace(/_/g, ' ')} mode...`}
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button className="send-btn" onClick={() => handleSend()} disabled={loading}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </main>

      {/* Modals */}
      <KnowledgeVault isOpen={isVaultOpen} onClose={() => setIsVaultOpen(false)} />
      <ReportModal isOpen={isReportOpen} onClose={() => setIsReportOpen(false)} />
    </div>
  );
}

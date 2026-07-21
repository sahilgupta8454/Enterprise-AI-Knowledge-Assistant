import React, { useState } from 'react';
import { Brain, ChevronDown, ChevronRight, Wrench, BarChart2, CheckCircle } from 'lucide-react';

export default function AgentThoughtVisualizer({ steps }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!steps || steps.length === 0) return null;

  return (
    <div className="thought-box">
      <div className="thought-header" onClick={() => setIsOpen(!isOpen)}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Brain size={16} color="#06b6d4" />
          <span>Agent Reasoning Stream ({steps.length} steps executed)</span>
        </div>
        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </div>

      {isOpen && (
        <div className="thought-content">
          {steps.map((step, idx) => (
            <div key={idx} className="step-item">
              <div className="step-title">{step.title}</div>
              <div className="step-detail">{step.detail}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

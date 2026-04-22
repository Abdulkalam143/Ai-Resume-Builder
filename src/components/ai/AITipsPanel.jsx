import React from 'react';
import { Sparkles } from 'lucide-react';
import { getResumeTips, calculateCompletion } from '../../utils/aiEngine';

export function AITipsPanel({ data }) {
  const pct = calculateCompletion(data);
  const tips = getResumeTips(pct);

  return (
    <div className="ai-tip-card">
      <div className="ai-tip-header">
        <Sparkles size={14} />
        AI Resume Coach · {pct}% Complete
      </div>
      <div className="ai-tip-list">
        {tips.map((tip, i) => (
          <div key={i} className="ai-tip-item">{tip}</div>
        ))}
      </div>
    </div>
  );
}

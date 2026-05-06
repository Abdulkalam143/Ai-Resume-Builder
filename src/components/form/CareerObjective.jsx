import React from 'react';
import { Target, Sparkles, RefreshCw } from 'lucide-react';

export function CareerObjective({ data, personalData, skills, onUpdate, onAIGenerate, isLoading }) {
  const charCount = data.text?.length || 0;

  return (
    <div className="form-card">
      <div className="form-card-header">
        <div className="form-card-icon"><Target size={20} /></div>
        <div>
          <div className="form-card-title">Career Objective</div>
          <div className="form-card-subtitle">A powerful summary of your professional goals</div>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">
          Objective Statement<span className="required">*</span>
        </label>
        <textarea
          className="field-textarea"
          style={{ minHeight: 140 }}
          value={data.text || ''}
          onChange={e => onUpdate(e.target.value)}
          placeholder="Write a compelling career objective, or use AI to generate one based on your profile…"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
          <span className="field-hint">
            {charCount < 100 ? '⚠️ Too short — aim for 100–300 characters' :
             charCount > 400 ? '⚠️ A bit long — consider trimming' :
             '✅ Great length'}
          </span>
          <span className="field-hint">{charCount} chars</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button
          className="btn btn-ai"
          onClick={() => onAIGenerate(personalData.jobTitle, skills, personalData.name)}
          disabled={isLoading || !personalData.jobTitle}
          title={!personalData.jobTitle ? 'Select a Job Title in Personal Info first' : ''}
        >
          {isLoading ? (
            <><span className="spinner" />Generating…</>
          ) : (
            <><Sparkles size={15} />AI Generate Objective</>
          )}
        </button>

        {data.text && (
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => onUpdate('')}
          >
            <RefreshCw size={13} /> Clear
          </button>
        )}
      </div>

      {!personalData.jobTitle && (
        <p style={{ fontSize: 12, color: 'var(--warning)', marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
          ⚠️ Select a Job Title in Personal Info to enable AI generation.
        </p>
      )}

      <div className="ai-tip-card" style={{ marginTop: 20 }}>
        <div className="ai-tip-header">
          <Sparkles size={14} /> AI Tips for Career Objectives
        </div>
        <div className="ai-tip-list">
          <div className="ai-tip-item">🎯 Keep it focused on your target role and value you bring.</div>
          <div className="ai-tip-item">📊 Mention 2–3 key skills relevant to the job.</div>
          <div className="ai-tip-item">🚀 End with what you hope to achieve in the role.</div>
        </div>
      </div>
    </div>
  );
}

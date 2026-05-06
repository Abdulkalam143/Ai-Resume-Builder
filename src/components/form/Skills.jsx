import React from 'react';
import { Zap, Sparkles, Trash2 } from 'lucide-react';
import { TagInput } from '../ui/TagInput';

export function Skills({ skills, jobTitle, onSkillsChange, onAISuggest, isLoading }) {
  const popularSkills = ['JavaScript', 'Python', 'React', 'Node.js', 'SQL', 'Git', 'Docker', 'AWS', 'TypeScript', 'CSS', 'HTML', 'Java', 'C++', 'Figma', 'MongoDB'];

  return (
    <div className="form-card">
      <div className="form-card-header">
        <div className="form-card-icon"><Zap size={20} /></div>
        <div>
          <div className="form-card-title">Skills</div>
          <div className="form-card-subtitle">Technical and soft skills relevant to your target role</div>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">
          Your Skills<span className="required">*</span>
          <span style={{ marginLeft: 8, fontWeight: 400, color: 'var(--text-muted)' }}>
            ({skills.length} added — aim for 8–12)
          </span>
        </label>
        <TagInput
          tags={skills}
          onChange={onSkillsChange}
          placeholder="Type a skill and press Enter…"
          suggestions={popularSkills}
        />
        <div className="field-hint">Press Enter or comma to add · Click × to remove</div>
      </div>

      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
        <button
          className="btn btn-ai"
          onClick={() => onAISuggest(jobTitle)}
          disabled={isLoading || !jobTitle}
          title={!jobTitle ? 'Select a Job Title in Personal Info first' : ''}
        >
          {isLoading ? <><span className="spinner" />Suggesting…</> : <><Sparkles size={15} />AI Suggest Skills</>}
        </button>
        {skills.length > 0 && (
          <button className="btn btn-danger btn-sm" onClick={() => onSkillsChange([])}>
            <Trash2 size={13} /> Clear All
          </button>
        )}
      </div>

      {skills.length > 0 && (
        <div>
          <div className="field-label" style={{ marginBottom: 10 }}>Skill Preview</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {skills.map(skill => (
              <span
                key={skill}
                style={{
                  padding: '5px 12px',
                  background: 'var(--accent-light)',
                  color: 'var(--accent)',
                  borderRadius: 'var(--radius-full)',
                  fontSize: 13,
                  fontWeight: 500,
                  border: '1px solid var(--accent)',
                  opacity: 0.9,
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {!jobTitle && (
        <p style={{ fontSize: 12, color: 'var(--warning)', marginTop: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
          ⚠️ Select a Job Title in Personal Info to enable AI skill suggestions.
        </p>
      )}
    </div>
  );
}

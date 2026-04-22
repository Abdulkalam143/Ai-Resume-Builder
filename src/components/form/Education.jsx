import React from 'react';
import { GraduationCap, Plus, Trash2, GripVertical } from 'lucide-react';
import { emptyEducation } from '../../data/resumeSchema';

function EduItem({ item, onUpdate, onRemove }) {
  const years = [];
  const curYear = new Date().getFullYear();
  for (let y = curYear + 4; y >= 1990; y--) years.push(y);

  return (
    <div className="list-card">
      <div className="list-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="drag-handle"><GripVertical size={16} /></span>
          <span className="list-card-title">{item.degree || 'New Education'}</span>
        </div>
        <button className="btn btn-danger btn-sm btn-icon" onClick={onRemove} title="Remove">
          <Trash2 size={14} />
        </button>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Degree / Qualification<span className="required">*</span></label>
          <input className="field-input" value={item.degree} onChange={e => onUpdate('degree', e.target.value)} placeholder="e.g. B.Tech Computer Science" />
        </div>
        <div className="field-group">
          <label className="field-label">School / University<span className="required">*</span></label>
          <input className="field-input" value={item.school} onChange={e => onUpdate('school', e.target.value)} placeholder="e.g. MIT" />
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Location</label>
          <input className="field-input" value={item.location} onChange={e => onUpdate('location', e.target.value)} placeholder="City, Country" />
        </div>
        <div className="field-group">
          <label className="field-label">GPA / Percentage</label>
          <input className="field-input" value={item.gpa} onChange={e => onUpdate('gpa', e.target.value)} placeholder="e.g. 3.8/4.0 or 85%" />
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Start Year<span className="required">*</span></label>
          <select className="field-select" value={item.startYear} onChange={e => onUpdate('startYear', e.target.value)}>
            <option value="">Select year</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
        <div className="field-group">
          <label className="field-label">End Year</label>
          <select className="field-select" value={item.endYear} onChange={e => onUpdate('endYear', e.target.value)}>
            <option value="">Present / Expected</option>
            {years.map(y => <option key={y} value={y}>{y}</option>)}
          </select>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Additional Info</label>
        <input className="field-input" value={item.description} onChange={e => onUpdate('description', e.target.value)} placeholder="Relevant coursework, honors, activities…" />
      </div>
    </div>
  );
}

export function Education({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div className="form-card">
      <div className="form-card-header">
        <div className="form-card-icon"><GraduationCap size={20} /></div>
        <div>
          <div className="form-card-title">Education</div>
          <div className="form-card-subtitle">Your academic qualifications (most recent first)</div>
        </div>
      </div>

      {items.map(item => (
        <EduItem
          key={item.id}
          item={item}
          onUpdate={(field, val) => onUpdate(item.id, { [field]: val })}
          onRemove={() => onRemove(item.id)}
        />
      ))}

      {items.length === 0 && (
        <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 14 }}>
          No education added yet. Click below to add.
        </div>
      )}

      <div className="add-btn-row">
        <button className="btn btn-secondary" onClick={() => onAdd(emptyEducation())}>
          <Plus size={16} /> Add Education
        </button>
      </div>
    </div>
  );
}

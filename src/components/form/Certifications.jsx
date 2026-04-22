import React from 'react';
import { Award, Plus, Trash2, GripVertical } from 'lucide-react';
import { emptyCertification } from '../../data/resumeSchema';

function CertItem({ item, onUpdate, onRemove }) {
  return (
    <div className="list-card">
      <div className="list-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="drag-handle"><GripVertical size={16} /></span>
          <span className="list-card-title">{item.name || 'New Certification'}</span>
        </div>
        <button className="btn btn-danger btn-sm btn-icon" onClick={onRemove}><Trash2 size={14} /></button>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Certificate / Award Name</label>
          <input className="field-input" value={item.name} onChange={e => onUpdate('name', e.target.value)} placeholder="e.g. AWS Solutions Architect" />
        </div>
        <div className="field-group">
          <label className="field-label">Issuing Organization</label>
          <input className="field-input" value={item.issuer} onChange={e => onUpdate('issuer', e.target.value)} placeholder="e.g. Amazon Web Services" />
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Date Issued</label>
          <input type="month" className="field-input" value={item.date} onChange={e => onUpdate('date', e.target.value)} />
        </div>
        <div className="field-group">
          <label className="field-label">Certificate URL</label>
          <input className="field-input" value={item.url} onChange={e => onUpdate('url', e.target.value)} placeholder="https://credential.net/…" />
        </div>
      </div>
    </div>
  );
}

export function Certifications({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div className="form-card">
      <div className="form-card-header">
        <div className="form-card-icon"><Award size={20} /></div>
        <div>
          <div className="form-card-title">Certifications & Achievements</div>
          <div className="form-card-subtitle">Industry certifications, awards, and accomplishments</div>
        </div>
      </div>

      {items.map(item => (
        <CertItem
          key={item.id}
          item={item}
          onUpdate={(field, val) => onUpdate(item.id, { [field]: val })}
          onRemove={() => onRemove(item.id)}
        />
      ))}

      {items.length === 0 && (
        <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 14 }}>
          Add certifications from Coursera, Google, AWS, and more.
        </div>
      )}

      <div className="add-btn-row">
        <button className="btn btn-secondary" onClick={() => onAdd(emptyCertification())}>
          <Plus size={16} /> Add Certification
        </button>
      </div>
    </div>
  );
}

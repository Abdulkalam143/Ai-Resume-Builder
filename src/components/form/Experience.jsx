import React from 'react';
import { Briefcase, Plus, Trash2, GripVertical, X } from 'lucide-react';
import { emptyExperience } from '../../data/resumeSchema';

function ExpItem({ item, onUpdate, onRemove }) {
  const addBullet = () => onUpdate('bullets', [...(item.bullets || ['']), '']);
  const updateBullet = (i, val) => {
    const b = [...(item.bullets || [''])];
    b[i] = val;
    onUpdate('bullets', b);
  };
  const removeBullet = (i) => {
    const b = (item.bullets || ['']).filter((_, idx) => idx !== i);
    onUpdate('bullets', b.length ? b : ['']);
  };

  return (
    <div className="list-card">
      <div className="list-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="drag-handle"><GripVertical size={16} /></span>
          <span className="list-card-title">{item.role || 'New Experience'}{item.company ? ` @ ${item.company}` : ''}</span>
        </div>
        <button className="btn btn-danger btn-sm btn-icon" onClick={onRemove}><Trash2 size={14} /></button>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Company<span className="required">*</span></label>
          <input className="field-input" value={item.company} onChange={e => onUpdate('company', e.target.value)} placeholder="e.g. Google" />
        </div>
        <div className="field-group">
          <label className="field-label">Job Role<span className="required">*</span></label>
          <input className="field-input" value={item.role} onChange={e => onUpdate('role', e.target.value)} placeholder="e.g. Software Engineer" />
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Location</label>
          <input className="field-input" value={item.location} onChange={e => onUpdate('location', e.target.value)} placeholder="City, Country / Remote" />
        </div>
        <div className="field-group">
          <label className="field-label">Start Date</label>
          <input type="month" className="field-input" value={item.startDate} onChange={e => onUpdate('startDate', e.target.value)} />
        </div>
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">End Date</label>
          <input type="month" className="field-input" value={item.endDate} onChange={e => onUpdate('endDate', e.target.value)} disabled={item.current} />
        </div>
        <div className="field-group" style={{ display: 'flex', alignItems: 'center', paddingTop: 22 }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14, color: 'var(--text-secondary)' }}>
            <input type="checkbox" checked={item.current} onChange={e => { onUpdate('current', e.target.checked); if (e.target.checked) onUpdate('endDate', ''); }}
              style={{ width: 16, height: 16, accentColor: 'var(--accent)' }} />
            Currently Working Here
          </label>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Key Responsibilities / Achievements</label>
        {(item.bullets || ['']).map((b, i) => (
          <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
            <span style={{ paddingTop: 10, color: 'var(--accent)', fontWeight: 700, fontSize: 16 }}>•</span>
            <input
              className="field-input"
              value={b}
              onChange={e => updateBullet(i, e.target.value)}
              placeholder="e.g. Reduced API response time by 40% by implementing caching"
              style={{ flex: 1 }}
            />
            {(item.bullets || ['']).length > 1 && (
              <button className="btn btn-ghost btn-icon" onClick={() => removeBullet(i)} style={{ marginTop: 2 }}>
                <X size={14} />
              </button>
            )}
          </div>
        ))}
        <button className="btn btn-ghost btn-sm" onClick={addBullet} style={{ marginTop: 4 }}>
          <Plus size={13} /> Add Bullet
        </button>
      </div>
    </div>
  );
}

export function Experience({ items, onAdd, onUpdate, onRemove }) {
  return (
    <div className="form-card">
      <div className="form-card-header">
        <div className="form-card-icon"><Briefcase size={20} /></div>
        <div>
          <div className="form-card-title">Work Experience</div>
          <div className="form-card-subtitle">Professional experience (optional for freshers)</div>
        </div>
      </div>

      <div className="ai-tip-card" style={{ marginBottom: 20 }}>
        <div className="ai-tip-header">💡 Pro Tip</div>
        <div className="ai-tip-item">Use action verbs and quantify achievements: "Increased revenue by 25%" beats "Worked on revenue."</div>
      </div>

      {items.map(item => (
        <ExpItem
          key={item.id}
          item={item}
          onUpdate={(field, val) => onUpdate(item.id, { [field]: val })}
          onRemove={() => onRemove(item.id)}
        />
      ))}

      {items.length === 0 && (
        <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 14 }}>
          No experience added. Skip if you're a fresher.
        </div>
      )}

      <div className="add-btn-row">
        <button className="btn btn-secondary" onClick={() => onAdd(emptyExperience())}>
          <Plus size={16} /> Add Experience
        </button>
      </div>
    </div>
  );
}

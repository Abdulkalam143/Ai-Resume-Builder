import React, { useState } from 'react';
import { FolderOpen, Plus, Trash2, Sparkles, GripVertical, Link, GitBranch } from 'lucide-react';
import { emptyProject } from '../../data/resumeSchema';
import { TagInput } from '../ui/TagInput';

const TECH_SUGGESTIONS = ['React', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'TypeScript', 'Next.js', 'Express', 'Docker', 'AWS', 'Firebase', 'GraphQL', 'Tailwind CSS', 'Redux', 'FastAPI'];

// ✅ ProjectItem defined OUTSIDE Projects — no re-mount bug
// ✅ Uses its own local `improving` state so each card is independent
function ProjectItem({ item, onUpdate, onRemove, onAIImprove }) {
  const [improving, setImproving] = useState(false);

  const handleImprove = async () => {
    if (!item.description || improving) return;
    setImproving(true);
    try {
      // onAIImprove returns the improved string
      const improved = await onAIImprove(item.description);
      if (improved) {
        // onUpdate here is (field, val) => already bound to this item's id
        onUpdate('description', improved);
      }
    } finally {
      setImproving(false);
    }
  };

  return (
    <div className="list-card">
      <div className="list-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="drag-handle"><GripVertical size={16} /></span>
          <span className="list-card-title">{item.title || 'New Project'}</span>
        </div>
        <button className="btn btn-danger btn-sm btn-icon" onClick={onRemove}>
          <Trash2 size={14} />
        </button>
      </div>

      <div className="field-group">
        <label className="field-label">Project Title<span className="required">*</span></label>
        <input
          className="field-input"
          value={item.title}
          onChange={e => onUpdate('title', e.target.value)}
          placeholder="e.g. E-Commerce Platform"
        />
      </div>

      <div className="field-group">
        <label className="field-label">Description<span className="required">*</span></label>
        <textarea
          className="field-textarea"
          style={{ minHeight: 90 }}
          value={item.description}
          onChange={e => onUpdate('description', e.target.value)}
          placeholder="Describe what you built, your role, and the impact…"
        />
        <div style={{ marginTop: 8 }}>
          <button
            className="btn btn-ai btn-sm"
            onClick={handleImprove}
            disabled={improving || !item.description?.trim()}
            title={!item.description?.trim() ? 'Add a description first' : 'Improve with AI'}
          >
            {improving
              ? <><span className="spinner" />Improving…</>
              : <><Sparkles size={13} />AI Improve</>
            }
          </button>
        </div>
      </div>

      <div className="field-group">
        <label className="field-label">Tech Stack</label>
        <TagInput
          tags={item.techStack || []}
          onChange={val => onUpdate('techStack', val)}
          placeholder="Add technologies used…"
          suggestions={TECH_SUGGESTIONS}
        />
      </div>

      <div className="field-row">
        <div className="field-group">
          <label className="field-label">Live URL</label>
          <div style={{ position: 'relative' }}>
            <Link size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              className="field-input"
              style={{ paddingLeft: 34 }}
              value={item.liveUrl}
              onChange={e => onUpdate('liveUrl', e.target.value)}
              placeholder="https://myproject.com"
            />
          </div>
        </div>
        <div className="field-group">
          <label className="field-label">GitHub URL</label>
          <div style={{ position: 'relative' }}>
            <GitBranch size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              className="field-input"
              style={{ paddingLeft: 34 }}
              value={item.githubUrl}
              onChange={e => onUpdate('githubUrl', e.target.value)}
              placeholder="github.com/user/repo"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects({ items, onAdd, onUpdate, onRemove, onAIImprove }) {
  return (
    <div className="form-card">
      <div className="form-card-header">
        <div className="form-card-icon"><FolderOpen size={20} /></div>
        <div>
          <div className="form-card-title">Projects</div>
          <div className="form-card-subtitle">Showcase your best work with AI-enhanced descriptions</div>
        </div>
      </div>

      {items.map(item => (
        <ProjectItem
          key={item.id}
          item={item}
          // onUpdate receives (field, val) and applies to this specific item
          onUpdate={(field, val) => onUpdate(item.id, { [field]: val })}
          onRemove={() => onRemove(item.id)}
          // Pass onAIImprove directly — ProjectItem handles calling it and updating
          onAIImprove={onAIImprove}
        />
      ))}

      {items.length === 0 && (
        <div style={{ textAlign: 'center', padding: '24px 0', color: 'var(--text-muted)', fontSize: 14 }}>
          Add your projects to showcase your skills.
        </div>
      )}

      <div className="add-btn-row">
        <button className="btn btn-secondary" onClick={() => onAdd(emptyProject())}>
          <Plus size={16} /> Add Project
        </button>
      </div>
    </div>
  );
}

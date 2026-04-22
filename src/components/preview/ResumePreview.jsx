import React, { useRef, useState } from 'react';
import { Eye, Download, ZoomIn, ZoomOut } from 'lucide-react';
import { TEMPLATES } from '../../data/resumeSchema';
import { MinimalTemplate } from './MinimalTemplate';
import { ProfessionalTemplate } from './ProfessionalTemplate';
import { CreativeTemplate } from './CreativeTemplate';

const TEMPLATE_COMPONENTS = {
  minimal: MinimalTemplate,
  professional: ProfessionalTemplate,
  creative: CreativeTemplate,
};

export function ResumePreview({ data, template, onTemplateChange, onDownload, isExporting, previewRef }) {
  const [zoom, setZoom] = useState(0.52);
  const TemplateComponent = TEMPLATE_COMPONENTS[template] || MinimalTemplate;

  return (
    <>
      {/* Template Switcher */}
      <div className="template-switcher">
        {TEMPLATES.map(t => (
          <button
            key={t.id}
            className={`template-btn ${template === t.id ? 'active' : ''}`}
            onClick={() => onTemplateChange(t.id)}
          >
            <span className="template-dot" style={{ background: t.color }} />
            {t.label}
          </button>
        ))}
      </div>

      {/* Toolbar */}
      <div className="preview-toolbar">
        <div className="preview-label">
          <Eye size={14} /> Live Preview
        </div>
        <div className="preview-actions">
          <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setZoom(z => Math.max(0.3, z - 0.08))} title="Zoom out">
            <ZoomOut size={14} />
          </button>
          <span style={{ fontSize: 12, color: 'var(--text-muted)', minWidth: 42, textAlign: 'center' }}>
            {Math.round(zoom * 100)}%
          </span>
          <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setZoom(z => Math.min(1.2, z + 0.08))} title="Zoom in">
            <ZoomIn size={14} />
          </button>
          <button className="btn btn-primary btn-sm" onClick={onDownload} disabled={isExporting}>
            {isExporting ? <span className="spinner" /> : <Download size={14} />}
            {isExporting ? 'Exporting…' : 'PDF'}
          </button>
        </div>
      </div>

      {/* A4 Preview */}
      <div className="preview-scale-wrap">
        <div
          ref={previewRef}
          className="preview-a4"
          style={{ transform: `scale(${zoom})` }}
        >
          <TemplateComponent data={data} />
        </div>
      </div>
    </>
  );
}

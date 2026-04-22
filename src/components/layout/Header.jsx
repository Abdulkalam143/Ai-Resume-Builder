import React from 'react';
import { FileText, Moon, Sun, Download, RotateCcw, Eye, EyeOff, Menu } from 'lucide-react';

export function Header({ isDark, onThemeToggle, onDownload, onReset, isExporting, showPreview, onTogglePreview, onMenuToggle }) {
  return (
    <header className="app-header">
      <div className="logo">
        <div className="logo-icon">
          <FileText size={18} />
        </div>
        <span className="logo-text">
          Resume<span>AI</span>
        </span>
      </div>

      <div className="header-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={onTogglePreview}
          title={showPreview ? 'Hide Preview' : 'Show Preview'}
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
        >
          {showPreview ? <EyeOff size={16} /> : <Eye size={16} />}
          <span style={{ fontSize: 13 }}>{showPreview ? 'Hide' : 'Preview'}</span>
        </button>

        <button
          className="btn btn-ghost btn-sm"
          onClick={onReset}
          title="Reset form"
        >
          <RotateCcw size={16} />
        </button>

        <button
          className="btn btn-ghost btn-sm"
          onClick={onThemeToggle}
          title="Toggle theme"
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        <button
          className="btn btn-primary"
          onClick={onDownload}
          disabled={isExporting}
          style={{ minWidth: 130 }}
        >
          {isExporting ? (
            <>
              <span className="spinner" />
              Exporting…
            </>
          ) : (
            <>
              <Download size={16} />
              Download PDF
            </>
          )}
        </button>

        <button className="btn btn-ghost btn-icon" onClick={onMenuToggle} style={{ display: 'none' }} id="menu-toggle">
          <Menu size={18} />
        </button>
      </div>
    </header>
  );
}

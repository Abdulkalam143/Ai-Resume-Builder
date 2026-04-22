import React from 'react';
import {
  User, Target, GraduationCap, Zap, FolderOpen, Briefcase, Award, CheckCircle
} from 'lucide-react';
import { STEPS } from '../../data/resumeSchema';
import { isStepValid } from '../../utils/validation';

const ICON_MAP = { User, Target, GraduationCap, Zap, FolderOpen, Briefcase, Award };

export function Sidebar({ currentStep, onStepChange, resumeData, completionPct }) {
  return (
    <nav className="sidebar">
      <div className="sidebar-section-title">Sections</div>
      <div className="sidebar-nav">
        {STEPS.map(step => {
          const Icon = ICON_MAP[step.icon];
          const isActive = currentStep === step.id;
          const isComplete = isStepValid(step.id, resumeData);
          return (
            <button
              key={step.id}
              className={`sidebar-step ${isActive ? 'active' : ''} ${isComplete && !isActive ? 'completed' : ''}`}
              onClick={() => onStepChange(step.id)}
            >
              <span className="step-icon">
                {isComplete && !isActive
                  ? <CheckCircle size={16} />
                  : <Icon size={16} />
                }
              </span>
              <span className="step-label">{step.label}</span>
              {isComplete && !isActive && (
                <CheckCircle size={14} className="step-check" style={{ color: 'var(--success)' }} />
              )}
            </button>
          );
        })}
      </div>
      <div className="progress-bar-wrap">
        <div className="progress-label">
          <span>Resume Progress</span>
          <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{completionPct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${completionPct}%` }} />
        </div>
      </div>
    </nav>
  );
}

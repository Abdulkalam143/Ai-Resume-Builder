import React from 'react';
import { formatDate } from '../../utils/helpers';

export function CreativeTemplate({ data }) {
  const { personal, objective, education, skills, projects, experience, certifications } = data;
  const hasContent = (arr) => arr && arr.length > 0;

  return (
    <div className="resume-creative">
      {/* Header */}
      <div className="r-header">
        {personal.photo && <img src={personal.photo} alt="Profile" className="r-photo" />}
        <div style={{ flex: 1 }}>
          <div className="r-name">{personal.name || 'Your Name'}</div>
          <div className="r-job-title">{personal.jobTitle || 'Your Job Title'}</div>
          <div className="r-contact">
            {personal.email && <span className="r-contact-item">✉ {personal.email}</span>}
            {personal.phone && <span className="r-contact-item">📞 {personal.phone}</span>}
            {personal.location && <span className="r-contact-item">📍 {personal.location}</span>}
            {personal.linkedin && <span className="r-contact-item">🔗 {personal.linkedin}</span>}
            {personal.github && <span className="r-contact-item">💻 {personal.github}</span>}
          </div>
        </div>
      </div>

      {/* Body — two columns */}
      <div className="r-body">
        {/* Main Column */}
        <div>
          {objective.text && (
            <div className="r-section">
              <div className="r-section-title">About Me</div>
              <div className="r-objective">{objective.text}</div>
            </div>
          )}

          {hasContent(experience) && (
            <div className="r-section">
              <div className="r-section-title">Experience</div>
              {experience.map(exp => (
                <div key={exp.id} className="r-exp-item">
                  <div className="r-item-header">
                    <div>
                      <div className="r-item-title">{exp.role}</div>
                      <div className="r-item-subtitle">{exp.company}{exp.location ? ` · ${exp.location}` : ''}</div>
                    </div>
                    <div className="r-item-date">
                      {formatDate(exp.startDate)}{exp.current ? ' – Now' : exp.endDate ? ` – ${formatDate(exp.endDate)}` : ''}
                    </div>
                  </div>
                  {(exp.bullets || []).filter(Boolean).map((b, i) => (
                    <div key={i} className="r-bullet">{b}</div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {hasContent(projects) && (
            <div className="r-section">
              <div className="r-section-title">Projects</div>
              {projects.map(p => (
                <div key={p.id} className="r-project-item">
                  <div className="r-item-header">
                    <div className="r-project-title">{p.title}</div>
                  </div>
                  {p.description && <div className="r-item-desc">{p.description}</div>}
                  {hasContent(p.techStack) && (
                    <div className="r-project-tech">
                      {p.techStack.map(t => <span key={t} className="r-tech-tag">{t}</span>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {hasContent(education) && (
            <div className="r-section">
              <div className="r-section-title">Education</div>
              {education.map(edu => (
                <div key={edu.id} className="r-edu-item">
                  <div className="r-item-header">
                    <div>
                      <div className="r-item-title">{edu.degree}</div>
                      <div className="r-item-subtitle">{edu.school}</div>
                    </div>
                    <div className="r-item-date">
                      {edu.startYear}{edu.endYear ? `–${edu.endYear}` : '–Now'}
                    </div>
                  </div>
                  {edu.gpa && <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>GPA: {edu.gpa}</div>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Column */}
        <div>
          {hasContent(skills) && (
            <div className="r-sidebar-section">
              <div className="r-sidebar-title">Skills</div>
              <div className="r-skills-wrap">
                {skills.map(s => <span key={s} className="r-skill-tag">{s}</span>)}
              </div>
            </div>
          )}

          {hasContent(certifications) && (
            <div className="r-sidebar-section" style={{ marginTop: 20 }}>
              <div className="r-sidebar-title">Certifications</div>
              {certifications.map(c => (
                <div key={c.id} className="r-cert-item">
                  <div className="r-cert-name">{c.name}</div>
                  <div className="r-cert-meta">{c.issuer}{c.date ? ` · ${formatDate(c.date)}` : ''}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

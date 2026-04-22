import React from 'react';
import { formatDate } from '../../utils/helpers';

export function ProfessionalTemplate({ data }) {
  const { personal, objective, education, skills, projects, experience, certifications } = data;
  const hasContent = (arr) => arr && arr.length > 0;

  return (
    <div className="resume-professional">
      {/* Sidebar */}
      <div className="r-sidebar">
        {personal.photo && (
          <img src={personal.photo} alt="Profile" className="r-photo" />
        )}
        <div className="r-name">{personal.name || 'Your Name'}</div>
        <div className="r-job-title">{personal.jobTitle || 'Job Title'}</div>

        <div className="r-sidebar-section">
          <div className="r-sidebar-title">Contact</div>
          {personal.email && <div className="r-contact-item">✉ {personal.email}</div>}
          {personal.phone && <div className="r-contact-item">📞 {personal.phone}</div>}
          {personal.location && <div className="r-contact-item">📍 {personal.location}</div>}
          {personal.linkedin && <div className="r-contact-item">🔗 {personal.linkedin}</div>}
          {personal.github && <div className="r-contact-item">💻 {personal.github}</div>}
        </div>

        {hasContent(skills) && (
          <div className="r-sidebar-section">
            <div className="r-sidebar-title">Skills</div>
            {skills.map(s => (
              <span key={s} className="r-skill-tag">{s}</span>
            ))}
          </div>
        )}

        {hasContent(certifications) && (
          <div className="r-sidebar-section">
            <div className="r-sidebar-title">Certifications</div>
            {certifications.map(c => (
              <div key={c.id} style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: '#e2e8f0' }}>{c.name}</div>
                {c.issuer && <div style={{ fontSize: 10, color: '#64748b' }}>{c.issuer}</div>}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="r-main">
        {objective.text && (
          <div className="r-section">
            <div className="r-section-title">Professional Summary</div>
            <div className="r-objective">{objective.text}</div>
          </div>
        )}

        {hasContent(experience) && (
          <div className="r-section">
            <div className="r-section-title">Work Experience</div>
            {experience.map(exp => (
              <div key={exp.id} className="r-exp-item">
                <div className="r-item-header">
                  <div>
                    <div className="r-item-title">{exp.role}</div>
                    <div className="r-item-subtitle">{exp.company}{exp.location ? ` · ${exp.location}` : ''}</div>
                  </div>
                  <div className="r-item-date">
                    {formatDate(exp.startDate)}{exp.current ? ' – Present' : exp.endDate ? ` – ${formatDate(exp.endDate)}` : ''}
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
                    <div className="r-item-subtitle">{edu.school}{edu.location ? ` · ${edu.location}` : ''}</div>
                  </div>
                  <div className="r-item-date">
                    {edu.startYear}{edu.endYear ? ` – ${edu.endYear}` : ' – Present'}
                    {edu.gpa ? ` · ${edu.gpa}` : ''}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

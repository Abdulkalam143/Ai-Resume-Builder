import React from 'react';
import { formatDate } from '../../utils/helpers';

function ContactItem({ icon, value }) {
  if (!value) return null;
  return (
    <span className="r-contact-item">
      <span>{icon}</span>
      <span>{value}</span>
    </span>
  );
}

export function MinimalTemplate({ data }) {
  const { personal, objective, education, skills, projects, experience, certifications } = data;
  const hasContent = (arr) => arr && arr.length > 0;

  return (
    <div className="resume-minimal">
      {/* Header */}
      <div className="r-header">
        {personal.photo && <img src={personal.photo} alt="Profile" className="r-photo" />}
        <div style={{ flex: 1 }}>
          <div className="r-name">{personal.name || 'Your Name'}</div>
          <div className="r-job-title">{personal.jobTitle || 'Your Job Title'}</div>
          <div className="r-contact">
            <ContactItem icon="✉" value={personal.email} />
            <ContactItem icon="📞" value={personal.phone} />
            <ContactItem icon="📍" value={personal.location} />
            <ContactItem icon="🔗" value={personal.linkedin} />
            <ContactItem icon="💻" value={personal.github} />
          </div>
        </div>
      </div>

      {/* Objective */}
      {objective.text && (
        <div className="r-section">
          <div className="r-section-title">Profile</div>
          <div className="r-objective">{objective.text}</div>
        </div>
      )}

      {/* Skills */}
      {hasContent(skills) && (
        <div className="r-section">
          <div className="r-section-title">Skills</div>
          <div className="r-skills-wrap">
            {skills.map(s => <span key={s} className="r-skill-tag">{s}</span>)}
          </div>
        </div>
      )}

      {/* Education */}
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
              {edu.description && <div className="r-item-desc">{edu.description}</div>}
            </div>
          ))}
        </div>
      )}

      {/* Experience */}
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

      {/* Projects */}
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

      {/* Certifications */}
      {hasContent(certifications) && (
        <div className="r-section">
          <div className="r-section-title">Certifications</div>
          {certifications.map(c => (
            <div key={c.id} className="r-cert-item">
              <span className="r-cert-name">{c.name}{c.issuer ? ` · ${c.issuer}` : ''}</span>
              <span className="r-cert-meta">{c.date ? formatDate(c.date) : ''}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

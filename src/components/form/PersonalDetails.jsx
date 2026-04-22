import React, { useRef, useState } from 'react';
import { User, Camera, AlertCircle } from 'lucide-react';
import { JOB_ROLES } from '../../data/resumeSchema';
import { validatePersonal } from '../../utils/validation';
import { toBase64 } from '../../utils/helpers';

// ── Field component defined OUTSIDE parent to prevent re-mount on each keystroke ──
function Field({ label, field, type = 'text', placeholder = '', required = false,
                 value, onChange, error, touched, onBlur }) {
  return (
    <div className="field-group">
      <label className="field-label">
        {label}{required && <span className="required">*</span>}
      </label>
      <input
        type={type}
        className={`field-input ${touched && error ? 'error' : ''}`}
        value={value || ''}
        onChange={e => onChange(field, e.target.value)}
        onBlur={() => onBlur(field)}
        placeholder={placeholder}
      />
      {/* Only show error message after the field has been touched */}
      {touched && error && (
        <span className="field-error"><AlertCircle size={12} />{error}</span>
      )}
    </div>
  );
}

export function PersonalDetails({ data, onChange }) {
  // Track which fields the user has interacted with
  const [touched, setTouched] = useState({});
  const errors = validatePersonal(data);
  const fileRef = useRef();

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { alert('Photo must be under 2MB'); return; }
    const b64 = await toBase64(file);
    onChange('photo', b64);
  };

  return (
    <div className="form-card">
      <div className="form-card-header">
        <div className="form-card-icon"><User size={20} /></div>
        <div>
          <div className="form-card-title">Personal Information</div>
          <div className="form-card-subtitle">Your basic contact and identity details</div>
        </div>
      </div>

      {/* Photo Upload */}
      <div className="photo-upload-wrap">
        <div className="photo-preview">
          {data.photo
            ? <img src={data.photo} alt="Profile" />
            : <User size={28} style={{ opacity: 0.4 }} />
          }
        </div>
        <div>
          <button className="btn btn-secondary btn-sm" onClick={() => fileRef.current?.click()}>
            <Camera size={14} /> {data.photo ? 'Change Photo' : 'Upload Photo'}
          </button>
          <div className="photo-upload-info">JPG, PNG · Max 2MB · Recommended 400×400</div>
          {data.photo && (
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => onChange('photo', null)}
              style={{ marginTop: 6, color: 'var(--danger)', fontSize: 12 }}
            >
              Remove
            </button>
          )}
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={handlePhoto} />
        </div>
      </div>

      <div className="field-row">
        <Field
          label="Full Name" field="name" required
          placeholder="e.g. Alex Johnson"
          value={data.name} onChange={onChange}
          error={errors.name} touched={touched.name} onBlur={handleBlur}
        />
        <div className="field-group">
          <label className="field-label">Job Title<span className="required">*</span></label>
          <select
            className={`field-select ${touched.jobTitle && errors.jobTitle ? 'error' : ''}`}
            value={data.jobTitle || ''}
            onChange={e => onChange('jobTitle', e.target.value)}
            onBlur={() => handleBlur('jobTitle')}
          >
            <option value="">Select a role…</option>
            {JOB_ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          {touched.jobTitle && errors.jobTitle && (
            <span className="field-error"><AlertCircle size={12} />{errors.jobTitle}</span>
          )}
        </div>
      </div>

      <div className="field-row">
        <Field
          label="Email Address" field="email" type="email" required
          placeholder="alex@example.com"
          value={data.email} onChange={onChange}
          error={errors.email} touched={touched.email} onBlur={handleBlur}
        />
        <Field
          label="Phone Number" field="phone" type="tel" required
          placeholder="+1 234 567 8900"
          value={data.phone} onChange={onChange}
          error={errors.phone} touched={touched.phone} onBlur={handleBlur}
        />
      </div>

      <Field
        label="Location" field="location" required
        placeholder="City, State, Country"
        value={data.location} onChange={onChange}
        error={errors.location} touched={touched.location} onBlur={handleBlur}
      />

      <div className="field-row">
        <Field
          label="LinkedIn URL" field="linkedin"
          placeholder="linkedin.com/in/yourname"
          value={data.linkedin} onChange={onChange}
          error={errors.linkedin} touched={touched.linkedin} onBlur={handleBlur}
        />
        <Field
          label="GitHub URL" field="github"
          placeholder="github.com/yourname"
          value={data.github} onChange={onChange}
          error={errors.github} touched={touched.github} onBlur={handleBlur}
        />
      </div>

      <Field
        label="Personal Website" field="website"
        placeholder="yourportfolio.com (optional)"
        value={data.website} onChange={onChange}
        error={null} touched={false} onBlur={handleBlur}
      />
    </div>
  );
}

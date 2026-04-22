import React, { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

export function TagInput({ tags = [], onChange, placeholder = 'Type and press Enter...', suggestions = [] }) {
  const [input, setInput] = useState('');
  const [showSugg, setShowSugg] = useState(false);
  const inputRef = useRef(null);

  const filtered = suggestions.filter(
    s => s.toLowerCase().includes(input.toLowerCase()) && !tags.includes(s)
  ).slice(0, 8);

  const addTag = (tag) => {
    const trimmed = tag.trim();
    if (trimmed && !tags.includes(trimmed)) {
      onChange([...tags, trimmed]);
    }
    setInput('');
    setShowSugg(false);
    inputRef.current?.focus();
  };

  const removeTag = (tag) => onChange(tags.filter(t => t !== tag));

  const handleKey = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && input.trim()) {
      e.preventDefault();
      addTag(input);
    } else if (e.key === 'Backspace' && !input && tags.length) {
      removeTag(tags[tags.length - 1]);
    }
  };

  useEffect(() => {
    setShowSugg(input.length > 0 && filtered.length > 0);
  }, [input, filtered.length]);

  return (
    <div style={{ position: 'relative' }}>
      <div className="tag-input-wrap" onClick={() => inputRef.current?.focus()}>
        {tags.map(tag => (
          <span key={tag} className="tag">
            {tag}
            <button className="tag-remove" onClick={(e) => { e.stopPropagation(); removeTag(tag); }}>
              <X size={12} />
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          className="tag-input-field"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKey}
          onFocus={() => input && setShowSugg(true)}
          onBlur={() => setTimeout(() => setShowSugg(false), 150)}
          placeholder={tags.length === 0 ? placeholder : ''}
        />
      </div>
      {showSugg && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 100,
          background: 'var(--bg-surface)', border: '1.5px solid var(--border)',
          borderRadius: 'var(--radius-md)', marginTop: 4,
          boxShadow: 'var(--shadow-lg)', overflow: 'hidden',
        }}>
          {filtered.map(s => (
            <div key={s} onMouseDown={() => addTag(s)}
              style={{
                padding: '9px 14px', cursor: 'pointer', fontSize: 13,
                color: 'var(--text-primary)', transition: 'background var(--transition)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-hover)'}
              onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

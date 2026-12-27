import { useState } from 'react';

export default function ProjectCardModal({ open, onClose }) {
  const [student, setStudent] = useState({
    name: '',
    className: '',
    rollNo: '',
    school: '',
    teacher: '',
  });

  if (!open) return null;

  const updateField = (key) => (e) => {
    setStudent((prev) => ({ ...prev, [key]: e.target.value }));
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Project submission card"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>From Idea to Startup — Project Card</h3>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
            Close
          </button>
        </div>

        <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
          Fill in your project details for exhibition demos or print this page as your digital
          project companion.
        </p>

        <div className="field-grid">
          <label className="field-row">
            <span>Student Name</span>
            <input
              type="text"
              placeholder="Enter your name"
              value={student.name}
              onChange={updateField('name')}
            />
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <label className="field-row">
              <span>Class</span>
              <input
                type="text"
                placeholder="e.g. X / XII"
                value={student.className}
                onChange={updateField('className')}
              />
            </label>
            <label className="field-row">
              <span>Roll No.</span>
              <input
                type="text"
                placeholder="e.g. 24"
                value={student.rollNo}
                onChange={updateField('rollNo')}
              />
            </label>
          </div>
          <label className="field-row">
            <span>School</span>
            <input
              type="text"
              placeholder="School name"
              value={student.school}
              onChange={updateField('school')}
            />
          </label>
          <label className="field-row">
            <span>Teacher&apos;s Name</span>
            <input
              type="text"
              placeholder="Guide / Teacher name"
              value={student.teacher}
              onChange={updateField('teacher')}
            />
          </label>
        </div>

        <div
          style={{
            marginTop: 16,
            padding: 12,
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: '#0b0e0d',
            fontSize: '0.82rem',
            color: 'var(--text-secondary)',
          }}
        >
          <strong>Certificate Preview:</strong> This certifies that{' '}
          <span style={{ color: 'var(--text)' }}>{student.name || '________________'}</span> of
          Class <span style={{ color: 'var(--text)' }}>{student.className || '____'}</span>{' '}
          {student.rollNo ? `(Roll No. ${student.rollNo}) ` : ''}
          has presented &ldquo;Solar Irrigation System – From Ideas to Startup&rdquo;
          {student.school ? ` at ${student.school}` : ''}.
        </div>
      </div>
    </div>
  );
}

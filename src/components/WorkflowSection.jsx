import { useState } from 'react';
import { INSTALL_WORKFLOW } from '../data/sunflowData';
import { CheckIcon } from './Icons';

export default function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = INSTALL_WORKFLOW[activeIndex];

  return (
    <div className="workflow-grid">
      <div className="workflow-steps" role="tablist" aria-label="Production and installation workflow">
        {INSTALL_WORKFLOW.map((item, idx) => (
          <button
            key={item.step}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`workflow-step ${idx === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(idx)}
          >
            <div className="workflow-step-num">STAGE {item.step}</div>
            <h3>{item.title}</h3>
          </button>
        ))}
      </div>

      <div className="workflow-panel" role="tabpanel">
        <div>
          <div className="workflow-panel-head">
            <span>{current.deliverable}</span>
            <span>Stage {current.step} of {INSTALL_WORKFLOW.length}</span>
          </div>

          <h3 style={{ margin: '18px 0 8px', fontSize: '1.15rem' }}>{current.title}</h3>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
            {current.summary}
          </p>

          <ul className="clean-list" style={{ marginTop: 18 }}>
            {current.points.map((point) => (
              <li key={point}>
                <CheckIcon />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="safety-note">
          <strong>Safety Note:</strong> Electrical connections, pump installation, and work near
          wells or water must be handled by trained adults or qualified technicians—not DIY wiring.
        </div>
      </div>
    </div>
  );
}

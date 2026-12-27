import { useState } from 'react';
import { FLOW_STAGES, WEATHER_MODES } from '../data/sunflowData';

export default function SystemSimulator() {
  const [activeStageId, setActiveStageId] = useState(FLOW_STAGES[0].id);
  const [weatherId, setWeatherId] = useState(WEATHER_MODES[0].id);

  const stage = FLOW_STAGES.find((item) => item.id === activeStageId) || FLOW_STAGES[0];
  const weather = WEATHER_MODES.find((item) => item.id === weatherId) || WEATHER_MODES[0];

  return (
    <div id="system" className="simulator-card" role="region" aria-label="Solar irrigation flow diagram">
      <div className="simulator-bar">
        <span className="sim-title">
          <span>Interactive System Flow</span>
          <span style={{ color: 'var(--text-muted)' }}>• Click any stage</span>
        </span>

        <div className="sim-controls" role="group" aria-label="Operating condition">
          {WEATHER_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={`sim-pill ${mode.id === weather.id ? 'active' : ''}`}
              onClick={() => setWeatherId(mode.id)}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="simulator-body">
        <div className="flow-pipeline" role="tablist" aria-label="System stages">
          {FLOW_STAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === stage.id}
              className={`flow-node ${item.id === stage.id ? 'active' : ''}`}
              onClick={() => setActiveStageId(item.id)}
            >
              <div className="flow-step-idx">STEP {item.step}</div>
              <div className="flow-node-title">{item.title}</div>
              <div className="flow-node-sub">{item.short}</div>
            </button>
          ))}
        </div>

        <div className="sim-detail-grid">
          <div className="sim-detail-box" role="tabpanel">
            <div className="sim-detail-label">Stage {stage.step} Detail</div>
            <h3>{stage.title}</h3>
            <p>{stage.detail}</p>
          </div>

          <div className="sim-detail-box">
            <div className="sim-detail-label" style={{ color: 'var(--solar)' }}>
              Condition Readout
            </div>
            <div className="sim-status-row" style={{ marginTop: 8 }}>
              <span>Power State</span>
              <strong style={{ color: 'var(--solar)' }}>{weather.output}</strong>
            </div>
            <div className="sim-status-row">
              <span>Distribution</span>
              <strong style={{ color: 'var(--emerald)' }}>{weather.waterNote}</strong>
            </div>
            <div className="sim-status-row">
              <span>Reserve</span>
              <strong style={{ color: 'var(--water)' }}>{weather.tankNote}</strong>
            </div>
          </div>
        </div>

        <div className="sim-disclaimer">
          <strong>Key Principle:</strong> Solar power alone does not guarantee water savings.
          Conservation depends on drip irrigation, crop type, soil, scheduling, and proper pump
          sizing.
        </div>
      </div>
    </div>
  );
}

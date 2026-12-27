import { useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar';
import SystemSimulator from './components/SystemSimulator';
import WorkflowSection from './components/WorkflowSection';
import BusinessDashboard from './components/BusinessDashboard';
import ProjectCardModal from './components/ProjectCardModal';
import { ArrowRightIcon, CheckIcon, ComponentIcon, SunMark } from './components/Icons';
import {
  FUNCTIONAL_AREAS,
  HERO_PILLARS,
  REFERENCES,
  RISKS_AND_FUTURE,
  SYSTEM_COMPONENTS,
  TARGET_CUSTOMERS,
} from './data/sunflowData';

export default function App() {
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [contactInput, setContactInput] = useState('');
  const [formState, setFormState] = useState({ status: 'idle', message: '' });
  const assessmentInputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setProjectModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToAssessment = () => {
    const section = document.getElementById('assessment');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
    setTimeout(() => assessmentInputRef.current?.focus(), 350);
  };

  const handleAssessmentSubmit = (event) => {
    event.preventDefault();
    const trimmed = contactInput.trim();
    if (trimmed.length < 5) {
      setFormState({
        status: 'error',
        message: 'Enter a valid email address or 10-digit phone number for a site visit.',
      });
      return;
    }

    setFormState({
      status: 'ok',
      message: `Site assessment enquiry logged for "${trimmed}". Our technician team reviews sunlight, water source, and pumping height before quoting.`,
    });
    setContactInput('');
  };

  return (
    <div className="page-shell">
      <div className="bg-photo-layer" aria-hidden="true" />
      <div className="ambient-spotlight" aria-hidden="true" />

      <Navbar
        onOpenProjectModal={() => setProjectModalOpen(true)}
        onBookAssessment={scrollToAssessment}
      />

      <main>
        <section className="hero">
          <div className="container">
            <div className="hero-header">
              <div className="pill-badge">
                <span className="pulse-dot" />
                <span>From Idea to Startup • Solar Irrigation System</span>
              </div>

              <h1 className="hero-title">Sunlight for Farms, Smart Water for Crops.</h1>

              <p className="hero-subtitle">
                SUNFLOW designs modular solar irrigation kits for small farms, nurseries, and
                community gardens—replacing unreliable grid power and costly diesel pumps with
                clean, scheduled water delivery.
              </p>

              <p className="hero-quote">&ldquo;Harnessing sunlight, nourishing life.&rdquo;</p>

              <div className="hero-cta">
                <button type="button" className="btn btn-primary" onClick={scrollToAssessment}>
                  <span>Request Site Assessment</span>
                  <ArrowRightIcon />
                </button>
                <a href="#business" className="btn btn-secondary">
                  View Business Plan &amp; Costs
                </a>
              </div>
            </div>

            <SystemSimulator />
          </div>
        </section>

        <section className="metrics-section" aria-label="Key benefits">
          <div className="container">
            <div className="metrics-grid">
              {HERO_PILLARS.map((pillar) => (
                <div key={pillar.title} className="metric-item">
                  <div className="metric-value">{pillar.title}</div>
                  <div className="metric-label">{pillar.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="components" className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-eyebrow">Product &amp; Resources</div>
              <h2 className="section-title">Modular hardware built for real farm conditions.</h2>
              <p className="section-desc">
                Every kit is sized around plot water demand, sunlight availability, water source, and
                pumping height.
              </p>
            </div>

            <div className="two-col">
              <div className="panel-card">
                <h3>The Challenge Farmers Face</h3>
                <p>
                  Healthy crop growth requires reliable watering, yet many small farms and nurseries
                  struggle with irregular grid electricity and rising fuel expenses for diesel
                  pumps.
                </p>
                <ul className="clean-list">
                  <li>
                    <CheckIcon />
                    <span>Dependable daytime pumping powered by sunlight</span>
                  </li>
                  <li>
                    <CheckIcon />
                    <span>Transparent upfront quotations after site inspection</span>
                  </li>
                </ul>
              </div>

              <div className="panel-card">
                <h3>Who SUNFLOW Serves</h3>
                <p>
                  Designed for plots with adequate sunlight, a suitable water source (well, pond, or
                  tank), and regular irrigation needs.
                </p>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginTop: 14,
                  }}
                >
                  {TARGET_CUSTOMERS.map((customer) => (
                    <span
                      key={customer}
                      style={{
                        fontSize: '0.8rem',
                        padding: '4px 10px',
                        borderRadius: 999,
                        border: '1px solid var(--border)',
                        background: '#0b0e0d',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {customer}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="bento-grid-4">
              {SYSTEM_COMPONENTS.map((comp) => (
                <article key={comp.name} className="bento-card">
                  <div className="bento-icon">
                    <ComponentIcon name={comp.icon} />
                  </div>
                  <h3>{comp.name}</h3>
                  <p>{comp.purpose}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="installation" className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-eyebrow">Production &amp; Installation</div>
              <h2 className="section-title">Five steps from assessment to handover.</h2>
              <p className="section-desc">
                Select any stage to review how SUNFLOW assesses sites, procures compatible hardware,
                and commissions systems safely.
              </p>
            </div>

            <WorkflowSection />
          </div>
        </section>

        <section id="business" className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-eyebrow">Startup Business Plan</div>
              <h2 className="section-title">Unit economics, team roles &amp; sales forecast.</h2>
              <p className="section-desc">
                Starting lean with a 4-person core team, contracted qualified technicians, and
                order-backed procurement to minimize inventory risk.
              </p>
            </div>

            <BusinessDashboard />

            <div className="bento-grid-4" style={{ marginTop: 18 }}>
              {FUNCTIONAL_AREAS.map((area) => (
                <article key={area.title} className="bento-card">
                  <h3>{area.title}</h3>
                  <p>{area.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="impact" className="section">
          <div className="container">
            <div className="section-head">
              <div className="section-eyebrow">Sustainability &amp; Roadmap</div>
              <h2 className="section-title">Responsible water use &amp; future growth.</h2>
              <p className="section-desc">
                Honest engineering means acknowledging weather limits, protecting groundwater, and
                planning smart upgrades only where customers can maintain them.
              </p>
            </div>

            <div className="two-col">
              {RISKS_AND_FUTURE.map((block) => (
                <div key={block.category} className="panel-card">
                  <h3>{block.category}</h3>
                  <ul className="clean-list">
                    {block.items.map((point) => (
                      <li key={point}>
                        <CheckIcon />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="panel-card" style={{ marginTop: 16 }}>
              <h3>Project References &amp; Educational Notes</h3>
              <ol className="ref-list" style={{ marginTop: 12 }}>
                {REFERENCES.map((ref) => (
                  <li key={ref.url}>
                    <a href={ref.url} target="_blank" rel="noreferrer">
                      {ref.label}
                    </a>
                  </li>
                ))}
                <li>
                  Cost and sales numbers shown are illustrative classroom estimates created for
                  educational purposes, not supplier quotations.
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section id="assessment" className="section">
          <div className="container">
            <div className="cta-box">
              <h2>Book a Farm or Nursery Site Assessment</h2>
              <p>
                We evaluate sunlight, water source, and pumping height before recommending a kit or
                quoting a price.
              </p>

              <form className="waitlist-form" onSubmit={handleAssessmentSubmit} noValidate>
                <input
                  ref={assessmentInputRef}
                  type="text"
                  className="waitlist-input"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="Email or phone number"
                  aria-label="Email or phone number"
                />
                <button type="submit" className="btn btn-primary">
                  Request Visit
                </button>
              </form>

              {formState.status !== 'idle' && (
                <div className={`form-feedback ${formState.status}`} role="status">
                  {formState.message}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="brand" style={{ fontSize: '0.92rem' }}>
            <span className="brand-mark" style={{ width: 24, height: 24 }}>
              <SunMark />
            </span>
            <span>SUNFLOW — Solar Irrigation Solutions</span>
          </div>

          <span>Smart Irrigation, Better Tomorrow • Project File Companion</span>
        </div>
      </footer>

      <ProjectCardModal open={projectModalOpen} onClose={() => setProjectModalOpen(false)} />
    </div>
  );
}

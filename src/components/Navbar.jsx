import { useState } from 'react';
import { MenuIcon, SunMark } from './Icons';

const NAV_LINKS = [
  { label: 'How It Works', href: '#system' },
  { label: 'Components', href: '#components' },
  { label: 'Installation', href: '#installation' },
  { label: 'Business Plan', href: '#business' },
  { label: 'Future & Impact', href: '#impact' },
];

export default function Navbar({ onOpenProjectModal, onBookAssessment }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#" className="brand">
          <span className="brand-mark">
            <SunMark />
          </span>
          <span>
            SUNFLOW <span className="brand-sub">/ Solar Irrigation</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onOpenProjectModal}
          >
            Project File
          </button>

          <button type="button" className="btn btn-primary btn-sm" onClick={onBookAssessment}>
            Site Check
          </button>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          {NAV_LINKS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { OWNER_PROFILE } from '../data/profile';

const NAV_ITEMS = [
  { to: '/', num: '01', label: 'Home' },
  { to: '/projects', num: '02', label: 'Projects' },
  { to: '/journal', num: '03', label: 'Journal' },
  { to: '/about', num: '04', label: 'About' },
  { to: '/contact', num: '05', label: 'Contact' },
];

export function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <div className="container site-header-inner">
          <Link to="/" className="brand-mark" aria-label="Sandy Syarif — Home">
            <span className="brand-mark-dot" aria-hidden="true" />
            <span>{OWNER_PROFILE.wordmark}</span>
            <span className="brand-mark-sub">/ 3D · WEB · SYSTEMS</span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                <span className="nav-link-num" aria-hidden="true">
                  {item.num}
                </span>
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            <span>{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-drawer"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `mobile-drawer-link ${isActive ? 'active' : ''}`
              }
            >
              <span>{item.label}</span>
              <span className="mono-label">{item.num}</span>
            </NavLink>
          ))}
          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
            <Link to="/journal/editor" className="btn btn-secondary" style={{ width: '100%' }}>
              Writing Workspace (Local Prototype)
            </Link>
          </div>
        </nav>
      )}

      <main id="main-content" className="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <span className="brand-mark" style={{ fontSize: '0.85rem' }}>
              <span className="brand-mark-dot" aria-hidden="true" />
              {OWNER_PROFILE.fullName}
            </span>
            <span className="mono-label">
              {OWNER_PROFILE.location} — Portfolio Prototype
            </span>
          </div>

          <div className="footer-links">
            <Link to="/projects">Projects</Link>
            <Link to="/journal">Journal</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/journal/editor" style={{ color: 'var(--accent)' }}>
              Writing Workspace
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

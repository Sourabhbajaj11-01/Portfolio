import { useEffect, useState } from 'react';
import { liveSocials, profile } from '../data/content.js';
import { scrollToId } from '../hooks/smoothScroll.js';
import { ThemeToggle } from '../components/ui.jsx';

export const NAV_ITEMS = [
  { id: 'overview', label: 'Overview' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Nav() {
  const [active, setActive] = useState('overview');
  const [open, setOpen] = useState(false);

  // Highlight the section currently in view.
  useEffect(() => {
    const els = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <header className="nav">
        <div className="container nav__inner">
          <a href="#top" className="nav__logo" onClick={(e) => go(e, 'top')} aria-label="Back to top">
            <span className="nav__logo-mark">{profile.initials}</span>
            <span>{profile.name.split(' ')[0]}</span>
          </a>

          <span className="badge nav__status">
            <span className="status-dot" />
            {profile.status}
          </span>

          <nav className="nav__links" aria-label="Primary">
            {NAV_ITEMS.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`nav__link ${active === n.id ? 'is-active' : ''}`}
                aria-current={active === n.id ? 'true' : undefined}
                onClick={(e) => go(e, n.id)}
              >
                {n.label}
              </a>
            ))}
          </nav>

          <div className="nav__right">
            <div className="nav__socials">
              {liveSocials.map((s) => (
                <a key={s.label} className="nav__social" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  {s.short}
                </a>
              ))}
            </div>
            <ThemeToggle />
            <button
              type="button"
              className="nav__menu-btn"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">
          {NAV_ITEMS.map((n, i) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)}>
              {n.label}
              <span className="label-caps">{String(i + 1).padStart(2, '0')}</span>
            </a>
          ))}
        </nav>
      )}
    </>
  );
}

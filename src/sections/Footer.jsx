import { profile } from '../data/content.js';
import { formatTime, useNow } from '../hooks/useNow.js';
import { scrollToId } from '../hooks/smoothScroll.js';
import { ArrowUp } from '../components/ui.jsx';

export default function Footer() {
  const now = useNow();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <div className="label-caps" style={{ color: 'var(--fg-highlight)' }}>Interdisciplinary Practice</div>
            <p className="body-sm" style={{ marginTop: 6 }}>Full Stack Engineering, Applied ML & Network Security</p>
          </div>
          <div className="footer__clocks label-code">
            <span>
              <span className="muted">IST </span>
              <span style={{ color: 'var(--fg-highlight)', fontVariantNumeric: 'tabular-nums' }}>{formatTime(now, 'Asia/Kolkata')}</span>
            </span>
            <span>
              <span className="muted">UTC </span>
              <span style={{ color: 'var(--fg-highlight)', fontVariantNumeric: 'tabular-nums' }}>{formatTime(now, 'UTC')}</span>
            </span>
          </div>
          <button type="button" className="btn btn--text" onClick={() => scrollToId('top')}>
            Back to apex <ArrowUp />
          </button>
        </div>
        <div className="footer__bottom label-caps">
          <span>© {now.getFullYear()} {profile.name}. All rights reserved.</span>
          <span>Built with React, Three.js & GLSL</span>
        </div>
      </div>
    </footer>
  );
}

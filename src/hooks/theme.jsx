import { createContext, useCallback, useContext, useState } from 'react';
import { flushSync } from 'react-dom';

const ThemeContext = createContext({ theme: 'dark', toggleTheme: () => {} });

function readInitialTheme() {
  if (typeof document === 'undefined') return 'dark';
  const attr = document.documentElement.getAttribute('data-theme');
  return attr === 'light' ? 'light' : 'dark'; // blue night is the default
}

function applyThemeToDocument(next) {
  document.documentElement.setAttribute('data-theme', next);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#050b18' : '#f3f6fc');
  try {
    localStorage.setItem('theme', next);
  } catch {
    /* storage can be blocked (private mode); the theme still switches */
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(readInitialTheme);

  /**
   * Switches theme with a circular reveal that grows out of the clicked element.
   * Uses the View Transitions API (Chrome, Edge, Safari 18+, Firefox 144+).
   * Older browsers and reduced-motion users get an instant switch.
   */
  const toggleTheme = useCallback(
    (event) => {
      const next = theme === 'light' ? 'dark' : 'light';
      const commit = () => {
        applyThemeToDocument(next);
        flushSync(() => setTheme(next));
      };

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || reduceMotion) {
        commit();
        return;
      }

      // Origin = centre of the clicked button (falls back to top-right corner).
      let x = window.innerWidth - 40;
      let y = 32;
      const target = event?.currentTarget;
      if (target && target.getBoundingClientRect) {
        const r = target.getBoundingClientRect();
        x = r.left + r.width / 2;
        y = r.top + r.height / 2;
      }
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      const transition = document.startViewTransition(commit);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
          );
        })
        .catch(() => {
          /* transition skipped — theme is already applied */
        });
    },
    [theme]
  );

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

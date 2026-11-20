import { Component, Suspense, lazy, useState } from 'react';
import { ThemeProvider, useTheme } from './hooks/theme.jsx';
import { useSmoothScroll } from './hooks/smoothScroll.js';
import Nav from './sections/Nav.jsx';
import Hero from './sections/Hero.jsx';
import Work from './sections/Work.jsx';
import Experience from './sections/Experience.jsx';
import Stack from './sections/Stack.jsx';
import Achievements from './sections/Achievements.jsx';
import Contact from './sections/Contact.jsx';
import Footer from './sections/Footer.jsx';

// The 3D background loads in its own chunk so the page text paints first.
const Background3D = lazy(() => import('./components/Background3D.jsx'));

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

class SilentBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn('3D background disabled:', err);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Page() {
  useSmoothScroll();
  const { theme } = useTheme();
  const [webgl] = useState(hasWebGL);
  const [reduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <>
      {webgl && (
        <SilentBoundary>
          <Suspense fallback={null}>
            <Background3D dark={theme === 'dark'} reduceMotion={reduceMotion} />
          </Suspense>
        </SilentBoundary>
      )}
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div id="top" />
      <Nav />
      <div className="page">
        <main id="main">
          <Hero />
          <Work />
          <Experience />
          <Stack />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Page />
    </ThemeProvider>
  );
}

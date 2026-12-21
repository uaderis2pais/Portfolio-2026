import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { KineticBackground } from './components/KineticBackground';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CredentialsPage } from './pages/CredentialsPage';

function getPageFromPath() {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  if (path.startsWith('/credenciales') || path.startsWith('/credentials')) {
    return 'credentials';
  }
  return 'home';
}

function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(getPageFromPath);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(getPageFromPath());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((page, sectionId = null) => {
    const targetPath = page === 'credentials' ? '/credenciales' : '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPage(page);

    if (page === 'credentials') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleCommandToggle = useCallback((mode) => {
    if (mode === 'toggle') {
      setCommandOpen((prev) => !prev);
    } else {
      setCommandOpen(false);
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#07080B] text-[#F4F4F2] font-sans overflow-x-clip">
      <Preloader onDone={() => setHeroReady(true)} />
      <KineticBackground />
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenCommand={() => setCommandOpen(true)}
      />
      <CommandPalette
        open={commandOpen}
        onClose={handleCommandToggle}
        onNavigate={navigateTo}
      />

      <AnimatePresence mode="wait">
        {currentPage === 'credentials' ? (
          <main key="credentials" className="relative z-10">
            <CredentialsPage onBack={() => navigateTo('home')} />
          </main>
        ) : (
          <div key="home" className="relative z-10">
            <main>
              <Hero ready={heroReady} />
              <Experience />
              <Projects />
              <Skills />
              <About onOpenCredentials={() => navigateTo('credentials')} />
            </main>
            <Contact />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

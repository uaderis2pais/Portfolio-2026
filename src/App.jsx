import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { KineticBackground } from './components/KineticBackground';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { CommandPalette } from './components/CommandPalette';
import { InteractiveMenuHub } from './components/InteractiveMenuHub';
import { FloatingMiniMenu } from './components/FloatingMiniMenu';
import { SectionFrame } from './components/SectionFrame';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { CredentialsPage } from './pages/CredentialsPage';

const PATH_TO_VIEW = {
  '/': 'menu',
  '/experiencia': 'experience',
  '/experience': 'experience',
  '/proyectos': 'projects',
  '/projects': 'projects',
  '/stack': 'skills',
  '/skills': 'skills',
  '/perfil': 'about',
  '/about': 'about',
  '/credenciales': 'credentials',
  '/credentials': 'credentials',
  '/contacto': 'contact',
  '/contact': 'contact',
};

const VIEW_TO_PATH = {
  menu: '/',
  experience: '/experiencia',
  projects: '/proyectos',
  skills: '/stack',
  about: '/perfil',
  credentials: '/credenciales',
  contact: '/contacto',
};

const HOTKEY_VIEWS = ['experience', 'projects', 'skills', 'about', 'credentials', 'contact'];

function getViewFromPath() {
  if (typeof window === 'undefined') return 'menu';
  const clean = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  return PATH_TO_VIEW[clean] || 'menu';
}

function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [activeView, setActiveView] = useState(getViewFromPath);

  useEffect(() => {
    const onPopState = () => {
      setActiveView(getViewFromPath());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((view) => {
    const nextView = VIEW_TO_PATH[view] ? view : 'menu';
    const targetPath = VIEW_TO_PATH[nextView];
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard shortcuts: 1-6 jump to section, Esc returns to interactive menu
  useEffect(() => {
    const onKeyDown = (e) => {
      if (commandOpen) return;
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'Escape' && activeView !== 'menu') {
        navigateTo('menu');
        return;
      }

      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 6) {
        navigateTo(HOTKEY_VIEWS[num - 1]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeView, commandOpen, navigateTo]);

  const handleCommandToggle = useCallback((mode) => {
    if (mode === 'toggle') {
      setCommandOpen((prev) => !prev);
    } else {
      setCommandOpen(false);
    }
  }, []);

  const renderSection = () => {
    switch (activeView) {
      case 'experience':
        return <Experience />;
      case 'projects':
        return <Projects />;
      case 'skills':
        return <Skills />;
      case 'about':
        return <About onOpenCredentials={() => navigateTo('credentials')} />;
      case 'credentials':
        return <CredentialsPage onBack={() => navigateTo('menu')} embedded />;
      case 'contact':
        return <Contact />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07080B] text-[#F4F4F2] font-sans overflow-x-clip">
      <Preloader onDone={() => setHeroReady(true)} />
      <KineticBackground />
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar
        activeView={activeView}
        onNavigate={navigateTo}
        onOpenCommand={() => setCommandOpen(true)}
      />
      <CommandPalette
        open={commandOpen}
        onClose={handleCommandToggle}
        onNavigate={navigateTo}
      />

      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {activeView === 'menu' ? (
            <InteractiveMenuHub
              key="menu"
              ready={heroReady}
              onSelectSection={navigateTo}
            />
          ) : (
            <SectionFrame
              key={activeView}
              sectionId={activeView}
              onBack={() => navigateTo('menu')}
              onSelectSection={navigateTo}
            >
              {renderSection()}
            </SectionFrame>
          )}
        </AnimatePresence>
      </main>

      {/* Shrunk Interactive Mini-Menu Dock when inside any section */}
      <AnimatePresence>
        {activeView !== 'menu' && (
          <FloatingMiniMenu
            activeSection={activeView}
            onSelectSection={navigateTo}
            onReturnToMenu={() => navigateTo('menu')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

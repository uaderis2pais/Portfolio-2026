import { useState, useCallback, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { KineticBackground } from './components/KineticBackground';
import { MinimalCursor } from './components/MinimalCursor';
import { Preloader } from './components/Preloader';
import { OnboardingTour } from './components/OnboardingTour';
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
import { soundEngine } from './lib/soundEngine';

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
  const [soundEnabled, setSoundEnabled] = useState(() => soundEngine.isEnabled());
  const [tourOpen, setTourOpen] = useState(false);

  // Trigger quick product tour automatically once on first visit to the main menu
  useEffect(() => {
    if (!heroReady || activeView !== 'menu') return;
    try {
      const seen = localStorage.getItem('portfolio_tour_seen_v1');
      if (!seen) {
        const timer = setTimeout(() => setTourOpen(true), 450);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore storage errors
    }
  }, [heroReady, activeView]);

  const handleFinishTour = useCallback(() => {
    setTourOpen(false);
    try {
      localStorage.setItem('portfolio_tour_seen_v1', '1');
    } catch {
      // ignore
    }
  }, []);

  const handleToggleSound = useCallback(() => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  }, []);

  // Global subtle UI sound delegation (hover ticks & soft clicks)
  useEffect(() => {
    let lastInteractiveEl = null;

    const onPointerOver = (e) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest('button, a, [role="button"]');
      if (!el || el === lastInteractiveEl) return;
      lastInteractiveEl = el;
      if (el.dataset.sound === 'none' || el.dataset.sound === 'custom') return;
      soundEngine.playHover();
    };

    const onPointerOut = (e) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest('button, a, [role="button"]');
      if (el && el === lastInteractiveEl) {
        const related = e.relatedTarget;
        if (!(related instanceof Element) || !el.contains(related)) {
          lastInteractiveEl = null;
        }
      }
    };

    const onPointerDown = (e) => {
      // Unlock Web Audio context on first user gesture
      soundEngine.ensureContext();
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest('button, a, [role="button"]');
      if (!el) return;
      if (el.dataset.sound === 'none' || el.dataset.sound === 'custom') return;
      soundEngine.playClick();
    };

    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('pointerout', onPointerOut, { passive: true });
    document.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => {
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('pointerout', onPointerOut);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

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
    soundEngine.playNavigate(nextView === 'menu' ? 'back' : 'enter');
    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard shortcuts: 1-6 jump to section, Esc returns to interactive menu
  useEffect(() => {
    const onKeyDown = (e) => {
      if (commandOpen || tourOpen) return;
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
  }, [activeView, commandOpen, tourOpen, navigateTo]);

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
      <MinimalCursor />
      <Preloader onDone={() => setHeroReady(true)} />
      <KineticBackground />
      <div className="noise-overlay" aria-hidden="true" />

      <Navbar
        activeView={activeView}
        onNavigate={navigateTo}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />
      <OnboardingTour open={tourOpen} onFinish={handleFinishTour} />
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
              onReplayTour={() => setTourOpen(true)}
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

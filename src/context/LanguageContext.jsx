import { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  es: {
    nav: {
      menu: "Menú",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Tecnologías",
      about: "Sobre mí",
      certifications: "Certificados",
      contact: "Contacto",
      cv: "CV",
      backToMenu: "Menú",
      nextSection: "Siguiente",
    },
    experience: {
      title: "Dónde estuve",
      titleItalic: "trabajando",
      subtitle: "Experiencia real construyendo y manteniendo productos en producción.",
    },
    projects: {
      title: "Cosas que",
      titleItalic: "construí",
      subtitle: "Una selección de proyectos web, móviles y experimentos con IA y mapas.",
      filters: {
        all: "Todos",
        fullstack: "Full Stack",
        frontend: "Web",
        "ai-impact": "IA & Social",
      },
      visitLive: "Ver sitio",
      inspectCase: "Cómo está hecho",
      architecture: "Arquitectura",
      challenges: "Lo más desafiante",
      features: "Qué incluye",
      close: "Cerrar",
    },
    skills: {
      title: "Con qué",
      titleItalic: "trabajo",
      subtitle: "Las herramientas que uso todos los días para armar apps web, móviles y backends.",
    },
    about: {
      title: "Un poco",
      titleItalic: "sobre mí",
      bio: "Soy Facundo, Analista en Sistemas recibido y cursando el último tramo (5.º año) de la Licenciatura en Sistemas en UADER. Me gusta construir software de punta a punta: desde diseñar bien la base de datos y las APIs hasta cuidar que la interfaz se sienta rápida y simple de usar.",
      educationTitle: "Estudios",
      languagesTitle: "Idiomas",
      howIWorkTitle: "Cómo trabajo",
      howIWorkBody:
        "Me siento cómodo en equipos ágiles, resolviendo problemas sin dar vueltas, comunicando claro y aprendiendo rápido cuando toca meterse en algo nuevo. Me importa hacerme cargo de punta a punta de lo que construyo.",
      seeCredentials: "Ver mi título y certificados",
    },
    certifications: {
      title: "Título y",
      titleItalic: "certificados",
      subtitle: "Mi diploma universitario de UADER y algunos cursos en IA, Python y ciberseguridad.",
      preview: "Ver",
      download: "PDF",
      backHome: "Volver al menú",
      allFilter: "Todos",
      degreeFilter: "Título",
      aiFilter: "IA & Python",
      secFilter: "Ciberseguridad",
    },
    contact: {
      title: "¿Charlamos?",
      titleItalic: "",
      subtitle:
        "Si tenés un proyecto en mente, buscás sumar a alguien Full Stack o simplemente querés conectar, escribime sin compromiso.",
      copyEmail: "Copiar mail",
      copied: "¡Copiado!",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "Tu email",
      messagePlaceholder: "Contame qué tenés en mente...",
      send: "Enviar",
      sending: "Enviando...",
      successTitle: "¡Listo, mensaje enviado!",
      successBody: "Gracias por escribir, te respondo apenas lo vea.",
      errorBody: "No se pudo enviar. Si querés escribime directo a facubpais@gmail.com.",
      footerNote: "Facundo Bautista Pais · Entre Ríos, Argentina",
    },
    command: {
      placeholder: "Ir a una sección...",
      navigation: "Secciones",
      actions: "Acciones",
      copyEmail: "Copiar facubpais@gmail.com",
      toggleLang: "Cambiar a English",
      downloadCv: "Descargar CV (PDF)",
      empty: "Sin resultados",
    },
  },
  en: {
    nav: {
      menu: "Menu",
      experience: "Experience",
      projects: "Projects",
      skills: "Tech",
      about: "About",
      certifications: "Certificates",
      contact: "Contact",
      cv: "CV",
      backToMenu: "Menu",
      nextSection: "Next",
    },
    experience: {
      title: "Where I've",
      titleItalic: "worked",
      subtitle: "Real-world experience building and shipping software to production.",
    },
    projects: {
      title: "Things I've",
      titleItalic: "built",
      subtitle: "A selection of web apps, mobile projects, and experiments with AI and maps.",
      filters: {
        all: "All",
        fullstack: "Full Stack",
        frontend: "Web",
        "ai-impact": "AI & Impact",
      },
      visitLive: "Visit site",
      inspectCase: "How it's built",
      architecture: "Architecture",
      challenges: "Toughest part",
      features: "Highlights",
      close: "Close",
    },
    skills: {
      title: "What I",
      titleItalic: "work with",
      subtitle: "The stack I reach for day to day to build web apps, mobile apps, and APIs.",
    },
    about: {
      title: "A bit",
      titleItalic: "about me",
      bio: "I'm Facundo, a graduated Systems Analyst currently in the 5th year of Information Systems at UADER. I enjoy building software end to end—from clean database models and APIs to fast, effortless interfaces.",
      educationTitle: "Education",
      languagesTitle: "Languages",
      howIWorkTitle: "How I work",
      howIWorkBody:
        "I like working in agile teams, keeping communication clear, solving problems pragmatically, and picking up new tools fast when a project calls for it.",
      seeCredentials: "View my degree & certificates",
    },
    certifications: {
      title: "Degree &",
      titleItalic: "certificates",
      subtitle: "My UADER university diploma along with courses in AI, Python, and cybersecurity.",
      preview: "View",
      download: "PDF",
      backHome: "Back to menu",
      allFilter: "All",
      degreeFilter: "Degree",
      aiFilter: "AI & Python",
      secFilter: "Cybersecurity",
    },
    contact: {
      title: "Let's talk",
      titleItalic: "",
      subtitle:
        "Have a project in mind, looking for a Full Stack dev, or just want to say hi? Drop me a line.",
      copyEmail: "Copy email",
      copied: "Copied!",
      namePlaceholder: "Your name",
      emailPlaceholder: "Your email",
      messagePlaceholder: "Tell me what you're building...",
      send: "Send",
      sending: "Sending...",
      successTitle: "Message sent!",
      successBody: "Thanks for reaching out—I'll get back to you soon.",
      errorBody: "Something went wrong. You can email me directly at facubpais@gmail.com.",
      footerNote: "Facundo Bautista Pais · Entre Ríos, Argentina",
    },
    command: {
      placeholder: "Jump to a section...",
      navigation: "Sections",
      actions: "Actions",
      copyEmail: "Copy facubpais@gmail.com",
      toggleLang: "Switch to Español",
      downloadCv: "Download CV (PDF)",
      empty: "No results",
    },
  },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio_lang');
      if (saved && ['es', 'en'].includes(saved)) {
        return saved;
      }
    }
    return 'es';
  });

  useEffect(() => {
    localStorage.setItem('portfolio_lang', language);
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'es' ? 'en' : 'es'));
  };

  const t = (path) => {
    return path.split('.').reduce(
      (obj, key) => (obj && obj[key] !== undefined ? obj[key] : path),
      translations[language]
    );
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

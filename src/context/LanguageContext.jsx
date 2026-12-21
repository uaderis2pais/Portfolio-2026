import { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  es: {
    nav: {
      menu: "Menú",
      experience: "Experiencia",
      projects: "Proyectos",
      skills: "Stack",
      about: "Perfil",
      certifications: "Credenciales",
      contact: "Contacto",
      cv: "Descargar CV",
      cmdHint: "Buscar o saltar...",
      backToMenu: "Volver al menú",
      selectSection: "Elegí una sección para explorar",
      nextSection: "Siguiente",
      escHint: "ESC para menú",
    },
    hero: {
      status: "Disponible para nuevos desafíos · Full Stack",
      eyebrow: "Analista en Sistemas · Desarrollador de Software",
      headlineTop: "Construyo software",
      headlineItalic: "resiliente",
      headlineBottom: "para producción.",
      description:
        "Desarrollador Full Stack y estudiante de 5.º año de Lic. en Sistemas (UADER). Diseño bases de datos, APIs, apps web/móviles con React, TypeScript, Node.js, Python y PostgreSQL e integro flujos con IA.",
      ctaPrimary: "Explorar proyectos",
      ctaSecondary: "Iniciar conversación",
      localTime: "Entre Ríos, AR",
      currentRoleLabel: "Rol Actual",
      currentRoleValue: "Full Stack @ Soo! Human",
      awardLabel: "Reconocimiento",
      awardValue: "2.º Puesto Desafío CiudadanIA",
      degreeLabel: "Título Obtenido",
      degreeValue: "Analista en Sistemas",
    },
    experience: {
      eyebrow: "01 / Experiencia Profesional",
      title: "Impacto en",
      titleItalic: "producción",
      subtitle:
        "Liderando migraciones cloud, seguridad de datos y flujos de ingeniería reales orientados a negocio.",
      diagramTitle: "Arquitectura migrada en vivo",
      diagramHint: "Hacé clic o pasá el cursor por cada nodo para inspeccionar la capa",
    },
    projects: {
      eyebrow: "02 / Casos de Estudio",
      title: "Proyectos",
      titleItalic: "seleccionados",
      subtitle:
        "Sistemas productivos, plataformas geoespaciales con IA y productos full stack con foco en arquitectura y experiencia.",
      filters: {
        all: "Todos",
        fullstack: "Full Stack & Geo",
        frontend: "Frontend & Commerce",
        "ai-impact": "IA & Impacto",
      },
      visitLive: "Ver en producción",
      inspectCase: "Ver arquitectura",
      architecture: "Arquitectura",
      challenges: "Desafío de Ingeniería",
      features: "Capacidades Clave",
      close: "Cerrar",
    },
    skills: {
      eyebrow: "03 / Arsenal Técnico",
      title: "Tecnologías &",
      titleItalic: "arquitectura",
      subtitle:
        "Herramientas con las que diseño, construyo, despliego y mantengo productos web y móviles en producción.",
    },
    about: {
      eyebrow: "04 / Perfil & Formación",
      title: "Ingeniería con",
      titleItalic: "propósito",
      bio: "Soy Analista en Sistemas recibido y curso el último tramo (5.º año) de la Licenciatura en Sistemas de Información en UADER - FCyT. Combino rigor en modelado de datos, APIs y contenedores Docker con obsesión por interfaces claras, rápidas y accesibles.",
      educationTitle: "Formación Académica",
      languagesTitle: "Idiomas",
      softTitle: "Cultura de Trabajo & Soft Skills",
    },
    certifications: {
      eyebrow: "Credenciales Verificadas",
      title: "Certificaciones",
      titleItalic: "continuas",
      subtitle:
        "Formación complementaria en desarrollo con IA en producción, Python y ciberseguridad aplicada.",
      preview: "Vista previa",
      download: "PDF",
      backHome: "Volver al portfolio",
      allFilter: "Todas",
      degreeFilter: "Título Oficial",
      aiFilter: "IA & Python",
      secFilter: "Ciberseguridad",
      bannerTitle: "Título Universitario + 6 Certificaciones",
      bannerDesc: "Diploma oficial de Analista de Sistemas (UADER), IA en producción, Python y ciberseguridad aplicada.",
      bannerCta: "Abrir página de credenciales",
    },
    contact: {
      eyebrow: "05 / Contacto Directo",
      title: "¿Construimos algo",
      titleItalic: "memorable?",
      subtitle:
        "Abierto a oportunidades Full Stack, proyectos freelance de alto impacto y colaboración en productos con IA.",
      copyEmail: "Copiar email",
      copied: "¡Email copiado!",
      namePlaceholder: "Tu nombre",
      emailPlaceholder: "tu@email.com",
      messagePlaceholder: "Contame sobre el proyecto, equipo o desafío...",
      send: "Enviar mensaje",
      sending: "Enviando...",
      successTitle: "Mensaje recibido",
      successBody: "Gracias por escribir. Te respondo a la brevedad.",
      errorBody: "Hubo un problema al enviar. Podés escribirme directo a facubpais@gmail.com.",
      footerNote: "Diseñado y desarrollado por Facundo Bautista Pais · 2026",
    },
    command: {
      placeholder: "Escribí un comando o sección...",
      navigation: "Navegación",
      actions: "Acciones Rápidas",
      copyEmail: "Copiar facubpais@gmail.com",
      toggleLang: "Cambiar idioma a English",
      downloadCv: "Descargar CV (PDF)",
      empty: "Sin resultados",
    },
  },
  en: {
    nav: {
      menu: "Menu",
      experience: "Experience",
      projects: "Projects",
      skills: "Stack",
      about: "Profile",
      certifications: "Credentials",
      contact: "Contact",
      cv: "Download CV",
      cmdHint: "Search or jump...",
      backToMenu: "Back to menu",
      selectSection: "Select a section to explore",
      nextSection: "Next",
      escHint: "ESC for menu",
    },
    hero: {
      status: "Open to new challenges · Full Stack",
      eyebrow: "Systems Analyst · Software Developer",
      headlineTop: "I engineer",
      headlineItalic: "resilient",
      headlineBottom: "production software.",
      description:
        "Full Stack Developer & 5th-year Information Systems student (UADER). I design databases, APIs, and production web/mobile apps with React, TypeScript, Node.js, Python, PostgreSQL, and AI workflows.",
      ctaPrimary: "Explore work",
      ctaSecondary: "Start a conversation",
      localTime: "Entre Ríos, AR",
      currentRoleLabel: "Current Role",
      currentRoleValue: "Full Stack @ Soo! Human",
      awardLabel: "Recognition",
      awardValue: "2nd Place Desafío CiudadanIA",
      degreeLabel: "Degree Earned",
      degreeValue: "Systems Analyst",
    },
    experience: {
      eyebrow: "01 / Professional Experience",
      title: "Production",
      titleItalic: "impact",
      subtitle:
        "Leading cloud migrations, database security, and real-world engineering workflows.",
      diagramTitle: "Migrated live architecture",
      diagramHint: "Click or hover any node to inspect the production layer",
    },
    projects: {
      eyebrow: "02 / Selected Work",
      title: "Featured",
      titleItalic: "case studies",
      subtitle:
        "Production platforms, geospatial AI systems, and full-stack products engineered for clarity and scale.",
      filters: {
        all: "All",
        fullstack: "Full Stack & Geo",
        frontend: "Frontend & Commerce",
        "ai-impact": "AI & Impact",
      },
      visitLive: "Visit live site",
      inspectCase: "Architecture",
      architecture: "Architecture",
      challenges: "Engineering Challenge",
      features: "Key Capabilities",
      close: "Close",
    },
    skills: {
      eyebrow: "03 / Technical Arsenal",
      title: "Stack &",
      titleItalic: "architecture",
      subtitle:
        "The core technologies I rely on to architect, build, deploy, and scale production web and mobile software.",
    },
    about: {
      eyebrow: "04 / Profile & Education",
      title: "Engineering with",
      titleItalic: "purpose",
      bio: "Graduated Systems Analyst currently in the 5th year of the Information Systems Licentiate at UADER - FCyT. I combine strong foundations in relational modeling, APIs, and Docker with craft for fast, accessible user interfaces.",
      educationTitle: "Academic Background",
      languagesTitle: "Languages",
      softTitle: "Work Culture & Soft Skills",
    },
    certifications: {
      eyebrow: "Verified Credentials",
      title: "Continuous",
      titleItalic: "certifications",
      subtitle:
        "Specialized credentials in production AI engineering, Python automation, and applied cybersecurity.",
      preview: "Preview",
      download: "PDF",
      backHome: "Back to portfolio",
      allFilter: "All",
      degreeFilter: "Official Degree",
      aiFilter: "AI & Python",
      secFilter: "Cybersecurity",
      bannerTitle: "University Degree + 6 Certifications",
      bannerDesc: "Official Systems Analyst Diploma (UADER), production AI, Python workflows, and applied cybersecurity.",
      bannerCta: "Open credentials page",
    },
    contact: {
      eyebrow: "05 / Direct Contact",
      title: "Let's build something",
      titleItalic: "memorable.",
      subtitle:
        "Open to Full Stack roles, high-impact freelance builds, and AI-powered product collaborations.",
      copyEmail: "Copy email",
      copied: "Email copied!",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@email.com",
      messagePlaceholder: "Tell me about the product, team, or challenge...",
      send: "Send message",
      sending: "Sending...",
      successTitle: "Message received",
      successBody: "Thanks for reaching out. I'll get back to you shortly.",
      errorBody: "Something went wrong. Feel free to email me directly at facubpais@gmail.com.",
      footerNote: "Designed & engineered by Facundo Bautista Pais · 2026",
    },
    command: {
      placeholder: "Type a command or jump to section...",
      navigation: "Navigation",
      actions: "Quick Actions",
      copyEmail: "Copy facubpais@gmail.com",
      toggleLang: "Switch language to Español",
      downloadCv: "Download CV (PDF)",
      empty: "No matching commands",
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

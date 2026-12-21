export const profileInfo = {
  name: "Facundo Bautista Pais",
  shortName: "FACUNDO PAIS",
  email: "facubpais@gmail.com",
  phone: "+54 9 3442 668753",
  phoneHref: "https://wa.me/5493442668753",
  location: {
    es: "Concepción del Uruguay, Entre Ríos",
    en: "Concepción del Uruguay, Entre Ríos, AR",
  },
  github: "https://github.com/uaderis2pais",
  linkedin: "https://www.linkedin.com/in/facundo-bautista-pais-1a65a62ba/",
  cvUrl: "/Facundo_Bautista_Pais_CV2026.pdf",
  formspreeEndpoint: "https://formspree.io/f/mnjgbjwj",
};

export const experienceData = {
  es: [
    {
      id: "soo-human",
      role: "Full Stack Developer",
      company: "Soo! Human",
      url: "https://www.soo-human.com.ar/",
      period: "09/2026 — Actualidad",
      location: "Paraná, Entre Ríos · Remoto",
      summary:
        "Plataforma de experiencias, charlas y eventos presenciales y online. Me encargué de llevar el producto a infraestructura propia en producción y ordenar todo el flujo técnico.",
      highlights: [
        {
          id: "migration",
          title: "Migración completa desde Base44 a Vercel + Supabase",
          detail:
            "Pasé toda la plataforma a infraestructura propia con PostgreSQL, políticas de seguridad RLS, autenticación, storage y configuración de DNS.",
        },
        {
          id: "engineering",
          title: "Panel admin, roles, QR y flujo de trabajo",
          detail:
            "Armé la especificación (SRS v1.0.0), tablero en GitHub, entorno de staging y code reviews. Desarrollé el panel administrativo con admisión de facilitadores y control de asistencia por QR.",
        },
        {
          id: "integrations",
          title: "Pagos, notificaciones y automatizaciones",
          detail:
            "Integré suscripciones y webhooks de Mercado Pago, notificaciones Web Push (PWA/VAPID), mails transaccionales con Resend y tareas programadas.",
        },
      ],
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Vercel",
        "Supabase",
        "PostgreSQL",
        "Mercado Pago",
        "Resend",
        "Web Push",
      ],
    },
  ],
  en: [
    {
      id: "soo-human",
      role: "Full Stack Developer",
      company: "Soo! Human",
      url: "https://www.soo-human.com.ar/",
      period: "09/2026 — Present",
      location: "Paraná, Entre Ríos · Remote",
      summary:
        "Platform for local and online experiences, talks, and events. I led the migration to owned production infrastructure and shaped the day-to-day engineering workflow.",
      highlights: [
        {
          id: "migration",
          title: "Full migration from Base44 to Vercel + Supabase",
          detail:
            "Moved the entire platform to owned infrastructure with PostgreSQL, Row Level Security (RLS), Auth, Storage, and custom DNS.",
        },
        {
          id: "engineering",
          title: "Admin panel, roles, QR attendance & workflow",
          detail:
            "Set up SRS v1.0.0, GitHub Kanban, staging, and code reviews. Built the admin suite for facilitator onboarding, role permissions, and QR check-in.",
        },
        {
          id: "integrations",
          title: "Payments, push notifications & automations",
          detail:
            "Integrated Mercado Pago subscriptions and webhooks, PWA Web Push notifications (VAPID), transactional emails with Resend, and scheduled jobs.",
        },
      ],
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Vercel",
        "Supabase",
        "PostgreSQL",
        "Mercado Pago",
        "Resend",
        "Web Push",
      ],
    },
  ],
};

export const projectsData = {
  es: [
    {
      id: "via-libre",
      title: "Vía Libre",
      subtitle: "Accesibilidad urbana con IA multimodal y rutas en PostGIS",
      filterKey: "fullstack",
      period: "2026",
      award: "2.º Puesto · Desafío CiudadanIA",
      interactiveVisual: "vialibre",
      desc: "Junto al equipo Entre IA armamos una app móvil para reportar obstáculos urbanos con IA multimodal y un dashboard municipal para priorizar reparaciones y calcular rutas accesibles en tiempo real.",
      architecture:
        "App móvil en React Native (Expo) + web municipal en React y Vite. Backend en Node.js y Express conectado a Supabase y PostgreSQL con PostGIS y pgRouting.",
      challenges:
        "Recalcular rutas accesibles en vivo evitando obstáculos reportados sobre el grafo vial y ordenar reparaciones por gravedad y antigüedad.",
      features: [
        "Reportes ciudadanos asistidos por IA multimodal",
        "Rutas accesibles en tiempo real evitando obstáculos (pgRouting)",
        "Consultas geoespaciales con PostGIS",
        "Priorización municipal por gravedad y tiempo",
      ],
      tags: ["React Native", "React", "Node.js", "Supabase", "PostGIS", "pgRouting"],
      link: null,
    },
    {
      id: "amargo-y-dulce",
      title: "Amargo y Dulce",
      subtitle: "E-commerce completo de chocolatería artesanal",
      filterKey: "fullstack",
      period: "2025 — 2026",
      desc: "Tienda online hecha desde cero para cajas de bombones: catálogo, carrito, reseñas, pagos con Mercado Pago y panel admin para stock y envíos.",
      architecture:
        "SPA en React, Vite y Tailwind conectada a una API REST en Node.js y Express sobre PostgreSQL con Raw SQL y triggers nativos.",
      challenges:
        "Manejar stock atómico sin ORM usando triggers en PostgreSQL (Neon), login híbrido JWT + Google OAuth y webhooks de Mercado Pago.",
      features: [
        "Login con JWT y Google OAuth 2.0",
        "Control de stock con triggers nativos en PostgreSQL",
        "Pagos y webhooks con Mercado Pago",
        "Mails automáticos y panel de pedidos",
      ],
      tags: ["React", "Node.js", "Express", "PostgreSQL", "Mercado Pago"],
      gallery: ["/homeAyD.PNG", "/tiendaAyD.PNG", "/carritoAyD.PNG", "/LoginAyD.PNG"],
      link: "https://amargo-y-dulce-ktu3.vercel.app/",
    },
    {
      id: "perez-muebles",
      title: "Pérez Muebles & Colchones",
      subtitle: "Tienda online de fábrica con precios dinámicos y SEO local",
      filterKey: "fullstack",
      period: "2026",
      interactiveVisual: "perezmuebles",
      desc: "Tienda online para una fábrica y mueblería de Concepción del Uruguay. Permite armar el pedido online viendo al instante el 20% OFF en efectivo o hasta 6 cuotas sin interés.",
      architecture:
        "Frontend en React y Vite conectado a Neon PostgreSQL, políticas CSP estrictas, SEO local con geo-tags y cierre de pedido por WhatsApp.",
      challenges:
        "Mantener el catálogo rápido con precios dinámicos (efectivo vs. cuotas), cabeceras de seguridad CSP y buen posicionamiento local en Google.",
      features: [
        "Catálogo de muebles, sommiers y colchones",
        "Cálculo en vivo de 20% OFF efectivo y 6 cuotas sin interés",
        "Base en Neon PostgreSQL y checkout por WhatsApp",
        "SEO técnico local y cabeceras CSP",
      ],
      tags: ["React", "Vite", "Tailwind CSS", "Neon DB", "SEO Local"],
      link: "https://www.perezmueblesycolchones.com.ar/",
    },
    {
      id: "gordo-club",
      title: "GORDO Club & Tailandia",
      subtitle: "Web dual-brand para alfajores artesanales y helados en rollo",
      filterKey: "frontend",
      period: "2026",
      interactiveVisual: "gordoclub",
      desc: "Sitio interactivo con doble identidad para GORDO Club (alfajores artesanales) y GORDO Tailandia (helados en rollo hechos al momento), pensado para pedir en 3 pasos desde el celular.",
      architecture:
        "Frontend liviano con diseño split-screen interactivo, dos paletas bien marcadas y flujo rápido de pedidos mobile-first en Vercel.",
      challenges:
        "Convivir dos marcas bien distintas y coloridas en una misma web sin perder claridad ni velocidad de carga.",
      features: [
        "Experiencia interactiva entre GORDO Club y GORDO Tailandia",
        "Flujo de pedido simple en 3 pasos",
        "Identidad visual a medida y mobile-first",
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "UI Design", "Vercel"],
      link: "https://gordoclub-brown.vercel.app/",
    },
    {
      id: "pet-dav",
      title: "PET DAV & Conectad@s",
      subtitle: "CAD por voz en Python para FreeCAD e inclusión digital (UADER)",
      filterKey: "ai-impact",
      period: "2026 — Actualidad",
      interactiveVisual: "petdav",
      desc: "Prácticas educativas en UADER con dos frentes: diccionarios de comandos en Python para manejar FreeCAD por voz (accesibilidad para movilidad reducida) y talleres digitales para jóvenes.",
      architecture:
        "Diccionarios estructurados en Python integrados a FreeCAD para traducir comandos de voz en acciones 3D, junto a módulos prácticos de capacitación digital.",
      challenges:
        "Armar comandos de voz claros y extensibles en Python para modelar en 3D sin depender del mouse ni el teclado.",
      features: [
        "Diccionarios de voz en Python para FreeCAD",
        "Pensado para personas con movilidad reducida",
        "Talleres de habilidades digitales básicas (Conectad@s)",
      ],
      tags: ["Python", "FreeCAD", "Accesibilidad", "UADER"],
      link: null,
    },
  ],
  en: [
    {
      id: "via-libre",
      title: "Vía Libre",
      subtitle: "Urban accessibility with multimodal AI & PostGIS routing",
      filterKey: "fullstack",
      period: "2026",
      award: "2nd Place · Desafío CiudadanIA",
      interactiveVisual: "vialibre",
      desc: "Built with Team Entre IA: a mobile app to report urban obstacles using multimodal AI plus a municipal dashboard that prioritizes repairs and computes accessible routes in real time.",
      architecture:
        "React Native (Expo) mobile app + React/Vite municipal dashboard backed by Node.js, Express, Supabase, PostGIS, and pgRouting.",
      challenges:
        "Rerouting accessible paths live around reported hazards and ranking municipal repairs by severity and age.",
      features: [
        "Citizen reports classified with multimodal AI",
        "Live accessible routing avoiding hazards (pgRouting)",
        "Geospatial queries powered by PostGIS",
        "Municipal repair priority ranking",
      ],
      tags: ["React Native", "React", "Node.js", "Supabase", "PostGIS", "pgRouting"],
      link: null,
    },
    {
      id: "amargo-y-dulce",
      title: "Amargo y Dulce",
      subtitle: "Full-stack artisanal chocolate e-commerce",
      filterKey: "fullstack",
      period: "2025 — 2026",
      desc: "End-to-end online store built from scratch for artisanal chocolate boxes: catalog, cart, reviews, Mercado Pago checkout, and an admin panel for stock and shipping.",
      architecture:
        "React + Vite + Tailwind SPA talking to a Node.js + Express REST API on PostgreSQL with Raw SQL and native triggers.",
      challenges:
        "Atomic stock handling without an ORM using PostgreSQL triggers (Neon), hybrid JWT + Google OAuth login, and Mercado Pago webhooks.",
      features: [
        "JWT & Google OAuth 2.0 login",
        "Atomic stock control with PostgreSQL triggers",
        "Mercado Pago checkout & webhooks",
        "Automated emails & order dashboard",
      ],
      tags: ["React", "Node.js", "Express", "PostgreSQL", "Mercado Pago"],
      gallery: ["/homeAyD.PNG", "/tiendaAyD.PNG", "/carritoAyD.PNG", "/LoginAyD.PNG"],
      link: "https://amargo-y-dulce-ktu3.vercel.app/",
    },
    {
      id: "perez-muebles",
      title: "Pérez Muebles & Colchones",
      subtitle: "Factory furniture storefront with live pricing & local SEO",
      filterKey: "fullstack",
      period: "2026",
      interactiveVisual: "perezmuebles",
      desc: "Online store for a furniture and mattress factory in Concepción del Uruguay. Customers build orders online with live 20% cash discount and 6 interest-free installment pricing.",
      architecture:
        "React & Vite frontend backed by Neon PostgreSQL, strict CSP headers, local GEO SEO, and WhatsApp order checkout.",
      challenges:
        "Keeping a large catalog fast with dynamic cash-vs-installment pricing, strict CSP security headers, and strong local SEO.",
      features: [
        "Furniture, sofa, and mattress catalog",
        "Live 20% cash discount & 6 interest-free installments",
        "Neon PostgreSQL backend & WhatsApp checkout",
        "Local technical SEO & hardened CSP",
      ],
      tags: ["React", "Vite", "Tailwind CSS", "Neon DB", "Local SEO"],
      link: "https://www.perezmueblesycolchones.com.ar/",
    },
    {
      id: "gordo-club",
      title: "GORDO Club & Tailandia",
      subtitle: "Dual-brand site for artisanal alfajores & rolled ice cream",
      filterKey: "frontend",
      period: "2026",
      interactiveVisual: "gordoclub",
      desc: "Interactive dual-brand site for GORDO Club (artisanal alfajores) and GORDO Tailandia (made-to-order rolled ice cream), designed for quick 3-step mobile ordering.",
      architecture:
        "Lightweight split-screen interactive frontend with two bold brand palettes and a mobile-first ordering flow on Vercel.",
      challenges:
        "Blending two distinct, colorful identities in a single page while keeping it clear and fast.",
      features: [
        "Interactive split between GORDO Club & GORDO Tailandia",
        "Simple 3-step ordering flow",
        "Custom visual identity, mobile-first",
      ],
      tags: ["HTML5", "CSS3", "JavaScript", "UI Design", "Vercel"],
      link: "https://gordoclub-brown.vercel.app/",
    },
    {
      id: "pet-dav",
      title: "PET DAV & Conectad@s",
      subtitle: "Voice CAD in Python for FreeCAD & digital inclusion (UADER)",
      filterKey: "ai-impact",
      period: "2026 — Present",
      interactiveVisual: "petdav",
      desc: "University community projects at UADER: Python voice-command dictionaries to control FreeCAD hands-free for reduced mobility, plus basic digital skills workshops for youth.",
      architecture:
        "Structured Python command dictionaries hooked into FreeCAD to turn speech into 3D modeling actions, alongside practical digital literacy classes.",
      challenges:
        "Designing clear, extensible Python voice grammars so users can model in 3D without mouse or keyboard.",
      features: [
        "Python voice command dictionaries for FreeCAD",
        "Accessibility-first design for reduced mobility",
        "Digital literacy workshops (Conectad@s)",
      ],
      tags: ["Python", "FreeCAD", "Accessibility", "UADER"],
      link: null,
    },
  ],
};

export const skillsMatrix = {
  es: [
    {
      id: "frontend",
      title: "Frontend & Mobile",
      items: ["React", "React Native (Expo)", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "HTML5 & CSS3", "PWA / Web Push"],
    },
    {
      id: "backend",
      title: "Backend & APIs",
      items: ["Node.js", "Express", "Python", "APIs REST", "JWT & OAuth", "Mercado Pago", "Webhooks", "Resend"],
    },
    {
      id: "data",
      title: "Bases de datos & Mapas",
      items: ["PostgreSQL", "PostGIS", "pgRouting", "Supabase (RLS / Auth / Storage)", "SQL", "MySQL", "MongoDB", "Redis"],
    },
    {
      id: "devops",
      title: "Cloud & Flujo",
      items: ["Docker", "Vercel", "Base44", "Git & GitHub", "Staging & Code Reviews", "DNS", "Scrum / Kanban", "Flujos con IA"],
    },
  ],
  en: [
    {
      id: "frontend",
      title: "Frontend & Mobile",
      items: ["React", "React Native (Expo)", "TypeScript", "JavaScript", "Vite", "Tailwind CSS", "HTML5 & CSS3", "PWA / Web Push"],
    },
    {
      id: "backend",
      title: "Backend & APIs",
      items: ["Node.js", "Express", "Python", "REST APIs", "JWT & OAuth", "Mercado Pago", "Webhooks", "Resend"],
    },
    {
      id: "data",
      title: "Databases & Geo",
      items: ["PostgreSQL", "PostGIS", "pgRouting", "Supabase (RLS / Auth / Storage)", "SQL", "MySQL", "MongoDB", "Redis"],
    },
    {
      id: "devops",
      title: "Cloud & Workflow",
      items: ["Docker", "Vercel", "Base44", "Git & GitHub", "Staging & Code Reviews", "DNS", "Scrum / Kanban", "AI Workflows"],
    },
  ],
};

export const certificationsData = {
  es: [
    {
      title: "Analista de Sistemas",
      issuer: "Universidad Autónoma de Entre Ríos (UADER — FCyT)",
      year: "2026",
      category: "degree",
      featured: true,
      subtitle: "Título Universitario Oficial · Res. Ministerial N.º 1610/15 ME",
      description:
        "Carrera finalizada el 7 de mayo de 2026 en la Facultad de Ciencia y Tecnología (UADER). Diploma oficial con firma digital del Ministerio de Capital Humano.",
      file: "/Diploma-Analista-de-Sistemas-UADER.pdf",
      imagePreview: "/diploma-analista-preview.png",
    },
    {
      title: "Desarrollo con IA: de 0 a Producción",
      issuer: "BIG school",
      year: "2026",
      category: "ai",
      file: "/Certificado-Facundo-Baustista-Pais-f75a7a2t.pdf",
      imagePreview: "/IA desde 0 a prodquccion certificado.PNG",
    },
    {
      title: "Ciberseguridad y Hacking Ético",
      issuer: "BIG school",
      year: "2026",
      category: "security",
      file: "/Certificado-Facundo-Baustista-Pais-orehsf8b.pdf",
      imagePreview: "/hacking etico certificado.PNG",
    },
    {
      title: "Junior Cybersecurity Analyst Career Path",
      issuer: "Cisco",
      year: "2025",
      category: "security",
      file: "/JuniorCybersecurityAnalystUpdate20251125-30-hyju9v.pdf",
      imagePreview: "/Junior ciberseguridad certificado.PNG",
    },
    {
      title: "Cursor con Python: desarrollo inteligente con IA",
      issuer: "Santander Open Academy",
      year: "2025",
      category: "ai",
      file: "/1986_facubpais@gmail.com.pdf",
      imagePreview: "/cursor con Python certificado.PNG",
    },
    {
      title: "Google: Inteligencia Artificial y Productividad",
      issuer: "Santander Open Academy",
      year: "2025",
      category: "ai",
      file: "/787_facubpais@gmail.com.pdf",
      imagePreview: "/IA y productividad certificado.PNG",
    },
    {
      title: "Introducción a la Ciberseguridad",
      issuer: "Cisco",
      year: "2025",
      category: "security",
      file: "/I2CSUpdate20250920-30-pn0w7y.pdf",
      imagePreview: "/Introduccion a ciberseguridad certificado.PNG",
    },
  ],
  en: [
    {
      title: "Systems Analyst",
      issuer: "Universidad Autónoma de Entre Ríos (UADER — FCyT)",
      year: "2026",
      category: "degree",
      featured: true,
      subtitle: "Official University Degree · Ministerial Res. No. 1610/15 ME",
      description:
        "Completed May 7, 2026 at the Faculty of Science and Technology (UADER). Official digitally signed university diploma.",
      file: "/Diploma-Analista-de-Sistemas-UADER.pdf",
      imagePreview: "/diploma-analista-preview.png",
    },
    {
      title: "AI Development: From 0 to Production",
      issuer: "BIG school",
      year: "2026",
      category: "ai",
      file: "/Certificado-Facundo-Baustista-Pais-f75a7a2t.pdf",
      imagePreview: "/IA desde 0 a prodquccion certificado.PNG",
    },
    {
      title: "Cybersecurity & Ethical Hacking",
      issuer: "BIG school",
      year: "2026",
      category: "security",
      file: "/Certificado-Facundo-Baustista-Pais-orehsf8b.pdf",
      imagePreview: "/hacking etico certificado.PNG",
    },
    {
      title: "Junior Cybersecurity Analyst Career Path",
      issuer: "Cisco",
      year: "2025",
      category: "security",
      file: "/JuniorCybersecurityAnalystUpdate20251125-30-hyju9v.pdf",
      imagePreview: "/Junior ciberseguridad certificado.PNG",
    },
    {
      title: "Cursor with Python: Smart AI Development",
      issuer: "Santander Open Academy",
      year: "2025",
      category: "ai",
      file: "/1986_facubpais@gmail.com.pdf",
      imagePreview: "/cursor con Python certificado.PNG",
    },
    {
      title: "Google: Artificial Intelligence & Productivity",
      issuer: "Santander Open Academy",
      year: "2025",
      category: "ai",
      file: "/787_facubpais@gmail.com.pdf",
      imagePreview: "/IA y productividad certificado.PNG",
    },
    {
      title: "Introduction to Cybersecurity",
      issuer: "Cisco",
      year: "2025",
      category: "security",
      file: "/I2CSUpdate20250920-30-pn0w7y.pdf",
      imagePreview: "/Introduccion a ciberseguridad certificado.PNG",
    },
  ],
};

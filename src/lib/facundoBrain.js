// Zero-cost local conversational engine speaking in first person as Facundo.
// Used seamlessly when no API key is configured or as an instant resilient fallback.

function normalize(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

const INTENTS = [
  {
    id: 'greeting',
    keywords: ['hola', 'buenas', 'hey', 'hello', 'hi', 'que tal', 'como andas', 'todo bien', 'saludos'],
    weight: 1,
    replyEs:
      '¡Todo bien por acá! Soy Facu (bueno, mi versión mini del portfolio). Preguntame lo que quieras sobre mi laburo en Soo! Human, mis proyectos, mi stack o cómo contactarme.',
    replyEn:
      "Hey! I'm Facu (well, my mini portfolio version). Ask me anything about my work at Soo! Human, my projects, stack, or how to get in touch.",
  },
  {
    id: 'soohuman',
    keywords: [
      'soo', 'human', 'trabajo', 'laburo', 'laburas', 'trabajas', 'experiencia', 'actual',
      'empresa', 'base44', 'migracion', 'qr', 'work', 'experience', 'job', 'current',
    ],
    weight: 2,
    actionSection: 'experience',
    replyEs:
      'Actualmente laburo como Full Stack Developer en Soo! Human (soo-human.com.ar). Lideré la migración completa desde Base44 a infraestructura propia en Vercel + Supabase/PostgreSQL con RLS, armé el panel admin con roles y asistencia por QR, e integré Mercado Pago, Web Push (VAPID) y Resend.',
    replyEn:
      "I'm currently a Full Stack Developer at Soo! Human (soo-human.com.ar). I led the full migration from Base44 to owned infra on Vercel + Supabase/PostgreSQL with RLS, built the admin panel with roles & QR attendance, and wired up Mercado Pago webhooks, Web Push (VAPID), and Resend.",
  },
  {
    id: 'vialibre',
    keywords: ['via libre', 'vialibre', 'ciudadania', 'premio', 'puesto', 'postgis', 'pgrouting', 'mapa', 'rutas', 'accesibilidad', 'entre ia'],
    weight: 3,
    actionSection: 'projects',
    replyEs:
      'Con Vía Libre sacamos el 2.º puesto en el Desafío CiudadanIA junto al equipo Entre IA. Es una app en React Native (Expo) para reportar obstáculos urbanos con IA multimodal y un dashboard municipal que recalcula rutas accesibles en vivo usando PostGIS y pgRouting.',
    replyEn:
      'Vía Libre won 2nd place at Desafío CiudadanIA with Team Entre IA. It pairs a React Native (Expo) app for multimodal AI hazard reporting with a municipal dashboard that calculates live accessible routes using PostGIS and pgRouting.',
  },
  {
    id: 'amargo',
    keywords: ['amargo', 'dulce', 'chocolate', 'bombones', 'ecommerce', 'e-commerce'],
    weight: 3,
    actionSection: 'projects',
    replyEs:
      'Amargo y Dulce es un e-commerce completo de chocolatería artesanal que armé desde cero: React + Node.js/Express + PostgreSQL usando Raw SQL y triggers nativos para el stock, login híbrido con JWT y Google OAuth 2.0, y webhooks de Mercado Pago.',
    replyEn:
      'Amargo y Dulce is a full-stack artisanal chocolate e-commerce built from scratch with React, Node.js/Express, PostgreSQL (Raw SQL & native triggers), hybrid JWT + Google OAuth, and Mercado Pago webhooks.',
  },
  {
    id: 'perez',
    keywords: ['perez', 'muebles', 'colchones', 'muebleria', 'sommier', 'cuotas'],
    weight: 3,
    actionSection: 'projects',
    replyEs:
      'Para Pérez Muebles & Colchones armé su tienda online de fábrica en Concepción del Uruguay con catálogo conectado a Neon PostgreSQL, precios dinámicos (20% OFF efectivo y 6 cuotas sin interés), SEO local y cabeceras CSP estrictas.',
    replyEn:
      'For Pérez Muebles & Colchones I built a factory storefront backed by Neon PostgreSQL with live pricing (20% cash discount & 6 interest-free installments), local SEO, strict CSP, and WhatsApp checkout.',
  },
  {
    id: 'gordo',
    keywords: ['gordo', 'alfajor', 'alfajores', 'helado', 'helados', 'tailandia', 'rollo'],
    weight: 3,
    actionSection: 'projects',
    replyEs:
      'GORDO Club & Tailandia es una web dual-brand que diseñé para dos propuestas en un mismo lugar: alfajores artesanales y helados en rollo hechos al momento, con estética split-screen y pedido rápido en 3 pasos.',
    replyEn:
      'GORDO Club & Tailandia is a dual-brand split-screen site for artisanal alfajores and made-to-order rolled ice cream, built around a fast 3-step mobile ordering flow.',
  },
  {
    id: 'petdav',
    keywords: ['pet', 'dav', 'freecad', 'voz', 'cad', 'conectados', 'territorial', 'movilidad'],
    weight: 3,
    actionSection: 'projects',
    replyEs:
      'En PET DAV (UADER) desarrollo diccionarios de comandos en Python para manejar FreeCAD por voz, pensando en accesibilidad para personas con movilidad reducida. Y en Conectad@s damos talleres de habilidades digitales a jóvenes.',
    replyEn:
      'In PET DAV (UADER) I build Python voice-command dictionaries for FreeCAD to improve 3D CAD accessibility for people with reduced mobility, alongside youth digital literacy workshops in Conectad@s.',
  },
  {
    id: 'projects_general',
    keywords: ['proyecto', 'proyectos', 'hiciste', 'armaste', 'construiste', 'portfolio', 'projects', 'built', 'apps'],
    weight: 2,
    actionSection: 'projects',
    replyEs:
      'Mis proyectos principales son Vía Libre (2.º puesto en CiudadanIA, mapas + IA), Amargo y Dulce (e-commerce full stack), Pérez Muebles & Colchones (tienda con Neon DB), GORDO Club & Tailandia (web dual-brand) y PET DAV (FreeCAD por voz en Python). ¡Podés probar varios directo en la sección Proyectos!',
    replyEn:
      'My main projects are Vía Libre (2nd place at CiudadanIA, PostGIS + AI), Amargo y Dulce (full-stack e-commerce), Pérez Muebles & Colchones (Neon DB storefront), GORDO Club & Tailandia (dual-brand site), and PET DAV (voice-controlled FreeCAD in Python).',
  },
  {
    id: 'stack',
    keywords: [
      'stack', 'tecnologia', 'tecnologias', 'lenguaje', 'lenguajes', 'react', 'typescript',
      'node', 'python', 'postgres', 'postgresql', 'supabase', 'docker', 'tailwind', 'backend',
      'frontend', 'mobile', 'expo', 'database', 'tech', 'skills', 'tools',
    ],
    weight: 2,
    actionSection: 'skills',
    replyEs:
      'Mi stack principal es React, React Native (Expo), TypeScript y Tailwind en frontend/mobile; Node.js, Express y Python en backend; PostgreSQL (con PostGIS/pgRouting), Supabase (RLS/Auth/Storage), Redis y MongoDB en datos; y Docker + Vercel para deployar.',
    replyEn:
      'My core stack is React, React Native (Expo), TypeScript & Tailwind on the frontend/mobile; Node.js, Express & Python on the backend; PostgreSQL (PostGIS/pgRouting), Supabase, Redis & MongoDB for data; plus Docker and Vercel for deployment.',
  },
  {
    id: 'education',
    keywords: [
      'estudio', 'estudios', 'facultad', 'universidad', 'uader', 'titulo', 'analista',
      'licenciatura', 'carrera', 'diploma', 'certificado', 'certificados', 'cursos',
      'education', 'degree', 'university', 'certificates', 'cisco', 'big school',
    ],
    weight: 2,
    actionSection: 'credentials',
    replyEs:
      'Ya me recibí de Analista de Sistemas en UADER - FCyT (en Certificados podés ver y descargar mi diploma oficial) y estoy cursando el 5.º año de la Licenciatura en Sistemas. Además hice certificaciones en IA en producción, Python y ciberseguridad (Cisco, BIG school y Santander/Google).',
    replyEn:
      "I'm a graduated Systems Analyst from UADER - FCyT (my official diploma is in the Certificates section) and I'm in the 5th year of the Information Systems Licentiate. I also hold AI, Python, and cybersecurity certifications from Cisco, BIG school, and Santander/Google.",
  },
  {
    id: 'languages',
    keywords: ['ingles', 'idioma', 'idiomas', 'english', 'spanish', 'hablas', 'b2'],
    weight: 2,
    actionSection: 'about',
    replyEs:
      'Hablo español nativo e inglés nivel B2, así que puedo leer documentación, participar en dailies y trabajar con equipos internacionales sin drama.',
    replyEn:
      'I speak native Spanish and B2-level English, comfortable working with international teams and technical docs.',
  },
  {
    id: 'about',
    keywords: ['quien sos', 'sobre vos', 'contame de vos', 'de donde sos', 'donde vivis', 'edad', 'perfil', 'who are you', 'about you', 'where are you from'],
    weight: 2,
    actionSection: 'about',
    replyEs:
      'Soy Facundo Bautista Pais, de Concepción del Uruguay, Entre Ríos. Soy Analista en Sistemas y dev Full Stack; me gusta hacerme cargo de punta a punta, desde la base de datos y las APIs hasta que la interfaz quede limpia y rápida.',
    replyEn:
      "I'm Facundo Bautista Pais from Concepción del Uruguay, Entre Ríos, Argentina. I'm a Systems Analyst and Full Stack developer who enjoys owning products end to end—from database design to clean interfaces.",
  },
  {
    id: 'contact',
    keywords: [
      'contacto', 'contactar', 'contactarte', 'email', 'mail', 'correo', 'whatsapp',
      'telefono', 'numero', 'linkedin', 'github', 'cv', 'curriculum', 'contratar',
      'disponible', 'freelance', 'presupuesto', 'precio', 'contact', 'hire', 'resume', 'available',
    ],
    weight: 2,
    actionSection: 'contact',
    replyEs:
      'Estoy abierto a oportunidades Full Stack y proyectos freelance. Podés escribirme directo a facubpais@gmail.com, mandarme un WhatsApp al +54 9 3442 668753, o bajar mi CV desde el botón de arriba.',
    replyEn:
      "I'm open to Full Stack roles and freelance collaborations. You can reach me at facubpais@gmail.com, WhatsApp +54 9 3442 668753, or grab my CV from the top bar.",
  },
];

export function getLocalFacundoReply(input, language = 'es') {
  const clean = normalize(input);
  let bestIntent = null;
  let bestScore = 0;

  for (const intent of INTENTS) {
    let score = 0;
    for (const kw of intent.keywords) {
      if (clean.includes(kw)) {
        score += kw.includes(' ') ? intent.weight * 2 : intent.weight;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  if (bestIntent && bestScore > 0) {
    return {
      reply: language === 'en' ? bestIntent.replyEn : bestIntent.replyEs,
      actionSection: bestIntent.actionSection || null,
    };
  }

  return {
    reply:
      language === 'en'
        ? "Good question! I might not have that exact detail cached here—feel free to ask about my role at Soo! Human, my projects, stack, or degree, or drop me a message at facubpais@gmail.com."
        : '¡Buena pregunta! De eso puntual no tengo el dato cargado acá, pero podés preguntarme por mi laburo en Soo! Human, mis proyectos (Vía Libre, Amargo y Dulce, Pérez Muebles, GORDO Club), mi stack o mi título en UADER. Si no, escribime directo a facubpais@gmail.com.',
    actionSection: null,
  };
}

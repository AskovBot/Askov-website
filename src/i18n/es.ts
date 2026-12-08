import type { LocaleStrings } from "./index.js";

export const es: LocaleStrings = {
  lang: "es",
  hreflang: "es",
  switcherLabel: "Idioma",
  nav: {
    home: "Inicio",
    capabilities: "Funcionalidades",
    docs: "Docs",
    faq: "FAQ",
    changelog: "Changelog",
    add: "Añadir Askov",
    github: "GitHub",
    main: "Navegación principal",
    brand: "Askov — inicio",
  },
  footer: {
    tagline: "Tu futuro bot favorito en GitHub.",
    product: "Producto",
    resources: "Recursos",
    askovOnGithub: "Askov en GitHub",
    websiteSource: "Código fuente del sitio",
    copyright: "© 2026 Askov — Tu futuro bot favorito en GitHub.",
  },
  hero: {
    title: "Tu futuro bot favorito en GitHub.",
    lead: "Askov escribe código, crea APIs y mucho más — directamente en tu repositorio.",
    addButton: "Añadir Askov a tu repositorio",
    githubButton: "Ver en GitHub",
    avatarAlt: "Askov, un lobo con sudadera negra sobre un fondo rosa",
  },
  home: {
    title: "Askov — Tu futuro bot favorito en GitHub",
    description:
      "Askov escribe código, crea APIs y mucho más. Instala la GitHub App de Askov en tus repositorios.",
    whatTitle: "Qué hace Askov",
    whatIntro: "Un bot creado para repositorios reales — trabaja donde ya vive tu código.",
    getStartedTitle: "Empieza en minutos",
    getStartedIntro: "Sin configuración, sin complicaciones. Solo hace falta un paso.",
    steps: [
      {
        title: "Instala la GitHub App de Askov",
        text: "Abre la página de instalación y elige los repositorios donde debe trabajar Askov.",
      },
      {
        title: "Askov se une a tu proyecto",
        text: "Una vez añadido, Askov tiene acceso a tu repositorio y a su flujo de trabajo.",
      },
      {
        title: "Empieza a crear",
        text: "Pon a Askov a trabajar en código, APIs y en lo que tu proyecto necesite.",
      },
    ],
    seeGuide: "Ver la guía completa",
    ctaTitle: "Trae Askov a tu repositorio",
    ctaText: "Instala la GitHub App de Askov y deja que se ponga a trabajar en tu código.",
  },
  features: {
    title: "Funcionalidades",
    description: "Lo que Askov puede hacer por tu repositorio: escribir código, crear APIs y mucho más.",
    heading: "Funcionalidades",
    intro: "Askov es útil desde el primer día — y crece con tu proyecto.",
    builtTitle: "Hecho para GitHub",
    builtIntro:
      "Askov vive en GitHub y trabaja dentro de tus repositorios — sin paneles externos ni herramientas nuevas que aprender.",
    visitGithub: "Visitar Askov en GitHub",
    ctaTitle: "Pon a Askov a trabajar",
    ctaText: "Instala la GitHub App de Askov y empieza a crear.",
  },
  add: {
    title: "Añadir Askov",
    description: "Cómo instalar la GitHub App de Askov en tus repositorios, paso a paso.",
    heading: "Añadir Askov a tu repositorio",
    intro: "Añadir Askov lleva menos de un minuto. Instala la GitHub App en los repositorios donde quieres que trabaje.",
    steps: [
      {
        title: "Abre la página de instalación",
        text: "Haz clic en el botón de abajo para abrir la página de instalación de la App de Askov en GitHub.",
      },
      {
        title: "Elige tus repositorios",
        text: "Elige la cuenta y los repositorios donde debe trabajar Askov y confirma la instalación.",
      },
      {
        title: "Configura Askov (opcional)",
        text: "Añade un askov.yml a tu repositorio para elegir comandos, idioma y etiquetas.",
      },
      {
        title: "Listo",
        text: "Askov está instalado y listo para trabajar — menciona @askovbot en un issue o pull request para empezar.",
      },
    ],
    visitGithub: "Instalar Askov en GitHub",
    ctaTitle: "¿Preguntas sobre cómo añadir Askov?",
    ctaText: "Consulta la documentación y las preguntas frecuentes para ver el paso a paso completo.",
    ctaButton: "Leer la documentación",
  },
  docs: {
    title: "Docs",
    description: "Documentación de Askov: cómo añadirlo a tu repositorio y cómo funciona.",
    heading: "Documentación",
    intro: "Todo lo que necesitas para poner a Askov a trabajar en tu repositorio.",
    ctaTitle: "¿Listo para añadir Askov?",
    ctaText: "Solo hace falta un paso — instala la GitHub App de Askov en tus repositorios.",
  },
  faq: {
    title: "FAQ",
    description:
      "Preguntas frecuentes sobre Askov: qué es, qué puede hacer y cómo añadirlo a tu repositorio.",
    heading: "Preguntas frecuentes",
    intro: "Respuestas cortas a las preguntas más frecuentes sobre Askov.",
    ctaTitle: "¿Todavía tienes preguntas?",
    ctaText: "Visita Askov en GitHub para saber más sobre el proyecto.",
    ctaButton: "Visitar Askov en GitHub",
  },
  changelog: {
    title: "Changelog",
    description: "Historial de versiones de Askov y de su sitio web.",
    heading: "Changelog",
    intro: "Historial de versiones de Askov y de este sitio web.",
    entries: [
      {
        version: "0.2.0",
        date: "8 de diciembre de 2026",
        datetime: "2026-12-08",
        items: [
          "Askov ahora es una GitHub App — instálala desde la página Añadir.",
          "Rediseño profesional completo de todo el sitio.",
        ],
      },
      {
        version: "0.1.0",
        date: "7 de diciembre de 2026",
        datetime: "2026-12-07",
        items: [
          "Lanzamiento inicial del sitio web de Askov.",
          "Páginas Inicio, Funcionalidades y Añadir Askov.",
          "Servicio de API en Java con endpoints de estado y funcionalidades.",
        ],
      },
    ],
    ctaTitle: "Sigue el proyecto",
    ctaText: "Sigue el repositorio para estar al tanto de los próximos lanzamientos.",
    ctaButton: "Visitar Askov en GitHub",
  },
  notFound: {
    title: "Página no encontrada",
    description: "La página que buscas no existe en el sitio web de Askov.",
    heading: "Página no encontrada",
    lead: "Esta página no existe — o puede haberse movido.",
    homeButton: "Volver al inicio",
    githubButton: "Visitar Askov en GitHub",
  },
  capabilities: [
    {
      title: "Escribir código",
      description:
        "Askov escribe código listo para producción para tu repositorio, con el estilo y las convenciones que tu proyecto ya usa.",
    },
    {
      title: "Crear APIs",
      description:
        "De endpoints a integraciones, Askov diseña e implementa APIs que encajan con tu stack y tu modelo de datos.",
    },
    {
      title: "Trabajar en tu repositorio",
      description:
        "Askov trabaja directamente donde vive tu código. Instala la GitHub App y pasará a formar parte del flujo de trabajo de tu proyecto.",
    },
    {
      title: "Y mucho más",
      description:
        "El código y las APIs son solo el principio. Askov se adapta a las necesidades de cada repositorio al que se une.",
    },
  ],
  docsSections: [
    {
      id: "getting-started",
      title: "Primeros pasos",
      paragraphs: [
        "Añadir Askov a tu proyecto lleva menos de un minuto. Instala la GitHub App en los repositorios donde quieres que trabaje.",
      ],
      bullets: [
        "Abre la página de instalación de la App de Askov.",
        "Elige la cuenta y los repositorios donde debe trabajar Askov.",
        "Confirma la instalación.",
        "Askov está instalado y listo para trabajar.",
      ],
    },
    {
      id: "how-it-works",
      title: "Cómo funciona Askov",
      paragraphs: [
        "Askov vive en GitHub y trabaja dentro de tus repositorios. No hay paneles externos ni herramientas nuevas que aprender — trabaja donde ya vive tu código.",
        "Una vez instalado, Askov participa en el flujo de trabajo de tu proyecto: escribe código, crea APIs y se adapta a lo que tu repositorio necesite.",
      ],
    },
    {
      id: "capabilities",
      title: "Funcionalidades",
      paragraphs: [
        "Askov es útil desde el primer día — y crece con tu proyecto.",
      ],
      bullets: [
        "Escribir código — código listo para producción, con el estilo y las convenciones que tu proyecto ya usa.",
        "Crear APIs — de endpoints a integraciones, diseñadas para tu stack y tu modelo de datos.",
        "Trabajar en tu repositorio — directamente donde vive tu código, como una GitHub App instalada en el proyecto.",
        "Y mucho más — el código y las APIs son solo el principio.",
      ],
    },
  ],
  faqItems: [
    {
      question: "¿Qué es Askov?",
      answer:
        "Askov es un bot en GitHub — tu futuro bot favorito en GitHub. Trabaja directamente dentro de tus repositorios.",
    },
    {
      question: "¿Qué puede hacer Askov?",
      answer:
        "Askov escribe código, crea APIs y mucho más. Se adapta a las necesidades de cada repositorio al que se une.",
    },
    {
      question: "¿Cómo añado Askov a mi repositorio?",
      answer:
        "Abre la página de instalación de la App de Askov, elige los repositorios donde debe trabajar Askov y confirma la instalación. Una vez instalado, Askov está listo para trabajar en tus repositorios.",
    },
    {
      question: "¿Askov necesita alguna configuración?",
      answer: "Ninguna configuración. Instalar la GitHub App de Askov es el único paso.",
    },
    {
      question: "¿Dónde puedo encontrar a Askov en GitHub?",
      answer:
        "Askov está en github.com/AskovBot. El código fuente de este sitio está en github.com/AskovBot/Askov-website.",
    },
    {
      question: "¿Con qué está hecho este sitio?",
      answer: "El sitio está hecho con TypeScript y Vite.",
    },
  ],
};

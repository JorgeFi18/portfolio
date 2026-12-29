import type { IconName } from "@/content/profile";
import type { TalkId } from "@/content/talks";
import type { Locale } from "@/lib/locale";

export type { Locale };

const es = {
  meta: {
    title: "Jorge Figueroa · Arquitecto de software y líder técnico",
    description:
      "Portfolio de Jorge Figueroa, arquitecto de software y líder técnico. Más de 10 años diseñando y construyendo productos: frontend, backend distribuido, arquitectura en AWS e IA aplicada.",
    ogLocale: "es_LA",
    ogTagline: "Arquitectura de software · Ingeniería · Liderazgo técnico",
  },
  ui: {
    skip: "Saltar al contenido",
    navLabel: "Secciones",
    language: "Idioma",
    seeExperience: "Ver experiencia",
    contact: "Contacto",
    experienceAt: "Experiencia en",
    technologies: "Tecnologías",
    copyEmail: "Copiar email",
    copied: "Copiado",
    themeToDark: "Activar modo oscuro",
    themeToLight: "Activar modo claro",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    openPhoto: "Ampliar foto",
    closePhoto: "Cerrar",
    previousPhoto: "Foto anterior",
    nextPhoto: "Foto siguiente",
    photoCount: "Foto {current} de {total}",
    talkLanguage: "",
  },
  nav: [
    { href: "#experiencia", label: "Experiencia" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "#codigo", label: "Código" },
    { href: "#skills", label: "Especialidad" },
    { href: "#comunidad", label: "Comunidad" },
    { href: "#contacto", label: "Contacto" },
  ],
  sections: {
    main: "contenido",
    hero: "inicio",
    experience: "experiencia",
    projects: "proyectos",
    code: "codigo",
    community: "comunidad",
    skills: "skills",
    scope: "alcance",
    contact: "contacto",
  },
  profile: {
    title: "Arquitecto de software y líder técnico",
    tagline: "Arquitectura de software · Ingeniería · Liderazgo técnico",
    location: "Ciudad de Guatemala, Guatemala",
    summary:
      "Diseño, construyo y escalo productos de software, combinando ingeniería a fondo con visión de producto y liderazgo técnico.",
    detail:
      "En más de 10 años he construido arquitecturas de frontend escalables, sistemas de backend distribuidos y soluciones cloud-native en AWS, y he llevado IA a productos reales. Me importa construir el producto correcto, tomar buenas decisiones técnicas y superar las expectativas.",
    availability:
      "Abierto a roles de arquitectura de software, liderazgo técnico, ingeniería backend y fullstack senior, productos con IA y Engineering Management.",
  },
  facts: [
    { label: "Trayectoria", value: "10+ años" },
    { label: "Liderazgo", value: "Equipos de hasta 12" },
    { label: "Comunidad", value: "Speaker · AWS Guatemala" },
  ],
  experience: {
    title: "Experiencia",
    intro: "Lo que diseñé, construí y lideré, y lo que cambió como resultado.",
  },
  jobs: [
    {
      period: "Ago 2025 — Nov 2026",
      role: "Líder técnico",
      company: "Itti",
      highlights: [
        "Diseñé y ayudé a construir desde cero un marketplace headless: Next.js con multi-zone, un BFF en Node.js, microservicios en Go y AWS. La primera versión llegó a producción en unos cinco meses.",
        "Lideré un equipo multidisciplinario de 12 personas y lo acompañé en calidad, seguridad y SEO técnico.",
        "Integré proveedores de pago, logística y verificación de identidad, y diagnostiqué fallas, rendimiento y costos en producción.",
        "Reduje cerca de un 50% el costo de infraestructura de bases de datos al migrar de DocumentDB a DynamoDB solo las cargas que lo justificaban.",
        "Ayudé a diseñar e implementar la moderación de publicaciones con IA, en Python y AWS Lambda. Redujo cerca de un 80% el trabajo operativo manual.",
        "Di talleres de MCP, armé la revisión de PRs con IA y dejé templates con skills y rules para que el equipo trabajara con desarrollo guiado por especificaciones.",
      ],
      stack: ["Next.js", "Node.js", "Go", "Python", "AWS", "DynamoDB", "MCP"],
    },
    {
      period: "Abr 2021 — Ago 2025",
      role: "Solutions architect",
      company: "Cliengo",
      trajectory: "Senior frontend, frontend architect y solutions architect",
      highlights: [
        "Propuse e impulsé el AI Copilot: hablé con ventas y clientes para entender el problema, y diseñé e implementé los flujos con LLMs. Ayudó a generar upgrades de suscripción y ventas de complementos pagos.",
        "Diseñé backend serverless e integraciones de API con TypeScript, Node.js, AWS Lambda y API Gateway. En Python desarrollé procesos serverless, scripts y microservicios en Flask.",
        "Lideré la migración progresiva a microfrontends con Module Federation. Cada equipo pudo desplegar por su cuenta y la frecuencia de despliegue aumentó unas diez veces, según nuestra estimación.",
        "Tuve a cargo a unos ocho ingenieros en varios equipos, en trabajo directo con el CTO, producto, ventas y clientes.",
      ],
      stack: ["TypeScript", "Node.js", "AWS Lambda", "API Gateway", "Vercel AI SDK", "Module Federation", "Python"],
    },
    {
      period: "Oct 2020 — Abr 2021",
      role: "Fullstack developer",
      company: "TELUS International Digital Solutions",
      highlights: [
        "Contribuí a la página principal de telus.com con React y Node.js.",
        "Personalicé la experiencia con Contentful como CMS y con analítica, para decidir qué mostrar a cada segmento de clientes y mejorar la conversión.",
      ],
      stack: ["React", "Node.js", "Contentful", "Analítica"],
    },
    {
      period: "Jul 2019 — Sep 2020",
      role: "Frontend developer",
      company: "Master Development",
      highlights: [
        "Mantuve y hice crecer las aplicaciones existentes en Angular.",
        "Los productos nuevos se construyeron en Vue y TypeScript. En los proyectos desde cero participé en la planificación y en las definiciones iniciales.",
      ],
      stack: ["Angular", "Vue", "TypeScript"],
    },
    {
      period: "Oct 2016 — Jul 2019",
      role: "Frontend developer",
      company: "Viaro Networks",
      highlights: [
        "Desarrollé aplicaciones en AngularJS y React. También trabajé en APIs en .NET con ASP.NET Web API y Entity Framework.",
        "El trabajo fue en modalidad outsourcing, con equipos distribuidos en distintas partes de Norteamérica.",
      ],
      stack: ["AngularJS", "React", ".NET", "Entity Framework"],
    },
  ],
  caseStudies: {
    title: "Casos de ingeniería",
    intro: "Problemas reales, mi aporte, las decisiones técnicas y lo que cambió.",
    navLabel: "Casos",
    metaDescription:
      "Casos de ingeniería de Jorge Figueroa: el problema, su aporte, las decisiones técnicas y los resultados.",
    viewAll: "Ver todos los casos",
    read: "Leer el caso",
    moreProjects: "Más proyectos",
    home: "Inicio",
    breadcrumb: "Ruta de navegación",
    draft: "Borrador",
    draftNotice: "Borrador: solo se ve en desarrollo local.",
    contents: "Contenido",
    details: "Datos del proyecto",
    metrics: "Resultados principales",
    company: "Empresa",
    product: "Producto",
    role: "Rol",
    period: "Período",
    domain: "Área",
    type: "Tipo",
    classification: { production: "Sistema en producción", personal: "Proyecto personal" },
    sections: {
      context: "Contexto",
      problem: "El problema",
      contribution: "Mi aporte",
      architecture: "Arquitectura",
      decisions: "Decisiones técnicas",
      implementation: "Implementación",
      reliability: "Confiabilidad y seguridad",
      results: "Resultados",
      learnings: "Aprendizajes",
    },
    decision: "Decisión",
    decisionContext: "Contexto",
    tradeoff: "Costo asumido",
    rationale: "Motivo",
    outcome: "Resultado",
    option: "Opción",
    pros: "A favor",
    cons: "En contra",
    chosen: "Elegida",
    before: "Antes",
    after: "Después",
    references: "Referencias",
    related: "Casos relacionados",
    pagination: "Más casos",
    previous: "Anterior",
    next: "Siguiente",
  },
  projectsSection: {
    title: "Proyectos",
    intro:
      "La plataforma, la arquitectura de frontend, la IA en el equipo y un producto de alto tráfico.",
  },
  projects: [
    {
      title: "Ecommerce headless",
      replacedBy: "headless-marketplace",
      icon: "commerce" as IconName,
      context: "Itti · 2025 — 2026",
      summary:
        "Storefront separado del backend. Next.js con multi-zone, BFF en Node.js y microservicios en Go. Llevé la arquitectura del diagrama a producción y la sostuve con diagnóstico de rendimiento y costos.",
      stack: ["Next.js", "Multi-zone", "Node.js", "Go"],
    },
    {
      title: "Microfrontends y serverless",
      replacedBy: "microfrontend-migration",
      icon: "layers" as IconName,
      context: "Cliengo · 2021 — 2025",
      summary:
        "La arquitectura de frontend pasó a microfrontends con Module Federation. Cada equipo pudo publicar sin esperar un despliegue único. Las soluciones serverless y la IA abrieron capacidades nuevas del producto sin volver a concentrar todo en un solo sistema.",
      stack: ["Module Federation", "Serverless", "IA"],
    },
    {
      title: "IA y experiencia de desarrollo",
      icon: "ai" as IconName,
      context: "Equipos y producto",
      summary:
        "Investigo y divulgo para que los equipos automaticen con MCP, y dejo templates y guías para construir aplicaciones agénticas. En el producto integré Gemini, OpenAI y Anthropic.",
      stack: ["MCP", "Gemini", "OpenAI", "Anthropic"],
    },
    {
      title: "Personalización en telus.com",
      icon: "chart" as IconName,
      context: "TELUS International · 2020 — 2021",
      summary:
        "La home combinaba React y Node.js con contenido de Contentful. La analítica indicaba qué mostrar a cada tipo de cliente. El criterio era la conversión: qué experiencia aumenta la chance de que la persona avance.",
      stack: ["React", "Node.js", "Contentful"],
      href: "https://www.telus.com",
      hrefLabel: "Ver telus.com",
    },
  ],
  codeSection: {
    title: "Código público",
    intro:
      "Proyectos personales y demos técnicas que puedes leer y ejecutar. No son sistemas comerciales en producción.",
    problem: "Problema",
    architecture: "Arquitectura",
    decision: "Decisión clave",
    repoLabel: "Ver en GitHub",
    moreLabel: "Más en GitHub",
  },
  repos: [
    {
      name: "quote-desk-mcp",
      kind: "Proyecto personal",
      problem:
        "Un vendedor quiere preguntarle a un cliente de IA por qué una cotización está trabada y moverla, sin que la IA vea datos ajenos ni se salte la aprobación.",
      architecture:
        "Servidor MCP sobre HTTP, sin estado, frente a PostgreSQL. Expone tres herramientas acotadas: buscar, leer y enviar a aprobación.",
      decision:
        "Los permisos, las reglas y la auditoría los aplica el servidor, no las instrucciones del modelo. Ninguna herramienta puede aprobar.",
      note: "Para uso local, con datos ficticios.",
      stack: ["TypeScript", "Node.js", "MCP", "PostgreSQL", "Docker"],
      href: "https://github.com/JorgeFi18/quote-desk-mcp",
    },
    {
      name: "aws-cd-chatbot-backend",
      kind: "Demo de charla",
      problem:
        "Mostrar en vivo, con poco código, cómo conectar un chat en tiempo real con un agente de Amazon Bedrock.",
      architecture:
        "Servidor Express con Socket.IO que recibe cada mensaje, invoca al agente de Bedrock y devuelve la respuesta al chat.",
      decision:
        "Un mismo identificador de sesión une la sala del socket con la sesión del agente, y los errores del agente llegan al usuario como mensaje.",
      note: "",
      stack: ["JavaScript", "Node.js", "Express", "Socket.IO", "Amazon Bedrock"],
      href: "https://github.com/JorgeFi18/aws-cd-chatbot-backend",
      talk: { id: "aws-2024" as TalkId, label: "Ver la charla" },
    },
  ],
  communitySection: {
    title: "Comunidad",
    intro:
      "Me gusta lo que hago y disfruto compartirlo. Soy speaker activo de la comunidad de AWS Guatemala y divulgo contenido de tecnología en TikTok: llevo al escenario y a las redes lo que aprendo construyendo.",
    speakerProfileLabel: "Perfil de speaker en Sessionize",
    speakerProfileHref: "https://sessionize.com/jorge-figueroa-gt/",
    tiktokLabel: "TikTok (@jorgefi_dev)",
    tiktokHref: "https://www.tiktok.com/@jorgefi_dev",
    eventLinkLabel: "awscommunityday.gt",
    eventHref: "https://awscommunityday.gt",
  },
  talks: [
    {
      id: "aws-2025" as TalkId,
      event: "AWS Community Day Guatemala",
      date: "18 oct 2025",
      dateTime: "2025-10-18",
      venue: "Universidad Rafael Landívar, Ciudad de Guatemala",
      title: "IaC: Crea y despliega una arquitectura serverless en AWS con SST",
      summary:
        "Infraestructura como código en TypeScript tipado con SST: funciones Lambda, APIs, bases de datos y almacenamiento con Live Lambda Development para probar y depurar en local en tiempo real, sin esperar despliegues completos en cada cambio.",
      topics: ["IaC", "SST", "TypeScript", "AWS Lambda", "Serverless"],
      bannerAlt:
        "Arte oficial de la charla: AWS Community Day Guatemala, «IaC: Crea y despliega una arquitectura serverless en AWS con SST», 18 de octubre de 2025, con Jorge Figueroa.",
      photoAlts: [
        "Jorge habla con micrófono frente al escenario de la Universidad Rafael Landívar.",
        "Vista del auditorio durante la presentación, con la pantalla «¡Soy Jorge Figueroa!» sobre el escenario.",
        "Selfie de Jorge con el reconocimiento de AWS Community Day y el público saludando detrás.",
        "Jorge recibe el reconocimiento de AWS Community Day Guatemala junto a un organizador.",
      ],
    },
    {
      id: "aws-2024" as TalkId,
      event: "AWS Community Day Guatemala",
      date: "19 oct 2024",
      dateTime: "2024-10-19",
      venue: "Universidad Rafael Landívar, Ciudad de Guatemala",
      title: "Crea un chatbot con AWS Bedrock y Claude",
      summary:
        "De la integración con Amazon Bedrock y Claude 3.5 con contexto propio hasta llevarlo a producción: comparación entre App Runner y Elastic Beanstalk, endpoints con API Gateway, frontend en Amplify y CI/CD con CodeBuild y CodeDeploy.",
      topics: ["Amazon Bedrock", "Claude 3.5", "App Runner", "API Gateway", "Amplify", "CI/CD"],
      bannerAlt:
        "Arte oficial de la charla: AWS Community Day Guatemala, «Crea un chatbot con AWS Bedrock y Claude», 19 de octubre de 2024, con Jorge Figueroa.",
      photoAlts: [
        "Jorge explica frente a un salón con asistentes sentados en sus escritorios.",
        "Jorge presenta junto a la pantalla con los pasos para desplegar la app en Amplify.",
        "Jorge con la camiseta de AWS Community Day, frente a la demo del chatbot en pantalla.",
      ],
    },
  ],
  skillsSection: {
    title: "Especialidad en ingeniería",
    intro: "Cuatro áreas que se complementan. En cada una, lo principal va primero.",
  },
  skillGroups: [
    {
      label: "Ingeniería frontend",
      icon: "frontend" as IconName,
      statement: "Arquitecturas que varios equipos pueden hacer crecer, con atención a quien usa el producto.",
      groups: [
        { label: "Base", items: ["React", "Next.js", "TypeScript"] },
        { label: "También", items: ["Vue", "Angular"] },
        { label: "Arquitectura", items: ["Microfrontends", "Module Federation", "Next.js multi-zone"] },
        { label: "Productos", items: ["Ecommerce headless", "CMS", "Dashboards", "Back-office", "Onboarding y KYC"] },
        { label: "Calidad", items: ["Design systems", "Accesibilidad", "Rendimiento", "SEO técnico"] },
      ],
    },
    {
      label: "Ingeniería backend",
      icon: "server" as IconName,
      statement: "APIs y servicios que se entienden, se integran y se pueden diagnosticar cuando algo falla.",
      groups: [
        { label: "Base", items: ["Node.js", "TypeScript", "Go"] },
        { label: "Procesos serverless", items: ["Python"] },
        { label: "Arquitectura", items: ["APIs REST", "BFF", "Microservicios", "Sistemas distribuidos"] },
        { label: "Integración", items: ["Autenticación y autorización", "Webhooks", "Flujos asíncronos", "Manejo de fallas"] },
        { label: "Datos", items: ["PostgreSQL", "MongoDB", "DynamoDB", "DocumentDB", "Redis"] },
      ],
    },
    {
      label: "Arquitectura cloud",
      icon: "cloud" as IconName,
      statement: "Trabajo práctico en AWS, con la confiabilidad y el costo como parte del diseño.",
      groups: [
        { label: "Cómputo", items: ["Lambda", "EKS", "EC2", "ECR"] },
        { label: "Entrega", items: ["API Gateway", "CloudFront", "Route 53", "Amplify", "S3"] },
        { label: "Operación", items: ["CI/CD", "CloudWatch", "New Relic", "Sentry"] },
        { label: "Criterio", items: ["Escalabilidad", "Confiabilidad", "Optimización de costos"] },
      ],
    },
    {
      label: "IA aplicada",
      icon: "ai" as IconName,
      statement: "LLMs y agentes en producción, con límites y validaciones que no dependen del modelo.",
      groups: [
        { label: "Modelos", items: ["OpenAI", "Anthropic", "Gemini", "Amazon Bedrock"] },
        { label: "Construcción", items: ["Vercel AI SDK", "Tool calling", "MCP"] },
        { label: "Control", items: ["Orquestación de agentes", "Validaciones deterministas", "Automatización"] },
        { label: "Día a día", items: ["Claude Code", "Codex", "GitHub Copilot", "Subagentes para implementar, revisar y probar"] },
      ],
    },
  ],
  scopeSection: {
    title: "Alcance",
    intro: "En un proceso de selección, esto es lo que puedo tomar desde el primer mes.",
  },
  scope: [
    {
      text: "Arquitectura del diagrama a producción, con decisiones pragmáticas sobre rendimiento, confiabilidad y costos",
      icon: "architecture" as IconName,
    },
    {
      text: "Desarrollo práctico de punta a punta: frontend en React y Next.js, APIs, BFF y microservicios en Node.js y Go",
      icon: "server" as IconName,
    },
    {
      text: "Funciones con IA en el producto: agentes, herramientas y validaciones, a partir de un problema real del usuario",
      icon: "agent" as IconName,
    },
    {
      text: "Liderazgo técnico de equipos: mentoría, objetivos claros y trabajo con clientes, Producto, Diseño y Operaciones",
      icon: "management" as IconName,
    },
    {
      text: "Prácticas de desarrollo con IA: talleres de MCP, templates, revisión de PRs y desarrollo guiado por especificaciones",
      icon: "dx" as IconName,
    },
  ],
  contact: {
    eyebrow: "Contacto",
    heading: "Si el rol pide definir la arquitectura y también escribir el código, conversemos.",
  },
  diagram: {
    aria: "Diagrama conceptual por capas. Los usuarios y el negocio llegan a aplicaciones web; las integraciones externas envían webhooks. Ambas pasan por un API gateway y BFF con autenticación y autorización. De ahí se llama a servicios de backend, que consultan datos y lanzan procesos asíncronos, y a agentes de IA, que ejecutan herramientas. Todo corre en la nube, con observabilidad, seguridad y confiabilidad transversales.",
    caption: "El tipo de sistemas que construyo. Modelo conceptual, no un único sistema en producción.",
    cloud: "Cloud · AWS",
    crossCutting: "Observabilidad · Seguridad · Confiabilidad",
    legend: { sync: "Solicitud", async: "Asíncrono", agent: "Agente" },
    nodes: {
      users: { label: "Usuarios y negocio", detail: "requerimientos" },
      web: { label: "Apps web", detail: "Next.js · React" },
      integrations: { label: "Integraciones", detail: "pagos · identidad" },
      gateway: { label: "API gateway · BFF", detail: "autenticación y autorización" },
      services: { label: "Servicios", detail: "Node.js · Go" },
      agents: { label: "Agentes de IA", detail: "orquestación" },
      data: { label: "Datos", detail: "PostgreSQL · Redis" },
      jobs: { label: "Procesos", detail: "Lambda · Python" },
      tools: { label: "Tools", detail: "MCP · APIs" },
    },
  },
  marqueeLabel: "Tecnologías",
};

const en = {
  meta: {
    title: "Jorge Figueroa · Software Architect & Technical Lead",
    description:
      "Portfolio of Jorge Figueroa, Software Architect & Technical Lead. More than 10 years designing and building products: frontend, distributed backend, AWS architecture, and applied AI.",
    ogLocale: "en_US",
    ogTagline: "Software architecture · Engineering · Technical leadership",
  },
  ui: {
    skip: "Skip to content",
    navLabel: "Sections",
    language: "Language",
    seeExperience: "See experience",
    contact: "Contact",
    experienceAt: "Experience at",
    technologies: "Technologies",
    copyEmail: "Copy email",
    copied: "Copied",
    themeToDark: "Switch to dark mode",
    themeToLight: "Switch to light mode",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    openPhoto: "Enlarge photo",
    closePhoto: "Close",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    photoCount: "Photo {current} of {total}",
    talkLanguage: "Talk given in Spanish",
  },
  nav: [
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#code", label: "Code" },
    { href: "#skills", label: "Expertise" },
    { href: "#community", label: "Community" },
    { href: "#contact", label: "Contact" },
  ],
  sections: {
    main: "content",
    hero: "top",
    experience: "experience",
    projects: "projects",
    code: "code",
    community: "community",
    skills: "skills",
    scope: "scope",
    contact: "contact",
  },
  profile: {
    title: "Software Architect & Technical Lead",
    tagline: "Software architecture · Engineering · Technical leadership",
    location: "Guatemala City, Guatemala",
    summary:
      "I design, build, and scale software products, combining deep engineering expertise with product thinking and technical leadership.",
    detail:
      "Over the past 10+ years, I've built scalable frontend architectures, distributed backend systems, and cloud-native solutions on AWS, while bringing AI-powered capabilities into real products. I care about building the right product, making sound technical decisions, and exceeding expectations.",
    availability:
      "Open to software architecture, technical leadership, senior backend and fullstack engineering, AI product, and Engineering Management roles.",
  },
  facts: [
    { label: "Track record", value: "10+ years" },
    { label: "Leadership", value: "Squads of up to 12" },
    { label: "Community", value: "Speaker · AWS Guatemala" },
  ],
  experience: {
    title: "Experience",
    intro: "What I designed, built, and led, and what changed as a result.",
  },
  jobs: [
    {
      period: "Aug 2025 — Nov 2026",
      role: "Technical lead",
      company: "Itti",
      highlights: [
        "I designed and helped build a headless marketplace from scratch: Next.js multi-zone, a Node.js BFF, Go microservices, and AWS. The first version reached production in about five months.",
        "I led a multidisciplinary squad of 12 and guided its work on quality, security, and technical SEO.",
        "I integrated payment, logistics, and identity verification providers, and diagnosed failures, performance, and cost in production.",
        "I cut database infrastructure costs by about 50% by moving only the workloads that justified it from DocumentDB to DynamoDB.",
        "I helped design and build AI moderation for marketplace listings, in Python and AWS Lambda. It reduced manual operational work by about 80%.",
        "I ran MCP workshops, set up AI-assisted PR review, and left templates with skills and rules so the team could work with spec-driven development.",
      ],
      stack: ["Next.js", "Node.js", "Go", "Python", "AWS", "DynamoDB", "MCP"],
    },
    {
      period: "Apr 2021 — Aug 2025",
      role: "Solutions architect",
      company: "Cliengo",
      trajectory: "Senior frontend, frontend architect, and solutions architect",
      highlights: [
        "I proposed and helped drive the AI Copilot: I talked with sales and customers to understand the problem, then designed and built the LLM workflows. It helped generate subscription upgrades and paid add-on sales.",
        "I designed serverless backends and API integrations with TypeScript, Node.js, AWS Lambda, and API Gateway. In Python I built serverless processes, scripts, and Flask microservices.",
        "I led the progressive migration to microfrontends with Module Federation. Each squad could deploy on its own, and we estimate deployment frequency increased about tenfold.",
        "I was responsible for about eight engineers across several squads, working directly with the CTO, product, sales, and customers.",
      ],
      stack: ["TypeScript", "Node.js", "AWS Lambda", "API Gateway", "Vercel AI SDK", "Module Federation", "Python"],
    },
    {
      period: "Oct 2020 — Apr 2021",
      role: "Fullstack developer",
      company: "TELUS International Digital Solutions",
      highlights: [
        "I contributed to the telus.com homepage with React and Node.js.",
        "I personalized the experience with Contentful as the CMS and with analytics, to decide what each customer segment sees and improve conversion.",
      ],
      stack: ["React", "Node.js", "Contentful", "Analytics"],
    },
    {
      period: "Jul 2019 — Sep 2020",
      role: "Frontend developer",
      company: "Master Development",
      highlights: [
        "I maintained and grew the existing Angular applications.",
        "New products were built in Vue and TypeScript. On greenfield projects I joined the planning and the initial definitions.",
      ],
      stack: ["Angular", "Vue", "TypeScript"],
    },
    {
      period: "Oct 2016 — Jul 2019",
      role: "Frontend developer",
      company: "Viaro Networks",
      highlights: [
        "I built applications in AngularJS and React. I also worked on .NET APIs with ASP.NET Web API and Entity Framework.",
        "The work was outsourcing, with teams distributed across North America.",
      ],
      stack: ["AngularJS", "React", ".NET", "Entity Framework"],
    },
  ],
  caseStudies: {
    title: "Engineering case studies",
    intro: "Real problems, my contribution, the technical decisions, and what changed.",
    navLabel: "Case studies",
    metaDescription:
      "Engineering case studies by Jorge Figueroa: the problem, the contribution, the technical decisions, and the results.",
    viewAll: "See all case studies",
    read: "Read the case study",
    moreProjects: "More projects",
    home: "Home",
    breadcrumb: "Breadcrumb",
    draft: "Draft",
    draftNotice: "Draft: only visible in local development.",
    contents: "Contents",
    details: "Project details",
    metrics: "Key results",
    company: "Company",
    product: "Product",
    role: "Role",
    period: "Period",
    domain: "Domain",
    type: "Type",
    classification: { production: "Production system", personal: "Personal project" },
    sections: {
      context: "Context",
      problem: "The problem",
      contribution: "My contribution",
      architecture: "Architecture",
      decisions: "Technical decisions",
      implementation: "Implementation",
      reliability: "Reliability and security",
      results: "Results",
      learnings: "Learnings",
    },
    decision: "Decision",
    decisionContext: "Context",
    tradeoff: "Accepted trade-off",
    rationale: "Rationale",
    outcome: "Outcome",
    option: "Option",
    pros: "For",
    cons: "Against",
    chosen: "Chosen",
    before: "Before",
    after: "After",
    references: "References",
    related: "Related case studies",
    pagination: "More case studies",
    previous: "Previous",
    next: "Next",
  },
  projectsSection: {
    title: "Projects",
    intro: "The platform, the frontend architecture, AI inside the team, and a high-traffic product.",
  },
  projects: [
    {
      title: "Headless ecommerce",
      replacedBy: "headless-marketplace",
      icon: "commerce" as IconName,
      context: "Itti · 2025 — 2026",
      summary:
        "Storefront separated from the backend. Next.js with multi-zone, a Node.js BFF, and Go microservices. I took the architecture from diagram to production and kept it healthy with performance and cost diagnosis.",
      stack: ["Next.js", "Multi-zone", "Node.js", "Go"],
    },
    {
      title: "Microfrontends and serverless",
      replacedBy: "microfrontend-migration",
      icon: "layers" as IconName,
      context: "Cliengo · 2021 — 2025",
      summary:
        "The frontend architecture moved to microfrontends with Module Federation. Each team could ship without waiting on a single deploy. Serverless solutions and AI opened new product capabilities without concentrating everything in one system.",
      stack: ["Module Federation", "Serverless", "AI"],
    },
    {
      title: "AI and developer experience",
      icon: "ai" as IconName,
      context: "Teams and product",
      summary:
        "I research and share how teams can automate with MCP, and I leave templates and guides for building agentic applications. In the product I integrated Gemini, OpenAI, and Anthropic.",
      stack: ["MCP", "Gemini", "OpenAI", "Anthropic"],
    },
    {
      title: "Personalization on telus.com",
      icon: "chart" as IconName,
      context: "TELUS International · 2020 — 2021",
      summary:
        "The homepage combined React and Node.js with Contentful. Analytics decided what each kind of customer should see. The criterion was conversion: which experience makes it more likely that the person moves forward.",
      stack: ["React", "Node.js", "Contentful"],
      href: "https://www.telus.com",
      hrefLabel: "See telus.com",
    },
  ],
  codeSection: {
    title: "Public code",
    intro:
      "Personal projects and technical demos you can read and run. They are not commercial production systems.",
    problem: "Problem",
    architecture: "Architecture",
    decision: "Key decision",
    repoLabel: "View on GitHub",
    moreLabel: "More on GitHub",
  },
  repos: [
    {
      name: "quote-desk-mcp",
      kind: "Personal project",
      problem:
        "A salesperson wants to ask an AI client why a quote is stuck and move it forward, without the AI seeing other people's data or bypassing approval.",
      architecture:
        "A stateless MCP server over HTTP in front of PostgreSQL. It exposes three narrow tools: search, read, and submit for approval.",
      decision:
        "The server enforces permissions, rules, and auditing, not the model's instructions. No tool can approve.",
      note: "For local use, with fictional data.",
      stack: ["TypeScript", "Node.js", "MCP", "PostgreSQL", "Docker"],
      href: "https://github.com/JorgeFi18/quote-desk-mcp",
    },
    {
      name: "aws-cd-chatbot-backend",
      kind: "Talk demo",
      problem:
        "Show live, with little code, how to connect a real-time chat to an Amazon Bedrock agent.",
      architecture:
        "An Express server with Socket.IO that receives each message, invokes the Bedrock agent, and sends the answer back to the chat.",
      decision:
        "One session identifier ties the socket room to the agent session, and agent failures reach the user as a message.",
      note: "",
      stack: ["JavaScript", "Node.js", "Express", "Socket.IO", "Amazon Bedrock"],
      href: "https://github.com/JorgeFi18/aws-cd-chatbot-backend",
      talk: { id: "aws-2024" as TalkId, label: "See the talk" },
    },
  ],
  communitySection: {
    title: "Community",
    intro:
      "I like what I do and I enjoy sharing it. I'm an active speaker in the AWS Guatemala community and share tech content on TikTok: bringing what I learn by building to the stage and online.",
    speakerProfileLabel: "Speaker profile on Sessionize",
    speakerProfileHref: "https://sessionize.com/jorge-figueroa-gt/",
    tiktokLabel: "TikTok (@jorgefi_dev)",
    tiktokHref: "https://www.tiktok.com/@jorgefi_dev",
    eventLinkLabel: "awscommunityday.gt",
    eventHref: "https://awscommunityday.gt",
  },
  talks: [
    {
      id: "aws-2025" as TalkId,
      event: "AWS Community Day Guatemala",
      date: "Oct 18, 2025",
      dateTime: "2025-10-18",
      venue: "Universidad Rafael Landívar, Guatemala City",
      title: "Modern IaC: Build and Deploy a Serverless Architecture on AWS with SST",
      summary:
        "Infrastructure as code in type-safe TypeScript with SST: wiring Lambda functions, APIs, databases, and storage with Live Lambda Development to test and debug locally in real time without waiting on full cloud redeployments.",
      topics: ["IaC", "SST", "TypeScript", "AWS Lambda", "Serverless"],
      bannerAlt:
        "Official talk artwork: AWS Community Day Guatemala, “IaC: Crea y despliega una arquitectura serverless en AWS con SST”, October 18, 2025, with Jorge Figueroa.",
      photoAlts: [
        "Jorge speaks into a microphone in front of the Universidad Rafael Landívar stage.",
        "View of the hall during the talk, with the “¡Soy Jorge Figueroa!” slide above the stage.",
        "Selfie of Jorge holding the AWS Community Day award, with the audience waving behind him.",
        "Jorge receives the AWS Community Day Guatemala award next to an organizer.",
      ],
    },
    {
      id: "aws-2024" as TalkId,
      event: "AWS Community Day Guatemala",
      date: "Oct 19, 2024",
      dateTime: "2024-10-19",
      venue: "Universidad Rafael Landívar, Guatemala City",
      title: "Build and Deploy Your Own Generative AI Chatbot with Amazon Bedrock and Claude 3.5",
      summary:
        "From integrating Amazon Bedrock and Claude 3.5 with custom domain context to taking it to production: comparing App Runner and Elastic Beanstalk, securing endpoints with API Gateway, frontend delivery on Amplify, and CI/CD with CodeBuild and CodeDeploy.",
      topics: ["Amazon Bedrock", "Claude 3.5", "App Runner", "API Gateway", "Amplify", "CI/CD"],
      bannerAlt:
        "Official talk artwork: AWS Community Day Guatemala, “Crea un chatbot con AWS Bedrock y Claude”, October 19, 2024, with Jorge Figueroa.",
      photoAlts: [
        "Jorge explains to a room of attendees seated at their desks.",
        "Jorge presents next to the screen showing the steps to deploy the app on Amplify.",
        "Jorge in an AWS Community Day T-shirt, in front of the chatbot demo on screen.",
      ],
    },
  ],
  skillsSection: {
    title: "Engineering Expertise",
    intro: "Four areas that complement each other. In each one, the main tools come first.",
  },
  skillGroups: [
    {
      label: "Frontend engineering",
      icon: "frontend" as IconName,
      statement: "Architectures several teams can grow, with attention to the people using the product.",
      groups: [
        { label: "Core", items: ["React", "Next.js", "TypeScript"] },
        { label: "Also", items: ["Vue", "Angular"] },
        { label: "Architecture", items: ["Microfrontends", "Module Federation", "Next.js multi-zone"] },
        { label: "Products", items: ["Headless e-commerce", "CMS", "Dashboards", "Back-office", "Onboarding and KYC"] },
        { label: "Quality", items: ["Design systems", "Accessibility", "Performance", "Technical SEO"] },
      ],
    },
    {
      label: "Backend engineering",
      icon: "server" as IconName,
      statement: "APIs and services that are easy to follow, integrate, and diagnose when something fails.",
      groups: [
        { label: "Core", items: ["Node.js", "TypeScript", "Go"] },
        { label: "Serverless jobs", items: ["Python"] },
        { label: "Architecture", items: ["REST APIs", "BFF", "Microservices", "Distributed systems"] },
        { label: "Integration", items: ["Authentication and authorization", "Webhooks", "Async workflows", "Failure handling"] },
        { label: "Data", items: ["PostgreSQL", "MongoDB", "DynamoDB", "DocumentDB", "Redis"] },
      ],
    },
    {
      label: "Cloud architecture",
      icon: "cloud" as IconName,
      statement: "Hands-on AWS work, with reliability and cost as part of the design.",
      groups: [
        { label: "Compute", items: ["Lambda", "EKS", "EC2", "ECR"] },
        { label: "Delivery", items: ["API Gateway", "CloudFront", "Route 53", "Amplify", "S3"] },
        { label: "Operations", items: ["CI/CD", "CloudWatch", "New Relic", "Sentry"] },
        { label: "Focus", items: ["Scalability", "Reliability", "Cost optimization"] },
      ],
    },
    {
      label: "Applied AI",
      icon: "ai" as IconName,
      statement: "LLMs and agents in production, with limits and validations that don't depend on the model.",
      groups: [
        { label: "Models", items: ["OpenAI", "Anthropic", "Gemini", "Amazon Bedrock"] },
        { label: "Building", items: ["Vercel AI SDK", "Tool calling", "MCP"] },
        { label: "Control", items: ["Agent orchestration", "Deterministic validations", "Automation"] },
        { label: "Day to day", items: ["Claude Code", "Codex", "GitHub Copilot", "Subagents for implementation, review, and testing"] },
      ],
    },
  ],
  scopeSection: {
    title: "Scope",
    intro: "In a hiring process, this is what I can take on from the first month.",
  },
  scope: [
    {
      text: "Architecture from diagram to production, with pragmatic decisions on performance, reliability, and cost",
      icon: "architecture" as IconName,
    },
    {
      text: "Hands-on development end to end: frontend in React and Next.js, and APIs, BFFs, and microservices in Node.js and Go",
      icon: "server" as IconName,
    },
    {
      text: "AI features in the product: agents, tools, and validations, starting from a real user problem",
      icon: "agent" as IconName,
    },
    {
      text: "Technical leadership: mentoring, clear goals, and working with customers, Product, Design, and Operations",
      icon: "management" as IconName,
    },
    {
      text: "AI-assisted development practices: MCP workshops, templates, PR review, and spec-driven development",
      icon: "dx" as IconName,
    },
  ],
  contact: {
    eyebrow: "Contact",
    heading: "If the role means shaping the architecture and writing the code too, let's talk.",
  },
  diagram: {
    aria: "Conceptual layered diagram. Users and the business reach web applications; external integrations send webhooks. Both go through an API gateway and BFF with authentication and authorization. From there, calls go to backend services, which read data and start async jobs, and to AI agents, which run tools. Everything runs in the cloud, with observability, security, and reliability across all layers.",
    caption: "The kinds of systems I build. A conceptual model, not a single production system.",
    cloud: "Cloud · AWS",
    crossCutting: "Observability · Security · Reliability",
    legend: { sync: "Request", async: "Async", agent: "Agent" },
    nodes: {
      users: { label: "Users and business", detail: "requirements" },
      web: { label: "Web apps", detail: "Next.js · React" },
      integrations: { label: "Integrations", detail: "payments · identity" },
      gateway: { label: "API gateway · BFF", detail: "authentication and authorization" },
      services: { label: "Services", detail: "Node.js · Go" },
      agents: { label: "AI agents", detail: "orchestration" },
      data: { label: "Data", detail: "PostgreSQL · Redis" },
      jobs: { label: "Jobs", detail: "Lambda · Python" },
      tools: { label: "Tools", detail: "MCP · APIs" },
    },
  },
  marqueeLabel: "Technologies",
} satisfies typeof es;

export type Copy = typeof es;

export const dictionaries: Record<Locale, Copy> = { es, en };

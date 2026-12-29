import type { CaseStudyContent } from "@/content/case-studies/types";

export const aiCopilotEs: CaseStudyContent = {
  title: "Construir un AI Copilot para comercio conversacional",
  description:
    "De encontrar los cuellos de botella en conversaciones reales a lanzar un asistente de IA en producción por el que los clientes pagan.",
  role: "Solutions Architect",
  period: "2025 · desde inicios del segundo trimestre",
  domain: "SaaS B2B · IA conversacional",
  contribution:
    "Ayudé a impulsar el Copilot desde la investigación y el diseño técnico hasta la implementación, la validación con clientes y la comercialización.",
  outcome: "Clientes existentes subieron de plan y otros compraron el Copilot como complemento pago.",
  metrics: [
    { value: "3", label: "Capacidades de IA en la primera versión en producción" },
    { value: "~5", label: "Conjuntos de datos de evaluación" },
  ],
  sections: [
    {
      kind: "context",
      id: "summary",
      title: "Resumen",
      blocks: [
        {
          type: "paragraph",
          text: "A inicios del segundo trimestre de 2025 queríamos sumar capacidades de IA que generaran nuevos ingresos recurrentes para Cliengo. No quería construir funciones de IA solo porque la tecnología estaba de moda. Quería encontrar problemas que de verdad afectaran a los clientes y a sus conversaciones.",
        },
        {
          type: "paragraph",
          text: "Lo que empezó como una herramienta interna para analizar conversaciones terminó siendo un AI Copilot en producción, dentro de nuestro Live Chat. Pasó de tres acciones serverless especializadas a una arquitectura agéntica extensible, con herramientas que respetan permisos, evaluaciones estructuradas y monitoreo de uso.",
        },
      ],
    },
    {
      kind: "context",
      id: "opportunity",
      title: "La oportunidad de negocio",
      blocks: [
        {
          type: "paragraph",
          text: "Cliengo ya ayudaba a las empresas a automatizar conversaciones y generar leads con chatbots. Pero una parte importante de la experiencia del cliente ocurría después, cuando la conversación pasaba a un operador humano.",
        },
        {
          type: "paragraph",
          text: "Queríamos mejorar esa parte y encontrar nuevas formas de aumentar los ingresos recurrentes mensuales. Lo difícil era dar con casos de uso que los clientes valoraran lo suficiente como para pagar por ellos. Por eso no partimos de una lista de funciones de moda, sino de las conversaciones que nuestros clientes ya tenían.",
        },
      ],
    },
    {
      kind: "problem",
      id: "discovery",
      title: "Investigación: usar IA para saber dónde ayudaba la IA",
      blocks: [
        {
          type: "paragraph",
          text: "Ya teníamos analítica de producto en Amplitude, pero yo quería entender mejor la calidad de las conversaciones y el desempeño de los operadores. Desarrollé un agente de IA interno que analizaba lotes de hasta 500 conversaciones y extraía indicadores como:",
        },
        { type: "list", items: ["Calidad de la conversación", "Tasa de éxito de las conversaciones", "Conversaciones sin responder"] },
        {
          type: "paragraph",
          text: "El agente nos ayudó a explorar dónde fallaba la experiencia y en qué necesitaban apoyo los operadores. No elegía ni construía funciones: nos daba evidencia, y nosotros planteábamos las hipótesis de producto. De esas hipótesis salió el AI Copilot.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "conversations", kind: "document", label: "Datos de conversaciones", col: 1, row: 1 },
              { id: "amplitude", kind: "external", label: "Amplitude", detail: "analítica de producto", col: 2, row: 1 },
              { id: "agent", kind: "agent", label: "Agente de análisis", detail: "hasta 500 por lote", col: 1.5, row: 2 },
              { id: "indicators", kind: "document", label: "Indicadores de calidad", col: 1.5, row: 3 },
              { id: "hypotheses", kind: "people", label: "Hipótesis de producto", detail: "planteadas por el equipo", col: 1.5, row: 4 },
              { id: "copilot", kind: "service", label: "AI Copilot", col: 1.5, row: 5 },
            ],
            edges: [
              { from: "conversations", to: "agent", kind: "sync" },
              { from: "amplitude", to: "agent", kind: "sync" },
              { from: "agent", to: "indicators", kind: "sync" },
              { from: "indicators", to: "hypotheses", kind: "sync" },
              { from: "hypotheses", to: "copilot", kind: "sync" },
            ],
            boundaries: [
              { label: "Herramienta interna", nodes: ["agent", "indicators"] },
              { label: "Producto para clientes", labelAt: "bottom", nodes: ["copilot"] },
            ],
            description:
              "Proceso de investigación. Los datos de conversaciones y la analítica de Amplitude alimentan un agente de análisis interno, que produce indicadores de calidad. Con ellos, el equipo plantea hipótesis de producto que llevan al AI Copilot. El agente de análisis es una herramienta interna; el Copilot es un producto aparte, para clientes.",
            caption: "Vista conceptual de la investigación. El agente interno y el Copilot son sistemas distintos.",
          },
        },
      ],
    },
    {
      kind: "contribution",
      blocks: [
        {
          type: "paragraph",
          text: "El Copilot fue un trabajo de equipo y yo fui uno de sus principales impulsores. Mi parte incluyó:",
        },
        {
          type: "list",
          items: [
            "Desarrollar el agente interno de análisis e identificar en qué podían mejorar las conversaciones atendidas por personas.",
            "Llevar la propuesta del Copilot a las conversaciones con dirección y producto.",
            "Diseñar la arquitectura técnica y, más adelante, llevarla hacia la orquestación agéntica de herramientas.",
            "Participar directamente en la implementación y las pruebas.",
            "Trabajar con ventas y con clientes para validar la solución.",
            "Ayudar a establecer los controles de confiabilidad, observabilidad, evaluación y uso.",
          ],
        },
      ],
    },
    {
      kind: "implementation",
      id: "first-release",
      title: "La primera versión",
      blocks: [
        { type: "paragraph", text: "Empezamos con tres capacidades prácticas:" },
        {
          type: "list",
          items: [
            "Resumen de conversaciones: entender una conversación larga sin leer cada mensaje.",
            "Mejora de mensajes: ajustar el tono y el estilo de una respuesta, con alternativas amigables, formales y profesionales.",
            "Análisis de conversaciones: obtener información sobre la conversación, incluido el sentimiento del visitante.",
          ],
        },
        {
          type: "paragraph",
          text: "Pusimos el Copilot en la barra de herramientas del Live Chat, junto a controles que los operadores ya usaban, como el campo de mensaje y el selector de emojis. La IA llegó a su flujo de trabajo de siempre y nadie tuvo que aprender otro producto.",
        },
        {
          type: "chat",
          chat: {
            title: "Chat en vivo",
            messages: [
              { from: "visitor", author: "Visitante", text: "¡Hola! Pedí una lámpara el lunes. ¿Todavía puedo cambiar la dirección de entrega?" },
              { from: "operator", author: "Operador", text: "¡Hola! Déjame revisar tu pedido." },
              { from: "visitor", author: "Visitante", text: "Gracias. Me mudo este fin de semana y me preocupa un poco." },
            ],
            draft: "si se puede cambiar, mandame la nueva direccion",
            assistant: {
              name: "Copilot",
              actions: [
                { label: "Resumir conversación", detail: "Lo importante, sin releer todo" },
                { label: "Mejorar mensaje", detail: "Amigable, formal o profesional" },
                { label: "Analizar conversación", detail: "Información útil, incluido el sentimiento" },
              ],
            },
            description:
              "Ilustración conceptual de un chat en vivo. Un visitante pide cambiar la dirección de entrega y un operador le está respondiendo. Debajo del mensaje en curso, una barra de herramientas tiene un selector de emojis y un botón de Copilot con tres acciones: resumir la conversación, mejorar el mensaje y analizar la conversación.",
            caption: "Ilustración conceptual con contenido inventado. No es una captura de Cliengo.",
          },
        },
      ],
    },
    {
      kind: "architecture",
      id: "architecture-v1",
      title: "Arquitectura V1: validar la hipótesis",
      blocks: [
        {
          type: "paragraph",
          text: "La primera implementación era completamente serverless. API Gateway recibía cada solicitud y la delegaba a una de tres funciones de AWS Lambda, cada una a cargo de una sola capacidad. Así pudimos empezar con operaciones bien definidas y comprobar el valor del producto antes de ampliar su alcance.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "chat", kind: "client", label: "Live Chat", col: 2, row: 1 },
              { id: "gateway", kind: "cloud", label: "API Gateway", col: 2, row: 2 },
              { id: "summary", kind: "cloud", label: "Resumir", detail: "Lambda", col: 1, row: 3 },
              { id: "message", kind: "cloud", label: "Mejorar mensaje", detail: "Lambda", col: 2, row: 3 },
              { id: "analysis", kind: "cloud", label: "Analizar", detail: "Lambda", col: 3, row: 3 },
              { id: "llm", kind: "external", label: "Proveedor de LLM", col: 2, row: 4 },
            ],
            edges: [
              { from: "chat", to: "gateway", kind: "sync" },
              { from: "gateway", to: "summary", kind: "sync" },
              { from: "gateway", to: "message", kind: "sync" },
              { from: "gateway", to: "analysis", kind: "sync" },
              { from: "summary", to: "llm", kind: "sync" },
              { from: "message", to: "llm", kind: "sync" },
              { from: "analysis", to: "llm", kind: "sync" },
            ],
            boundaries: [{ label: "AWS", nodes: ["gateway", "summary", "message", "analysis"] }],
            description:
              "Arquitectura V1. El Live Chat llama a AWS API Gateway, que delega en tres funciones de AWS Lambda: resumen de conversaciones, mejora de mensajes y análisis de conversaciones. Cada función llama al proveedor de LLM.",
            caption: "V1: una función Lambda por capacidad.",
          },
        },
        {
          type: "decision",
          title: "Una función serverless por capacidad",
          context: "El producto todavía estaba validando su propuesta de valor inicial.",
          decision: "Implementar capacidades de IA especializadas como funciones serverless independientes.",
          tradeoff: "Cada función nueva del producto implicaba crear o ampliar un endpoint y su Lambda.",
        },
      ],
    },
    {
      kind: "architecture",
      id: "architecture-v2",
      title: "Arquitectura V2: de funciones a capacidades agénticas",
      blocks: [
        {
          type: "paragraph",
          text: "Cuando el producto creció, agregamos un campo de texto libre para que los operadores pidieran lo que necesitaban con sus propias palabras. El diseño original empezó a quedarse corto, porque cada capacidad adicional exigía otra función Lambda y cambios en API Gateway.",
        },
        {
          type: "paragraph",
          text: "Pasamos de la implementación serverless a un servicio dedicado en Node.js y TypeScript, con orquestación centralizada de agentes sobre Vercel AI SDK. Las capacidades nuevas ya se podían agregar como herramientas del agente, y no como endpoints públicos. También ganamos control sobre la preparación del contexto, las herramientas disponibles, la ejecución, los permisos y el monitoreo de uso.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "chat", kind: "client", label: "Live Chat", col: 1, row: 1 },
              { id: "retrieve", kind: "service", label: "Obtener la conversación", col: 1, row: 2 },
              { id: "context", kind: "service", label: "Preparar el contexto", col: 1, row: 3 },
              { id: "permissions", kind: "service", label: "Validar permisos", detail: "define qué tools hay", col: 1, row: 4 },
              { id: "orchestrator", kind: "agent", label: "Orquestador", detail: "Vercel AI SDK", col: 1, row: 5 },
              { id: "llm", kind: "external", label: "LLM", detail: "elige una tool permitida", col: 2, row: 5 },
              { id: "tools", kind: "tool", label: "Ejecutar la tool", detail: "lo hace la aplicación", col: 1, row: 6 },
            ],
            edges: [
              { from: "chat", to: "retrieve", kind: "sync", label: "instrucción + ID del chat", twoWay: true },
              { from: "retrieve", to: "context", kind: "sync" },
              { from: "context", to: "permissions", kind: "sync" },
              { from: "permissions", to: "orchestrator", kind: "sync" },
              { from: "orchestrator", to: "llm", kind: "agent", twoWay: true },
              { from: "orchestrator", to: "tools", kind: "agent", label: "llamada y resultado", twoWay: true },
            ],
            boundaries: [
              {
                label: "Node.js + TypeScript",
                labelAt: "bottom",
                nodes: ["retrieve", "context", "permissions", "orchestrator", "tools"],
              },
            ],
            crossCutting: {
              label: "En todo el flujo",
              items: ["Permisos de la aplicación", "Registro de uso", "Monitoreo en New Relic"],
            },
            description:
              "Arquitectura V2. El Live Chat envía la instrucción del usuario y el ID de la conversación a un servicio en Node.js y TypeScript. El servicio obtiene la conversación, la prepara como contexto y valida los permisos del usuario para definir qué herramientas están disponibles. Un orquestador centralizado sobre Vercel AI SDK se lo pasa al LLM, que elige entre las herramientas permitidas. La aplicación ejecuta la herramienta y devuelve el resultado. Los permisos de la aplicación, el registro de uso y el monitoreo en New Relic aplican a todo el flujo.",
            caption: "V2: componentes lógicos del servicio. No muestra cómo ni dónde se desplegaban.",
          },
        },
        {
          type: "table",
          title: "Qué cambió entre las dos arquitecturas",
          columns: ["Aspecto", "Serverless especializada", "Agente centralizado en Node.js"],
          rows: [
            ["Sumar funciones", "Nuevas Lambdas y cambios en endpoints", "Nuevas herramientas en la capa de orquestación"],
            ["Interacción", "Operaciones predefinidas", "Instrucciones en lenguaje natural"],
            ["Control de ejecución", "Repartido entre funciones", "Centralizado en la aplicación"],
            ["Beneficio principal", "Validar rápido el producto inicial", "Extensibilidad y más control de la ejecución"],
            ["Costo principal", "La integración se complica con cada capacidad", "Más responsabilidad de operar un servicio dedicado"],
          ],
        },
      ],
    },
    {
      kind: "decisions",
      id: "models-and-cost",
      title: "Elección del modelo y costos",
      blocks: [
        {
          type: "paragraph",
          text: "Empezamos con modelos de OpenAI. Después pasamos a Gemini, donde teníamos un presupuesto de uso que nos dio margen para optimizar el costo de desarrollar y validar el producto.",
        },
        {
          type: "paragraph",
          text: "Elegir el modelo nunca fue solo una decisión técnica. También tenía que cerrar con la economía de ofrecer IA dentro de un SaaS en crecimiento. Seguíamos el gasto de infraestructura en AWS Cost Explorer y usábamos las API keys para medir el consumo de cada proveedor de IA.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "permissions",
      title: "Ejecución que respeta permisos",
      blocks: [
        {
          type: "paragraph",
          text: "El Copilot heredaba los permisos que cada usuario ya tenía en la aplicación. Un usuario de solo lectura, por ejemplo, podía pedir resúmenes y análisis, pero no sugerencias de mensajes.",
        },
        {
          type: "table",
          title: "Capacidades según el permiso",
          columns: ["Capacidad", "Usuario de solo lectura", "Usuario autorizado para asistencia de mensajes"],
          rows: [
            ["Resumen de la conversación", "Permitido", "Permitido"],
            ["Análisis de la conversación", "Permitido", "Permitido"],
            ["Sugerencias de mensajes", "No permitido", "Permitido"],
          ],
        },
        {
          type: "decision",
          title: "Los permisos son de la aplicación",
          decision:
            "Controlar el acceso a cada capacidad en la aplicación, sin depender solo de las instrucciones del prompt.",
          rationale: "Un asistente de IA no debería saltarse el modelo de permisos del producto en el que funciona.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "reliability",
      title: "Confiabilidad, observabilidad y uso",
      blocks: [
        {
          type: "paragraph",
          text: "Una función de IA en producción necesita más que un buen prompt. El Copilot tenía ejecución y reintentos controlados, límites a cuánto podía avanzar el agente y validaciones deterministas en la aplicación. Las operaciones fallidas generaban alertas en New Relic.",
        },
        {
          type: "paragraph",
          text: "También registrábamos cuántas solicitudes recibía el Copilot y qué capacidades se pedían. Eso nos daba visibilidad operativa y una base para decisiones comerciales. Los cupos mensuales por plan eran una idea a futuro: un plan podría incluir, por ejemplo, 50 usos al mes. El registro de uso ya funcionaba; ese límite es solo un ejemplo, no una política de precios publicada.",
        },
      ],
    },
    {
      kind: "implementation",
      id: "evaluation",
      title: "Cómo evaluamos la calidad",
      blocks: [
        { type: "subheading", text: "Primero, las personas" },
        {
          type: "paragraph",
          text: "Probamos el Copilot con el propio equipo de ventas de Cliengo, que usaba el Live Chat todos los días para vender. Sus comentarios venían de conversaciones reales, no solo de ejemplos sintéticos.",
        },
        { type: "subheading", text: "Un LLM como juez" },
        {
          type: "paragraph",
          text: "También usamos un LLM para evaluar los resúmenes, análisis y sugerencias generados, comparándolos con la última versión disponible de la conversación original. El juez aplicaba una rúbrica definida y devolvía una salida estructurada.",
        },
        {
          type: "paragraph",
          text: "En ese momento manteníamos unos cinco conjuntos de datos de evaluación, y ese trabajo incluyó revisar conversaciones de clientes seleccionados.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "conversation", kind: "document", label: "Conversación original", col: 1, row: 1 },
              { id: "response", kind: "agent", label: "Respuesta del Copilot", col: 2, row: 1 },
              { id: "judge", kind: "agent", label: "LLM como juez", detail: "rúbrica de evaluación", col: 1, row: 2 },
              { id: "output", kind: "document", label: "Salida estructurada", col: 1, row: 3 },
              { id: "sales", kind: "people", label: "Equipo de ventas", detail: "comentarios humanos", col: 2, row: 3 },
              { id: "review", kind: "people", label: "Revisión de calidad", col: 1.5, row: 4 },
            ],
            edges: [
              { from: "conversation", to: "response", kind: "sync" },
              { from: "conversation", to: "judge", kind: "sync" },
              { from: "response", to: "judge", kind: "sync" },
              { from: "judge", to: "output", kind: "sync" },
              { from: "response", to: "sales", kind: "sync" },
              { from: "output", to: "review", kind: "sync" },
              { from: "sales", to: "review", kind: "sync" },
            ],
            description:
              "Proceso de evaluación. El Copilot genera una respuesta a partir de una conversación original. Un LLM que actúa como juez compara ambas con una rúbrica y devuelve una salida estructurada para la revisión de calidad. En paralelo, el equipo de ventas usa el Copilot y aporta comentarios humanos, que también llegan a esa revisión.",
            caption:
              "Dos formas complementarias de revisar la calidad. Era trabajo de evaluación, no un control sobre cada solicitud en producción.",
          },
        },
      ],
    },
    {
      kind: "results",
      id: "commercialization",
      title: "Validación con clientes y lanzamiento",
      blocks: [
        {
          type: "paragraph",
          text: "Ofrecimos a clientes seleccionados una prueba de un mes para saber si el producto les servía. Después de esa etapa, vendimos el Copilot en los planes avanzados y como complemento pago.",
        },
        {
          type: "paragraph",
          text: "Hay un momento que recuerdo bien: cuando presentamos el Copilot a un cliente que usaba Cliengo sobre todo para atención al cliente. Para ellos, la calidad, la efectividad y la velocidad de respuesta eran críticas. Su primera reacción mezcló un escepticismo sano con entusiasmo por lo que veían como un gran paso para el producto. Fue una validación valiosa, en el mundo real, de cómo estábamos llevando la IA a la comunicación con clientes.",
        },
      ],
    },
    {
      kind: "results",
      id: "impact",
      title: "Impacto en el negocio",
      blocks: [
        {
          type: "paragraph",
          text: "La iniciativa se tradujo en resultados comerciales. Varios clientes existentes subieron de plan y otros compraron el Copilot como complemento pago.",
        },
        {
          type: "paragraph",
          text: "También le dejó a Cliengo una arquitectura en la que las capacidades de IA se agregan como herramientas, y datos de uso para apoyar futuras decisiones de producto.",
        },
      ],
    },
    {
      kind: "learnings",
      title: "Lo que aprendí",
      blocks: [
        {
          type: "list",
          items: [
            "Las funciones de IA más valiosas nacen de un problema real del usuario, no de un modelo ni de un framework.",
            "Una arquitectura simple y especializada puede ser la correcta para validar un producto.",
            "La complejidad de la arquitectura debería crecer cuando hay una necesidad concreta que la justifique.",
            "Los agentes necesitan controles deterministas sobre los permisos y la ejecución.",
            "Los comentarios de personas y las evaluaciones automáticas detectan cosas distintas, por eso funcionan mejor juntos.",
            "Cuando la IA forma parte de un SaaS comercial, hay que poder ver cuánto cuesta y cómo se usa.",
          ],
        },
        {
          type: "paragraph",
          text: "La lección más grande fue que construir un buen producto de IA no consiste en lograr que el modelo haga más. Consiste en entender dónde la IA aporta valor real y en diseñar los controles de ingeniería, producto y operación que hacen confiable ese valor.",
        },
      ],
    },
  ],
  references: [
    { label: "Cliengo Copilot, página del producto", href: "https://www.cliengo.com/ia-copilot-chatbots" },
    { label: "Relacionado: reportes de conversaciones de Cliengo", href: "https://www.cliengo.com/reportes-cliengo" },
  ],
};

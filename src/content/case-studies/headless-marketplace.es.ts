import type { CaseStudyContent } from "@/content/case-studies/types";

export const headlessMarketplaceEs: CaseStudyContent = {
  title: "Construir un marketplace headless desde cero",
  description:
    "Diseñar y entregar una plataforma de e-commerce distribuida dentro de un ecosistema bancario, equilibrando confianza, escalabilidad, seguridad y tiempo de salida al mercado.",
  role: "Líder técnico",
  period: "Agosto de 2025 – noviembre de 2026",
  domain: "E-commerce · Ecosistema bancario · Sistemas distribuidos",
  contribution:
    "Ayudé a liderar la arquitectura, la planificación técnica, la formación del equipo y la implementación desde cero.",
  outcome: "El lanzamiento general del marketplace se entregó en la fecha prevista, en junio de 2026.",
  metrics: [
    { value: "~3 meses", label: "Del inicio al primer MVP funcional" },
    { value: "50/50", label: "Reparto del tráfico de búsqueda alcanzado entre Algolia y el motor interno" },
  ],
  sections: [
    {
      kind: "context",
      id: "summary",
      title: "Resumen",
      blocks: [
        {
          type: "paragraph",
          text: "Cuando entré a ITTI, en agosto de 2025, el reto era construir un marketplace que ayudara a superar la desconfianza hacia las compras en línea en Paraguay y que, a la vez, aportara más valor a un ecosistema bancario existente. Tenía que combinar una experiencia de compra confiable con beneficios para los clientes del banco: ofertas exclusivas para tarjetahabientes, cashback y puntos de lealtad.",
        },
        {
          type: "paragraph",
          text: "Ayudé a liderar la arquitectura, la planificación técnica, la formación del equipo y la implementación. Tuvimos un primer MVP funcional en unos tres meses, abrimos una versión controlada para Friends & Family en diciembre de 2025 y cumplimos la meta de lanzamiento general en junio de 2026. El momento más gratificante fue celebrar en equipo nuestra primera venta real.",
        },
      ],
    },
    {
      kind: "problem",
      id: "constraints",
      title: "Contexto y restricciones",
      blocks: [
        {
          type: "paragraph",
          text: "Umarket nunca se pensó como un sitio de e-commerce aislado. Era parte de un ecosistema bancario más amplio, donde la confianza de los clientes y los beneficios financieros podían animar a más personas a comprar en línea.",
        },
        {
          type: "paragraph",
          text: "El banco ya atendía a más de un millón de usuarios al mes. Esa era la audiencia del banco, no el tráfico del marketplace, pero hizo que la escalabilidad fuera un punto importante desde el primer diseño. Las principales restricciones eran:",
        },
        {
          type: "list",
          items: [
            "Una fecha de lanzamiento ambiciosa.",
            "La integración con servicios bancarios existentes, con aprobaciones formales para acceder a los sistemas centrales.",
            "Requisitos de seguridad y pruebas de penetración.",
            "Dependencias de otros equipos.",
            "Formar el equipo de ingeniería y crear una base de código nueva al mismo tiempo.",
          ],
        },
        {
          type: "paragraph",
          text: "Con tantas personas involucradas, los diagramas técnicos y las propuestas de arquitectura claras fueron esenciales para coordinar con otros equipos y con la dirección.",
        },
      ],
    },
    {
      kind: "contribution",
      id: "starting-point",
      title: "Empezar desde cero",
      blocks: [
        {
          type: "paragraph",
          text: "Existía un prototipo inicial basado en un storefront de referencia de Next.js. Decidimos descartarlo y empezar una base de código nueva, alineada con lo que la arquitectura iba a necesitar a largo plazo. Mis primeras prioridades fueron:",
        },
        {
          type: "list",
          items: [
            "Definir la arquitectura y los estándares técnicos.",
            "Planificar la hoja de ruta de entrega.",
            "Reclutar ingenieros con experiencia que ayudaran a sentar bases sólidas.",
            "Coordinar con Producto, UX, Operaciones y otros equipos técnicos.",
          ],
        },
        {
          type: "timeline",
          title: "Línea de tiempo de la entrega",
          items: [
            { date: "Agosto de 2025", title: "Inicio", text: "Arranque del proyecto y definición de la arquitectura." },
            {
              date: "Alrededor de noviembre de 2025",
              title: "Primer MVP funcional",
              text: "La primera versión funcional del producto, antes de abrirla a usuarios.",
            },
            {
              date: "Diciembre de 2025",
              title: "Versión para Friends & Family",
              text: "En producción, con acceso limitado a una lista de usuarios autorizados.",
            },
            { date: "Junio de 2026", title: "Lanzamiento general", text: "Entregado en la fecha prevista." },
            {
              date: "Después del lanzamiento",
              title: "Crecimiento",
              text: "Aumento de las ventas y optimización del producto.",
            },
          ],
        },
      ],
    },
    {
      kind: "decisions",
      id: "mvp",
      title: "Definir el MVP",
      blocks: [
        {
          type: "paragraph",
          text: "El alcance inicial cubría lo esencial de la compra: autenticación e identificación del cliente, página de inicio con promociones, búsqueda, listados, detalle de producto, carrito y un checkout simplificado.",
        },
        {
          type: "paragraph",
          text: "Algunas capacidades de largo plazo todavía estaban en desarrollo y decidimos no esperarlas. Integramos Algolia mientras se construía un motor de búsqueda interno, y configuramos a mano las promociones de la página de inicio mientras se desarrollaba un servicio de personalización.",
        },
        {
          type: "decision",
          title: "Una compra completa antes que una plataforma completa",
          context:
            "Varias capacidades de la plataforma a largo plazo seguían en desarrollo y la fecha de lanzamiento era ambiciosa.",
          decision:
            "Priorizar una experiencia de compra completa y usable antes que implementar desde el inicio todas las capacidades de largo plazo.",
          tradeoff:
            "Algunas partes empezaron como soluciones manuales o temporales. Fueron decisiones conscientes para salir antes al mercado, con su reemplazo ya previsto.",
        },
      ],
    },
    {
      kind: "architecture",
      id: "architecture",
      title: "Arquitectura del sistema",
      blocks: [
        {
          type: "paragraph",
          text: "La plataforma tenía tres capas principales: un frontend en Next.js dividido en zonas con despliegue independiente, un Backend for Frontend (BFF) dedicado y microservicios en Go organizados por dominio, como usuarios, carrito, stock, órdenes, pagos y búsqueda.",
        },
        {
          type: "paragraph",
          text: "Los servicios se comunicaban por APIs, webhooks y mensajes asíncronos con Amazon SNS y SQS, y Kong era el API gateway. La plataforma corría sobre AWS EKS y Nullplatform.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "home", kind: "client", label: "Home", col: 1, row: 1 },
              { id: "core", kind: "client", label: "Core Commerce", col: 2, row: 1 },
              { id: "checkout", kind: "client", label: "Checkout", col: 3, row: 1 },
              { id: "bff", kind: "service", label: "BFF", detail: "Node.js + TS", col: 2, row: 2 },
              { id: "valkey", kind: "database", label: "Valkey", detail: "caché", col: 3, row: 2 },
              { id: "services", kind: "service", label: "Servicios Go", detail: "por dominio", col: 2, row: 3 },
              { id: "messaging", kind: "queue", label: "SNS + SQS", detail: "eventos", col: 3, row: 3 },
              { id: "postgres", kind: "database", label: "PostgreSQL", col: 1, row: 4 },
              { id: "documentdb", kind: "database", label: "DocumentDB", col: 2, row: 4 },
              { id: "dynamodb", kind: "database", label: "DynamoDB", col: 3, row: 4 },
            ],
            edges: [
              { from: "home", to: "bff", kind: "sync" },
              { from: "core", to: "bff", kind: "sync" },
              { from: "checkout", to: "bff", kind: "sync" },
              { from: "bff", to: "valkey", kind: "sync" },
              { from: "bff", to: "services", kind: "sync" },
              { from: "services", to: "messaging", kind: "async" },
              { from: "services", to: "postgres", kind: "sync" },
              { from: "services", to: "documentdb", kind: "sync" },
              { from: "services", to: "dynamodb", kind: "sync" },
            ],
            boundaries: [
              { label: "Next.js multi-zone", nodes: ["home", "core", "checkout"] },
              {
                label: "Persistencia, según la carga",
                labelAt: "bottom",
                nodes: ["postgres", "documentdb", "dynamodb"],
              },
            ],
            crossCutting: {
              label: "En toda la plataforma",
              items: ["Kong API Gateway", "AWS EKS", "Nullplatform", "New Relic", "Squadcast"],
            },
            description:
              "Arquitectura lógica. Tres zonas de Next.js, Home, Core Commerce y Checkout, llaman a un Backend for Frontend en Node.js y TypeScript, que usa Valkey como caché. El BFF llama a microservicios en Go organizados por dominio, como usuarios, carrito, stock, órdenes, pagos y búsqueda. Los servicios intercambian eventos por Amazon SNS y SQS. Según la carga de trabajo, un servicio guarda sus datos en PostgreSQL, DocumentDB o DynamoDB. Kong API Gateway, AWS EKS, Nullplatform, New Relic y Squadcast dan soporte a la plataforma.",
            caption:
              "Vista lógica. Simplifica el recorrido de red, y ningún servicio usaba las tres bases de datos por defecto.",
          },
        },
      ],
    },
    {
      kind: "architecture",
      id: "frontend-and-bff",
      title: "Frontend y BFF",
      blocks: [
        { type: "subheading", text: "Tres zonas, un monorepo" },
        {
          type: "paragraph",
          text: "Elegimos Next.js por su madurez, su ecosistema, el apoyo de su comunidad y una curva de aprendizaje relativamente accesible. En una plataforma que esperaba una audiencia creciente, un framework menos establecido habría sumado un riesgo técnico y organizativo innecesario. También evalué Modern.js por sus capacidades de Module Federation.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "home", kind: "client", label: "Home", col: 1, row: 1 },
              { id: "core", kind: "client", label: "Core Commerce", col: 2, row: 1 },
              { id: "checkout", kind: "client", label: "Checkout", col: 3, row: 1 },
              { id: "packages", kind: "service", label: "Paquetes compartidos", col: 2, row: 2 },
            ],
            edges: [
              { from: "home", to: "packages", kind: "sync" },
              { from: "core", to: "packages", kind: "sync" },
              { from: "checkout", to: "packages", kind: "sync" },
            ],
            boundaries: [
              { label: "Monorepo con Turborepo", labelAt: "bottom", nodes: ["home", "core", "checkout", "packages"] },
            ],
            crossCutting: {
              label: "Paquetes compartidos",
              items: ["Librería de UI (Tailwind)", "Analítica", "SEO", "Utilidades de búsqueda"],
            },
            description:
              "Arquitectura del frontend. Dentro de un monorepo con Turborepo, tres aplicaciones de Next.js, Home, Core Commerce y Checkout, se despliegan de forma independiente. Las tres usan los mismos paquetes compartidos: una librería de UI basada en Tailwind, analítica, SEO y utilidades de búsqueda.",
            caption: "Cada zona se despliega por su cuenta. Las flechas muestran qué código usa cada una.",
          },
        },
        {
          type: "decision",
          title: "Next.js multi-zone con Turborepo",
          context: "Varios equipos tenían que contribuir a un marketplace en crecimiento.",
          decision: "Dividir el frontend en zonas de Next.js dentro de un monorepo con Turborepo y paquetes compartidos.",
          tradeoff:
            "Tener varias unidades de despliegue exige más coordinación y cuidado al integrar. A cambio, las áreas del producto que evolucionan a su propio ritmo quedan menos acopladas.",
        },
        { type: "subheading", text: "Un Backend for Frontend dedicado" },
        {
          type: "paragraph",
          text: "El BFF agregaba las respuestas de los servicios, transformaba los contratos de API, manejaba la caché con Valkey y validaba las entradas. Lo mantuvimos fuera de los route handlers y las server functions de Next.js para separar la orquestación del backend y el renderizado. Y como era Node.js, los ingenieros de frontend que ya conocían JavaScript y TypeScript podían contribuir directamente a la capa de integración.",
        },
        {
          type: "table",
          title: "¿Dónde debía vivir la orquestación del backend?",
          columns: ["Aspecto", "Dentro de Next.js", "BFF independiente en Node.js (elegida)"],
          rows: [
            ["Límites", "La orquestación comparte aplicación con el renderizado", "La orquestación tiene su propia aplicación"],
            ["Experiencia del equipo", "JavaScript y TypeScript", "Los mismos lenguajes, abierto a ingenieros de frontend"],
            ["Caché", "Ligada a cada aplicación de frontend", "En un solo lugar, con Valkey"],
            ["Seguridad", "Entradas validadas en cada aplicación", "Middleware común de validación y seguridad"],
            ["Evolución", "Cambia junto con el frontend", "Cambia y se despliega por su cuenta"],
            ["Costo principal", "Acoplamiento entre ambas partes", "Un servicio más que operar"],
          ],
        },
      ],
    },
    {
      kind: "architecture",
      id: "services-and-data",
      title: "Servicios y datos",
      blocks: [
        {
          type: "paragraph",
          text: "Elegimos Go para los servicios de backend. Su modelo de concurrencia, su librería estándar y la poca necesidad de dependencias de terceros encajaban con nuestros objetivos de ingeniería.",
        },
        {
          type: "paragraph",
          text: "Para el almacenamiento, elegimos según la carga de trabajo en lugar de usar una sola base de datos para todo:",
        },
        {
          type: "table",
          title: "Persistencia según la carga de trabajo",
          columns: ["Base de datos", "Dónde la usamos"],
          rows: [
            ["PostgreSQL", "Dominios que necesitan una fuerte integridad de datos, como órdenes y pagos"],
            [
              "DocumentDB",
              "Algunos servicios con documentos de estructura cambiante, como los de búsqueda y los de gestión de recursos digitales",
            ],
            ["DynamoDB", "Algunas cargas de trabajo, a medida que la arquitectura evolucionó"],
          ],
        },
        {
          type: "paragraph",
          text: "Algunos servicios también tenían que alimentar reportes y analítica. La información de las órdenes, por ejemplo, se transfería al data lake de la organización.",
        },
      ],
    },
    {
      kind: "decisions",
      id: "search",
      title: "Búsqueda: proteger la fecha de salida",
      blocks: [
        {
          type: "paragraph",
          text: "Otro equipo estaba construyendo un motor de búsqueda interno, pensado para la gobernanza de datos a largo plazo y para reglas de búsqueda propias del negocio. Pero si el marketplace dependía de esa entrega, un retraso habría reducido el tiempo para integrar y probar, y habría puesto en riesgo todo el lanzamiento.",
        },
        {
          type: "paragraph",
          text: "Propuse un servicio de búsqueda en Go entre el marketplace y sus proveedores de búsqueda. El marketplace se integraría con un único contrato de API estable, sin importar qué motor respondiera detrás.",
        },
        {
          type: "tradeoffs",
          title: "Las opciones que comparamos",
          options: [
            {
              name: "Esperar el motor interno",
              pros: ["Gobernanza total de los datos"],
              cons: ["Depender de la entrega de otro equipo"],
            },
            { name: "Integrar Algolia directamente", pros: ["Integración rápida"], cons: ["Más acoplamiento con el proveedor"] },
            {
              name: "Servicio de búsqueda en Go",
              pros: ["Búsqueda disponible pronto", "Contrato estable", "Migración progresiva"],
              cons: ["Más trabajo de ingeniería", "Gasto temporal en un proveedor"],
              chosen: true,
            },
          ],
        },
        {
          type: "paragraph",
          text: "Contratamos Algolia por un año mientras seguía el desarrollo del motor interno. Era un gasto importante para el negocio, así que presenté la propuesta a personas no técnicas y la expliqué en sus términos: riesgo de entrega y continuidad del negocio.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "marketplace", kind: "client", label: "Marketplace / BFF", col: 1.5, row: 1 },
              { id: "search", kind: "service", label: "Servicio de búsqueda", detail: "en Go", col: 1.5, row: 2 },
              { id: "algolia", kind: "external", label: "Algolia", detail: "proveedor contratado", col: 1, row: 3 },
              { id: "inhouse", kind: "service", label: "Motor interno", detail: "de otro equipo", col: 2, row: 3 },
            ],
            edges: [
              { from: "marketplace", to: "search", kind: "sync", label: "contrato de API estable", twoWay: true },
              { from: "search", to: "algolia", kind: "sync", label: "50%", twoWay: true },
              { from: "search", to: "inhouse", kind: "sync", label: "50%", twoWay: true },
            ],
            crossCutting: {
              label: "Dentro del servicio de búsqueda",
              items: ["Adaptación a cada proveedor", "Normalización de resultados", "Reparto progresivo del tráfico"],
            },
            description:
              "Arquitectura de búsqueda. El marketplace, a través de su BFF, llama a un servicio de búsqueda en Go con un contrato de API estable. El servicio adapta cada solicitud al proveedor, normaliza los resultados y reparte el tráfico de forma progresiva. En la etapa que se muestra, la mitad del tráfico va a Algolia, un proveedor externo, y la otra mitad al motor de búsqueda interno que construyó otro equipo.",
            caption: "La etapa 50/50 de una migración progresiva. No representa una migración terminada.",
          },
        },
        {
          type: "paragraph",
          text: "La búsqueda estuvo disponible desde las primeras versiones sin frenar la estrategia a largo plazo. Con el tiempo llegamos a repartir el tráfico 50/50 entre Algolia y el motor interno, con resultados positivos.",
        },
        { type: "subheading", text: "Mantener el índice al día" },
        {
          type: "paragraph",
          text: "La búsqueda también es un buen ejemplo de cómo usábamos los eventos. Cuando se creaba o actualizaba un producto, el evento llegaba al servicio de búsqueda, que transformaba los datos y los enviaba al motor. Si la indexación fallaba tres veces, la operación pasaba a una dead-letter queue y no se perdía sin aviso.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "product", kind: "document", label: "Evento de producto", detail: "creado o actualizado", col: 1, row: 1 },
              { id: "messaging", kind: "queue", label: "SNS + SQS", detail: "entrega de eventos", col: 1, row: 2 },
              { id: "search", kind: "service", label: "Servicio de búsqueda", detail: "transforma los datos", col: 1, row: 3 },
              { id: "dlq", kind: "queue", label: "Dead-letter queue", detail: "tras 3 intentos fallidos", col: 2, row: 3 },
              { id: "engine", kind: "service", label: "Motor de búsqueda", detail: "indexación", col: 1, row: 4 },
            ],
            edges: [
              { from: "product", to: "messaging", kind: "async" },
              { from: "messaging", to: "search", kind: "async" },
              { from: "search", to: "engine", kind: "sync" },
              { from: "search", to: "dlq", kind: "async" },
            ],
            description:
              "Indexación basada en eventos. Cuando se crea o actualiza un producto, un evento llega por SNS y SQS al servicio de búsqueda en Go, que transforma los datos y los envía al motor de búsqueda para indexarlos. Si la operación falla tres veces, pasa a una dead-letter queue.",
            caption: "Flujo de indexación, con el camino de fallas a la derecha.",
          },
        },
        {
          type: "paragraph",
          text: "SNS y SQS también conectaban otros servicios, con patrones de fan-in y fan-out.",
        },
      ],
    },
    {
      kind: "implementation",
      id: "purchases",
      title: "Compras entre varios servicios",
      blocks: [
        {
          type: "paragraph",
          text: "Para el cliente, comprar es una sola acción. Detrás había varios servicios, cada uno a cargo de su parte:",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "cart", kind: "service", label: "Carrito", detail: "uno por usuario", col: 1, row: 1 },
              { id: "stock", kind: "service", label: "Stock", detail: "unidades, medidas", col: 2, row: 1 },
              { id: "orders", kind: "service", label: "Órdenes", detail: "registro, estado", col: 3, row: 1 },
              { id: "purchase", kind: "client", label: "Compra", col: 2, row: 2 },
              { id: "payments", kind: "service", label: "Pagos", detail: "idempotencia", col: 1, row: 3 },
              { id: "logistics", kind: "service", label: "Logística", detail: "entrega", col: 3, row: 3 },
            ],
            edges: [
              { from: "purchase", to: "cart", kind: "sync" },
              { from: "purchase", to: "stock", kind: "sync" },
              { from: "purchase", to: "orders", kind: "sync" },
              { from: "purchase", to: "payments", kind: "sync" },
              { from: "purchase", to: "logistics", kind: "sync" },
            ],
            crossCutting: {
              label: "Cuando una compra falla",
              items: ["Pago revertido cuando corresponde", "Orden guardada con su estado de falla"],
            },
            description:
              "Servicios que participan en una compra. Carrito mantiene un carrito por usuario. Stock valida la disponibilidad y las medidas del paquete que necesita logística. Órdenes maneja los registros de las órdenes y su estado. Pagos procesa las operaciones de pago y usa claves de idempotencia. Logística coordina la entrega. Cuando una compra falla, el pago se revierte si corresponde y la orden se conserva con su estado de falla.",
            caption:
              "Las flechas muestran qué servicios participan en una compra, no el orden de las llamadas ni quién las hace.",
          },
        },
        {
          type: "paragraph",
          text: "Un pago podía no completarse, una entrega podía tener problemas de coordinación o un cliente podía cancelar. Ninguna transacción de base de datos cubre todo eso por sí sola, así que cada caso necesitaba una respuesta explícita:",
        },
        {
          type: "list",
          items: [
            "Consistencia: las operaciones de pago usaban claves de idempotencia para reconocer y manejar solicitudes duplicadas.",
            "Compensación: la plataforma permitía revertir el pago cuando correspondía.",
            "Trazabilidad: la orden se conservaba con su estado de falla, y así quedaba un registro de lo ocurrido.",
          ],
        },
      ],
    },
    {
      kind: "problem",
      id: "onboarding",
      title: "Integración bancaria y registro",
      blocks: [
        {
          type: "paragraph",
          text: "La autenticación dependía del servicio OAuth compartido del banco, que usaban varios productos. Para registrarse hacía falta un documento de identidad y completar un flujo de verificación, a cargo de otro equipo, con fotos del documento y una selfie.",
        },
        {
          type: "paragraph",
          text: "Mientras la creación de cuentas no estaba disponible, esa dependencia nos impedía atraer a posibles clientes. En lugar de esperar, agregamos una entrada con la opción “Me interesa”.",
        },
        {
          type: "comparison",
          before: ["Todavía no se pueden crear cuentas.", "Las personas interesadas no pueden avanzar."],
          after: [
            "1. Completan un formulario básico de interés.",
            "2. Más adelante reciben un correo con un enlace de un solo uso.",
            "3. Completan la verificación de identidad obligatoria.",
            "4. Ya pueden comprar.",
          ],
          caption:
            "La verificación de identidad siguió siendo obligatoria antes de cualquier compra. Solo cambió el primer contacto.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "security",
      title: "La seguridad como práctica de equipo",
      blocks: [
        {
          type: "paragraph",
          text: "La seguridad fue un requisito desde la base. La plataforma pasó por pruebas de penetración, y el acceso a ciertos sistemas centrales del banco requería aprobaciones formales. En el día a día, eso significaba middleware de validación de entradas en el BFF, un manejo adecuado de cookies en Next.js, análisis estático de vulnerabilidades en CI y revisiones de seguridad antes de publicar.",
        },
        {
          type: "paragraph",
          text: "Integré Checkmarx en nuestro flujo de CI y promoví su integración con MCP, que ayudaba a los ingenieros a identificar, entender y resolver los hallazgos. Acompañé a los desarrolladores en la configuración y documenté el flujo en Confluence. A pedido del VP de Ingeniería, otros equipos de la vertical adoptaron la guía.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "observability-and-quality",
      title: "Observabilidad y calidad",
      blocks: [
        { type: "subheading", text: "De señales de infraestructura a señales de producto" },
        {
          type: "paragraph",
          text: "Las solicitudes pasaban por Kong con IDs de correlación, lo que nos permitía seguirlas entre servicios. Usábamos New Relic para el monitoreo y Squadcast para la gestión de incidentes. Empezamos por lo básico y, con el tiempo, creamos tableros específicos para cada servicio:",
        },
        {
          type: "table",
          title: "Cómo evolucionó nuestro monitoreo",
          columns: ["Etapa", "Qué observábamos"],
          rows: [
            ["Bases", "Tasas de error, umbrales de tráfico y umbrales de latencia"],
            ["Servicio de usuarios", "Inicios de sesión exitosos y fallidos"],
            ["Servicio de órdenes", "Órdenes creadas, semana contra semana"],
          ],
        },
        { type: "subheading", text: "Controles de calidad antes y después de publicar" },
        {
          type: "paragraph",
          text: "Definimos una meta inicial de 85% de cobertura en pruebas unitarias. Era un objetivo del equipo, no un resultado medido. Cada pull request pasaba por linting, validación del build, SonarCloud, análisis de seguridad y revisión de código hecha por personas con apoyo de GitHub Copilot.",
        },
        {
          type: "paragraph",
          text: "También creé e impulsé un repositorio dedicado a pruebas end-to-end con Playwright. Corrían todos los días, y también antes y después de cada publicación, y la suite creció junto con el producto. Además, manteníamos un entorno de staging.",
        },
      ],
    },
    {
      kind: "contribution",
      id: "teams",
      title: "Equipos y proveedores",
      blocks: [
        {
          type: "paragraph",
          text: "A medida que el marketplace crecía, ingeniería se organizó en tres squads orientados a producto. Cada uno tenía ingenieros de frontend y backend, Product Manager y capacidades de UX.",
        },
        {
          type: "list",
          items: [
            "Growth: página de inicio, login, búsqueda e iniciativas para aumentar las compras.",
            "Checkout: carrito, compra y experiencia posterior a la compra.",
            "Sellers: carga de productos y gestión de stock.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "growth", kind: "people", label: "Growth", detail: "inicio, login, búsqueda", col: 1, row: 1 },
              { id: "checkout", kind: "people", label: "Checkout", detail: "carrito, compra", col: 2, row: 1 },
              { id: "sellers", kind: "people", label: "Sellers", detail: "productos, stock", col: 3, row: 1 },
            ],
            edges: [],
            boundaries: [{ label: "Squads de producto", nodes: ["growth", "checkout", "sellers"] }],
            crossCutting: {
              label: "Compartido por dos líderes técnicos",
              items: ["Visión entre squads", "Decisiones de arquitectura", "Prácticas de ingeniería"],
            },
            description:
              "Organización de los squads. Tres squads de producto, Growth, Checkout y Sellers, trabajan en paralelo. Dos líderes técnicos comparten una visión de los tres y ayudan a coordinar las decisiones de arquitectura y las prácticas de ingeniería.",
            caption: "El liderazgo técnico era una responsabilidad compartida entre squads. Yo era uno de los dos líderes.",
          },
        },
        {
          type: "paragraph",
          text: "Las decisiones quedaban en RFCs, ADRs y Confluence. La preplanificación, la planificación y las revisiones a mitad y al final del trimestre las conectaban con la ejecución. En Growth también creamos un repositorio compartido para el desarrollo guiado por especificaciones, donde los ingenieros podían colaborar en las specs y mejorar juntos nuestros flujos de trabajo con IA.",
        },
        { type: "subheading", text: "Diseñar según lo que el proveedor puede cumplir" },
        {
          type: "paragraph",
          text: "Trabajé directamente con nuestro proveedor de logística para entender sus capacidades de entrega, zonas de cobertura, tiempos, limitaciones operativas y APIs disponibles. Después llevé esa información a Producto y UX, para que la experiencia prometiera solo lo que el proveedor podía cumplir. Un contrato técnico solo sirve si coincide con la operación que tiene detrás y con las expectativas que genera el producto.",
        },
      ],
    },
    {
      kind: "results",
      id: "results",
      title: "Lanzamiento y resultados",
      blocks: [
        {
          type: "paragraph",
          text: "La versión para Friends & Family abrió en diciembre de 2025, con una lista de usuarios autorizados que manejaba el servicio de usuarios. Quien no estaba en la lista veía una pantalla de “Próximamente”, y registrábamos esos intentos de inicio de sesión. A medida que los indicadores mejoraban, ampliamos la audiencia.",
        },
        {
          type: "paragraph",
          text: "Cumplimos la meta de lanzamiento general en junio de 2026 y las ventas empezaron a crecer. La cantidad de transacciones era alentadora, pero los ingresos seguían por debajo de lo esperado. Respondimos dando más visibilidad a productos de mayor valor, y eso dio resultados positivos.",
        },
        {
          type: "list",
          items: [
            "Primer MVP funcional en unos tres meses.",
            "Lanzamiento general en la fecha prevista.",
            "Migración progresiva de la búsqueda, que llegó a un reparto de tráfico 50/50.",
            "Ventas en crecimiento después del lanzamiento.",
            "Prácticas de seguridad adoptadas por otros equipos.",
          ],
        },
      ],
    },
    {
      kind: "learnings",
      id: "reflection",
      title: "Qué haría diferente",
      blocks: [
        {
          type: "paragraph",
          text: "Si volviera a construir este marketplace, una de las primeras cosas que cambiaría es cómo alineamos las expectativas de largo plazo con la dirección ejecutiva. Tener en cerca de un año capacidades comparables a las de las plataformas de e-commerce más grandes del mundo no es un punto de partida realista para cada etapa de un producto que recién empieza.",
        },
        {
          type: "paragraph",
          text: "Definiría visiones distintas a uno, tres y cinco años, cada una con objetivos alcanzables. Eso ayudaría a ingeniería, producto y dirección a separar las prioridades inmediatas del negocio de las ambiciones de largo plazo para la plataforma.",
        },
        {
          type: "paragraph",
          text: "El momento en que celebramos nuestra primera venta real nos recordó que el propósito de todas esas decisiones de arquitectura, integraciones, revisiones de seguridad y estándares de ingeniería era ayudar a alguien a completar una compra real con confianza.",
        },
      ],
    },
  ],
  references: [{ label: "Umarket", href: "https://www.umarket.com.py/" }],
};

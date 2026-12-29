import type { CaseStudyContent } from "@/content/case-studies/types";

export const microfrontendMigrationEs: CaseStudyContent = {
  title: "Cliengo Hub: escalar la ingeniería con microfrontends",
  description:
    "La modernización de una plataforma SaaS fragmentada con una arquitectura progresiva de microfrontends, una experiencia de producto unificada y equipos que entregan de forma independiente.",
  role: "Software & Solutions Architect",
  period: "Desde el tercer trimestre de 2024",
  domain: "SaaS B2B · Arquitectura de frontend · Experiencia de desarrollo",
  contribution:
    "Construí la prueba de concepto, diseñé e implementé el Shell, y creé el template y la documentación con los que los squads adoptaron la arquitectura.",
  outcome: "Los despliegues independientes reemplazaron los calendarios de publicación coordinados entre squads.",
  metrics: [
    { value: "~10 → 2 min", label: "Tiempo de despliegue", note: "Dos minutos es el máximo, del merge del PR a producción" },
    { value: "40+ → 5", label: "Bugs abiertos", note: "Cinco es el umbral máximo que mantuvo el equipo" },
    { value: "6", label: "Microfrontends independientes en producción" },
    { value: "~1 trimestre", label: "De la primera prueba de concepto a estar disponible para clientes" },
  ],
  sections: [
    {
      kind: "context",
      id: "summary",
      title: "Resumen",
      blocks: [
        {
          type: "paragraph",
          text: "El producto de Cliengo había crecido hasta convertirse en varias aplicaciones conectadas por redirecciones. Los clientes notaban el salto al pasar de una a otra, y nuestros squads tenían que coordinar sus publicaciones para no estorbarse.",
        },
        {
          type: "paragraph",
          text: "Cliengo Hub fue nuestra respuesta a los dos problemas: un solo espacio de trabajo para los clientes, formado por aplicaciones que cada squad podía desplegar por su cuenta. La pregunta detrás de cada decisión era cómo dar más autonomía a ingeniería sin fragmentar la experiencia del usuario.",
        },
        {
          type: "paragraph",
          text: "Lo empecé con una prueba de concepto funcional, y después diseñé e implementé el Shell que une las aplicaciones. En aproximadamente un trimestre ya estaba disponible para clientes.",
        },
      ],
    },
    {
      kind: "problem",
      id: "starting-point",
      title: "Una plataforma fragmentada",
      blocks: [
        {
          type: "paragraph",
          text: "Cuando empezó la iniciativa, en el tercer trimestre de 2024, ingeniería estaba organizada en dos squads multidisciplinarios, cada uno con desarrolladores de frontend y backend, Product Manager y capacidades de diseño. El producto que compartían estaba dividido en tres aplicaciones:",
        },
        {
          type: "list",
          items: [
            "Una aplicación legacy en AngularJS que había ido incorporando componentes de React.",
            "Una aplicación de autenticación independiente, encargada de establecer las cookies de sesión.",
            "Una aplicación de Livechat separada, hecha completamente en React.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "login", kind: "client", label: "Login", detail: "crea las cookies", col: 1.5, row: 1 },
              { id: "legacy", kind: "client", label: "App legacy", detail: "AngularJS + React", col: 1, row: 2 },
              { id: "livechat", kind: "client", label: "Livechat", detail: "React", col: 2, row: 2 },
            ],
            edges: [
              { from: "login", to: "legacy", kind: "sync" },
              { from: "login", to: "livechat", kind: "sync" },
              { from: "legacy", to: "livechat", kind: "sync", twoWay: true },
            ],
            crossCutting: {
              label: "Por separado en cada aplicación",
              items: ["Integración de autenticación", "Versiones de frameworks", "Convenciones de ingeniería"],
            },
            description:
              "Arquitectura original. Una aplicación de login independiente establece las cookies de sesión. La aplicación legacy, en AngularJS con algunos componentes de React, y la de Livechat, en React, están separadas. Las tres se conectan por redirecciones, y cada una maneja su propia integración de autenticación, sus versiones de frameworks y sus convenciones de ingeniería.",
            caption: "Las aplicaciones originales. Las flechas son redirecciones de una aplicación a otra.",
          },
        },
        {
          type: "paragraph",
          text: "La aplicación legacy se había vuelto lenta, pesada y difícil de evolucionar. Un despliegue tardaba unos 10 minutos, coordinar las publicaciones generaba fricción entre squads y la lista de bugs seguía creciendo.",
        },
      ],
    },
    {
      kind: "contribution",
      id: "vision-and-poc",
      title: "Visión de producto y prueba de concepto",
      blocks: [
        {
          type: "paragraph",
          text: "Reescribir el frontend en un framework más nuevo habría resuelto solo una parte. Cliengo Hub era, antes que nada, una visión de producto: un solo lugar donde los usuarios pudieran manejar conversaciones, chatbots y otras operaciones del negocio sin tener que saltar constantemente entre aplicaciones. La arquitectura tenía que sostener esa experiencia y, a la vez, permitir que los squads trabajaran sin bloquearse.",
        },
        {
          type: "paragraph",
          text: "No quería defender la idea con diapositivas ni con un ejemplo de juguete, así que construí una prueba de concepto funcional:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Construí una aplicación Shell con React, TypeScript, Webpack y Module Federation.",
            "Migré una rama experimental de nuestro Livechat de react-scripts a Webpack.",
            "Integré ese Livechat en el Shell como aplicación remota.",
          ],
        },
        {
          type: "decision",
          title: "Probarlo con una aplicación real",
          context: "Es fácil hacer funcionar un ejemplo de microfrontends. Un producto existente no lo es.",
          decision: "Validar el enfoque integrando Livechat, una aplicación que ya estaba en producción.",
          rationale:
            "Así la arquitectura se enfrentó a código, dependencias y configuración de build reales antes de que los squads se comprometieran con ella.",
        },
      ],
    },
    {
      kind: "architecture",
      id: "architecture",
      title: "El Shell y sus remotos",
      blocks: [
        {
          type: "paragraph",
          text: "La nueva arquitectura tenía una aplicación anfitriona, el Shell, y un conjunto de aplicaciones remotas que cargaba en tiempo de ejecución. El Shell se quedó solo con lo que todas necesitaban:",
        },
        {
          type: "list",
          items: [
            "Integración de autenticación y sesión.",
            "Navegación y rutas.",
            "Gestión de accesos y permisos.",
            "Feature flags, con LaunchDarkly.",
            "Integración como PWA.",
            "Un estado compartido mínimo, con Zustand.",
            "Carga y montaje de las aplicaciones remotas.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "shell", kind: "client", label: "Shell", detail: "anfitriona", col: 2, row: 1 },
              { id: "flags", kind: "external", label: "Launch\u00ADDarkly", detail: "flags", col: 3, row: 1 },
              { id: "livechat", kind: "client", label: "Livechat", detail: "deploy propio", col: 1, row: 2 },
              { id: "chatbots", kind: "client", label: "Chatbots", detail: "deploy propio", col: 2, row: 2 },
              { id: "others", kind: "client", label: "Otros", detail: "deploy propio", col: 3, row: 2 },
              { id: "shared", kind: "service", label: "Base común", detail: "React, MUI", col: 2, row: 3 },
            ],
            edges: [
              { from: "shell", to: "flags", kind: "sync" },
              { from: "shell", to: "livechat", kind: "sync" },
              { from: "shell", to: "chatbots", kind: "sync" },
              { from: "shell", to: "others", kind: "sync" },
              { from: "livechat", to: "shared", kind: "sync" },
              { from: "chatbots", to: "shared", kind: "sync" },
              { from: "others", to: "shared", kind: "sync" },
            ],
            crossCutting: {
              label: "Base común",
              items: ["React, React DOM y MUI como singletons", "Paquete con el tema de MUI"],
            },
            description:
              "Arquitectura lógica. El Shell, la aplicación anfitriona, lee los feature flags de LaunchDarkly y carga aplicaciones remotas en tiempo de ejecución: Livechat, Chatbots y otras. Cada remoto es una unidad de despliegue independiente, y el Shell también. Todos usan una base común: React, React DOM y MUI configurados como dependencias singleton, y un paquete con el tema común de MUI.",
            caption: "Vista lógica del Shell, sus remotos y lo que comparten. El Shell también tiene su propio despliegue.",
          },
        },
        {
          type: "paragraph",
          text: "El Shell usaba React, TypeScript, Zustand, React Query y MUI. Configuramos React, React DOM y MUI como singletons compartidos, para que las aplicaciones trabajaran con una sola instancia de cada uno. Un paquete distribuía el tema común de MUI, y así la interfaz se mantenía coherente aunque la construyeran squads distintos.",
        },
      ],
    },
    {
      kind: "implementation",
      id: "remote-loading",
      title: "Carga dinámica de remotos",
      blocks: [
        {
          type: "paragraph",
          text: "Si cada remoto nuevo o actualizado obligaba a cambiar la configuración de Webpack del Shell, el Shell iba a ser el siguiente cuello de botella. Desarrollé componentes reutilizables que montaban y cargaban las aplicaciones remotas de forma dinámica, sin ese cambio.",
        },
        {
          type: "paragraph",
          text: "El Shell descargaba el bundle de cada remoto una sola vez y lo reutilizaba hasta que se consideraba desactualizado. Dentro de sus límites, cada remoto definía su propia estrategia de lazy loading.",
        },
        {
          type: "decision",
          title: "Dejar los remotos fuera del build del Shell",
          context: "Los squads necesitaban agregar y actualizar aplicaciones sin esperar un cambio en el Shell.",
          decision:
            "Cargar los remotos en tiempo de ejecución con componentes reutilizables, en lugar de fijarlos en la configuración de build del Shell.",
          rationale:
            "Menos acoplamiento entre el Shell y los remotos, más facilidad para sumar aplicaciones, mejor carga en tiempo de ejecución y despliegues más independientes.",
          tradeoff: "El Shell tiene que resolver en tiempo de ejecución cosas que un único build habría dejado resueltas.",
        },
      ],
    },
    {
      kind: "decisions",
      id: "routing",
      title: "Rutas: que muchas aplicaciones se sientan como una",
      blocks: [
        {
          type: "paragraph",
          text: "La navegación fue uno de los problemas técnicos más difíciles. En una sola aplicación, un router es dueño de la URL. Aquí, varias aplicaciones desplegadas por separado tenían sus propias rutas, y los usuarios seguían esperando que los enlaces, la barra de direcciones y el botón de volver funcionaran como en un solo producto.",
        },
        {
          type: "paragraph",
          text: "La documentación de Module Federation explica cómo cargar un remoto. No resolvía cómo debían convivir varios routers en la misma página. Llegamos a la solución experimentando, y desarrollamos una integración que combinaba BrowserRouter y MemoryRouter para que los remotos funcionaran dentro del Shell sin que la navegación se sintiera fragmentada.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "url", kind: "document", label: "URL del navegador", col: 1.5, row: 1 },
              { id: "shell", kind: "client", label: "Shell", detail: "BrowserRouter", col: 1.5, row: 2 },
              { id: "a", kind: "client", label: "Remoto A", detail: "MemoryRouter", col: 1, row: 3 },
              { id: "b", kind: "client", label: "Remoto B", detail: "MemoryRouter", col: 2, row: 3 },
            ],
            edges: [
              { from: "url", to: "shell", kind: "sync", twoWay: true },
              { from: "shell", to: "a", kind: "sync", twoWay: true },
              { from: "shell", to: "b", kind: "sync", twoWay: true },
            ],
            boundaries: [{ label: "Rutas internas de cada aplicación", labelAt: "bottom", nodes: ["a", "b"] }],
            description:
              "Rutas, vista conceptual. El Shell usa BrowserRouter y se encarga de la URL del navegador y de la navegación entre aplicaciones. Cada remoto usa MemoryRouter dentro del Shell y se encarga de sus rutas internas. El Shell y los remotos se coordinan para que la navegación se sienta como un solo producto.",
            caption: "Vista conceptual de quién se encarga de qué. No detalla cómo se coordinaban los routers.",
          },
        },
        {
          type: "paragraph",
          text: "El resultado fue una división clara. El Shell se encargaba de la URL del navegador y del paso entre aplicaciones. Cada remoto se encargaba de las rutas dentro de sus propios límites.",
        },
      ],
    },
    {
      kind: "decisions",
      id: "shared-state",
      title: "Comunicación y estado compartido",
      blocks: [
        {
          type: "paragraph",
          text: "Compartir estado es la forma más fácil de convertir aplicaciones independientes otra vez en un monolito. Redujimos al mínimo lo que cruzaba un límite y le dimos una sola tarea a cada mecanismo:",
        },
        {
          type: "list",
          items: [
            "Un bus de eventos central, para acciones concretas entre aplicaciones.",
            "Un store mínimo de Zustand, para el poco estado realmente compartido.",
            "Una instancia compartida de React Query, para reutilizar datos en caché e invalidarlos.",
            "Estado local, dentro de cada aplicación, cuando correspondía.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "app", kind: "client", label: "Un remoto", detail: "estado local", col: 2, row: 1 },
              { id: "events", kind: "queue", label: "Eventos", detail: "acciones", col: 1, row: 2 },
              { id: "store", kind: "service", label: "Zustand", detail: "estado mínimo", col: 2, row: 2 },
              { id: "query", kind: "service", label: "React Query", detail: "caché", col: 3, row: 2 },
            ],
            edges: [
              { from: "app", to: "events", kind: "sync", twoWay: true },
              { from: "app", to: "store", kind: "sync", twoWay: true },
              { from: "app", to: "query", kind: "sync", twoWay: true },
            ],
            boundaries: [
              { label: "Local", nodes: ["app"] },
              { label: "Compartido", labelAt: "bottom", nodes: ["events", "store", "query"] },
            ],
            description:
              "Responsabilidades compartidas y locales. Cada remoto mantiene su propio estado local. Las aplicaciones comparten tres mecanismos: un bus de eventos central para acciones concretas entre aplicaciones, un store mínimo de Zustand y una instancia de React Query para reutilizar e invalidar datos en caché.",
            caption: "Local cuando corresponde, compartido solo si tiene que cruzar un límite.",
          },
        },
      ],
    },
    {
      kind: "implementation",
      id: "standalone",
      title: "Cada remoto también funciona solo",
      blocks: [
        {
          type: "paragraph",
          text: "Exigimos que cada microfrontend funcionara fuera del Shell. Es una regla simple que pone a prueba los límites: una aplicación que solo corre dentro del Shell no es independiente.",
        },
        {
          type: "table",
          title: "La misma aplicación en dos modos",
          columns: ["Aspecto", "Dentro del Shell", "Por su cuenta"],
          rows: [
            ["Autenticación", "Integrada por el Shell", "Con la aplicación de Login independiente"],
            ["Funciones locales", "Disponibles", "Disponibles"],
            [
              "Acciones que involucran otras aplicaciones",
              "Se realizan",
              "Se pueden representar con logs en consola, como una navegación",
            ],
          ],
        },
        {
          type: "paragraph",
          text: "Un squad podía desarrollar y depurar su aplicación sin levantar toda la plataforma, y ver qué les habría pedido a las demás. Eso hizo que la responsabilidad fuera real: el squad a cargo de una aplicación podía trabajar en ella de principio a fin.",
        },
      ],
    },
    {
      kind: "implementation",
      id: "migration",
      title: "Una migración progresiva",
      blocks: [
        {
          type: "paragraph",
          text: "Los clientes usaban el producto todos los días, así que el plan no era reemplazar todo de una vez. Avanzamos por etapas:",
        },
        {
          type: "timeline",
          title: "Cómo avanzó la migración",
          items: [
            { date: "Etapa 1", title: "Prueba de concepto", text: "Validar la arquitectura con Livechat." },
            { date: "Etapa 2", title: "Primer remoto", text: "Integrar Livechat en el Shell." },
            {
              date: "Etapa 3",
              title: "Chatbots",
              text: "Migrar el módulo mientras se incorporaban nuevas capacidades de IA.",
            },
            {
              date: "Etapa 4",
              title: "Vistas legacy en iframes",
              text: "Incrustar temporalmente algunas vistas legacy mientras se desarrollaba su reemplazo en React.",
            },
            {
              date: "Etapa 5",
              title: "Más microfrontends",
              text: "Crecer de forma gradual hasta seis aplicaciones independientes en producción.",
            },
          ],
        },
        {
          type: "decision",
          title: "Los iframes como puente",
          context:
            "Algunas vistas legacy todavía no tenían reemplazo en React, pero los usuarios las necesitaban en el nuevo espacio de trabajo.",
          decision: "Incrustar algunas vistas legacy en iframes mientras se construían sus reemplazos.",
          tradeoff: "Era un mecanismo de transición pragmático, nunca la arquitectura final prevista.",
        },
        { type: "subheading", text: "Abrirlo a los clientes" },
        {
          type: "paragraph",
          text: "LaunchDarkly nos permitía dar la nueva experiencia a clientes seleccionados mientras los demás seguían en la aplicación legacy, que era estable. Lo hicimos en tres pasos:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Empezar con clientes de confianza.",
            "Invitar a más clientes a probar la nueva experiencia.",
            "Restringir de forma gradual el acceso a la plataforma anterior.",
          ],
        },
      ],
    },
    {
      kind: "contribution",
      id: "developer-experience",
      title: "Ayudar a los squads a adoptarla",
      blocks: [
        {
          type: "paragraph",
          text: "Una arquitectura así solo funciona si otras personas pueden construir sobre ella sin preguntarle siempre a quien la diseñó. Además de diseñar e implementar el Shell:",
        },
        {
          type: "list",
          items: [
            "Creé un template reutilizable en React para nuevos microfrontends.",
            "Documenté cómo implementar e integrar una aplicación remota.",
            "Acompañé a los ingenieros y squads que adoptaban la arquitectura.",
          ],
        },
        {
          type: "paragraph",
          text: "El template incluía componentes de ejemplo, ejemplos de rutas y manejo de estado, configuración estándar del proyecto, configuración de CI y patrones de implementación de referencia. Un squad podía partir de una aplicación que ya funcionaba y no de una carpeta vacía, con las convenciones comunes incluidas.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "deployments",
      title: "Despliegues independientes",
      blocks: [
        {
          type: "paragraph",
          text: "Cada aplicación tenía su propia aplicación de AWS Amplify y su propio ciclo de despliegue. Un squad podía publicar, o volver a una versión anterior, sin tocar el trabajo de nadie más.",
        },
        {
          type: "comparison",
          before: [
            "Unos dos despliegues por semana, programados entre squads para evitar conflictos.",
            "Unos 10 minutos por despliegue.",
            "La publicación de un squad podía afectar a la del otro.",
          ],
          after: [
            "Cada squad despliega cuando está listo.",
            "Dos minutos como máximo, del merge del PR a producción.",
            "Cada aplicación puede volver a una versión anterior por separado.",
          ],
          caption: "Qué cambió en la forma de publicar de los squads.",
        },
        {
          type: "paragraph",
          text: "La frecuencia de despliegue aumentó mucho. Estimamos que fue unas diez veces mayor, una aproximación y no una métrica auditada.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "performance-and-quality",
      title: "Rendimiento y calidad",
      blocks: [
        {
          type: "paragraph",
          text: "El lazy loading y la reutilización de bundles eran parte de la arquitectura, y evaluamos el rendimiento con Lighthouse y herramientas de profiling. En los escenarios que observamos, los usuarios podían interactuar con la aplicación en menos de un segundo. Eso describe lo que vimos en esos escenarios. No es un percentil de Core Web Vitals ni una garantía para cualquier dispositivo o red.",
        },
        {
          type: "paragraph",
          text: "La calidad también mejoró. La lista que manejaba QA tenía más de 40 bugs abiertos. El equipo resolvió lo acumulado y después mantuvo un máximo de cinco abiertos, que se revisaban en reuniones semanales. La arquitectura fue una parte de eso. También contaron la disciplina de esa revisión semanal y el trabajo de quienes corregían los bugs.",
        },
      ],
    },
    {
      kind: "results",
      id: "results",
      title: "Resultados",
      blocks: [
        { type: "subheading", text: "Lo que aporté" },
        {
          type: "list",
          items: [
            "La prueba de concepto que validó el enfoque con una aplicación real.",
            "El diseño y la implementación del Shell, incluidos los componentes que cargan los remotos de forma dinámica.",
            "El template, la documentación y el acompañamiento a los squads que la adoptaban.",
          ],
        },
        { type: "subheading", text: "Lo que logramos como equipo" },
        {
          type: "list",
          items: [
            "Seis microfrontends en producción, cada uno con su responsable y su despliegue independiente.",
            "Aproximadamente un trimestre de la prueba de concepto a estar disponible para clientes.",
            "Despliegues de dos minutos como máximo, frente a unos diez antes.",
            "Una lista de bugs abiertos mucho más corta.",
            "Estándares visuales y de ingeniería coherentes entre aplicaciones.",
            "Un producto más unificado para los clientes.",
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
          text: "Empezaría igual: con una prueba de concepto funcional sobre una aplicación existente.",
        },
        {
          type: "paragraph",
          text: "Pero buscaría mucho antes las formas en que la arquitectura podía fallar, y las probaría a propósito. Las rutas entre aplicaciones son el ejemplo más claro. Se volvieron un reto técnico urgente en plena implementación, y resolverlo exigió experimentar y hacer cambios. Una prueba de concepto demuestra que algo puede funcionar. También debería servir para descubrir dónde se rompe.",
        },
        {
          type: "paragraph",
          text: "Tampoco recomendaría microfrontends para todo el mundo. Para un equipo más pequeño, o un producto sin dominios de negocio suficientemente independientes, un monolito modular bien estructurado puede ser más simple y más adecuado. Los beneficios organizativos y operativos tienen que justificar la complejidad adicional. En nuestro caso, con squads que se esperaban para publicar, la justificaron.",
        },
      ],
    },
  ],
  references: [{ label: "Cliengo, sitio web público", href: "https://www.cliengo.com/#tab1" }],
};

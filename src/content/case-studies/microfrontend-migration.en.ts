import type { CaseStudyContent } from "@/content/case-studies/types";

export const microfrontendMigrationEn: CaseStudyContent = {
  title: "Cliengo Hub: Scaling Engineering with Microfrontends",
  description:
    "Modernizing a fragmented SaaS platform through a progressive microfrontend architecture, unified product experience, and independent engineering delivery.",
  role: "Software & Solutions Architect",
  period: "Started in Q3 2024",
  domain: "B2B SaaS · Frontend Architecture · Developer Experience",
  contribution:
    "I built the proof of concept, designed and implemented the Shell, and created the template and documentation that squads used to adopt the architecture.",
  outcome: "Independent deployments replaced coordinated release schedules between squads.",
  metrics: [
    { value: "~10 → 2 min", label: "Deployment time", note: "Two minutes is the maximum, from PR merge to production" },
    { value: "40+ → 5", label: "Open bug backlog", note: "Five is the maximum threshold the team maintained" },
    { value: "6", label: "Independent microfrontends in production" },
    { value: "~1 quarter", label: "From the first proof of concept to customer availability" },
  ],
  sections: [
    {
      kind: "context",
      id: "summary",
      title: "Summary",
      blocks: [
        {
          type: "paragraph",
          text: "Cliengo's product had grown into several applications connected by redirects. Customers felt the seams when they moved between them, and our squads had to coordinate their releases to avoid getting in each other's way.",
        },
        {
          type: "paragraph",
          text: "Cliengo Hub was our answer to both problems: one workspace for customers, built from applications that each squad could deploy on its own. The question behind every decision was how to give engineering more autonomy without fragmenting the user experience.",
        },
        {
          type: "paragraph",
          text: "I started it with a working proof of concept, then designed and implemented the Shell that holds the applications together. In approximately one quarter, it was available to customers.",
        },
      ],
    },
    {
      kind: "problem",
      id: "starting-point",
      title: "A fragmented platform",
      blocks: [
        {
          type: "paragraph",
          text: "When the initiative started, in Q3 2024, engineering was organized into two cross-functional squads, each with frontend and backend developers, a Product Manager, and design capabilities. The product they shared was split into three applications:",
        },
        {
          type: "list",
          items: [
            "A legacy AngularJS application that had gradually incorporated React components.",
            "An independent authentication application, responsible for establishing session cookies.",
            "A separate Livechat application, built entirely with React.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "login", kind: "client", label: "Login", detail: "sets session cookies", col: 1.5, row: 1 },
              { id: "legacy", kind: "client", label: "Legacy app", detail: "AngularJS + React", col: 1, row: 2 },
              { id: "livechat", kind: "client", label: "Livechat", detail: "React", col: 2, row: 2 },
            ],
            edges: [
              { from: "login", to: "legacy", kind: "sync" },
              { from: "login", to: "livechat", kind: "sync" },
              { from: "legacy", to: "livechat", kind: "sync", twoWay: true },
            ],
            crossCutting: {
              label: "Separate in each application",
              items: ["Authentication integration", "Framework versions", "Engineering conventions"],
            },
            description:
              "Original architecture. An independent login application establishes the session cookies. The legacy application, in AngularJS with some React components, and the Livechat application, in React, are separate. The three are connected through redirects, and each one manages its own authentication integration, framework versions, and engineering conventions.",
            caption: "The original applications. Arrows are redirects from one application to another.",
          },
        },
        {
          type: "paragraph",
          text: "The legacy application had become slow, heavy, and difficult to evolve. A deployment took approximately 10 minutes, coordinating releases created friction between squads, and the bug backlog was growing.",
        },
      ],
    },
    {
      kind: "contribution",
      id: "vision-and-poc",
      title: "Product vision and proof of concept",
      blocks: [
        {
          type: "paragraph",
          text: "Rewriting the frontend in a newer framework would have solved only part of this. Cliengo Hub was a product vision first: a single place where users could manage conversations, chatbots, and other business operations without constantly navigating between independent applications. The architecture had to support that experience and, at the same time, let squads work without blocking each other.",
        },
        {
          type: "paragraph",
          text: "I didn't want to argue for it with slides or a toy example, so I built a functional proof of concept:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "I built a Shell application with React, TypeScript, Webpack, and Module Federation.",
            "I migrated an experimental branch of our existing Livechat from react-scripts to Webpack.",
            "I integrated that Livechat into the Shell as a remote application.",
          ],
        },
        {
          type: "decision",
          title: "Prove it with a real application",
          context: "Microfrontend examples are easy to get working. Existing products are not.",
          decision: "Validate the approach by integrating Livechat, an application already in production.",
          rationale:
            "It put the architecture in front of real code, dependencies, and build configuration before the squads committed to it.",
        },
      ],
    },
    {
      kind: "architecture",
      id: "architecture",
      title: "The Shell and its remotes",
      blocks: [
        {
          type: "paragraph",
          text: "The new architecture had one host, the Shell, and a set of remote applications that it loaded at runtime. The Shell kept only what every application needed:",
        },
        {
          type: "list",
          items: [
            "Authentication and session integration.",
            "Navigation and routing.",
            "Access and permission management.",
            "Feature flags, through LaunchDarkly.",
            "PWA integration.",
            "A minimal shared state, with Zustand.",
            "Loading and mounting remote applications.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "shell", kind: "client", label: "Shell", detail: "host app", col: 2, row: 1 },
              { id: "flags", kind: "external", label: "Launch\u00ADDarkly", detail: "flags", col: 3, row: 1 },
              { id: "livechat", kind: "client", label: "Livechat", detail: "own deploy", col: 1, row: 2 },
              { id: "chatbots", kind: "client", label: "Chatbots", detail: "own deploy", col: 2, row: 2 },
              { id: "others", kind: "client", label: "Others", detail: "own deploy", col: 3, row: 2 },
              { id: "shared", kind: "service", label: "Shared base", detail: "React, MUI", col: 2, row: 3 },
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
              label: "Shared base",
              items: ["React, React DOM, and MUI as singletons", "MUI theme package"],
            },
            description:
              "Logical architecture. The Shell, the host application, reads feature flags from LaunchDarkly and loads remote applications at runtime: Livechat, Chatbots, and others. Each remote is an independent deployment unit, and so is the Shell. They all rely on a shared base: React, React DOM, and MUI configured as singleton dependencies, plus a package with the common MUI theme.",
            caption: "Logical view of the Shell, its remotes, and what they share. The Shell also has its own deployment.",
          },
        },
        {
          type: "paragraph",
          text: "The Shell used React, TypeScript, Zustand, React Query, and MUI. We configured React, React DOM, and MUI as shared singletons, so the applications worked with one instance of each. A package distributed the common MUI theme, which kept the interface visually consistent even though different squads built its parts.",
        },
      ],
    },
    {
      kind: "implementation",
      id: "remote-loading",
      title: "Loading remotes dynamically",
      blocks: [
        {
          type: "paragraph",
          text: "If every new or updated remote meant changing the Shell's Webpack configuration, the Shell would become the next bottleneck. I developed reusable components that mounted and loaded remote applications dynamically, without that change.",
        },
        {
          type: "paragraph",
          text: "The Shell downloaded each remote bundle once and reused it until the remote was considered stale. Inside its own boundary, each remote chose its lazy-loading strategy.",
        },
        {
          type: "decision",
          title: "Keep remotes out of the Shell's build",
          context: "Squads needed to add and update applications without waiting for a change in the Shell.",
          decision: "Load remotes at runtime through reusable components instead of fixing them in the Shell's build configuration.",
          rationale:
            "Less coupling between the Shell and the remotes, easier onboarding of new applications, better loading behavior at runtime, and more independent deployments.",
          tradeoff: "The Shell has to deal at runtime with things a single build would have settled in advance.",
        },
      ],
    },
    {
      kind: "decisions",
      id: "routing",
      title: "Routing: making many applications feel like one",
      blocks: [
        {
          type: "paragraph",
          text: "Navigation was one of the most difficult technical problems. In a single application, one router owns the URL. Here, several independently deployed applications each had their own routes, and users still expected links, the address bar, and the back button to behave as they do in one product.",
        },
        {
          type: "paragraph",
          text: "The Module Federation documentation explains how to load a remote. It didn't solve how several routers should live on the same page. We got there by experimenting, and developed an integration that combined BrowserRouter and MemoryRouter so remotes could operate inside the Shell without navigation feeling fragmented.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "url", kind: "document", label: "Browser URL", col: 1.5, row: 1 },
              { id: "shell", kind: "client", label: "Shell", detail: "BrowserRouter", col: 1.5, row: 2 },
              { id: "a", kind: "client", label: "Remote A", detail: "MemoryRouter", col: 1, row: 3 },
              { id: "b", kind: "client", label: "Remote B", detail: "MemoryRouter", col: 2, row: 3 },
            ],
            edges: [
              { from: "url", to: "shell", kind: "sync", twoWay: true },
              { from: "shell", to: "a", kind: "sync", twoWay: true },
              { from: "shell", to: "b", kind: "sync", twoWay: true },
            ],
            boundaries: [{ label: "Routes inside each application", labelAt: "bottom", nodes: ["a", "b"] }],
            description:
              "Conceptual routing. The Shell uses BrowserRouter and is responsible for the browser URL and for navigation between applications. Each remote uses MemoryRouter inside the Shell and is responsible for its own internal routes. The Shell and the remotes coordinate so that navigation feels like one product.",
            caption: "Conceptual view of who is responsible for what. It doesn't detail how the routers were coordinated.",
          },
        },
        {
          type: "paragraph",
          text: "The result was a clear split. The Shell was responsible for the browser's URL and for moving between applications. Each remote was responsible for the routes inside its own boundary.",
        },
      ],
    },
    {
      kind: "decisions",
      id: "shared-state",
      title: "Communication and shared state",
      blocks: [
        {
          type: "paragraph",
          text: "Sharing state is the easiest way to turn independent applications back into a monolith. We kept what crossed a boundary to a minimum, and gave each mechanism one job:",
        },
        {
          type: "list",
          items: [
            "A central event bus, for specific actions between applications.",
            "A minimal Zustand store, for the little state that was truly shared.",
            "A shared React Query instance, to reuse cached data and invalidate it.",
            "Local state, inside each application, where appropriate.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "app", kind: "client", label: "Any remote", detail: "local state", col: 2, row: 1 },
              { id: "events", kind: "queue", label: "Event bus", detail: "actions", col: 1, row: 2 },
              { id: "store", kind: "service", label: "Zustand", detail: "minimal state", col: 2, row: 2 },
              { id: "query", kind: "service", label: "React Query", detail: "cache", col: 3, row: 2 },
            ],
            edges: [
              { from: "app", to: "events", kind: "sync", twoWay: true },
              { from: "app", to: "store", kind: "sync", twoWay: true },
              { from: "app", to: "query", kind: "sync", twoWay: true },
            ],
            boundaries: [
              { label: "Local", nodes: ["app"] },
              { label: "Shared", labelAt: "bottom", nodes: ["events", "store", "query"] },
            ],
            description:
              "Shared and local responsibilities. Each remote keeps its own local state. Three mechanisms are shared between applications: a central event bus for specific cross-application actions, a minimal Zustand store, and a React Query instance for reusing and invalidating cached data.",
            caption: "Local where appropriate, shared only when it has to cross a boundary.",
          },
        },
      ],
    },
    {
      kind: "implementation",
      id: "standalone",
      title: "Every remote also works alone",
      blocks: [
        {
          type: "paragraph",
          text: "We required every microfrontend to work outside the Shell. It is a simple rule that keeps boundaries honest: an application that only runs inside the Shell isn't independent.",
        },
        {
          type: "table",
          title: "The same application in two modes",
          columns: ["Aspect", "Inside the Shell", "On its own"],
          rows: [
            ["Authentication", "Integrated by the Shell", "Through the independent Login application"],
            ["Local features", "Available", "Available"],
            ["Actions that involve other applications", "Carried out", "Can be represented with console logs, such as a navigation"],
          ],
        },
        {
          type: "paragraph",
          text: "A squad could develop and debug its application without running the whole platform, and see what it would have asked of the others. That made ownership practical: the squad responsible for an application could work on it from start to finish.",
        },
      ],
    },
    {
      kind: "implementation",
      id: "migration",
      title: "A progressive migration",
      blocks: [
        {
          type: "paragraph",
          text: "Customers were using the product every day, so replacing everything at once was not the plan. We moved in stages:",
        },
        {
          type: "timeline",
          title: "How the migration progressed",
          items: [
            { date: "Stage 1", title: "Proof of concept", text: "Validate the architecture with Livechat." },
            { date: "Stage 2", title: "First remote", text: "Integrate Livechat into the Shell." },
            {
              date: "Stage 3",
              title: "Chatbots",
              text: "Migrate the module while new AI capabilities were being introduced.",
            },
            {
              date: "Stage 4",
              title: "Legacy views in iframes",
              text: "Embed selected legacy views temporarily while their React replacements were developed.",
            },
            {
              date: "Stage 5",
              title: "More microfrontends",
              text: "Gradually expand to six independent applications in production.",
            },
          ],
        },
        {
          type: "decision",
          title: "Iframes as a bridge",
          context: "Some legacy views still had no React replacement, but users needed them in the new workspace.",
          decision: "Embed selected legacy views in iframes while their replacements were being built.",
          tradeoff: "It was a pragmatic transition mechanism, never the intended final architecture.",
        },
        { type: "subheading", text: "Opening it to customers" },
        {
          type: "paragraph",
          text: "LaunchDarkly let us give selected customers the new experience while the others continued on the stable legacy application. The rollout had three steps:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Start with trusted customers.",
            "Invite more customers to try the new experience.",
            "Gradually restrict access to the old platform.",
          ],
        },
      ],
    },
    {
      kind: "contribution",
      id: "developer-experience",
      title: "Helping squads adopt it",
      blocks: [
        {
          type: "paragraph",
          text: "An architecture like this only works if other people can build on it without asking its author every time. Besides designing and implementing the Shell, I:",
        },
        {
          type: "list",
          items: [
            "Created a reusable React template for new microfrontends.",
            "Documented how to implement and integrate a remote application.",
            "Supported the engineers and squads adopting the architecture.",
          ],
        },
        {
          type: "paragraph",
          text: "The template came with example components, routing and state management examples, standard project configuration, CI configuration, and reference implementation patterns. A squad could start from a working application instead of an empty folder, and the shared conventions came with it.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "deployments",
      title: "Independent deployments",
      blocks: [
        {
          type: "paragraph",
          text: "Each application had its own AWS Amplify application and its own deployment lifecycle. A squad could release, or roll back, without touching anyone else's work.",
        },
        {
          type: "comparison",
          before: [
            "About two deployments per week, scheduled between squads to avoid conflicts.",
            "Approximately 10 minutes per deployment.",
            "One squad's release could affect the other's.",
          ],
          after: [
            "Each squad deploys when it is ready.",
            "Two minutes at most, from PR merge to production.",
            "Each application can be rolled back independently.",
          ],
          caption: "What changed in the way squads release.",
        },
        {
          type: "paragraph",
          text: "Deployment frequency increased substantially. We estimate it at around ten times more, which is an approximation and not an audited metric.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "performance-and-quality",
      title: "Performance and quality",
      blocks: [
        {
          type: "paragraph",
          text: "Lazy loading and bundle reuse were part of the design from the architecture itself, and we evaluated performance with Lighthouse and profiling tools. In the scenarios we observed, users could interact with the application in under one second. That describes what we saw in those scenarios. It is not a Core Web Vitals percentile or a guarantee for every device and network.",
        },
        {
          type: "paragraph",
          text: "Quality improved as well. The backlog managed by QA had more than 40 open bugs. The team cleared what had accumulated and then kept a maximum of five open issues, reviewed in weekly meetings. The architecture was one part of that. The discipline of the weekly review and the work of the people fixing those bugs mattered too.",
        },
      ],
    },
    {
      kind: "results",
      id: "results",
      title: "Results",
      blocks: [
        { type: "subheading", text: "What I contributed" },
        {
          type: "list",
          items: [
            "The proof of concept that validated the approach with a real application.",
            "The design and implementation of the Shell, including the components that load remotes dynamically.",
            "The template, the documentation, and the support for squads adopting it.",
          ],
        },
        { type: "subheading", text: "What we achieved as a team" },
        {
          type: "list",
          items: [
            "Six microfrontends in production, each owned and deployed independently.",
            "Approximately one quarter from proof of concept to customer availability.",
            "Deployments of two minutes at most, down from approximately ten.",
            "A much smaller backlog of open bugs.",
            "Consistent visual and engineering standards across applications.",
            "A more unified product for customers.",
          ],
        },
      ],
    },
    {
      kind: "learnings",
      id: "reflection",
      title: "What I would do differently",
      blocks: [
        {
          type: "paragraph",
          text: "I would start the same way: with a functional proof of concept built on an existing application.",
        },
        {
          type: "paragraph",
          text: "But I would look for the ways the architecture could fail much earlier, and test them on purpose. Routing between applications is the clearest example. It became an urgent technical challenge in the middle of the implementation, and it took experimentation and changes to solve. A proof of concept shows that something can work. It should also be used to find out where it breaks.",
        },
        {
          type: "paragraph",
          text: "I also wouldn't recommend microfrontends to everyone. For a smaller team, or a product without sufficiently independent business domains, a well-structured modular monolith may be simpler and more appropriate. The organizational and operational benefits have to justify the additional complexity. For us, with squads waiting on each other to release, they did.",
        },
      ],
    },
  ],
  references: [{ label: "Cliengo, public website (in Spanish)", href: "https://www.cliengo.com/#tab1" }],
};

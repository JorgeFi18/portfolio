import type { CaseStudyContent } from "@/content/case-studies/types";

export const headlessMarketplaceEn: CaseStudyContent = {
  title: "Building a Headless Marketplace from Scratch",
  description:
    "Designing and delivering a distributed e-commerce platform within a banking ecosystem, balancing trust, scalability, security, and time-to-market.",
  role: "Technical Lead",
  period: "August 2025 – November 2026",
  domain: "E-commerce · Banking ecosystem · Distributed systems",
  contribution:
    "I helped lead the architecture, engineering planning, team formation, and hands-on implementation from the ground up.",
  outcome: "Delivered the marketplace's general launch on schedule in June 2026.",
  metrics: [
    { value: "~3 months", label: "From kickoff to the first functional MVP" },
    { value: "50/50", label: "Search traffic split reached between Algolia and the in-house engine" },
  ],
  sections: [
    {
      kind: "context",
      id: "summary",
      title: "Summary",
      blocks: [
        {
          type: "paragraph",
          text: "When I joined ITTI in August 2025, the challenge was to build a marketplace that would help overcome the trust barrier around online shopping in Paraguay, while creating additional value within an existing banking ecosystem. It had to combine a reliable shopping experience with benefits for banking customers: exclusive cardholder offers, cashback, and loyalty points.",
        },
        {
          type: "paragraph",
          text: "I helped lead the architecture, engineering planning, team formation, and hands-on implementation. We had a first working MVP in approximately three months, opened a controlled Friends & Family release in December 2025, and met the general launch target in June 2026. The most rewarding moment was celebrating our first real sale as a team.",
        },
      ],
    },
    {
      kind: "problem",
      id: "constraints",
      title: "Context and constraints",
      blocks: [
        {
          type: "paragraph",
          text: "Umarket was never meant to be another isolated e-commerce website. It was part of a broader banking ecosystem, where customer trust and financial benefits could encourage people to buy online.",
        },
        {
          type: "paragraph",
          text: "The bank already served more than one million monthly users. That was the bank's audience, not the marketplace's traffic, but it made scalability an important consideration from the first design. The main constraints were:",
        },
        {
          type: "list",
          items: [
            "An ambitious launch deadline.",
            "Integration with existing banking services, with formal approvals to access core systems.",
            "Security requirements and penetration testing.",
            "Dependencies on other teams.",
            "Building the engineering team and a new codebase at the same time.",
          ],
        },
        {
          type: "paragraph",
          text: "With that many people involved, technical diagrams and clear architectural proposals were essential for coordinating with other teams and with leadership.",
        },
      ],
    },
    {
      kind: "contribution",
      id: "starting-point",
      title: "Starting from scratch",
      blocks: [
        {
          type: "paragraph",
          text: "There was an initial prototype based on a reference Next.js storefront. We decided to discard it and start a new codebase aligned with the project's long-term architectural requirements. My first priorities were:",
        },
        {
          type: "list",
          items: [
            "Defining the architecture and the technical standards.",
            "Planning the delivery roadmap.",
            "Recruiting experienced engineers who could help set strong foundations.",
            "Coordinating with Product, UX, Operations, and other technical teams.",
          ],
        },
        {
          type: "timeline",
          title: "Delivery timeline",
          items: [
            { date: "August 2025", title: "Kickoff", text: "Project start and architecture definition." },
            {
              date: "Around November 2025",
              title: "First functional MVP",
              text: "The first working version of the product, before opening it to users.",
            },
            {
              date: "December 2025",
              title: "Friends & Family release",
              text: "In production, with access limited to an allowlist.",
            },
            { date: "June 2026", title: "General launch", text: "Delivered on schedule." },
            { date: "After launch", title: "Growth", text: "Sales growth and product optimization." },
          ],
        },
      ],
    },
    {
      kind: "decisions",
      id: "mvp",
      title: "Defining the MVP",
      blocks: [
        {
          type: "paragraph",
          text: "The initial scope covered the essential customer journey: authentication and customer identification, a homepage with promotions, search, product listings, product detail pages, a shopping cart, and a simplified checkout.",
        },
        {
          type: "paragraph",
          text: "Some long-term capabilities were still being built, and we chose not to wait for them. We integrated Algolia while an internal search engine was in development, and we set up homepage promotions manually while a dedicated personalization service was on its way.",
        },
        {
          type: "decision",
          title: "A complete journey before a complete platform",
          context: "Several long-term platform capabilities were still in development, and the deadline was ambitious.",
          decision:
            "Prioritize a complete, usable shopping journey over implementing every long-term capability up front.",
          tradeoff:
            "Some parts started out as manual or temporary solutions. These were conscious time-to-market decisions, with a replacement already planned.",
        },
      ],
    },
    {
      kind: "architecture",
      id: "architecture",
      title: "System architecture",
      blocks: [
        {
          type: "paragraph",
          text: "The platform had three main layers: a Next.js frontend split into independently deployed zones, a dedicated Backend for Frontend (BFF), and Go microservices organized by domain, such as users, cart, stock, orders, payments, and search.",
        },
        {
          type: "paragraph",
          text: "Services communicated through APIs, webhooks, and asynchronous messages over Amazon SNS and SQS, with Kong as the API gateway. The platform ran on AWS EKS and Nullplatform.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "home", kind: "client", label: "Home", col: 1, row: 1 },
              { id: "core", kind: "client", label: "Core Commerce", col: 2, row: 1 },
              { id: "checkout", kind: "client", label: "Checkout", col: 3, row: 1 },
              { id: "bff", kind: "service", label: "BFF", detail: "Node.js + TS", col: 2, row: 2 },
              { id: "valkey", kind: "database", label: "Valkey", detail: "cache", col: 3, row: 2 },
              { id: "services", kind: "service", label: "Go services", detail: "by domain", col: 2, row: 3 },
              { id: "messaging", kind: "queue", label: "SNS + SQS", detail: "events", col: 3, row: 3 },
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
              { label: "Persistence, by workload", labelAt: "bottom", nodes: ["postgres", "documentdb", "dynamodb"] },
            ],
            crossCutting: {
              label: "Across the platform",
              items: ["Kong API Gateway", "AWS EKS", "Nullplatform", "New Relic", "Squadcast"],
            },
            description:
              "Logical architecture. Three Next.js zones, Home, Core Commerce, and Checkout, call a Backend for Frontend written in Node.js and TypeScript, which caches with Valkey. The BFF calls Go microservices organized by domain, such as users, cart, stock, orders, payments, and search. The services exchange events through Amazon SNS and SQS. Depending on the workload, a service stores data in PostgreSQL, DocumentDB, or DynamoDB. Kong API Gateway, AWS EKS, Nullplatform, New Relic, and Squadcast support the platform.",
            caption:
              "Logical view. It simplifies the network path, and no single service used all three databases by default.",
          },
        },
      ],
    },
    {
      kind: "architecture",
      id: "frontend-and-bff",
      title: "Frontend and BFF",
      blocks: [
        { type: "subheading", text: "Three zones, one monorepo" },
        {
          type: "paragraph",
          text: "We selected Next.js for its maturity, ecosystem, community support, and relatively accessible learning curve. For a platform expected to serve a growing audience, a less established framework would have added technical and organizational risk we didn't need. I also evaluated Modern.js for its Module Federation capabilities.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "home", kind: "client", label: "Home", col: 1, row: 1 },
              { id: "core", kind: "client", label: "Core Commerce", col: 2, row: 1 },
              { id: "checkout", kind: "client", label: "Checkout", col: 3, row: 1 },
              { id: "packages", kind: "service", label: "Shared packages", col: 2, row: 2 },
            ],
            edges: [
              { from: "home", to: "packages", kind: "sync" },
              { from: "core", to: "packages", kind: "sync" },
              { from: "checkout", to: "packages", kind: "sync" },
            ],
            boundaries: [
              { label: "Turborepo monorepo", labelAt: "bottom", nodes: ["home", "core", "checkout", "packages"] },
            ],
            crossCutting: {
              label: "Shared packages",
              items: ["UI library (Tailwind)", "Analytics", "SEO", "Search utilities"],
            },
            description:
              "Frontend architecture. Inside one Turborepo monorepo, three Next.js applications, Home, Core Commerce, and Checkout, are deployed independently. All three use the same shared packages: a Tailwind-based UI library, analytics, SEO, and search utilities.",
            caption: "Each zone deploys on its own. Arrows show which code each zone uses.",
          },
        },
        {
          type: "decision",
          title: "Next.js multi-zone with Turborepo",
          context: "Multiple teams needed to contribute to a growing marketplace.",
          decision: "Split the frontend into Next.js zones inside a Turborepo monorepo, with shared packages.",
          tradeoff:
            "Several deployment units need more coordination and integration care. In exchange, product areas that evolve at their own pace are less coupled.",
        },
        { type: "subheading", text: "A dedicated Backend for Frontend" },
        {
          type: "paragraph",
          text: "The BFF aggregated service responses, transformed API contracts, managed caching through Valkey, and validated input. We kept it out of Next.js route handlers and server functions so that backend orchestration stayed separate from rendering. And because it was Node.js, frontend engineers who already knew JavaScript and TypeScript could contribute to the integration layer directly.",
        },
        {
          type: "table",
          title: "Where should backend orchestration live?",
          columns: ["Aspect", "Inside Next.js", "Independent Node.js BFF (chosen)"],
          rows: [
            ["Boundaries", "Orchestration shares the application with rendering", "Orchestration has its own application"],
            ["Team familiarity", "JavaScript and TypeScript", "The same languages, open to frontend engineers"],
            ["Caching", "Tied to each frontend application", "Managed in one place, with Valkey"],
            ["Security", "Input validated in each application", "Shared validation and security middleware"],
            ["Evolution", "Changes with the frontend", "Changes and deploys on its own"],
            ["Main cost", "Coupling between both concerns", "One more service to operate"],
          ],
        },
      ],
    },
    {
      kind: "architecture",
      id: "services-and-data",
      title: "Services and data",
      blocks: [
        {
          type: "paragraph",
          text: "We selected Go for the backend services. Its concurrency model, its standard library, and its relatively limited need for third-party dependencies matched our engineering goals.",
        },
        {
          type: "paragraph",
          text: "For storage, we chose by workload instead of standardizing on a single database:",
        },
        {
          type: "table",
          title: "Persistence by workload",
          columns: ["Database", "Where we used it"],
          rows: [
            ["PostgreSQL", "Domains that need strong data integrity, such as orders and payments"],
            [
              "DocumentDB",
              "Selected services with evolving document structures, including search-related and digital asset management workloads",
            ],
            ["DynamoDB", "Selected workloads, introduced as the architecture evolved"],
          ],
        },
        {
          type: "paragraph",
          text: "Some services also had to support reporting and analytics further downstream. Order information, for example, was transferred to the organization's data lake.",
        },
      ],
    },
    {
      kind: "decisions",
      id: "search",
      title: "Search: protecting time-to-market",
      blocks: [
        {
          type: "paragraph",
          text: "A separate team was building an in-house search engine to support long-term data governance and business-specific search rules. But if the marketplace had depended on its delivery, a delay would have shortened our integration and testing window and put the whole launch at risk.",
        },
        {
          type: "paragraph",
          text: "I proposed a Go search service between the marketplace and its search providers. The marketplace would integrate with one stable API contract, whichever engine was answering behind it.",
        },
        {
          type: "tradeoffs",
          title: "The options we compared",
          options: [
            {
              name: "Wait for the in-house engine",
              pros: ["Full data governance"],
              cons: ["Dependency on another team's delivery"],
            },
            { name: "Integrate Algolia directly", pros: ["Fast integration"], cons: ["Greater provider coupling"] },
            {
              name: "Go search service in between",
              pros: ["Early availability", "Stable contract", "Progressive migration"],
              cons: ["More engineering effort", "Temporary provider cost"],
              chosen: true,
            },
          ],
        },
        {
          type: "paragraph",
          text: "We contracted Algolia for one year while the in-house engine continued. That was a meaningful business expense, so I presented the proposal to non-technical stakeholders and explained it in their terms: delivery risk and business continuity.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "marketplace", kind: "client", label: "Marketplace / BFF", col: 1.5, row: 1 },
              { id: "search", kind: "service", label: "Go Search Service", col: 1.5, row: 2 },
              { id: "algolia", kind: "external", label: "Algolia", detail: "contracted provider", col: 1, row: 3 },
              { id: "inhouse", kind: "service", label: "In-house engine", detail: "built by another team", col: 2, row: 3 },
            ],
            edges: [
              { from: "marketplace", to: "search", kind: "sync", label: "stable API contract", twoWay: true },
              { from: "search", to: "algolia", kind: "sync", label: "50%", twoWay: true },
              { from: "search", to: "inhouse", kind: "sync", label: "50%", twoWay: true },
            ],
            crossCutting: {
              label: "Inside the search service",
              items: ["Provider-specific adaptation", "Result normalization", "Progressive traffic distribution"],
            },
            description:
              "Search architecture. The marketplace, through its BFF, calls a Go search service using a stable API contract. The search service adapts each request to the provider, normalizes the results, and distributes traffic progressively. At the stage shown, half of the traffic goes to Algolia, an external provider, and half to the in-house search engine built by another team.",
            caption: "The 50/50 stage of a progressive migration. It doesn't represent a completed one.",
          },
        },
        {
          type: "paragraph",
          text: "Search was available from the early releases without blocking the long-term strategy. Eventually we reached a 50/50 traffic distribution between Algolia and the in-house engine, with positive results.",
        },
        { type: "subheading", text: "Keeping the index up to date" },
        {
          type: "paragraph",
          text: "Search is also a good example of how we used events. When a product was created or updated, the event reached the search service, which transformed the data and submitted it to the search engine. An indexing operation that failed three times went to a dead-letter queue, so it wasn't silently lost.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "product", kind: "document", label: "Product event", detail: "created or updated", col: 1, row: 1 },
              { id: "messaging", kind: "queue", label: "SNS + SQS", detail: "event delivery", col: 1, row: 2 },
              { id: "search", kind: "service", label: "Go Search Service", detail: "transforms the data", col: 1, row: 3 },
              { id: "dlq", kind: "queue", label: "Dead-letter queue", detail: "after 3 failed attempts", col: 2, row: 3 },
              { id: "engine", kind: "service", label: "Search engine", detail: "indexing", col: 1, row: 4 },
            ],
            edges: [
              { from: "product", to: "messaging", kind: "async" },
              { from: "messaging", to: "search", kind: "async" },
              { from: "search", to: "engine", kind: "sync" },
              { from: "search", to: "dlq", kind: "async" },
            ],
            description:
              "Event-driven indexing. When a product is created or updated, an event is delivered through SNS and SQS to the Go search service, which transforms the product data and submits it to the search engine for indexing. If the operation fails three times, it goes to a dead-letter queue.",
            caption: "Indexing flow, with its failure path to the right.",
          },
        },
        {
          type: "paragraph",
          text: "SNS and SQS connected other services as well, with fan-in and fan-out patterns.",
        },
      ],
    },
    {
      kind: "implementation",
      id: "purchases",
      title: "Purchases across services",
      blocks: [
        {
          type: "paragraph",
          text: "For the customer, buying is one action. Behind it there were several services, each responsible for its own part:",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "cart", kind: "service", label: "Cart", detail: "one per user", col: 1, row: 1 },
              { id: "stock", kind: "service", label: "Stock", detail: "availability, size", col: 2, row: 1 },
              { id: "orders", kind: "service", label: "Orders", detail: "record, status", col: 3, row: 1 },
              { id: "purchase", kind: "client", label: "Purchase", col: 2, row: 2 },
              { id: "payments", kind: "service", label: "Payments", detail: "idempotency keys", col: 1, row: 3 },
              { id: "logistics", kind: "service", label: "Logistics", detail: "delivery", col: 3, row: 3 },
            ],
            edges: [
              { from: "purchase", to: "cart", kind: "sync" },
              { from: "purchase", to: "stock", kind: "sync" },
              { from: "purchase", to: "orders", kind: "sync" },
              { from: "purchase", to: "payments", kind: "sync" },
              { from: "purchase", to: "logistics", kind: "sync" },
            ],
            crossCutting: {
              label: "When a purchase fails",
              items: ["Payment reversed where appropriate", "Order kept with its failure state"],
            },
            description:
              "Services involved in a purchase. Cart maintains a shopping cart for each user. Stock validates product availability and the package dimensions that logistics needs. Orders manages order records and their status. Payments processes payment operations and uses idempotency keys. Logistics coordinates delivery. When a purchase fails, the payment is reversed where appropriate, and the order is kept with its failure state.",
            caption: "Arrows show which services take part in a purchase, not the order of the calls or who makes them.",
          },
        },
        {
          type: "paragraph",
          text: "A payment could be declined, a delivery could run into coordination issues, or a customer could cancel. No single database transaction covers all of that, so each case needed an explicit answer:",
        },
        {
          type: "list",
          items: [
            "Consistency: payment operations used idempotency keys, so a duplicate request could be recognized and handled.",
            "Compensation: the platform supported reversing the payment where appropriate.",
            "Traceability: the order record stayed, along with its failure state, so there was a history of what had happened.",
          ],
        },
      ],
    },
    {
      kind: "problem",
      id: "onboarding",
      title: "Banking integration and onboarding",
      blocks: [
        {
          type: "paragraph",
          text: "Authentication relied on the bank's shared OAuth service, used across multiple products. To register, people needed a personal identification document, and they had to complete an identity verification flow, owned by another team, with document photos and a selfie.",
        },
        {
          type: "paragraph",
          text: "While account creation wasn't available yet, that dependency directly blocked us from attracting prospective customers. Rather than waiting, we introduced an “I'm interested” entry point.",
        },
        {
          type: "comparison",
          before: ["Account creation isn't available yet.", "Interested people can't go any further."],
          after: [
            "1. They fill in a basic interest form.",
            "2. Later, they receive an email with a one-time link.",
            "3. They complete the required identity verification.",
            "4. They can purchase.",
          ],
          caption: "Identity verification was still required before any purchase. Only the first contact changed.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "security",
      title: "Security as a team practice",
      blocks: [
        {
          type: "paragraph",
          text: "Security was a foundational requirement. The platform underwent penetration testing, and access to certain core banking systems required formal approvals. Day to day, that meant input validation middleware in the BFF, appropriate cookie handling in Next.js, static vulnerability analysis in CI, and security checks before release.",
        },
        {
          type: "paragraph",
          text: "I integrated Checkmarx into our CI workflow and promoted its MCP integration, which helped engineers identify, understand, and resolve findings. I supported developers through the setup and documented the workflow in Confluence. Following a request from the VP of Engineering, other teams across the vertical adopted the guide.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "observability-and-quality",
      title: "Observability and quality",
      blocks: [
        { type: "subheading", text: "From infrastructure signals to product signals" },
        {
          type: "paragraph",
          text: "Requests passed through Kong with correlation IDs, so we could follow them across services. We used New Relic for monitoring and Squadcast for incident management. We started with the basics and, over time, built dashboards specific to each service:",
        },
        {
          type: "table",
          title: "How our monitoring evolved",
          columns: ["Stage", "What we watched"],
          rows: [
            ["Foundations", "Error rates, throughput thresholds, and latency thresholds"],
            ["Users service", "Successful versus failed login attempts"],
            ["Orders service", "Orders created, week over week"],
          ],
        },
        { type: "subheading", text: "Quality checks before and after a release" },
        {
          type: "paragraph",
          text: "We set an initial target of 85% unit test coverage. It was a goal for the team, not a measured result. Every pull request went through linting, build validation, SonarCloud, security analysis, and human code review supported by GitHub Copilot.",
        },
        {
          type: "paragraph",
          text: "I also created and championed a dedicated Playwright repository for end-to-end tests. They ran daily, and again before and after releases, and the suite grew with the product. We maintained a staging environment too.",
        },
      ],
    },
    {
      kind: "contribution",
      id: "teams",
      title: "Teams and partners",
      blocks: [
        {
          type: "paragraph",
          text: "As the marketplace grew, engineering evolved into three product-oriented squads. Each one had frontend and backend engineers, a Product Manager, and UX capabilities.",
        },
        {
          type: "list",
          items: [
            "Growth: homepage, login, search, and initiatives to increase purchases.",
            "Checkout: shopping cart, purchasing, and post-purchase experiences.",
            "Sellers: product uploads and stock management.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "growth", kind: "people", label: "Growth", detail: "home, login, search", col: 1, row: 1 },
              { id: "checkout", kind: "people", label: "Checkout", detail: "cart, purchase", col: 2, row: 1 },
              { id: "sellers", kind: "people", label: "Sellers", detail: "products, stock", col: 3, row: 1 },
            ],
            edges: [],
            boundaries: [{ label: "Product squads", nodes: ["growth", "checkout", "sellers"] }],
            crossCutting: {
              label: "Shared by two Technical Leads",
              items: ["Cross-squad perspective", "Architectural decisions", "Engineering practices"],
            },
            description:
              "Squad organization. Three product squads, Growth, Checkout, and Sellers, sit side by side. Across all of them, two Technical Leads share a cross-squad perspective and help coordinate architectural decisions and engineering practices.",
            caption: "Technical leadership was a shared responsibility across squads. I was one of the two leads.",
          },
        },
        {
          type: "paragraph",
          text: "RFCs, ADRs, and Confluence recorded our decisions. Pre-planning, planning, and mid-quarter and end-of-quarter reviews connected them to execution. Within Growth, we also created a shared repository for specification-driven development, where engineers could collaborate on specs and improve our AI-assisted workflows together.",
        },
        { type: "subheading", text: "Designing around what a partner can deliver" },
        {
          type: "paragraph",
          text: "I worked directly with our logistics provider to understand its delivery capabilities, coverage areas, delivery times, operational limitations, and available APIs. Then I brought that back to Product and UX, so the experience would promise only what the provider could deliver. A technical contract is only useful if it matches the operation behind it and the expectations in front of it.",
        },
      ],
    },
    {
      kind: "results",
      id: "results",
      title: "Rollout and results",
      blocks: [
        {
          type: "paragraph",
          text: "The Friends & Family release opened in December 2025 with an allowlist managed by the Users service. Anyone outside it saw a Coming Soon experience, and we recorded those login attempts. As the indicators became more positive, we expanded the audience.",
        },
        {
          type: "paragraph",
          text: "We met the general launch target in June 2026, and sales started growing. The number of transactions was encouraging, but revenue remained below expectations. We responded by making higher-ticket products more prominent, which produced positive results.",
        },
        {
          type: "list",
          items: [
            "First functional MVP in approximately three months.",
            "General launch delivered on schedule.",
            "Progressive search migration that reached a 50/50 traffic split.",
            "Growing sales after launch.",
            "Security engineering practices adopted by other teams.",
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
          text: "If I were building this marketplace again, one of the first things I would change is how we align long-term expectations with executive leadership. Capabilities comparable to the largest global e-commerce platforms, within approximately one year, are not a realistic baseline for every stage of an early product.",
        },
        {
          type: "paragraph",
          text: "I would set distinct one-year, three-year, and five-year visions, each with its own achievable objectives. That would help engineering, product, and leadership tell immediate business priorities apart from long-term platform ambitions.",
        },
        {
          type: "paragraph",
          text: "The moment we celebrated our first real sale was a reminder that the purpose of all those architecture decisions, integrations, security reviews, and engineering standards was to help someone complete a real purchase with confidence.",
        },
      ],
    },
  ],
  references: [{ label: "Umarket (in Spanish)", href: "https://www.umarket.com.py/" }],
};

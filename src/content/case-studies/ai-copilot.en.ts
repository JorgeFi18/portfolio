import type { CaseStudyContent } from "@/content/case-studies/types";

export const aiCopilotEn: CaseStudyContent = {
  title: "Building an AI Copilot for Conversational Commerce",
  description:
    "From discovering real conversation bottlenecks to shipping a monetizable, production-ready AI assistant.",
  role: "Solutions Architect",
  period: "2025 · started in early Q2",
  domain: "B2B SaaS · Conversational AI",
  contribution:
    "I helped drive the Copilot from discovery and technical design through hands-on implementation, customer validation, and commercialization.",
  outcome: "Existing customers upgraded their subscriptions, and others bought the Copilot as a paid add-on.",
  metrics: [
    { value: "3", label: "AI capabilities in the first production release" },
    { value: "~5", label: "Evaluation datasets" },
  ],
  sections: [
    {
      kind: "context",
      id: "summary",
      title: "Summary",
      blocks: [
        {
          type: "paragraph",
          text: "In early Q2 2025, we wanted to introduce AI capabilities that could bring additional recurring revenue to Cliengo. I didn't want to build AI features just because the technology was popular. I wanted to find problems that genuinely affected customers and their conversations.",
        },
        {
          type: "paragraph",
          text: "What started as an internal tool for analyzing conversations became a production AI Copilot inside our Live Chat product. It grew from three specialized serverless actions into an extensible agentic architecture, with permission-aware tools, structured evaluations, and usage monitoring.",
        },
      ],
    },
    {
      kind: "context",
      id: "opportunity",
      title: "The business opportunity",
      blocks: [
        {
          type: "paragraph",
          text: "Cliengo was already helping businesses automate conversations and generate leads through chatbots. But an important part of the customer journey happened later, once a conversation was handed over to a human operator.",
        },
        {
          type: "paragraph",
          text: "We wanted to improve that part of the experience and find new ways to grow monthly recurring revenue. The hard part was finding AI use cases that customers would value enough to pay for. So instead of starting with a list of fashionable capabilities, we started with the conversations our customers were already having.",
        },
      ],
    },
    {
      kind: "problem",
      id: "discovery",
      title: "Discovery: using AI to find where AI could help",
      blocks: [
        {
          type: "paragraph",
          text: "We already had product analytics in Amplitude, but I wanted a deeper view of conversation quality and operator performance. I built an internal AI agent that analyzed batches of up to 500 conversations and extracted indicators such as:",
        },
        { type: "list", items: ["Conversation quality", "Conversation success rate", "Unanswered conversations"] },
        {
          type: "paragraph",
          text: "The agent helped us explore where the experience broke down and where operators needed support. It didn't choose or build features: it gave us evidence, and we formed the product hypotheses. Those hypotheses led to the AI Copilot.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "conversations", kind: "document", label: "Conversation data", col: 1, row: 1 },
              { id: "amplitude", kind: "external", label: "Amplitude", detail: "product analytics", col: 2, row: 1 },
              { id: "agent", kind: "agent", label: "Analysis agent", detail: "up to 500 per batch", col: 1.5, row: 2 },
              { id: "indicators", kind: "document", label: "Quality indicators", col: 1.5, row: 3 },
              { id: "hypotheses", kind: "people", label: "Product hypotheses", detail: "formed by the team", col: 1.5, row: 4 },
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
              { label: "Internal tool", nodes: ["agent", "indicators"] },
              { label: "Customer-facing product", labelAt: "bottom", nodes: ["copilot"] },
            ],
            description:
              "Discovery workflow. Conversation data and Amplitude analytics feed an internal AI analysis agent, which produces conversation quality indicators. The team uses them to form product hypotheses, which lead to the AI Copilot. The analysis agent is an internal tool; the Copilot is a separate, customer-facing product.",
            caption: "Conceptual view of the discovery process. The internal agent and the Copilot are different systems.",
          },
        },
      ],
    },
    {
      kind: "contribution",
      blocks: [
        {
          type: "paragraph",
          text: "The Copilot was a team effort, and I was one of the main driving forces behind it. My part included:",
        },
        {
          type: "list",
          items: [
            "Building the internal conversation analysis agent and identifying where human-assisted conversations could improve.",
            "Bringing the Copilot proposal to leadership and product discussions.",
            "Designing the technical architecture, and later evolving it toward agentic tool orchestration.",
            "Taking part directly in implementation and testing.",
            "Working with sales teams and customers to validate the solution.",
            "Helping establish the reliability, observability, evaluation, and usage controls.",
          ],
        },
      ],
    },
    {
      kind: "implementation",
      id: "first-release",
      title: "The first release",
      blocks: [
        { type: "paragraph", text: "We began with three practical capabilities:" },
        {
          type: "list",
          items: [
            "Conversation summarization: understand a long conversation without reading every message.",
            "Message improvement: adjust the tone and style of a reply, with friendly, formal, and professional alternatives.",
            "Conversation analysis: get insights about the conversation, including visitor sentiment.",
          ],
        },
        {
          type: "paragraph",
          text: "We placed the Copilot in the Live Chat toolbox, next to controls operators already used, such as the message composer and the emoji selector. AI came to their existing workflow, and nobody had to learn a separate product.",
        },
        {
          type: "chat",
          chat: {
            title: "Live chat",
            messages: [
              { from: "visitor", author: "Visitor", text: "Hi! I ordered a lamp on Monday. Can I still change the delivery address?" },
              { from: "operator", author: "Operator", text: "Hello! Let me check your order." },
              { from: "visitor", author: "Visitor", text: "Thanks. I'm moving this weekend, so I'm a bit worried." },
            ],
            draft: "yes you can change it, send me the new address",
            assistant: {
              name: "Copilot",
              actions: [
                { label: "Summarize conversation", detail: "The key points, without rereading it all" },
                { label: "Improve message", detail: "Friendly, formal, or professional" },
                { label: "Analyze conversation", detail: "Insights, including visitor sentiment" },
              ],
            },
            description:
              "Conceptual illustration of a live chat. A visitor asks to change a delivery address and an operator is replying. Below the message being written, a toolbox has an emoji selector and a Copilot button that offers three actions: summarize the conversation, improve the message, and analyze the conversation.",
            caption: "Conceptual illustration with invented content. It is not a Cliengo screenshot.",
          },
        },
      ],
    },
    {
      kind: "architecture",
      id: "architecture-v1",
      title: "Architecture V1: validating the hypothesis",
      blocks: [
        {
          type: "paragraph",
          text: "The first implementation was fully serverless. API Gateway received each request and delegated it to one of three AWS Lambda functions, each responsible for a single capability. That let us start with well-defined operations and prove the product's value before widening its scope.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "chat", kind: "client", label: "Live Chat", col: 2, row: 1 },
              { id: "gateway", kind: "cloud", label: "API Gateway", col: 2, row: 2 },
              { id: "summary", kind: "cloud", label: "Summarize", detail: "Lambda", col: 1, row: 3 },
              { id: "message", kind: "cloud", label: "Improve message", detail: "Lambda", col: 2, row: 3 },
              { id: "analysis", kind: "cloud", label: "Analyze", detail: "Lambda", col: 3, row: 3 },
              { id: "llm", kind: "external", label: "LLM provider", col: 2, row: 4 },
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
              "Architecture V1. Live Chat calls AWS API Gateway, which delegates to three AWS Lambda functions: conversation summarization, message improvement, and conversation analysis. Each function calls the LLM provider.",
            caption: "V1: one Lambda function per capability.",
          },
        },
        {
          type: "decision",
          title: "One serverless function per capability",
          context: "The product was still validating its initial value proposition.",
          decision: "Implement specialized AI capabilities as independent serverless functions.",
          tradeoff: "Every new feature meant creating or extending an endpoint and its Lambda function.",
        },
      ],
    },
    {
      kind: "architecture",
      id: "architecture-v2",
      title: "Architecture V2: from features to agentic capabilities",
      blocks: [
        {
          type: "paragraph",
          text: "As the product evolved, we added a free-text input so operators could describe what they needed in their own words. That made the original design increasingly restrictive, because every extra capability needed another Lambda function and changes to API Gateway.",
        },
        {
          type: "paragraph",
          text: "We moved from the fully serverless implementation to a dedicated Node.js and TypeScript service, with centralized agent orchestration built on the Vercel AI SDK. New capabilities could now be added as tools for the agent instead of as new public endpoints. We also gained more control over context preparation, tool availability, execution, permissions, and usage monitoring.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "chat", kind: "client", label: "Live Chat", col: 1, row: 1 },
              { id: "retrieve", kind: "service", label: "Conversation retrieval", col: 1, row: 2 },
              { id: "context", kind: "service", label: "Context preparation", col: 1, row: 3 },
              { id: "permissions", kind: "service", label: "Permission checks", detail: "sets available tools", col: 1, row: 4 },
              { id: "orchestrator", kind: "agent", label: "Orchestrator", detail: "Vercel AI SDK", col: 1, row: 5 },
              { id: "llm", kind: "external", label: "LLM", detail: "selects a permitted tool", col: 2, row: 5 },
              { id: "tools", kind: "tool", label: "Tool execution", detail: "run by the application", col: 1, row: 6 },
            ],
            edges: [
              { from: "chat", to: "retrieve", kind: "sync", label: "instruction + chat ID", twoWay: true },
              { from: "retrieve", to: "context", kind: "sync" },
              { from: "context", to: "permissions", kind: "sync" },
              { from: "permissions", to: "orchestrator", kind: "sync" },
              { from: "orchestrator", to: "llm", kind: "agent", twoWay: true },
              { from: "orchestrator", to: "tools", kind: "agent", label: "call and result", twoWay: true },
            ],
            boundaries: [
              {
                label: "Node.js + TypeScript",
                labelAt: "bottom",
                nodes: ["retrieve", "context", "permissions", "orchestrator", "tools"],
              },
            ],
            crossCutting: {
              label: "Across the flow",
              items: ["Application permissions", "Usage tracking", "New Relic monitoring"],
            },
            description:
              "Architecture V2. Live Chat sends the user's instruction and the conversation ID to a Node.js and TypeScript service. The service retrieves the conversation, prepares it as context, and checks the user's permissions to decide which tools are available. A centralized orchestrator built on the Vercel AI SDK passes this to the LLM, which selects from the permitted tools. The application runs the tool and returns the result. Application permissions, usage tracking, and New Relic monitoring apply across the flow.",
            caption: "V2: logical components of the service. It doesn't show how or where they were deployed.",
          },
        },
        {
          type: "table",
          title: "What changed between the two architectures",
          columns: ["Aspect", "Specialized serverless", "Centralized Node.js agent"],
          rows: [
            ["Adding features", "New Lambda functions and endpoint changes", "New tools in the orchestration layer"],
            ["User interaction", "Predefined operations", "Natural-language instructions"],
            ["Execution control", "Distributed across functions", "Centralized in the application"],
            ["Main benefit", "Fast initial product validation", "Extensibility and greater execution control"],
            ["Main trade-off", "Integration complexity grows with each capability", "More responsibility for operating a dedicated service"],
          ],
        },
      ],
    },
    {
      kind: "decisions",
      id: "models-and-cost",
      title: "Model selection and cost",
      blocks: [
        {
          type: "paragraph",
          text: "We started with OpenAI models. We later moved to Gemini, where we had a usage budget that gave us room to optimize the cost of developing and validating the product.",
        },
        {
          type: "paragraph",
          text: "Choosing a model was never only a technical decision. It also had to fit the economics of offering AI inside a growing SaaS business. We followed infrastructure spending in AWS Cost Explorer and used API keys to track consumption by AI provider.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "permissions",
      title: "Permission-aware execution",
      blocks: [
        {
          type: "paragraph",
          text: "The Copilot inherited the permissions users already had in the application. A read-only user, for example, could ask for summaries and analysis but not for message suggestions.",
        },
        {
          type: "table",
          title: "Capabilities by permission",
          columns: ["Capability", "Read-only user", "User authorized for message assistance"],
          rows: [
            ["Conversation summary", "Allowed", "Allowed"],
            ["Conversation analysis", "Allowed", "Allowed"],
            ["Message suggestions", "Not allowed", "Allowed"],
          ],
        },
        {
          type: "decision",
          title: "Permissions belong to the application",
          decision:
            "Enforce access to each capability at the application level, rather than relying on prompt instructions alone.",
          rationale: "An AI assistant should not bypass the permission model of the product it runs in.",
        },
      ],
    },
    {
      kind: "reliability",
      id: "reliability",
      title: "Reliability, observability, and usage",
      blocks: [
        {
          type: "paragraph",
          text: "A production AI feature takes more than prompt engineering. The Copilot had controlled execution and retries, limits on how far the agent could run, and deterministic validations in the application. Failed operations raised alerts in New Relic.",
        },
        {
          type: "paragraph",
          text: "We also tracked how many requests the Copilot received and which capabilities people asked for. That gave us operational visibility and a basis for commercial decisions. Monthly allowances per plan were one idea we were considering for the future: a plan could include, say, 50 uses a month. The tracking was live; that limit is only an example, not a released pricing policy.",
        },
      ],
    },
    {
      kind: "implementation",
      id: "evaluation",
      title: "How we evaluated quality",
      blocks: [
        { type: "subheading", text: "People first" },
        {
          type: "paragraph",
          text: "We tested the Copilot with Cliengo's own sales team, who used Live Chat every day to sell. Their feedback came from real conversations, not only from synthetic examples.",
        },
        { type: "subheading", text: "An LLM as a judge" },
        {
          type: "paragraph",
          text: "We also used an LLM to judge generated summaries, analyses, and message suggestions against the latest available version of the original conversation. The judge followed a defined rubric and returned structured output.",
        },
        {
          type: "paragraph",
          text: "At the time we maintained about five evaluation datasets, and our evaluation work included reviewing conversations from selected customers.",
        },
        {
          type: "diagram",
          diagram: {
            nodes: [
              { id: "conversation", kind: "document", label: "Original conversation", col: 1, row: 1 },
              { id: "response", kind: "agent", label: "Copilot response", col: 2, row: 1 },
              { id: "judge", kind: "agent", label: "LLM as a judge", detail: "evaluation rubric", col: 1, row: 2 },
              { id: "output", kind: "document", label: "Structured output", col: 1, row: 3 },
              { id: "sales", kind: "people", label: "Sales team", detail: "human feedback", col: 2, row: 3 },
              { id: "review", kind: "people", label: "Quality review", col: 1.5, row: 4 },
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
              "Evaluation pipeline. The Copilot generates a response from an original conversation. An LLM acting as a judge compares both using an evaluation rubric and returns a structured output for quality review. In parallel, the sales team uses the Copilot and gives human feedback, which also feeds the quality review.",
            caption:
              "Two complementary ways to review quality. This was evaluation work, not a check that ran on every production request.",
          },
        },
      ],
    },
    {
      kind: "results",
      id: "commercialization",
      title: "Customer validation and launch",
      blocks: [
        {
          type: "paragraph",
          text: "We offered selected customers a one-month trial to find out whether the product was useful to them. After the trial stage, we sold the Copilot through advanced subscription plans and as a paid add-on.",
        },
        {
          type: "paragraph",
          text: "One moment stayed with me: presenting the Copilot to a customer whose main use case was customer support. Response quality, effectiveness, and speed were critical for them. Their first reaction mixed healthy skepticism with excitement about what they saw as a significant step forward for the product. It was meaningful, real-world validation of how we were bringing AI into customer communication.",
        },
      ],
    },
    {
      kind: "results",
      id: "impact",
      title: "Business impact",
      blocks: [
        {
          type: "paragraph",
          text: "The initiative turned into commercial results. Several existing customers upgraded their subscriptions, and others bought the Copilot as a paid add-on.",
        },
        {
          type: "paragraph",
          text: "It also left Cliengo with an architecture where AI capabilities could be added as tools, and with the usage data to support future product decisions.",
        },
      ],
    },
    {
      kind: "learnings",
      title: "What I learned",
      blocks: [
        {
          type: "list",
          items: [
            "The most valuable AI features start with a real user problem, not with a model or a framework.",
            "A simple, specialized architecture can be the right one for validating a product.",
            "Architectural complexity should grow in response to a need you can point to.",
            "Agents need deterministic controls around permissions and execution.",
            "Human feedback and structured automated evaluations catch different things, so they work best together.",
            "Once AI is part of a commercial SaaS product, you need to see what it costs and how it is used.",
          ],
        },
        {
          type: "paragraph",
          text: "The biggest lesson was that building a successful AI product is not about making the model do more. It is about understanding where AI creates real value and designing the engineering, product, and operational controls that make that value reliable.",
        },
      ],
    },
  ],
  references: [
    { label: "Cliengo Copilot, product page (in Spanish)", href: "https://www.cliengo.com/ia-copilot-chatbots" },
    { label: "Related: Cliengo conversation reports (in Spanish)", href: "https://www.cliengo.com/reportes-cliengo" },
  ],
};

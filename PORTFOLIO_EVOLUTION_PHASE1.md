# Portfolio Evolution — Software Architect & Technical Lead

## Objective

Review and improve my existing Next.js portfolio to better communicate my professional identity as a hands-on Software Architect and Technical Lead with 10+ years of software engineering experience.

This is an evolution of the existing website, not a complete redesign.

The portfolio should position me strongly for Senior Backend Engineer, Staff Software Engineer, Technical Lead, Senior Fullstack Engineer, Founding Engineer, and Forward Deployed AI Engineer opportunities without presenting me as a generic developer who claims expertise in everything.

The primary message should be technical depth, architectural judgment, product sense, ownership, and measurable business impact.

## 1. Repository analysis

Before implementing changes:

- Review the existing architecture, components, routes, content, localization, styling, animations, and dependencies.
- Identify reusable components and established design patterns.
- Understand how professional experience, projects, skills, and translations are managed.
- Evaluate the current animated architecture diagram.
- Produce a concise implementation plan before modifying the code.

Preserve the existing visual identity, typography, color palette, responsive behavior, and established coding conventions.

Do not introduce unnecessary dependencies or architectural complexity.

## 2. Professional positioning

Use the following primary professional identity:

**Software Architect & Technical Lead**

Replace the existing hero positioning with:

**SOFTWARE ARCHITECTURE · ENGINEERING · TECHNICAL LEADERSHIP**

Suggested hero description:

"I design, build, and scale software products, combining deep engineering expertise with product thinking and technical leadership.

Over the past 10+ years, I've built scalable frontend architectures, distributed backend systems, and cloud-native solutions on AWS, while bringing AI-powered capabilities into real products.

I care about building the right product, making sound technical decisions, and exceeding expectations."

Adapt the formatting and length to the existing hero layout without losing the core message.

The portfolio must communicate that I am an active, hands-on engineer, not exclusively a manager or coordinator.

Update relevant metadata, page titles, social sharing descriptions, and localized content to reflect this positioning.

## 3. Engineering expertise

Organize my technical expertise around four complementary pillars.

### Frontend Engineering

- React, Next.js, Vue, Angular, and TypeScript.
- Scalable frontend architectures and microfrontends.
- Module Federation and Next.js multi-zone architectures.
- Headless e-commerce, CMS platforms, dashboards, back-office applications, and onboarding/KYC experiences.
- Design systems, reusable components, accessibility, performance, and technical SEO.
- Product thinking and attention to user experience.

### Backend Engineering

- Node.js, TypeScript, Go, and Python.
- REST API design and implementation.
- Distributed systems, microservices, and BFF architectures.
- Authentication, authorization, webhooks, and third-party integrations.
- Asynchronous workflows and failure handling.
- PostgreSQL, MongoDB, DynamoDB, DocumentDB, and Redis.
- Observability, production debugging, performance, and cost optimization.

### Cloud Architecture

- Hands-on AWS experience.
- S3, EC2, ECR, EKS, CloudFront, Amplify, Lambda, API Gateway, and Route 53.
- Containerized and serverless architectures.
- CI/CD and deployment workflows.
- CloudWatch, New Relic, and Sentry.
- Infrastructure scalability, reliability, and cost optimization.

### Applied AI

- Production LLM-powered applications and agentic workflows.
- OpenAI, Anthropic, Gemini, and Amazon Bedrock.
- Vercel AI SDK, tool calling, MCP, and API integrations.
- Agent orchestration, deterministic validations, and automation.
- Claude Code, Codex, and GitHub Copilot.
- Specialized subagents for implementation, review, and testing.

Do not present every technology as an equivalent area of specialization.

Technical leadership, product sense, customer collaboration, mentoring, and ownership should be reflected throughout these pillars rather than treated as disconnected skills.

Avoid generic skill percentages, proficiency bars, or excessive technology badges.

## 4. Animated architecture visualization

Evolve the existing animated hero diagram into a conceptual representation of my engineering expertise.

The visualization should communicate how different layers of a modern software system interact:

- Users and business requirements.
- Web applications and external integrations.
- API gateway, BFF, authentication, and authorization.
- Distributed backend services.
- AI agents and tool orchestration.
- Data and persistence.
- Cloud infrastructure.
- Cross-cutting observability, security, and reliability.

Use relevant technologies as contextual labels rather than decorative logos.

Introduce meaningful animations, such as:

- Requests traveling between architectural layers.
- Asynchronous service communication.
- Data retrieval.
- AI tool execution.
- Observability signals.

Use different visual treatments for synchronous requests, asynchronous communication, and agentic workflows if this improves clarity.

The diagram should remain understandable without animation and should not imply that all technologies are used together in a single production architecture.

Requirements:

- Preserve the existing visual language.
- Maintain a clean and technically credible appearance.
- Avoid visual clutter and unnecessary animation.
- Ensure smooth mobile responsiveness.
- Respect prefers-reduced-motion.
- Avoid hydration issues and layout shifts.
- Minimize client-side JavaScript.
- Do not introduce a heavy visualization library unless clearly justified.

Add a brief caption explaining that the visualization represents the kinds of systems and architectures I design and build.

## 5. Selected engineering case studies

Evolve the current projects section into a collection of meaningful engineering case studies.

Each case study should communicate:

- Business or user problem.
- My individual contribution.
- Technical decisions and trade-offs.
- Relevant architecture and technologies.
- Measurable outcome.

Use progressive disclosure where appropriate to keep the main page easy to scan.

### Case Study A — Building a Headless Marketplace from Scratch

Company: ITTI.

- Designed and helped build a headless e-commerce platform from the ground up.
- Next.js multi-zone architecture, Node.js BFF, Go microservices, Python, and AWS.
- Integrated payment providers, logistics services, and identity verification systems.
- Led a multidisciplinary engineering squad of 12 people.
- Delivered the first production version in approximately five months.

### Case Study B — Authentication Reliability & Identity Integration

Company: ITTI.

- Worked with a webhook-driven identity integration and bidirectional user synchronization.
- Investigated production failures using New Relic, CloudWatch, and correlation IDs.
- Identified inconsistent user metadata following an authentication provider migration.
- Implemented data remediation and identity uniqueness constraints.
- Reinforced transparent propagation of external provider error codes.
- Reduced daily authentication errors from approximately 250 to 30–40.

### Case Study C — Cloud Database Cost Optimization

Company: ITTI.

- Identified increasing database infrastructure costs.
- Evaluated service-specific data access patterns and persistence requirements.
- Migrated selected workloads from DocumentDB to DynamoDB.
- Reduced database infrastructure costs by approximately 50%.

Emphasize that this was a selective architectural decision, not a blanket migration of every database.

### Case Study D — AI Copilot & Conversational Intelligence

Company: Cliengo.

- Proactively proposed and helped drive the AI Copilot initiative.
- Collaborated with sales teams and customers to understand real user problems.
- Designed and implemented LLM-powered workflows using TypeScript, Node.js, AWS Lambda, API Gateway, and Vercel AI SDK.
- Evolved the architecture from isolated AI endpoints toward centralized tool orchestration.
- Applied deterministic validations and bounded execution.
- Helped generate commercial value through subscription upgrades and paid add-ons.

Public references:

https://www.cliengo.com/ia-copilot-chatbots

https://www.cliengo.com/reportes-cliengo

### Case Study E — Scalable Frontend Modernization

Company: Cliengo.

- Led a progressive migration toward Module Federation microfrontends.
- Enabled distributed engineering squads to deploy independently.
- Improved frontend architecture and team autonomy.
- Approximately doubled deployment frequency.

### Case Study F — AI-Powered Marketplace Moderation

Company: ITTI.

- Helped design and implement a production AI moderation pipeline.
- Used Python, AWS Lambda, and LLM-powered validations.
- Provided actionable feedback to marketplace sellers before product publication.
- Reduced manual operational workload by approximately 80%.
- Allowed the operations team to focus more on acquiring new marketplace sellers.

Do not invent additional metrics, customer names, implementation details, or technologies.

## Implementation Scope — Phase 1 Only

This iteration focuses exclusively on improving professional positioning, engineering expertise, the animated architecture visualization, professional experience, public projects, and overall portfolio quality.

Preserve the existing projects section for now.

Do not implement individual engineering case study pages, new case study routes, or dedicated case study templates. These will be addressed in a separate phase with their own content specifications and design requirements.

Prioritize a cohesive, polished, and production-ready experience over the volume of changes.

## 6. Professional experience

Review and improve the existing professional experience descriptions.

Prioritize achievements, technical ownership, and individual contributions over generic responsibilities.

For ITTI:

- Remove the current employment indicator.
- Update descriptions to past tense.
- Preserve the start date.
- Flag the exact end date for confirmation if it is not available in the source data.

For Cliengo:

- Preserve the progression of roles.
- Highlight backend architecture, serverless solutions, API integrations, AI product development, and frontend modernization.
- Mention responsibility for approximately eight engineers across multiple squads.
- Reflect direct collaboration with the CTO, product teams, sales teams, and customers.

Preserve historical employment titles and dates. Do not rename past roles to fit a specific job opening.

## 7. Personal projects and public engineering work

Introduce or improve a dedicated section for public projects.

Featured repositories:

- https://github.com/JorgeFi18/quote-desk-mcp
- https://github.com/JorgeFi18/aws-cd-chatbot-backend

Inspect their available documentation before writing project descriptions.

Explain the problem, architecture, technology, and technical decisions behind each project.

Clearly distinguish personal projects and technical demonstrations from commercial production systems.

Make GitHub and relevant project links easy to discover.

## 8. Community and public speaking

Preserve the existing community and speaking section.

Treat my AWS talks as evidence of technical curiosity, hands-on expertise, communication skills, and knowledge sharing.

Do not let public speaking overshadow my primary engineering identity.

## 9. Product mindset

Throughout the portfolio, communicate that I enjoy:

- Working directly with customers and stakeholders.
- Understanding business and user problems.
- Collaborating with product, design, operations, and engineering teams.
- Challenging assumptions constructively.
- Making pragmatic architectural decisions.
- Delivering solutions that exceed expectations.

Avoid generic corporate language, excessive buzzwords, and unsupported claims.

The copy should sound confident, natural, specific, and human.

## 10. UX, accessibility, and implementation quality

- Preserve the existing aesthetic unless a specific change improves usability.
- Maintain English and Spanish localization.
- Keep content concise and easy to scan.
- Ensure strong visual hierarchy and responsive layouts.
- Use semantic HTML and accessible interactions.
- Preserve dark and light themes if supported.
- Maintain or improve Core Web Vitals.
- Reuse existing components and design tokens.
- Keep animations performant and purposeful.
- Maintain SEO metadata and structured data.
- Remove outdated or redundant content.
- Do not expose confidential company information.

## 11. Verification and acceptance criteria

The implementation is complete when:

- The homepage communicates my professional identity within the first few seconds.
- My hands-on engineering experience is immediately apparent.
- The four engineering pillars are clearly differentiated.
- Case studies demonstrate real architectural decisions and business impact.
- The animated architecture visualization is meaningful, responsive, and accessible.
- Professional experience is accurate and does not contain outdated employment indicators.
- English and Spanish versions are consistent.
- Public project links are easily discoverable.
- No unsupported experience or metrics have been introduced.
- Existing functionality continues to work.
- Linting, type checking, production builds, and available automated tests pass.

Use specialized subagents for implementation, code review, testing, and UX evaluation where available.

Finish by providing a concise summary of the changes, modified files, verification results, and any outstanding content decisions that require my confirmation.
# Case Study 03 — Cliengo Hub: Microfrontend Architecture

Implement the third engineering case study in my portfolio using the existing case study architecture, design system, reusable content blocks, and localization conventions.

## Title

From Legacy Monolith to Cliengo Hub: Scaling Product and Engineering with Microfrontends

## Slug

`microfrontend-migration`

## Subtitle

Modernizing a fragmented SaaS platform through a progressive microfrontend architecture, unified product experience, and independent engineering delivery.

## Metadata

- Company: Cliengo
- Product: Cliengo Hub
- Role: Software & Solutions Architect
- Initiative started: Q3 2024
- Domain: B2B SaaS, Frontend Architecture, Developer Experience
- Type: Production system
- Technologies: React, TypeScript, Webpack, Module Federation, Zustand, React Query, MUI, LaunchDarkly, AWS Amplify, AngularJS

## Core narrative

The central story is scaling engineering autonomy without fragmenting the user experience.

This was not simply a frontend framework migration. Cliengo Hub was both an architectural initiative and a product vision: a unified workspace where customers could manage their operations without navigating between disconnected applications.

Communicate architectural judgment, hands-on engineering, product thinking, technical leadership, and measurable outcomes.

## Key results

Highlight these prominently:

- Deployment time reduced from approximately 10 minutes to a maximum of 2 minutes.
- Open bug backlog reduced from more than 40 issues to a maintained threshold of no more than 5.
- Six independent microfrontends deployed to production.
- Approximately one quarter from the initial POC to customer availability.
- Independent deployments replaced coordinated release schedules between squads.

Deployment frequency increased substantially, with an estimated tenfold increase. Present this as an approximate outcome, not an audited metric.

## 1. Context and original architecture

The initiative started in Q3 2024. Engineering was organized into two cross-functional squads, each with frontend and backend developers, a Product Manager, and design capabilities.

The existing architecture consisted of:

- A legacy AngularJS application that had gradually incorporated React components.
- An independent authentication application responsible for establishing session cookies.
- A separate Livechat application built entirely with React.

Applications were connected through redirects. Each application managed its own authentication integration, framework versions, and engineering conventions.

The legacy application had become slow, heavy, and difficult to evolve. Deployments took approximately 10 minutes, release coordination created friction between squads, and the bug backlog was growing.

Create a diagram illustrating the original fragmented application architecture.

## 2. From technical problem to product vision

Introduce Cliengo Hub as the product vision behind the initiative.

Explain that the goal was to create a unified experience where users could manage conversations, chatbots, and other business operations without constantly navigating between independent applications.

The architecture needed to support both customer experience improvements and engineering autonomy.

My personal contribution started with a functional proof of concept:

- Built a Shell application using React, TypeScript, Webpack, and Module Federation.
- Migrated an experimental branch of the existing Livechat application from react-scripts to Webpack.
- Successfully integrated Livechat as a remote application.

This validated the approach against an existing production application rather than an artificial example.

## 3. The new architecture

Explain the responsibilities of the Shell:

- Authentication and session integration.
- Navigation and routing.
- Access and permission management.
- Feature flags through LaunchDarkly.
- PWA integration.
- Minimal shared application state through Zustand.
- Loading and mounting remote applications.

The Shell used React, TypeScript, Zustand, React Query, and MUI.

React, React DOM, and MUI were configured as shared singleton dependencies.

A shared MUI theme was distributed through a package to maintain visual consistency.

Create a logical architecture diagram showing the Shell, remote application boundaries, shared capabilities, and independent deployment units.

Do not invent undocumented microfrontend names.

## 4. Dynamic remote loading

Explain how I developed reusable components to dynamically mount and load remote applications without having to update the Shell's Webpack configuration every time a remote was created or updated.

The Shell downloaded each remote bundle once and reused it until the remote was considered stale.

Each remote implemented its own lazy-loading strategy.

Explain the benefits:

- Reduced coupling between the Shell and remote applications.
- Easier onboarding of new applications.
- Improved runtime loading behavior.
- Greater deployment independence.

Do not invent the specific implementation of remote manifests, registry APIs, or cache invalidation protocols.

## 5. Making multiple applications feel like one

Explain the routing challenge.

One of the most difficult technical problems was coordinating navigation across independently deployed applications while preserving a unified user experience.

We developed an integration using BrowserRouter and MemoryRouter that allowed remote applications to operate inside the Shell without making navigation feel fragmented.

Explain the architectural challenge and the resulting separation of routing responsibilities without inventing exact synchronization mechanisms.

Include a conceptual routing diagram.

This section should demonstrate that the solution required experimentation beyond simply following Module Federation documentation.

## 6. Communication and shared state

Explain the communication mechanisms:

- A central event bus for specific cross-application actions.
- A minimal shared Zustand store.
- A shared React Query instance for cache reuse and data invalidation.
- Local application state where appropriate.

Emphasize avoiding unnecessary coupling and preserving application boundaries.

Create a compact diagram showing shared versus local responsibilities.

## 7. Standalone operation

Every microfrontend was required to work independently outside the Shell.

In isolated mode:

- The application could authenticate through the independent Login application.
- Local functionality remained available.
- Cross-application interactions were handled appropriately.
- Actions such as cross-application navigation could be represented through console logs during isolated operation.

Explain how this requirement supported development, debugging, and independent application ownership.

## 8. Progressive migration strategy

Explain the migration sequence:

1. Validate the architecture with the Livechat proof of concept.
2. Integrate Livechat as the first remote.
3. Migrate the Chatbots module as new AI capabilities were being introduced.
4. Temporarily embed selected legacy views through iframes while their React replacements were developed.
5. Gradually expand the number of independent microfrontends.

Use a migration timeline or progressive architecture diagram.

LaunchDarkly enabled selected customers to access the new experience while other customers continued using the stable legacy application.

The rollout began with trusted customers, progressed to an invitation to try the new experience, and gradually restricted access to the old platform.

Present temporary iframes as a pragmatic transition mechanism, not the intended final architecture.

Do not claim that the entire legacy application was retired.

## 9. Developer Experience and engineering standards

Describe my individual contributions:

- Designed and implemented the Shell.
- Created a reusable React microfrontend project template.
- Documented how to implement and integrate remote applications.
- Supported engineers and squads adopting the architecture.

The template included:

- Example components.
- Routing and state management examples.
- Standard project configuration.
- CI configuration.
- Reference implementation patterns.

Explain how standardization reduced the burden of starting new applications and helped teams adopt consistent engineering practices.

## 10. Independent deployments

Each application had its own AWS Amplify application and independent deployment lifecycle.

Before the migration, squads scheduled approximately two deployments per week to avoid conflicts.

After the migration, squads could deploy independently without interfering with each other's release cycles.

The deployment time decreased from approximately ten minutes to a maximum of two minutes from PR merge to production availability.

Individual applications could be rolled back independently.

Include a before-and-after deployment comparison illustrating the reduction in coordination and release coupling.

## 11. Performance and quality

Explain that the architecture incorporated lazy loading and remote bundle reuse.

Performance was evaluated using Lighthouse and profiling tools.

The resulting experience allowed users to interact with the application in under one second in observed scenarios.

Do not present this as a formally measured Core Web Vitals percentile or a universal performance guarantee.

Explain that the QA-managed backlog went from more than 40 open bugs to clearing the accumulated backlog and maintaining a maximum threshold of five open issues, reviewed during weekly meetings.

Do not imply that the architecture alone was responsible for every quality improvement.

## 12. Results and leadership

Summarize the outcomes:

- Six production microfrontends.
- Approximately one quarter from proof of concept to customer availability.
- Independent application ownership and deployments.
- Significantly reduced deployment times.
- Substantially smaller open bug backlog.
- Consistent visual and engineering standards.
- A more unified product experience.

Clearly distinguish my individual contributions from collective engineering outcomes.

## 13. What I would do differently

Keep this section candid and practical.

I would retain the decision to begin with a functional proof of concept using an existing application.

However, I would identify and test architectural failure scenarios earlier, particularly cross-application routing. Routing integration became an urgent technical challenge that required experimentation and changes during implementation.

Explain that microfrontends are not a universal architectural recommendation.

For smaller engineering teams or products without sufficiently independent business domains, a well-structured modular monolith may be simpler and more appropriate.

The organizational and operational benefits should justify the additional architectural complexity.

## References

Include the public Cliengo website as a product reference:

https://www.cliengo.com/#tab1

Do not describe this link as access to the authenticated Cliengo Hub experience.

## Implementation guidelines

- Reuse the existing case study template and components.
- Maintain visual consistency with the AI Copilot and Headless Marketplace articles.
- Implement complete English and Spanish versions.
- Use the same editorial typography, diagram styling, spacing, and responsive behavior.
- Support light and dark modes.
- Organize the table of contents into meaningful sections.
- Prioritize diagrams that explain architectural decisions rather than decorative visuals.
- Include accessible descriptions for every diagram.
- Use first-person language for my personal contributions and collective language for team outcomes.
- Avoid generic marketing language.
- Do not invent metrics, architectural details, or product features.
- Keep the case study in draft mode until explicitly approved.
- Do not modify existing case studies or the portfolio's global design.
- Validate localization, responsiveness, TypeScript, linting, and production build compatibility.

---
name: make-websites-agent-ready
description: Use when building, retrofitting, auditing, or verifying a website or web app for AI agents, including accessible HTML, public content discovery, and browser-based WebMCP tools.
---

# Make Websites Agent-Ready

Start with a real visitor task and a way to tell it succeeded. A fetch-only assistant can follow links and read responses. A browser agent can also use the visible interface and, on a supporting browser, discover tools after visiting a page. Identify which clients the project needs to serve. A request for an MCP server, an in-app chatbot, or ordinary SEO alone belongs to a different workflow.

## Select the mode

- **Audit** when asked to assess or plan. Trace representative journeys and return prioritized gaps, supporting evidence, and the smallest changes that close them. Stop before editing.
- **Implement** when asked to build, retrofit, or fix. Produce the applicable files in the target stack, integrate them into its normal build and serving paths, and verify the result.
- **Verify** when asked to test. Exercise the agreed journeys, capture results and limitations, and leave implementation changes for a repair request.
- **Help** on a bare help request after selection, or a request for usage. Read [the help guide](references/help.md) and return the complete catalog, start guidance, and both examples per mode. An ordinary “help me implement” request selects implement.

## Establish the project contract

For a **new project**, use its brief to choose real tasks, public facts, routes, and the publishing source. Implement in the chosen stack. For an **existing project**, follow an actual route from its template through its loader, permissions, service or form handler, and deployment config. Inspect existing structured data, discovery files, policies, and tests before adding or replacing anything. Capture the current ordinary browsing outcome as a regression check.

Record each selected journey's starting URL or route, user role, intended result, public or private data, authoritative source or handler, and observable pass condition. Use [the inventory and handoff template](assets/journey-inventory.md) when documenting the work. Adapt its terminology, rows, and location to the project. Select the minimum surfaces that satisfy each journey:

| Visitor needs to | Build or improve |
| --- | --- |
| Read a public fact, compare offerings, cite a policy | Accessible HTML, stable links and suitable public representations |
| Prepare a task already expressed by a native form | Declarative annotations on that form and its existing submit path |
| Query live state or perform an operation expressed in application logic | A scoped imperative tool backed by the same service as the UI |
| Work inside a private account | Accessible signed-in UI and role-scoped tools as needed, with public exports limited to deliberately public material |

Infer names, paths, locale, CMS, and field meanings from the project. Ask when an answer changes visibility, crawler policy, who may commit an action, or a required compatibility target. Offer a specific default and explain its effect. Continue independent work while a decision is open. Use verified product facts, withhold unapproved publication or actions, and identify the exact missing input.

## Deliver and check

1. Use [public content delivery](references/public-content.md) for accessible pages, Markdown, JSON-LD, indexes, and site policies. Give private applications the same care for controls and feedback.
2. Use [declarative forms](references/declarative-forms.md) for existing or planned native forms and [imperative tools](references/imperative-tools.md) for live app operations. The references include adaptable implementation patterns. Represent each action once per page. Feature-detect the browser API and keep ordinary interactions usable when registration is unavailable or fails.
3. Wire the applicable artifacts, tests, and maintainer notes into the project's existing conventions. Generate derived views from the authoritative published fields and call the application's authorized services for actions. Keep names, examples, domains, and publishing decisions local to the project.
4. Use [verification](references/verification.md) to check the normal workflow, public fetch paths, and actual browser or agent behavior as applicable. Report evidence for each journey and any untested conditions. Leave regeneration instructions and the browser support assumptions with the project's maintainers.

With only a URL, audit what can be observed and distinguish public responses from inferred internals. With only chat or pasted source, supply concrete file contents or patches with placement and check instructions. Ask for a missing template or handler if an exact integration depends on it. Label proposed and unexecuted work. The package needs no particular browser, framework, service account, or shell to provide this fallback.

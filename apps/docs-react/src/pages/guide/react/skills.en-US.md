---
group:
  title: AI
  order: 0.9
order: 2.5
title: Skills
tag: New
---

Agent Skills are modular capabilities that extend AI agents. Yuce Design React Skills give agents (including Cursor) specialized knowledge of `@sue/design-web-react`, so they can use components accurately.

## What are Agent Skills?

Agent Skills are reusable, file-system based resources that provide domain workflows, context, and best practices. Unlike one-off prompts, **Skills load on demand** and do not need to be repeated in every conversation.

### Why use React Skills?

- **Specialize the agent**: Teach Yuce Design React components, props, and theming conventions
- **Reduce repetition**: Install once; related requests pick up the guidance automatically
- **Reduce hallucinations**: Ground answers in real docs and examples
- **Cursor-friendly**: Works with Cursor Skills / Agent flows when discovered on disk

## Installation

Install via the Skills CLI (adjust the package path to match your registry):

```bash
npx @sue/design-web-skill
npx --package @sue/design-web-skill design-web-components
npx @sue/design-web-scenarios
```

For Cursor project skills, you can also place a `SKILL.md` under `.cursor/skills` (or your team's skill directory) so the agent can discover it.

## Usage

For stable triggering, declare the skill explicitly:

```
use @sue/design-web-react skill, <your requirement>
```

### Examples

**Basic page**:
```
use @sue/design-web-react skill, create a login page with form validation
```

**Table interactions**:
```
use @sue/design-web-react skill, implement a data table with search, pagination, and filters
```

**Debugging**:
```
use @sue/design-web-react skill, why isn't my Form validation working?
```

## Relation to Vue Skills

The Vue docs site ships Skills for `@sue/design-web-vue`. Install the same `@sue/design-web-skill` package; the skill routes by host framework. React and Vue **share design language and component coverage**, but APIs differ (Props / hooks / JSX). Do not mix Vue SFC examples into React work.

## Supported platforms

As a custom Skill, it can be used with:

1. Cursor
2. Claude Code
3. Codex
4. GitHub Copilot
5. Other tools that support Agent Skills

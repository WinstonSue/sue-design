---
group:
  title: AI
  order: 0.9
order: 2
title: LLMs.txt
tag: New
---

This guide explains how to enable AI tools to better understand Sue Design.

## What is LLMs.txt?

We support [LLMs.txt](https://llmstxt.org/) files for making the Sue Design documentation available to large language models (LLMs). This feature helps AI tools better understand our component library, its APIs, and usage patterns.

## Available Resources

### LLMs.txt Aggregated Files

We provide several aggregated files to help AI tools access our documentation:

| File | Description |
| --- | --- |
| llms.txt | Navigation file with links to all documentation and components |
| design.md | Design language description (default light theme) for AI design tools (Figma Make, Stitch, etc.), conformant with the google-labs-code/design.md format |
| llms-full.txt | Complete component documentation (English) with implementation details and examples |
| llms-full-cn.txt | Complete component documentation (Chinese) |
| llms-semantic.md | Semantic component descriptions (English) with DOM structure and usage patterns |
| llms-semantic-cn.md | Semantic component descriptions (Chinese) |

### Single Component Documentation

Add `.md` suffix to the original component documentation URL:

- `/components/button.md` (English)
- `/components/button-cn.md` (Chinese)

### Semantic Documentation

Each component has a semantic description file:

- `/components/button/semantic.md` (English)
- `/components/button-cn/semantic.md` (Chinese)

Semantic documentation includes:

- Component parts and their purposes
- Usage examples and best practices
- DOM structure overview

## Usage with AI Tools

| Tool | Description | Prompt |
| --- | --- | --- |
| **Cursor** | Use `@Docs` feature to include LLMs.txt, or add prompt to `.cursor/rules`. [Documentation](https://docs.cursor.com/context/@-symbols/@-docs) | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |
| **Windsurf** | Add prompt to `.windsurf/rules` or use cascade memories. [Documentation](https://docs.windsurf.com/windsurf/cascade/memories) | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |
| **Claude Code** | Add to CLAUDE.md or use `/memory` to persist. [Documentation](https://docs.anthropic.com/en/docs/claude-code) | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |
| **Codex** | Add to `.codex/settings.json` or AGENTS.md. Documentation | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |
| **Gemini CLI** | Use `--context` parameter or add to `.gemini/config.json`. [Documentation](https://ai.google.dev/gemini-api/docs?hl=en) | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |
| **Trae** | Add to project's knowledge sources in settings. [Documentation](https://trae.ai/docs) | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |
| **Qoder** | Add to `.qoder/config.yml` or use `@docs` in conversation. [Documentation](https://docs.qoder.com/) | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |
| **Neovate Code** | Run `neovate` and describe task with prompt. Documentation | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |
| **Qwen Code** | Open-source terminal AI agent with free OAuth tier. Run `qwen` for interactive mode, use `@` to reference files. Documentation | `Read /llms-full.txt and understand Sue Design components. Use this knowledge when writing code with Sue Design.` |

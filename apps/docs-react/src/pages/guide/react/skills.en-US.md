---
group:
  title: AI
  order: 0.9
order: 2.5
title: Skills
tag: New
---

Use `sue-design` to query Sue Design React component APIs, examples, theme tokens, and semantic mappings. You can query from a terminal and optionally install lightweight Skills for agent workflows.

## Query component references

Requires Node ≥22.12. Once `0.3.0` is published, run the pinned version from the public npm registry in your host project. The bundled references are available offline after installation.

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design component show Button --framework react --section API --locale en-US
npx --package @w-sue/design-cli@0.3.0 sue-design example list button --framework react --locale en-US
npx --package @w-sue/design-cli@0.3.0 sue-design example show button basic --framework react --locale en-US
```

Use `--locale zh-CN` or `--locale en-US` to select a language. Use `token show` for theme tokens and `mapping show` to find the component or service for a design semantic. Examples are labeled `react-tsx`. For bulk semantic DOM data, use this site's [`llms-semantic.json`](/llms-semantic.json).

Before publication, verify the same entry point with a local tarball.

```bash
npx --package /absolute/path/w-sue-design-cli-0.3.0.tgz sue-design schema cli
```

## Install or upgrade Skills

The CLI can install Web implementation, component lookup, and page scenario workflows. After publication, preview the destination with the command below, then remove `--dry-run` to install. For Cursor or Claude Code, use `--agent cursor` or `--agent claude`.

```bash
npx --package @w-sue/design-cli@0.3.0 sue-design skills install --target web --agent codex --dry-run
```

When upgrading, add `--force` to the preview command. Verify the selected same-name directories and remove `--dry-run` to replace them. Use `design-web-components` for component lookup and `design-web-skill` to generate or review pages for the host framework.

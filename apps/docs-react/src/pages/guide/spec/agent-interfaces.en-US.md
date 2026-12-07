---
group: Design patterns
type: Design template
title: Agent interface styling
---

These rules take content, the current state, and available actions from the host. Conversation, run, and artifact workspaces share the regional patterns below. Those patterns can also appear in ordinary business workspaces. Examples can render a fixed state directly.

## Conversation workspace {#conversation}

- Fill the available workspace with the standalone conversation. Keep the header and composer in place and let message history take the remaining height and scroll vertically on its own. Anchor the composer to the workspace bottom even for a short exchange. At the end of the history, the last message must be readable in full. Keep input and send reachable on short screens and with a mobile keyboard open. Scroll a long answer and check that the composer’s bottom edge stays in place.
- Use when reading a conversation and entering input are the main tasks. Order conversation identity, message history, and the available composer. Give long answers a stable line length and use headings, paragraphs, lists, and code blocks to organize content.
- Use one continuous workspace surface for a standalone conversation by default. A lightweight bubble can distinguish a user prompt. Present agent replies as prose on the workspace surface. Group tool records, attachments, and code when their content calls for it. Give system records less weight than the answer, using the identities, states, and visible text supplied by the host.
- Use one column in a narrow assistant panel and align the content and composer. Keep code and table overflow within their own regions.
- Share a responsive reading column between history and the composer. Use the workspace gutters at ordinary widths and a wider-screen cap when it helps readability. Constrain the measure of long paragraphs within that column. Align input, attachments, and send to the same column and group the input surface when useful. Let wide code and tables use the space in their region and scroll locally, and allow standalone paths to wrap.
- Avoid identical large cards for long answers, tool records, and brief questions. Check reading order and composer placement with a short exchange, a long answer with code, and a narrow side panel.

## Run details {#run}

- Use when one task's progress and history are the main content. Lead with the task name, current status, and any host-provided owner or time. Follow with current activity, earlier steps, and related artifacts.
- Distinguish queued, running, waiting, completed, and failed with text and semantic styling. Show a percentage when the host supplies determinate progress. Use a written status and a static indicator for indeterminate progress. Respect reduced-motion preferences.
- Keep exceptions and pending requests next to the related step. Use compact summaries for completed history. Tool parameters and logs belong in a secondary region.
- When a run pauses for a human decision, keep a short history in chronological order and follow the relevant step with the confirmation if both fit on the first screen. If completed records push the decision's action and target below the fold, show the decision after the task identity and state. Summarize the triggering step within that group, then show the history in chronological order. Test both two and eight history entries with long labels and let content and viewport size determine the layout. Keep the usual ordering for running and completed views and use a completion marker for completed steps.
- Avoid giving every step the same high contrast or relying on animation for status. Check with multiple steps and fixed states so the current task, its target, and exceptions are easy to find.

## Artifact workspace {#artifact}

- Give the current document, code, table, or image the width it needs when it is the main object. Separate its title from any available version, type, and actions. Keep conversation or history in a secondary region.
- Wide screens can show preview and conversation side by side. On narrow screens, emphasize the current panel supplied by the host. Use a readable measure for documents and local scrolling for code and tables. Keep the preview title and object identity visible.
- When artifact review is the primary task, put the preview before the conversation in reading order. Align the artifact title, first paragraph, or column headers to one leading edge. Give conversation and sources a quieter surface so a short document can still lead. On narrow screens keep the current pane identifiable. Wrap comparison columns when they can fit, and give wider content its own scrolling region with a visible overflow cue.
- Avoid locking two panes to equal widths when it squeezes the preview. Check hierarchy and scroll boundaries with the same long document or wide code in both layouts.

## Embedded assistant {#embedded-assistant}

- An embedded assistant with a composer uses the host pane as its boundary. Keep the composer at the bottom of that pane. When the pane has a defined height, scroll its message history locally and preserve the host page’s own scrolling behavior.
- In a sidebar or region of a business page, inherit the host grid, type, border, surfaces, and primary color. Give the assistant a clear region name. Keep the business object as the page's first-screen focus.
- Organize identity, answer, sources, and available input in order. When space is tight, reduce the space occupied by the secondary summary so the answer and composer remain readable. Check wrapping and bottom spacing with long text in a narrow pane.

## Tool record {#tool-record}

- Summarize action, target, and status in one row. Place parameters, commands, output, or logs in a secondary region when the host-provided presentation state exposes them. Use monospace for code and paths and allow local scrolling or wrapping.
- Group consecutive successes when the host supplies a group. Give waiting, failed, and current running states more contrast. Check collapsed, expanded, running, and failed samples with long paths and multiline output.

## Pending confirmation {#confirmation}

- Put the pending action, target, available impact description, and actions into one reading group. Lead with the concrete target. A command, file, or scope can occupy its own line. Follow host-supplied semantics and action hierarchy.
- Keep the target and state legible when a confirmation has expired. Check normal, risk, and expired samples. A reader should understand what would happen to which object. A generic heading and two buttons leave that unclear.
- Lead with a title that names the action, then show its supplied impact, target, and file. Keep the available actions within this group. For risks such as overwriting, bring the consequence forward and pair the text with a semantic indicator. An expired decision retains the object and expiration outcome, with controls determined by what the host makes available.

## Citations {#citations}

- Put each reference close to the sentence, paragraph, or value it supports. Order source title, origin, and any available locator in a source region. Use consistent numbers or labels. One source can be compact and many can form a group.
- Keep an inline number attached to the end of the claim or value it supports when wrapping. Use the same numbering in the source area. Add link styling when the host supplies a destination.
- Avoid a collection of unrelated-looking badges at the edge of an answer. Check recognition and wrapping with several sources, matching titles, and long URLs.

## Inline AI suggestion {#inline-suggestion}

- Apply an AI marker to the scope of the actual suggestion, such as a field, paragraph, row, or column. Keep the source and any supplied review state close to its content. Use the business page's ordinary surfaces and semantic states.
- Use a neutral secondary surface and an explicit AI suggestion label to distinguish the suggestion from original records. When the host identifies a discrepancy, add an icon and semantic accent to the affected area. Check that a nearby success marker remains visually distinct.
- Avoid an AI-themed skin across the whole page or relying on an icon alone. Check the boundary and accessible name with one suggestion among ordinary records.

## Task queue and multiple agents {#queue}

- Align task names, agent identities, current statuses, and available times. Show parallel task ownership through grouping, indentation, and text. Give pending requests and exceptions semantic indicators. Use a stable row layout for ordinary tasks.
- Fill the workspace below the title with the standalone queue surface and keep its toolbar at the top. Rows take their natural height. When records overflow, scroll the list region. Give an embedded short queue the boundaries of its host panel. Prioritize task name and state on narrow screens. Use short and long collections to check the surface bottom edge, local scrolling, and distinct states.

## Workflow canvas {#canvas}

- When the host supplies nodes, connections, and states, lead with node name and type followed by the available state. Use consistent size and contrast for ports, connections, and direction. Keep selection outlines and error indicators distinguishable.
- Extend the actual canvas and its grid to fill the available height below the title in a standalone workflow workspace. Keep node dimensions stable. On wide screens, give the canvas and node properties shared top and bottom boundaries. Keep wide graph overflow and long property scrolling in their own regions. Show the canvas first on narrow screens and offer a named, keyboard-operable switch to properties that preserves the selected node.
- Match the properties heading to the selected node name and wrap or truncate long labels locally. Check the canvas bottom edge, local overflow, and properties switching with a fixed topology containing normal, selected, and failed nodes.

## References

- [VS Code tools](https://code.visualstudio.com/docs/agents/run/tools)
- [GitHub agent sessions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents)
- [Claude Artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)
- [Carbon Data Table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines)

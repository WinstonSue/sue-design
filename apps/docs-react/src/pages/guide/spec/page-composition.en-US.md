---
group: Design patterns
type: Global rule
title: Page composition
---

## Shared composition {#foundation}

- Identify the main object or task on the first screen. Put the information that best informs a decision first and use position, type size, area, and contrast to establish hierarchy. Each independent action group has at most one primary button.
- Align titles to the shared workspace grid by default. When the page rule calls for the heading to share the leading edge of a single centered task surface, align the title to that surface. Use the top bar for useful global context and show the page title once. Preserve task order on small screens and contain overflow within code, tables, and canvases.
- Center a standalone width-limited form horizontally in its available workspace. If the task requires simultaneous reference to other material, align the form and its reference within a two-pane grid.
- Use Sue typography and spacing. The default body size and line height are 14/22. Use existing 8, 16, 24, and 32 px spacing steps to distinguish adjacent information, related items, groups, and page regions. Use alignment and spacing first. Reserve cards for content that needs independent reading, comparison, or action.
- Keep the host brand recognizable through its mark, primary color, type, and selected states. Login and welcome areas can use distinctive brand imagery. Give content priority in work areas and pair semantic colors with text for running, success, warning, and error states.
- Size each container for its role. A single primary surface or a pair of task panes fills the workspace available below or beside the navigation and title. Table headers, rows, field groups, and independent summary cards take their natural height. Leave spare space inside the work surface beneath a short list. Extend persistent navigation and split login backgrounds to the edge of their region. Use surface and text tokens for the active theme.
- Identify the immediate decision and group its object, status, key differences, and next action. As content grows, keep values needed for comparison in the same view. Make explanations, full records, and history available on demand through discoverable entries usable by keyboard and touch. Restore the object and reading position on return. Follow this path with both sparse and large samples.
- Choose a style using the user's requirements and the host brand. Default general workspaces to moderate density. Use type, area, spacing, and brand details to emphasize the current task. Choose a site-wide vintage editorial style for an explicit request or an established matching brand. Choose a dense control-room style for an explicit request or a task requiring simultaneous monitoring or row-by-row comparison of multiple objects. A contract comparison can use a compact layout locally.
- When proposing several styles, vary navigation, composition, typography, or brand expression to suit the task. Use a short page to check shell and content boundaries. Use a long page to check the primary decision, access to supporting material, and the return path.

## Login and single tasks {#login}

- Use a narrow single column for a few credentials or one clear task. Read from product identity through the title, labeled inputs, primary action, and supporting links. Put field hints and errors next to their input and form-level feedback within the form.
- Split the page when brand imagery or supporting information has independent value. On small screens, keep the product identity beside the form and collapse the secondary region. Give alternate sign-in methods, supporting links, and demo credentials the visual weight of their host-provided role.
- Avoid giving marketing copy equal weight with the sign-in title, or styling secondary actions like the main action. On both desktop and mobile, check that a reader can quickly find the product name, first field, and primary action.

## Collections and queues {#list}

- Use for tables, search results, directories, approvals, or work queues. Order the first screen by title, existing scope and tools, then the collection. Use a table for column-by-column comparison. Use a list when titles, summaries, and dates are the main cues.
- Choose the page rule by its primary task. A page called “Message Center” uses collections and queues (`page.list`) when users primarily filter, page through, and act on work records. Use the inbox (`page.inbox`) when they primarily read message titles, summaries, dates, and unread states.
- Stretch a full-page collection surface across the available workspace width along the host grid and extend it to the bottom of the workspace below the title. Headers, rows, and pagination controls take their natural height. Leave spare space within the surface under a short collection. An embedded short collection takes its height from its host panel. Prefer the object name as the existing details entry point.
- For repeatedly filtered and paged lists, keep the toolbar at the top, let the data region use the remaining height and scroll when needed, and dock a single pagination footer to the bottom of the collection surface. Align pagination to the inline end by default, the bottom right in a left-to-right interface. A count summary can sit at the inline start. Allow wrapping on small screens and keep the controls reachable. Show working pagination when the collection has multiple pages.
- Keep empty collections, no matches, loading, and request errors in the collection region and retain the current scope. Place existing clear-filter or retry actions with the affected content.
- Avoid duplicate pagination, stacked scrolling on the same axis, and tall empty tables with few records. Verify short and paged collections, and check that titles, statuses, and actions remain associated on small screens.
- Keep search and other frequent filters visible on narrow screens and wrap the toolbar. Put less frequent fields behind a named More filters control. Show applied conditions, offer Clear, and expose Save view when it will be reused. Link record names to details and scroll wide tables inside their own region.

## Form wizard {#form-step}

- Center a standalone width-limited form horizontally in its available workspace and align fields and actions to the same leading edge. When review requires reference material, place the form and reference on the same two-pane grid. A short task can center vertically when there is room. On shorter screens, start at the top and allow scrolling to the actions.
- Use a step layout when the host provides distinct stages. Put progress above the content. Input emphasizes required fields and review emphasizes labeled values. Keep pending and failure feedback in the affected stage.
- When the host supplies a completion state, show a completed step treatment and make the page copy describe the result. In the result region, present the object name, any available reference, and the preferred next step.
- On small screens, retain the current stage and its place in the sequence. Allow wrapping or use a vertical layout for long labels. Avoid simultaneous emphasis on active and finished states.
- Open input, review, and completion samples directly. Verify their headings, reading order, and stage treatment, and measure the rendered completion indicator.

## Settings and editing {#settings}

- Center a standalone width-limited settings form horizontally in its available workspace. Start long settings pages at the top and place a shared save action after the groups it controls. Allocate a neighboring pane when people need to compare existing values or reference material.
- Group settings by task and by the host's save scope. Keep names, descriptions, controls, and feedback close. Align a small set of related settings together. Rows work for compact options and can stack as name, description, and control on small screens.
- Put immediate feedback next to the affected setting. Place a shared save action near the groups it applies to. When an edit requires comparing against existing values, keep the object context and a predictable field order.
- When a single action saves multiple groups in one panel, give it a full-width footer with a boundary or secondary surface that differs from the dividers between groups. An action that saves one group belongs within that group. Align mixed controls on a common column on wide screens. Move a control below its description when either the available width or the text makes the association hard to scan.
- Avoid one card per setting or mixing the page action with one field's help text. Check that long labels, help, and validation preserve the association with the right control.
- For example, Settings is the top heading, Preferences and Trash are second-level headings for the active section, and their groups use third-level headings. Keep save feedback with the settings it applies to. In Trash, explain where items are restored and what permanent deletion does.

## Inbox {#inbox}

- Use for an inbox where readers primarily scan message titles, summaries, dates, and unread states. A page called “Message Center” whose primary task is to filter, page through, and act on work records uses collections and queues (`page.list`) and fills the available workspace width along the host grid.
- Use a label and icon for the general entry in global navigation. At the top of the inbox, show the page title, existing scopes such as All and Unread, and actions that affect the current list. Place a host-provided unread count beside the unread scope.
- Align titles, summaries, and dates across rows. Use the title for an existing link to the object. Indicate unread state with a readable text or shape and an accessible name.
- Horizontally center a width-limited standalone inbox in its main workspace. Align the title to the leading edge of the panel and extend the panel to the workspace bottom. Start filters and messages at the top. Sparse message rows take their natural height, and the empty state keeps the same panel boundary. For long lists, scroll the message region while keeping scopes and actions above it. Use distinct copy for an empty inbox and an empty unread scope.
- Avoid repeating an identical primary button in each row. Check alignment and truncation with read, unread, zero unread, and long-subject samples.

## Results {#result}

- Put inline feedback by the affected field and keep regional feedback in its task context. Use a page result when users need to understand a completion or interruption as a distinct outcome. Order the state indicator, result title, object or summary, and available actions.
- For the form wizard completion example, use a 64 px state container, a rendered 40 px SVG, and a 24 px result title. Size the shape and its container separately and use semantic success color. Step and inline icons use a smaller scale. Include the object name and existing reference. Name the destination in the primary action.
- Fit the width and spacing to the result content. Group more involved details separately below the summary and allow actions to wrap on small screens. Remove input instructions that conflict with the displayed stage.
- For a result with a title, short summary, and one action group, put these elements in a compact reading group. Center a standalone result horizontally within its workspace, with the flow name and completed steps as context on the same axis. The sample panel has a maximum width of 640 px. If users need to compare surrounding objects or read several details, align to the host grid and group those details below the summary.
- Check the painted glyph. The sample check occupies roughly 32 × 24 px inside its 40 px SVG. Check the stroke on both light and dark surfaces, compare its scale with the step icons, and read the result, object, and next action in sequence.
- Avoid a large disc containing a body-size check or a surface that competes with the result title. Measure the SVG and its container in the browser and check semantic color, text, and action hierarchy.

## Multi-region workspaces {#workspace}

- When primary and supporting panes carry the full task, give them the boundaries of the available workspace. Keep evidence required for direct comparison together. In collection proofreading, show the current object, revision, both discrepancies, and the original text at the point of review. Provide access to completed records and restore the active review on return.
- Identify the main object first and allocate the remaining space to a list, supporting material, properties, or history. Give documents a readable measure and give tables, code, and canvases room in their own region.
- Give wide-screen primary and secondary panes shared top and bottom workspace boundaries while their contents take their natural height. If the panes no longer fit side by side, lead with the current region supplied by the host and use a named, keyboard-operable control to switch to secondary regions. Define the height boundary and accessible name of each pane that needs independent scrolling.
- In a single-column layout with a host-selected object, put its name, state, and current task ahead of the other records, long history, and supporting material. Place secondary content after the task or in a host-provided switchable area. For a task spanning confirmation and artifact review, put the current artifact type and version next to the task heading or at the start of the decision. The artifact body can follow. Start with the selection list if no object is selected. Check that readers can identify the object, decision, and current version on the first screen with a long title and several history entries.
- Avoid equal pane widths that squeeze the main object or overlapping scroll areas that bury context. Check long documents, wide tables, no selection, and narrow layouts.
- At 390 px verify the collapsed sidebar, a named toggle, Escape to close, and focus restoration. Search, filters, the table, and row actions should remain reachable. Show the main area and sidebar together at desktop widths.


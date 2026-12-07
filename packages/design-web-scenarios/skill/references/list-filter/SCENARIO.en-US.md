# Filtered lists

Use this recipe for a workspace where people repeatedly filter and page through records. Read `rule show page.list` to define the surface boundary. A standalone collection fills the available workspace. Row heights follow their content. A short embedded collection follows its host panel.

## Structure

- Give the parent a defined height and use `Flex vertical container="full"`.
- Keep the filter form or toolbar at the top in `container="fixed"`.
- Place the table, loading, empty, and error states in `container="fill"`. Assign scrolling to one element in this region.
- Place a `container="fixed"` footer after the data region. Align the count to the inline start and pagination to the inline end. Allow narrow layouts to wrap. Disable the table's built-in pagination when using this footer.

## Data and examples

- Submitting a filter resets the page to 1. Retry uses the same submitted filter, page, and page size.
- Both examples receive the host's async `requestPage({ keyword, page, pageSize, status?, scope? })` and expect `{ rows, total }` in response. React hosts pass a stable function reference.
- Use the `layout-flex` scenario for allocating height. The framework-specific resource IDs below open the React and Vue TSX examples.

## Narrow screens and grouped matches

Test at 390 px with a named sidebar toggle and Escape restoring its focus. More filters preserves applied conditions. Users can clear filters or save the current query. Keep horizontal scrolling within the table. Provide optional row links and passage hits from the host, use the shared `code/workspace.css`, and keep scope focus as results update.

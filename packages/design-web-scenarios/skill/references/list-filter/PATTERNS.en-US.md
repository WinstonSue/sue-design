# Filter and table behavior

Keep the filter bar and pagination footer as fixed siblings of the flexible data area. Both recipes scroll vertically in the data region and horizontally inside the wide table.

Keep the filter context while loading or displaying results. Show an empty state after a successful request with no records. Put errors and retry within the data area. Ignore responses superseded by a newer query so pagination, rows, and count describe the same result.

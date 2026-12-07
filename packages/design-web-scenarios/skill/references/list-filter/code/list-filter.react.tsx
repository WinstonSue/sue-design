import { useEffect, useId, useRef, useState } from "react";
import { type InputRef, Alert, Button, Empty, Flex, Input, Pagination, Table } from "@w-sue/design-web-react";

import "./workspace.css";

type Hit = { excerpt: string; href: string };
type Row = { id: string; name: string; status: string; href?: string; hits?: Hit[] };
type Query = { keyword: string; page: number; pageSize: number; status?: string; scope?: string };
type Page = { rows: Row[]; total: number };

const emptyQuery: Query = { keyword: "", page: 1, pageSize: 20 };
const columns = [
  {
    title: "Name",
    render: (_: unknown, row: Row) => (
      <>
        {row.href ? <a href={row.href}>{row.name}</a> : row.name}
        {!!row.hits?.length && (
          <details><summary>{row.hits.length} matching passages</summary>
            <ul>{row.hits.map(hit => <li key={hit.href}><a href={hit.href}>{hit.excerpt}</a></li>)}</ul>
          </details>
        )}
      </>
    ),
  },
  { title: "Status", dataIndex: "status" },
];

export function ListFilter({ requestPage }: { requestPage: (query: Query) => Promise<Page> }) {
  const sidebarId = useId();
  const recordsId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const input = useRef<InputRef>(null);
  const [sidebar, setSidebar] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [query, setQuery] = useState<Query>(emptyQuery);
  const [savedView, setSavedView] = useState<Query>();
  const [result, setResult] = useState<Page>({ rows: [], total: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const filtered = Boolean(query.keyword || query.status || query.scope);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    void (async () => {
      try {
        const next = await requestPage(query);
        if (active) setResult(next);
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : "Unable to load records");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => { active = false; };
  }, [query, requestPage]);

  return (
    <div className="sue-list-workspace" data-sidebar-open={sidebar}>
      <button ref={trigger} type="button" className="sue-list-workspace__toggle"
        aria-controls={sidebarId} aria-expanded={sidebar} onClick={() => setSidebar(!sidebar)}>
        {sidebar ? "Hide workspace navigation" : "Show workspace navigation"}
      </button>
      <nav id={sidebarId} className="sue-list-workspace__sidebar" aria-label="Workspace"
        onKeyDown={(event) => {
          if (event.key === "Escape" && sidebar) {
            setSidebar(false);
            trigger.current?.focus();
          }
        }}>
        <a aria-current="page" href={`#${recordsId}`}>Records</a>
        {savedView && <p><Button onClick={() => {
          setQuery({ ...savedView, page: 1 });
          setKeyword(savedView.keyword);
        }}>Apply saved view</Button></p>}
      </nav>
      <main className="sue-list-workspace__main" id={recordsId}>
        <Flex vertical container="full" gap="small">
        <form className="sue-list-workspace__filters" onSubmit={(event) => {
          event.preventDefault();
          setQuery({ ...query, keyword, page: 1 });
        }}>
          <label>Search records
            <Input ref={input} value={keyword} onChange={(event) => setKeyword(event.target.value)} />
          </label>
          <Button type="primary" htmlType="submit">Search</Button>
          <details><summary>More filters</summary>
            <label>Status <select value={query.status ?? ""} onChange={(event) =>
              setQuery({ ...query, status: event.target.value, page: 1 })}>
              <option value="">All statuses</option><option value="open">Open</option><option value="closed">Closed</option>
            </select></label>
            <label>Search scope <select value={query.scope ?? ""} onChange={(event) =>
              setQuery({ ...query, scope: event.target.value, page: 1 })}>
              <option value="">Everything</option><option value="names">Names</option><option value="content">Content</option>
            </select></label>
          </details>
        </form>
        {filtered && (
          <Flex gap="small" wrap align="center">
            <span>
              Applied filters: {[query.keyword, query.status, query.scope].filter(Boolean).join(" · ")}
            </span>
            <Button onClick={() => { setQuery(emptyQuery); setKeyword(""); input.current?.focus(); }}>Clear filters</Button>
            <Button onClick={() => setSavedView({ ...query })}>Save current view</Button>
          </Flex>
        )}
        {savedView && <span role="status">View saved</span>}
        <Flex vertical container="fill" className="sue-list-workspace__records">
          {error ? (
            <Alert type="error" showIcon title={error} action={<Button onClick={() => setQuery({ ...query })}>Retry</Button>} />
          ) : !loading && result.rows.length === 0 ? (
            <Empty description={filtered ? "No matching records" : "No records yet"} />
          ) : (
            <Table rowKey="id" columns={columns} loading={loading} dataSource={result.rows}
              pagination={false} scroll={{ x: 620 }} />
          )}
        </Flex>
        <Flex container="fixed" wrap justify="space-between" align="center" gap="small">
          <span role="status">{loading ? "Loading" : error ? "Unable to load records" : `${result.total} matching records`}</span>
          {!error && <Pagination current={query.page} total={result.total} pageSize={query.pageSize}
            hideOnSinglePage showSizeChanger={false} disabled={loading}
            onChange={(page) => setQuery({ ...query, page })} style={{ marginInlineStart: "auto" }} />}
        </Flex>
        </Flex>
      </main>
    </div>
  );
}

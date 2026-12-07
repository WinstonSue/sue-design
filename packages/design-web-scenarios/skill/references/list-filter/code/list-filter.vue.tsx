import { defineComponent, ref, useId, watch, type PropType } from "vue";
import { Alert, Button, Empty, Flex, Input, Pagination, Table } from "@w-sue/design-web-vue";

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

export const ListFilter = defineComponent({
  name: "ListFilter",
  props: {
    requestPage: { type: Function as PropType<(query: Query) => Promise<Page>>, required: true },
  },
  setup(props) {
    const sidebarId = useId();
    const recordsId = useId();
    const trigger = ref<HTMLButtonElement>();
    const input = ref<{ focus: () => void }>();
    const sidebar = ref(false);
    const keyword = ref("");
    const query = ref<Query>(emptyQuery);
    const savedView = ref<Query>();
    const result = ref<Page>({ rows: [], total: 0 });
    const loading = ref(true);
    const error = ref<string | null>(null);

    watch([query, () => props.requestPage], async ([next, requestPage], _, onCleanup) => {
      let active = true;
      onCleanup(() => { active = false; });
      loading.value = true;
      error.value = null;
      try {
        const loaded = await requestPage(next);
        if (active) result.value = loaded;
      } catch (cause) {
        if (active) error.value = cause instanceof Error ? cause.message : "Unable to load records";
      } finally {
        if (active) loading.value = false;
      }
    }, { immediate: true });

    return () => {
      const current = query.value;
      const filtered = Boolean(current.keyword || current.status || current.scope);
      return (
        <div class="sue-list-workspace" data-sidebar-open={String(sidebar.value)}>
          <button ref={trigger} type="button" class="sue-list-workspace__toggle"
            aria-controls={sidebarId} aria-expanded={sidebar.value}
            onClick={() => { sidebar.value = !sidebar.value; }}>
            {sidebar.value ? "Hide workspace navigation" : "Show workspace navigation"}
          </button>
          <nav id={sidebarId} class="sue-list-workspace__sidebar" aria-label="Workspace"
            onKeydown={(event: KeyboardEvent) => {
              if (event.key === "Escape" && sidebar.value) {
                sidebar.value = false;
                trigger.value?.focus();
              }
            }}>
            <a aria-current="page" href={`#${recordsId}`}>Records</a>
            {savedView.value && <p><Button onClick={() => {
              const saved = savedView.value!;
              query.value = { ...saved, page: 1 };
              keyword.value = saved.keyword;
            }}>Apply saved view</Button></p>}
          </nav>
          <main class="sue-list-workspace__main" id={recordsId}>
          <Flex vertical container="full" gap="small">
            <form class="sue-list-workspace__filters" onSubmit={(event: Event) => {
              event.preventDefault();
              query.value = { ...current, keyword: keyword.value, page: 1 };
            }}>
              <label>Search records
                <Input ref={input} value={keyword.value} onUpdate:value={(value: string) => { keyword.value = value; }} />
              </label>
              <Button type="primary" htmlType="submit">Search</Button>
              <details><summary>More filters</summary>
                <label>Status <select value={current.status ?? ""} onChange={(event: Event) => {
                  query.value = { ...current, status: (event.target as HTMLSelectElement).value, page: 1 };
                }}><option value="">All statuses</option><option value="open">Open</option><option value="closed">Closed</option></select></label>
                <label>Search scope <select value={current.scope ?? ""} onChange={(event: Event) => {
                  query.value = { ...current, scope: (event.target as HTMLSelectElement).value, page: 1 };
                }}><option value="">Everything</option><option value="names">Names</option><option value="content">Content</option></select></label>
              </details>
            </form>
            {filtered && (
              <Flex gap="small" wrap align="center">
                <span>Applied filters: {[current.keyword, current.status, current.scope].filter(Boolean).join(" · ")}</span>
                <Button onClick={() => { query.value = emptyQuery; keyword.value = ""; input.value?.focus(); }}>Clear filters</Button>
                <Button onClick={() => { savedView.value = { ...current }; }}>Save current view</Button>
              </Flex>
            )}
            {savedView.value && <span role="status">View saved</span>}
            <Flex vertical container="fill" class="sue-list-workspace__records">
              {error.value ? (
                <Alert type="error" showIcon title={error.value}
                  v-slots={{ action: () => <Button onClick={() => { query.value = { ...current }; }}>Retry</Button> }} />
              ) : !loading.value && result.value.rows.length === 0 ? (
                <Empty description={filtered ? "No matching records" : "No records yet"} />
              ) : (
                <Table rowKey="id" columns={columns} loading={loading.value} dataSource={result.value.rows}
                  pagination={false} scroll={{ x: 620 }} />
              )}
            </Flex>
            <Flex container="fixed" wrap justify="space-between" align="center" gap="small">
              <span role="status">{loading.value ? "Loading" : error.value ? "Unable to load records" : `${result.value.total} matching records`}</span>
              {!error.value && <Pagination current={current.page} total={result.value.total} pageSize={current.pageSize}
                hideOnSinglePage showSizeChanger={false} disabled={loading.value} style={{ marginInlineStart: "auto" }}
                onChange={(page: number) => { query.value = { ...current, page }; }} />}
            </Flex>
          </Flex>
          </main>
        </div>
      );
    };
  },
});

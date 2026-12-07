export async function requestWorkspaceRecords(query: {
  keyword: string
  status?: string
  scope?: string
}) {
  const records = [
    {
      id: 'brief', name: 'Research brief', status: 'open', href: '#brief',
      hits: [
        { excerpt: 'Research interviews', href: '#interviews' },
        { excerpt: 'Research synthesis', href: '#synthesis' },
      ],
    },
    { id: 'plan', name: 'Delivery plan', status: 'closed', href: '#plan', hits: [] },
  ]
  const keyword = query.keyword.toLowerCase()
  const rows = records.flatMap((record) => {
    if (query.status && record.status !== query.status) return []
    const hits = keyword && query.scope !== 'names'
      ? record.hits.filter(hit => hit.excerpt.toLowerCase().includes(keyword))
      : []
    return !keyword || hits.length || (query.scope !== 'content' && record.name.toLowerCase().includes(keyword))
      ? [{ ...record, hits }]
      : []
  })
  return { rows, total: rows.length }
}

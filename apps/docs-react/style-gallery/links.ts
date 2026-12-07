export function sampleUrl(page: string, state = 'default', dark?: boolean, panel = 'content') {
  const current = new URLSearchParams(window.location.search);
  const query = new URLSearchParams({ page });
  if (state !== 'default') query.set('state', state);
  if (dark ?? (current.get('theme') === 'dark')) query.set('theme', 'dark');
  if (current.get('frame') === 'clean') query.set('frame', 'clean');
  if (page === 'list' && state === 'default' && current.get('page') === 'list'
    && (current.get('state') ?? 'default') === 'default') {
    const listPage = current.get('listPage');
    if (listPage === '2' || listPage === '3') query.set('listPage', listPage);
  }
  if (page === 'canvas' && panel === 'properties') query.set('panel', panel);
  if (page === 'artifact' && panel === 'activity') query.set('panel', panel);
  if (page === 'run' && current.get('page') === 'run' && current.get('history') === 'long') query.set('history', 'long');
  return '?' + query;
}

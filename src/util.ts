/** Opens a link in a new tab; falls back to same tab if a popup blocker / in-app browser refuses. */
export function openExternal(url: string) {
  const w = window.open(url, '_blank');
  if (w) w.opener = null;
  else window.location.href = url;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (id === 'top') window.scrollTo({ top: 0, behavior: 'smooth' });
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
}

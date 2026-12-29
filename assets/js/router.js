/**
 * Navegação SPA com History API. No GitHub Pages, o 404.html serve o app
 * para qualquer rota desconhecida (ex.: /watch/meu-video).
 */
export function currentUrl() {
  return `${location.pathname}${location.search}${location.hash}`;
}

export function navigate(to, { replace = false, keepScroll = false } = {}) {
  const target = new URL(to, location.origin);
  if (target.origin !== location.origin) {
    location.href = target.href;
    return;
  }
  const next = `${target.pathname}${target.search}${target.hash}`;
  if (replace) {
    history.replaceState({ ...(history.state || {}), ft: true }, '', next);
  } else {
    history.pushState({ ...(history.state || {}), ft: true }, '', next);
  }
  window.dispatchEvent(new PopStateEvent('popstate', { state: { ft: true, keepScroll } }));
}

export function replaceQuery(params) {
  const usp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && String(value) !== '') {
      usp.set(key, String(value));
    }
  }
  const qs = usp.toString();
  return `${location.pathname}${qs ? `?${qs}` : ''}`;
}

export function buildUrl(pathname, params = {}) {
  const usp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && String(value) !== '') {
      usp.set(key, String(value));
    }
  }
  const qs = usp.toString();
  return `${pathname}${qs ? `?${qs}` : ''}`;
}

import { CONFIG } from './config.js';
import { normalizeContent } from './utils.js';

export const store = {
  content: null,
  loading: true,
  error: null,
  flash: null,
  promise: null,
};

function rawGitHubUrl() {
  return `https://raw.githubusercontent.com/${CONFIG.owner}/${CONFIG.repo}/${CONFIG.branch}/${CONFIG.contentPath}`;
}

async function fetchJson(url) {
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

/**
 * Carrega data/content.json do próprio site. Se o GitHub Pages estiver
 * momentaneamente desatualizado/indisponível, tenta o raw do GitHub.
 */
export async function loadContent({ force = false } = {}) {
  if (store.promise && !force) return store.promise;

  store.loading = true;
  store.error = null;

  const bust = Date.now();
  // Caminho absoluto: em rotas profundas como /watch/meu-video, um caminho
  // relativo resolveria para /watch/data/content.json.
  const localUrl = `/${CONFIG.contentPath.replace(/^\/+/, '')}?v=${bust}`;
  const isLocalDev = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);

  store.promise = (async () => {
    let lastError = null;
    try {
      const data = await fetchJson(localUrl);
      store.content = normalizeContent(data);
      store.loading = false;
      return store.content;
    } catch (error) {
      lastError = error;
    }

    if (!isLocalDev) {
      try {
        const data = await fetchJson(`${rawGitHubUrl()}?t=${bust}`);
        store.content = normalizeContent(data);
        store.loading = false;
        return store.content;
      } catch (error) {
        lastError = error;
      }
    }

    store.loading = false;
    store.error = lastError?.message || 'Falha ao carregar o catálogo.';
    store.promise = null;
    throw lastError || new Error(store.error);
  })();

  try {
    return await store.promise;
  } catch {
    return null;
  }
}

export function setContent(content) {
  store.content = normalizeContent(content);
  store.error = null;
}

export function setFlash(flash) {
  store.flash = flash || null;
}

export function consumeFlash() {
  const flash = store.flash;
  store.flash = null;
  return flash;
}

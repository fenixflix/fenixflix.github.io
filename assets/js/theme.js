import { icon } from './icons.js';

const KEY = 'ft_theme';

export function getTheme() {
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light' || attr === 'dark') return attr;
  return 'dark';
}

export function isLightTheme() {
  return getTheme() === 'light';
}

export function applyTheme(theme, { persist = true } = {}) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  if (persist) {
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* armazenamento indisponível */
    }
  }
  syncThemeUi();
  return next;
}

export function toggleTheme() {
  return applyTheme(isLightTheme() ? 'dark' : 'light');
}

/** Atualiza botões e opções de tema já presentes na página. */
export function syncThemeUi() {
  const light = isLightTheme();
  const actionLabel = light ? 'Ativar tema escuro' : 'Ativar tema claro';
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    const iconHost = btn.querySelector('[data-theme-icon]');
    if (iconHost) iconHost.innerHTML = icon(light ? 'moon' : 'sun', { size: 20 });
    btn.setAttribute('aria-label', actionLabel);
    btn.setAttribute('title', actionLabel);
  });
  document.querySelectorAll('[data-set-theme]').forEach((btn) => {
    const isActive = btn.dataset.setTheme === getTheme();
    btn.setAttribute('aria-pressed', String(isActive));
    btn.classList.toggle('is-active', isActive);
  });
}

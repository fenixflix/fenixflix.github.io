import { CONFIG } from '../config.js';
import { icon } from '../icons.js';
import { auth } from '../github.js';
import { applyTheme, syncThemeUi, getTheme } from '../theme.js';
import { navigate } from '../router.js';
import { escapeHtml } from '../utils.js';
import { showToast } from '../components.js';

export function renderSettings() {
  const authed = auth.isAuthenticated();
  const login = auth.login ? escapeHtml(auth.login) : CONFIG.owner;

  return {
    title: 'Configurações',
    description: 'Aparência e configurações de publicação do Fênix Tube.',
    html: `<header class="page-head">
        <div class="eyebrow">${icon('settings', { size: 15 })} Preferências</div>
        <h1 class="page-title">Configurações</h1>
        <p class="page-lead">Ajuste a aparência do site e gerencie a conexão usada para publicar vídeos.</p>
      </header>
      <div class="settings-grid">
        <section class="panel" aria-labelledby="settingsTheme">
          <div class="panel__head">
            <span class="panel__icon" aria-hidden="true">${icon('sun', { size: 22 })}</span>
            <div>
              <h2 id="settingsTheme">Aparência</h2>
              <p>Escolha entre o tema escuro (padrão) e o tema claro.</p>
            </div>
          </div>
          <div class="theme-picker" role="group" aria-label="Tema do site">
            <button type="button" class="theme-option" data-set-theme="dark" aria-pressed="${getTheme() === 'dark'}">
              <span class="theme-preview theme-preview--dark" aria-hidden="true"><span class="tp-bar"></span><span class="tp-side"></span><span class="tp-card"></span><span class="tp-card"></span></span>
              <span class="theme-option__label">${icon('moon', { size: 18 })} Tema escuro</span>
            </button>
            <button type="button" class="theme-option" data-set-theme="light" aria-pressed="${getTheme() === 'light'}">
              <span class="theme-preview theme-preview--light" aria-hidden="true"><span class="tp-bar"></span><span class="tp-side"></span><span class="tp-card"></span><span class="tp-card"></span></span>
              <span class="theme-option__label">${icon('sun', { size: 18 })} Tema claro</span>
            </button>
          </div>
        </section>

        <section class="panel" aria-labelledby="settingsPublish">
          <div class="panel__head">
            <span class="panel__icon" aria-hidden="true">${icon('github', { size: 22 })}</span>
            <div>
              <h2 id="settingsPublish">Publicação</h2>
              <p>O catálogo e os arquivos enviados ficam no repositório do site e são publicados pelo GitHub Pages.</p>
            </div>
          </div>
          <dl class="settings-list">
            <div><dt>Repositório</dt><dd><a href="${CONFIG.repoUrl}" target="_blank" rel="noopener noreferrer">${CONFIG.owner}/${CONFIG.repo} ${icon('external', { size: 13 })}</a></dd></div>
            <div><dt>Endereço do site</dt><dd><a href="${CONFIG.pagesUrl}" target="_blank" rel="noopener noreferrer">${escapeHtml(CONFIG.pagesUrl.replace(/^https?:\/\//, '').replace(/\/$/, ''))} ${icon('external', { size: 13 })}</a></dd></div>
            <div><dt>Estúdio neste navegador</dt><dd>${authed ? `Conectado como <strong>@${login}</strong>` : 'Não conectado'}</dd></div>
          </dl>
          <div class="panel__actions">
            ${authed
              ? `<a class="btn btn-primary" href="/studio">${icon('library', { size: 18 })} Abrir Estúdio</a>
                 <button type="button" class="btn btn-ghost" data-settings-logout>${icon('logout', { size: 18 })} Desconectar</button>`
              : `<a class="btn btn-primary" href="/studio">${icon('lock', { size: 18 })} Conectar ao Estúdio</a>`}
            <a class="btn btn-ghost" href="/studio/novo">${icon('upload', { size: 18 })} Publicar vídeo</a>
          </div>
        </section>

        <section class="panel panel--wide" aria-labelledby="settingsAbout">
          <div class="panel__head">
            <span class="panel__icon" aria-hidden="true">${icon('flame', { size: 22 })}</span>
            <div>
              <h2 id="settingsAbout">Sobre o Fênix Tube</h2>
              <p>Um canal de vídeos estático, rápido e sem servidor próprio — feito para publicar pelo GitHub.</p>
            </div>
          </div>
          <p class="panel__text">O catálogo do site fica no arquivo <code>data/content.json</code>. O Estúdio altera esse arquivo e envia novos arquivos de mídia por meio de um commit atômico na API do GitHub; em seguida, o GitHub Pages reconstrói o site automaticamente (normalmente em até 2 minutos).</p>
          <ul class="about-list">
            <li>${icon('checkCircle', { size: 18 })} <span>Links do YouTube, YouTube Shorts, Vimeo e arquivos diretos (.mp4, .webm, .ogv, .mov) não ocupam espaço no repositório.</span></li>
            <li>${icon('checkCircle', { size: 18 })} <span>Arquivos de vídeo de até ${CONFIG.maxVideoUploadMb} MB e capas de até ${CONFIG.maxImageUploadMb} MB podem ser enviados pelo Estúdio.</span></li>
            <li>${icon('checkCircle', { size: 18 })} <span>O token do GitHub fica somente neste navegador e nunca é incluído no site, no repositório ou em logs.</span></li>
          </ul>
          <div class="panel__actions">
            <a class="btn btn-ghost" href="${CONFIG.repoUrl}" target="_blank" rel="noopener noreferrer">${icon('github', { size: 18 })} Ver repositório</a>
            <a class="btn btn-ghost" href="${CONFIG.profileUrl}" target="_blank" rel="noopener noreferrer">${icon('external', { size: 18 })} GitHub de Fênix Flix</a>
          </div>
          <p class="settings-version">Fênix Tube v${CONFIG.version}</p>
        </section>
      </div>`,
    mount(root) {
      syncThemeUi();
      root.querySelectorAll('[data-set-theme]').forEach((btn) => {
        btn.addEventListener('click', () => {
          applyTheme(btn.dataset.setTheme);
        });
      });
      root.querySelector('[data-settings-logout]')?.addEventListener('click', () => {
        auth.clear();
        showToast('Você foi desconectado do Estúdio neste navegador.', 'info');
        navigate('/configuracoes', { replace: true });
      });
    },
  };
}

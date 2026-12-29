import { icon } from '../icons.js';
import { CONFIG } from '../config.js';
import {
  escapeHtml,
  escapeAttr,
  sortVideos,
  getCategories,
  bannerSrc,
  formatDateShort,
} from '../utils.js';
import { avatarHtml, videoGrid, emptyState } from '../components.js';

export function renderChannel(ctx) {
  const { content } = ctx;
  const channel = content.channel;
  const videos = sortVideos(content.videos, 'recentes');
  const categories = getCategories(content.videos);
  const links = (channel.links || []).filter((link) => link.label && link.url);
  const published = content.videos.filter((video) => !video.demo).length;
  const demoCount = content.videos.length - published;

  const statsLine = [
    videos.length === 1 ? '1 vídeo' : `${videos.length} vídeos`,
    categories.length ? (categories.length === 1 ? '1 categoria' : `${categories.length} categorias`) : '',
    published > 0 ? `${published} ${published === 1 ? 'publicado' : 'publicados'} pelo canal` : '',
  ].filter(Boolean).join(' · ');

  const header = `<section class="channel-card" aria-labelledby="channelName">
    <div class="channel-banner">
      <img src="${escapeAttr(bannerSrc(channel))}" data-fallback="${escapeAttr(CONFIG.defaultBanner)}" alt="" decoding="async">
    </div>
    <div class="channel-info">
      <div class="channel-avatar">
        ${avatarHtml(channel, { size: 96, loading: 'eager' })}
      </div>
      <div class="channel-info__main">
        <h1 id="channelName" class="channel-name">${escapeHtml(channel.name)}</h1>
        <div class="channel-handle">${escapeHtml(channel.handle)}</div>
        <p class="channel-bio">${escapeHtml(channel.bio)}</p>
        <div class="channel-meta">
          <span class="channel-stats">${escapeHtml(statsLine)}</span>
          ${links.length ? `<span class="channel-links">${links.map((link) => `<a class="channel-link" href="${escapeAttr(link.url)}" target="_blank" rel="noopener noreferrer">${icon(link.url.includes('github.com') ? 'github' : 'link', { size: 15 })} ${escapeHtml(link.label)} ${icon('external', { size: 12 })}</a>`).join('')}</span>` : ''}
        </div>
      </div>
    </div>
  </section>`;

  let body;
  if (videos.length) {
    body = `<section class="section" aria-labelledby="channelVideosTitle">
      <div class="section-head">
        <div>
          <div class="eyebrow">Publicações</div>
          <h2 id="channelVideosTitle" class="section-title">Vídeos do canal</h2>
        </div>
        <span class="section-note">${demoCount > 0 ? `${demoCount} ${demoCount === 1 ? 'demonstração' : 'demonstrações'} · ` : ''}${formatDateShort(content.updatedAt) ? `Atualizado em ${formatDateShort(content.updatedAt)}` : ''}</span>
      </div>
      ${videoGrid(videos, channel)}
    </section>`;
  } else {
    body = emptyState({
      iconName: 'film',
      title: 'Nenhum vídeo publicado ainda',
      text: 'Quando o primeiro vídeo for publicado pelo Estúdio, ele aparece aqui no canal.',
      actionsHtml: `<a class="btn btn-primary" href="/studio/novo">${icon('upload', { size: 18 })} Publicar primeiro vídeo</a>`,
    });
  }

  return {
    title: channel.name,
    description: `Canal ${channel.name} (${channel.handle}) no Fênix Tube. ${channel.bio}`,
    html: `${header}${body}`,
  };
}

import { icon } from '../icons.js';
import {
  escapeHtml,
  searchVideos,
  sortVideos,
  getCategories,
  cleanText,
} from '../utils.js';
import { videoGrid, emptyState } from '../components.js';

export function renderSearch(ctx) {
  const { content, query } = ctx;
  const q = cleanText(query.get('q'), 120);
  const channel = content.channel;

  if (!q) {
    return {
      title: 'Buscar',
      description: 'Pesquise vídeos no Fênix Tube.',
      html: `<header class="page-head">
          <div class="eyebrow">${icon('search', { size: 15 })} Busca</div>
          <h1 class="page-title">O que você quer assistir?</h1>
          <p class="page-lead">Digite um título, assunto, categoria ou tag na barra de busca acima.</p>
        </header>
        ${emptyState({
          iconName: 'search',
          title: 'Faça uma busca',
          text: 'Use a barra de pesquisa no topo da página para encontrar vídeos por título, descrição, categoria ou tag.',
          actionsHtml: `<a class="btn btn-primary" href="/videos">${icon('compass', { size: 18 })} Explorar vídeos</a>`,
        })}`,
    };
  }

  const results = sortVideos(searchVideos(content.videos, q, channel), 'recentes');
  const categories = getCategories(content.videos);

  const header = `<header class="page-head">
    <div class="eyebrow">${icon('search', { size: 15 })} Resultados da busca</div>
    <h1 class="page-title">Resultados para <span class="text-accent">“${escapeHtml(q)}”</span></h1>
    <p class="page-lead">${results.length === 1 ? '1 vídeo encontrado' : `${results.length} vídeos encontrados`}.</p>
  </header>`;

  if (!results.length) {
    return {
      title: `Busca: ${q}`,
      description: `Resultados de busca para ${q} no Fênix Tube.`,
      html: `${header}
        ${emptyState({
          iconName: 'search',
          title: `Nenhum resultado para “${q}”`,
          text: 'Tente palavras mais curtas, verifique a escrita ou explore as categorias do canal.',
          actionsHtml: `<a class="btn btn-primary" href="/videos">${icon('compass', { size: 18 })} Explorar vídeos</a>
            <a class="btn btn-ghost" href="/">${icon('home', { size: 18 })} Voltar ao início</a>`,
          extraHtml: categories.length ? `<div class="search-suggestions">
            <span class="search-suggestions__label">Categorias:</span>
            ${categories.map((category) => `<a class="chip" href="/videos?categoria=${encodeURIComponent(category.name)}">${escapeHtml(category.name)}</a>`).join('')}
          </div>` : '',
        })}`,
    };
  }

  return {
    title: `Busca: ${q}`,
    description: `Resultados de busca para ${q} no Fênix Tube.`,
    html: `${header}${videoGrid(results, channel)}`,
  };
}

import { icon } from '../icons.js';
import { navigate, buildUrl } from '../router.js';
import {
  escapeHtml,
  sortVideos,
  getCategories,
  normalizeText,
  cleanText,
} from '../utils.js';
import { videoGrid, categoryPills, emptyState } from '../components.js';

const SORT_OPTIONS = [
  { value: 'recentes', label: 'Mais recentes' },
  { value: 'antigos', label: 'Mais antigos' },
  { value: 'az', label: 'Título (A–Z)' },
];

export function renderExplore(ctx) {
  const { content, query } = ctx;
  const channel = content.channel;
  const categories = getCategories(content.videos);
  const activeCategory = cleanText(query.get('categoria'), 40) || null;
  const sortRaw = query.get('ordem') || 'recentes';
  const sort = SORT_OPTIONS.some((option) => option.value === sortRaw) ? sortRaw : 'recentes';

  let list = [...content.videos];
  if (activeCategory) {
    const target = normalizeText(activeCategory);
    list = list.filter((video) => normalizeText(video.category) === target);
  }
  list = sortVideos(list, sort);

  const displayCategory = activeCategory
    ? (categories.find((category) => normalizeText(category.name) === normalizeText(activeCategory))?.name || activeCategory)
    : null;

  const hrefForCategory = (name) => buildUrl('/videos', { categoria: name, ordem: sort === 'recentes' ? '' : sort });
  const allHref = buildUrl('/videos', { ordem: sort === 'recentes' ? '' : sort });

  const header = `<header class="page-head">
    <div class="eyebrow">${icon('compass', { size: 15 })} Catálogo</div>
    <h1 class="page-title">${displayCategory ? escapeHtml(displayCategory) : 'Explorar vídeos'}</h1>
    <p class="page-lead">${list.length === 1 ? '1 vídeo encontrado' : `${list.length} vídeos encontrados`}${displayCategory ? ` em <strong>${escapeHtml(displayCategory)}</strong>` : ' no canal'}.</p>
  </header>`;

  const chips = categories.length
    ? categoryPills(categories, {
        active: displayCategory,
        allHref,
        hrefFor: hrefForCategory,
        totalCount: content.videos.length,
      })
    : '';

  const toolbar = `<div class="explore-toolbar">
    ${chips}
    <label class="sort-select">
      <span class="sr-only">Ordenar vídeos</span>
      ${icon('chevronDown', { size: 16 })}
      <select id="sortVideos" aria-label="Ordenar vídeos">
        ${SORT_OPTIONS.map((option) => `<option value="${option.value}"${option.value === sort ? ' selected' : ''}>${escapeHtml(option.label)}</option>`).join('')}
      </select>
    </label>
  </div>`;

  let body;
  if (list.length) {
    body = videoGrid(list, channel);
  } else {
    const actions = displayCategory
      ? `<a class="btn btn-primary" href="/videos">${icon('library', { size: 18 })} Ver todos os vídeos</a>
         <a class="btn btn-ghost" href="/studio/novo">${icon('upload', { size: 18 })} Publicar vídeo</a>`
      : `<a class="btn btn-primary" href="/studio/novo">${icon('upload', { size: 18 })} Publicar primeiro vídeo</a>`;
    body = emptyState({
      iconName: 'film',
      title: displayCategory ? `Nada em “${displayCategory}” ainda` : 'Nenhum vídeo publicado ainda',
      text: displayCategory
        ? 'Ainda não há vídeos nesta categoria. Explore as outras categorias ou publique um vídeo novo.'
        : 'Publique seu primeiro vídeo pelo Estúdio para começar o catálogo do canal.',
      actionsHtml: actions,
    });
  }

  return {
    title: displayCategory ? `${displayCategory} — Explorar` : 'Explorar',
    description: 'Explore todos os vídeos do Fênix Tube por categoria e ordem de publicação.',
    html: `${header}${categories.length ? toolbar : ''}${body}`,
    mount(root) {
      root.querySelector('#sortVideos')?.addEventListener('change', (event) => {
        const nextSort = event.target.value;
        navigate(buildUrl('/videos', {
          categoria: activeCategory || '',
          ordem: nextSort === 'recentes' ? '' : nextSort,
        }));
      });
    },
  };
}

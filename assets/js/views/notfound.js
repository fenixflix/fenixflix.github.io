import { icon } from '../icons.js';
import { emptyState } from '../components.js';

export function renderNotFound() {
  return {
    title: 'Página não encontrada',
    description: 'A página que você procura não existe no Fênix Tube.',
    html: emptyState({
      iconName: 'flame',
      title: 'Página não encontrada',
      text: 'O endereço pode estar incorreto ou a página foi movida. Mas não se preocupe: ainda há muita coisa para assistir.',
      actionsHtml: `<a class="btn btn-primary" href="/">${icon('home', { size: 18 })} Voltar ao início</a>
        <a class="btn btn-ghost" href="/videos">${icon('compass', { size: 18 })} Explorar vídeos</a>`,
    }),
  };
}

window.SE = window.SE || {};

SE.render = (() => {
  const S = SE.estado;
  const { $ } = SE.util;
  const { icone } = SE.ui;
  const app = $('app');

  function render(opts = {}) {
    const ativo = document.activeElement;
    const chave = ativo && app.contains(ativo) ? ativo.dataset.k : null;

    const t = SE.telas[S.tela]();
    const modal = S.tela === 'prova' && S.modal ? SE.telas.modalFinalizar() : '';

    app.innerHTML = `
      <div class="screen"${modal ? ' inert' : ''}>
        <header class="hd">
          <span class="hd-t">${t.title}</span>${t.extra || ''}
          <button type="button" class="hb" data-a="help" data-k="help" aria-label="Ajuda" aria-expanded="${S.ajuda}" aria-controls="hp">${icone('q')}</button>
        </header>
        <div class="bd">
          <div id="hp" class="help${S.ajuda ? ' on' : ''}"><b>Como usar:</b> ${SE.config.AJUDA[S.tela]}</div>
          ${t.body}
        </div>
      </div>${modal}`;

    if (opts.titulo) window.scrollTo(0, 0);

    const alvo = opts.foco ? app.querySelector(`[data-k="${opts.foco}"]`)
      : opts.titulo ? $('ttl')
        : chave ? app.querySelector(`[data-k="${chave}"]`)
          : null;
    if (alvo && !alvo.disabled) alvo.focus({ preventScroll: true });
  }

  // Troca de tela
  function ir(tela) {
    S.tela = tela;
    S.modal = null;
    render({ titulo: true });
  }

  return { app, render, ir };
})();

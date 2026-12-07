(() => {
  'use strict';

  const S = SE.estado;
  const { $ } = SE.util;
  const { icone } = SE.ui;
  const { app, render, ir } = SE.render;
  const P = SE.prova;
  const materias = Object.values(SE.MATERIAS);
  SE.QUESTOES.forEach((q, n) => {
    const problemas = [];
    if (!materias.includes(q.materia)) problemas.push(`matéria desconhecida "${q.materia}"`);
    if (!q.pergunta) problemas.push('sem pergunta');
    if (!Array.isArray(q.opcoes) || q.opcoes.length !== 4) problemas.push('precisa de 4 alternativas');
    if (!(q.correta >= 0 && q.correta < (q.opcoes || []).length)) problemas.push('índice "correta" inválido');
    if (!q.porque) problemas.push('sem explicação');
    if (problemas.length) console.warn(`[SimulaSE] Questão ${n + 1}: ${problemas.join('; ')}`, q);
  });

  /* ---------- Bottom ---------- */
  const ACOES = {
    go: el => ir(el.dataset.to),
    start: () => P.iniciar(),
    goq: el => P.irPara(+el.dataset.i),
    prev: () => P.irPara(S.atual - 1),
    next: () => P.irPara(S.atual + 1),
    flag: () => P.alternarRevisao(),
    fin: () => P.finalizar(),
    'fin-force': () => P.finalizar(true),
    'modal-close': () => P.fecharModal(),
    gprev: () => P.moverGabarito(-1),
    gnext: () => P.moverGabarito(1),

    help: el => {
      S.ajuda = !S.ajuda;
      $('hp').classList.toggle('on', S.ajuda);
      el.setAttribute('aria-expanded', S.ajuda);
    },

    eye: el => {
      const inp = $(el.dataset.for);
      const mostrar = inp.type === 'password';
      inp.type = mostrar ? 'text' : 'password';
      el.setAttribute('aria-pressed', mostrar);
      el.setAttribute('aria-label', mostrar ? 'Ocultar senha' : 'Mostrar senha');
      el.innerHTML = icone(mostrar ? 'eyeoff' : 'eye');
    }
  };

  app.addEventListener('click', e => {
    const el = e.target.closest('[data-a]');
    if (!el || !app.contains(el)) return;
    const acao = ACOES[el.dataset.a];
    if (acao) acao(el);
  });

  app.addEventListener('change', e => {
    if (e.target.name === 'alt') P.responder(+e.target.value);
  });

  app.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.dataset.form === 'cad') SE.conta.cadastrar();
    else if (e.target.dataset.form === 'login') SE.conta.entrar();
  });

  app.addEventListener('input', e => {
    if (e.target.matches('input')) {
      e.target.removeAttribute('aria-invalid');
      const er = $('er');
      if (er) er.textContent = '';
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && S.modal) P.fecharModal();
  });

  render();
})();

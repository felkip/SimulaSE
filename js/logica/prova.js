window.SE = window.SE || {};

SE.prova = (() => {
  const S = SE.estado;
  const C = SE.config;
  const { $, fmt, plural, juntar, embaralhar, sortear, anunciar } = SE.util;
  const { render, ir } = SE.render;

  function sortearProva(banco, qtd) {
    const grupos = {};
    banco.forEach(q => (grupos[q.materia] = grupos[q.materia] || []).push(q));
    const listas = embaralhar(Object.values(grupos));

    const base = Math.floor(qtd / listas.length);
    let sobra = qtd % listas.length;
    let escolhidas = [];
    let restantes = [];
    listas.forEach(lista => {
      const n = Math.min(lista.length, base + (sobra > 0 ? 1 : 0));
      if (sobra > 0) sobra--;
      const mist = embaralhar(lista);
      escolhidas = escolhidas.concat(mist.slice(0, n));
      restantes = restantes.concat(mist.slice(n));
    });
    const faltam = qtd - escolhidas.length;
    if (faltam > 0) escolhidas = escolhidas.concat(sortear(restantes, faltam));
    return embaralhar(escolhidas);
  }

  /* ---------- Início ---------- */
  function iniciar() {
    S.prova = sortearProva(SE.QUESTOES, C.qtd());   // novas questões a cada simulado
    S.atual = 0;
    S.respostas = [];
    S.revisar = [];
    S.tempo = C.TEMPO_TOTAL;
    S.modal = null;
    S.gabarito = 0;
    clearInterval(S.timerId);
    S.timerId = setInterval(tick, 1000);
    ir('prova');
  }

  function tick() {
    S.tempo--;
    const el = $('tm');
    if (el) {
      $('tmv').textContent = fmt(S.tempo);
      el.classList.toggle('lw', S.tempo < 300);
    }
    if (C.AVISOS[S.tempo]) anunciar(C.AVISOS[S.tempo]);
    if (S.tempo <= 0) finalizar();
  }

  /* ---------- Navegação ---------- */
  function irPara(n) {
    if (n < 0 || n >= S.prova.length) return;
    S.atual = n;
    render({ titulo: true });
  }

  function responder(i) {
    S.respostas[S.atual] = i;
    render();
  }

  function alternarRevisao() {
    S.revisar[S.atual] = !S.revisar[S.atual];
    render();
  }

  /* ---------- Finalização ---------- */
  function finalizar(forcar) {
    const faltam = S.prova.length - S.respostas.filter(a => a != null).length;
    const revisao = S.revisar.filter(Boolean).length;

    // Pede confirmação se ainda houver pendências (e o tempo não acabou)
    if ((faltam || revisao) && S.tempo > 0 && !forcar) {
      const ativo = document.activeElement;
      S.origemModal = ativo && ativo.dataset ? ativo.dataset.k : null;
      S.modal = { faltam, revisao };
      return render({ foco: 'mback' });
    }
    S.modal = null;
    clearInterval(S.timerId);
    S.usado = C.TEMPO_TOTAL - S.tempo;
    ir('res');
  }

  function fecharModal() {
    S.modal = null;
    render({ foco: S.origemModal || 'fin' });
  }

  /* ---------- Resultado ---------- */
  const erradas = () => S.prova
    .map((q, i) => ({ q, i }))
    .filter(x => S.respostas[x.i] !== x.q.correta);

  function moverGabarito(delta) {
    const total = erradas().length;
    if (!total) return;
    S.gabarito = (S.gabarito + delta + total) % total;
    render();
    anunciar(`Gabarito ${S.gabarito + 1} de ${total}`);
  }

  function porMateria() {
    const grupos = {};
    S.prova.forEach((q, i) => {
      const g = grupos[q.materia] || (grupos[q.materia] = { nome: q.materia, certas: 0, total: 0 });
      g.total++;
      if (S.respostas[i] === q.correta) g.certas++;
    });
    return Object.values(grupos).map(g => ({ ...g, pct: Math.round(g.certas / g.total * 100) }));
  }

  function resumo(materias) {
    const pcts = materias.map(m => m.pct);
    const maior = Math.max(...pcts);
    const menor = Math.min(...pcts);
    const nomesCom = pct => materias.filter(m => m.pct === pct).map(m => m.nome);

    if (maior === menor) {
      return maior === 100
        ? 'Você foi bem em todas as matérias. Continue treinando para chegar com segurança à prova presencial.'
        : 'Seu desempenho ficou parecido em todas as matérias. Vale revisar o conteúdo com calma antes da prova presencial.';
    }
    const piores = nomesCom(menor);
    const melhores = nomesCom(maior);
    const inicio = melhores.length > 2
      ? 'Você foi bem na maior parte das matérias.'
      : `Seu melhor desempenho foi em ${juntar(melhores)}.`;
    return `${inicio} ${juntar(piores)} ${plural(piores.length, 'teve', 'tiveram')} o menor aproveitamento (${menor}%) e ${plural(piores.length, 'merece', 'merecem')} uma revisão antes da prova presencial.`;
  }

  function resultado() {
    const total = S.prova.length;
    const acertos = S.prova.filter((q, i) => S.respostas[i] === q.correta).length;
    const minimo = C.minAcertos();
    const materias = porMateria();
    return {
      total,
      acertos,
      minimo,
      pct: Math.round(acertos / total * 100),
      aprovado: acertos >= minimo,
      materias,
      resumo: resumo(materias),
      erradas: erradas()
    };
  }

  return { iniciar, irPara, responder, alternarRevisao, finalizar, fecharModal, moverGabarito, resultado };
})();

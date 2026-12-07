window.SE = window.SE || {};
SE.telas = SE.telas || {};

(({ icone, marca }, { fmt, plural }, C, S) => {

  function barras(materias) {
    return materias.map(m => `
      <div class="mat"><span>${m.nome}</span><span class="mono">${m.pct}% <span class="qt">(${m.certas}/${m.total})</span></span></div>
      <div class="bar" aria-hidden="true"><i${m.pct ? '' : ' class="x"'} style="width:${m.pct}%"></i></div>`).join('');
  }

  function gabarito(erradas) {
    if (!erradas.length) {
      return `<div class="cd">
        <h2>Gabarito comentado</h2>
        <p class="mt">Você acertou todas as questões. Nada para revisar desta vez!</p>
      </div>`;
    }
    const pos = Math.min(S.gabarito, erradas.length - 1);
    const { q, i } = erradas[pos];
    const resp = S.respostas[i];
    const pager = erradas.length > 1 ? `
      <div class="row mt">
        <button type="button" data-a="gprev" data-k="gprev">${icone('prev')}Anterior</button>
        <button type="button" data-a="gnext" data-k="gnext">Próxima${icone('next')}</button>
      </div>` : '';

    return `<div class="cd">
      <h2>Gabarito comentado${erradas.length > 1 ? ` · <span class="mono">${pos + 1}/${erradas.length}</span>` : ''}</h2>
      <p class="mv"><b>Questão ${i + 1}:</b> ${q.pergunta}</p>
      <p>Sua resposta: <b>${resp != null ? C.LETRAS[resp] : '—'}</b> ${marca(false)} · Correta: <b>${C.LETRAS[q.correta]}</b> ${marca(true)}</p>
      <p class="hint">${C.LETRAS[q.correta]} · ${q.opcoes[q.correta]}</p>
      <div class="why mt"><b>Por que a resposta ${C.LETRAS[q.correta]} está correta</b><br>${q.porque}</div>
      ${pager}
    </div>`;
  }

  SE.telas.res = () => {
    const r = SE.prova.resultado();
    return {
      title: 'SimulaSE',
      extra: `<span class="tm" aria-label="Tempo usado">${icone('clock')}Tempo ${fmt(S.usado)}</span>`,
      body: `
        <div class="tag${r.aprovado ? '' : ' no'}">${icone(r.aprovado ? 'ok' : 'x')}${r.aprovado ? 'APROVADO' : 'REPROVADO'}</div>
        <h1 id="ttl" tabindex="-1">${r.aprovado ? 'Parabéns, você passou no simulado!' : 'Quase lá! Vamos revisar?'}</h1>
        <p class="sub">${r.acertos} de ${r.total} acertos (<span class="mono">${r.pct}%</span>) · Nota mínima: ${r.minimo} ${plural(r.minimo, 'acerto', 'acertos')}</p>
        <p>${r.resumo}</p>
        <div class="cd"><h2>Desempenho por matéria</h2>${barras(r.materias)}</div>
        ${gabarito(r.erradas)}
        <div class="cd">
          <h2>Dicas para a prova presencial</h2>
          <p class="mt">Revise com calma os temas em que você errou, principalmente os de menor aproveitamento. Leia cada enunciado até o fim antes de marcar uma alternativa e, se tiver dúvida, marque a questão para revisão e volte a ela no final. Cada simulado sorteia questões novas, então refazer algumas vezes ajuda a cobrir todo o conteúdo e a controlar o tempo.</p>
        </div>
        <div class="row">
          <button type="button" class="p" data-a="start" data-k="start">${icone('redo')}Novo simulado</button>
          <button type="button" data-a="go" data-to="menu" data-k="menu">${icone('home')}Voltar ao menu</button>
        </div>`
    };
  };

})(SE.ui, SE.util, SE.config, SE.estado);

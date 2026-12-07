window.SE = window.SE || {};
SE.telas = SE.telas || {};

(({ icone, placa }, { fmt, plural }, C, S) => {

  function cronometro() {
    return `<span class="tm${S.tempo < 300 ? ' lw' : ''}" id="tm" role="timer" aria-label="Tempo restante">${icone('clock')}<span id="tmv">${fmt(S.tempo)}</span></span>`;
  }

  function alternativas(q, resp) {
    return q.opcoes.map((texto, i) => `
      <label class="op${resp === i ? ' s' : ''}">
        <input type="radio" name="alt" value="${i}" data-k="op${i}"${resp === i ? ' checked' : ''}>
        <span class="rad" aria-hidden="true"></span>
        <span><b>${C.LETRAS[i]}</b> · ${texto}</span>
      </label>`).join('');
  }

  function mapa() {
    return S.prova.map((_, i) => {
      const rev = !!S.revisar[i];
      const resp = S.respostas[i] != null;
      const cls = [rev ? 'r' : resp ? 'a' : '', i === S.atual ? 'c' : ''].join(' ').trim();
      const estado = (resp ? 'respondida' : 'não respondida') + (rev ? ', marcada para revisão' : '');
      return `<button type="button" class="${cls}" data-a="goq" data-i="${i}" data-k="m${i}"
        aria-label="Questão ${i + 1}, ${estado}"${i === S.atual ? ' aria-current="true"' : ''}>${i + 1}${rev ? icone('flag') : resp ? icone('ok') : ''}</button>`;
    }).join('');
  }

  SE.telas.prova = () => {
    const total = S.prova.length;
    const q = S.prova[S.atual];
    const marcada = !!S.revisar[S.atual];
    const ultima = S.atual === total - 1;
    const num = String(S.atual + 1).padStart(2, '0');
    const colunas = total % 5 === 0 ? 5 : Math.min(6, total);

    return {
      title: `<span class="hd-sm">1ª Habilitação</span><span class="nw">Questão ${num} de ${total}</span>`,
      extra: cronometro(),
      body: `
        <div class="bar pg" role="progressbar" aria-label="Progresso" aria-valuemin="1" aria-valuemax="${total}" aria-valuenow="${S.atual + 1}"><i style="width:${(S.atual + 1) / total * 100}%"></i></div>
        <h1 class="t2" id="ttl" tabindex="-1"><span class="sr">Questão ${S.atual + 1} de ${total}: </span>${q.materia}</h1>
        <p class="sub">Escolha a alternativa correta</p>
        <div class="cd">
          <p class="enun" id="enun">${q.pergunta}</p>
          ${q.placa ? placa(q.placa) : ''}
        </div>
        <div class="opts" role="radiogroup" aria-labelledby="enun">${alternativas(q, S.respostas[S.atual])}</div>
        <div class="cd">
          <h2 class="sm">Mapa de questões</h2>
          <div class="map" style="--cols:${colunas}">${mapa()}</div>
          <div class="lg" aria-hidden="true">
            <span><i class="sw a">${icone('ok')}</i>Respondida</span>
            <span><i class="sw"></i>Não vista</span>
            <span><i class="sw r">${icone('flag')}</i>Em revisão</span>
          </div>
          <div class="hint">Toque num número para ir até a questão.</div>
        </div>
        <button type="button" class="g" data-a="fin" data-k="fin">${icone('ok')}Finalizar prova</button>
        <div class="nav-fix"><div class="row">
          <button type="button" data-a="prev" data-k="prev"${S.atual === 0 ? ' disabled' : ''}>${icone('prev')}Anterior</button>
          <button type="button" class="fl${marcada ? ' on' : ''}" data-a="flag" data-k="flag" aria-pressed="${marcada}">${icone('flag')}Revisar</button>
          ${ultima
          ? `<button type="button" class="g" data-a="fin" data-k="fin2">${icone('ok')}Finalizar</button>`
          : `<button type="button" class="p" data-a="next" data-k="next">Próxima${icone('next')}</button>`}
        </div></div>`
    };
  };

  SE.telas.modalFinalizar = () => {
    const { faltam, revisao } = S.modal;
    const partes = [];
    if (faltam) partes.push(`${plural(faltam, 'Falta', 'Faltam')} <b>${faltam}</b> ${plural(faltam, 'questão', 'questões')} sem resposta.`);
    if (revisao) partes.push(`<b>${revisao}</b> ${plural(revisao, 'questão está marcada', 'questões estão marcadas')} para revisão.`);
    return `
      <div class="mo">
        <div class="md" role="dialog" aria-modal="true" aria-labelledby="mt" aria-describedby="mp">
          <h2 id="mt">Finalizar a prova?</h2>
          <p id="mp">${partes.join(' ')} Depois de finalizar, não dá para mudar as respostas.</p>
          <button type="button" class="g" data-a="fin-force" data-k="mfin">${icone('ok')}Finalizar mesmo assim</button>
          <button type="button" data-a="modal-close" data-k="mback">${icone('prev')}Voltar e responder</button>
        </div>
      </div>`;
  };

})(SE.ui, SE.util, SE.config, SE.estado);

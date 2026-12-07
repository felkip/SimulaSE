window.SE = window.SE || {};
SE.telas = SE.telas || {};

(({ icone, etapas }, { esc }, C, S) => {

  SE.telas.menu = () => {
    const nome = esc((S.usuario.nome || 'aluno').split(' ')[0]);
    const minutos = Math.round(C.TEMPO_TOTAL / 60);
    return {
      title: 'SimulaSE',
      body: `
        ${etapas(2)}
        <h1 class="t2" id="ttl" tabindex="-1">Olá, ${nome}!</h1>
        <p class="sub" id="catq">O que você quer praticar hoje?</p>
        <div class="opts" role="radiogroup" aria-labelledby="catq">
          <label class="op cat s">
            <input type="radio" name="cat" value="primeira" checked>
            <span class="rad" aria-hidden="true"></span>
            <span class="cat-t">
              <span class="cat-h">1ª Habilitação</span>
              <span class="cat-p">${C.qtd()} questões sorteadas de um banco de ${SE.QUESTOES.length} · ${minutos} min · aprovação com ${Math.round(C.NOTA_MIN * 100)}% de acertos</span>
            </span>
          </label>
          <label class="op cat dis">
            <input type="radio" name="cat" value="renovacao" disabled>
            <span class="rad" aria-hidden="true"></span>
            <span class="cat-t">
              <span class="cat-h">Renovação de CNH<span class="badge">Em breve</span></span>
              <span class="cat-p">Disponível em uma próxima versão</span>
            </span>
          </label>
        </div>
        <p class="hint">Toque em “Iniciar simulado” para começar. O cronômetro inicia na hora e cada simulado traz questões diferentes.</p>
        <div class="grow"></div>
        <button type="button" class="g" data-a="start" data-k="start">${icone('car')}Iniciar simulado</button>
        <button type="button" class="lk" data-a="go" data-to="welcome">Sair da conta</button>`
    };
  };

})(SE.ui, SE.util, SE.config, SE.estado);

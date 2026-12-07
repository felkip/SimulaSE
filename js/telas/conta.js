window.SE = window.SE || {};
SE.telas = SE.telas || {};

(({ icone, etapas, campo }) => {

  SE.telas.welcome = () => ({
    title: 'SimulaSE',
    body: `
      <div class="hero">${icone('car', 'width:56px;height:56px;color:var(--bl)')}</div>
      <h1 id="ttl" tabindex="-1">Treine para a prova teórica do DETRAN-SE</h1>
      <p>Simulados com tempo, mapa de questões e gabarito comentado.</p>
      <div class="grow"></div>
      <button type="button" class="p" data-a="go" data-to="cad" data-k="cad">${icone('user')}Criar conta</button>
      <button type="button" data-a="go" data-to="login" data-k="login">${icone('next')}Entrar</button>`
  });

  SE.telas.cad = () => ({
    title: 'Criar conta',
    body: `
      ${etapas(1)}
      <h1 class="t2" id="ttl" tabindex="-1">Vamos começar</h1>
      <form class="frm" data-form="cad" novalidate>
        ${campo({ id: 'nome', label: 'Nome completo', icon: 'user', ph: 'Ex.: Maria Souza', hint: 'Como aparecerá no seu resultado.', ac: 'name' })}
        ${campo({ id: 'email', label: 'E-mail', icon: 'mail', type: 'email', ph: 'voce@email.com', hint: 'Usado para entrar no sistema.', ac: 'email' })}
        ${campo({ id: 'senha', label: 'Senha', icon: 'lock', type: 'password', ph: 'Mínimo 6 caracteres', hint: 'Mínimo de 6 caracteres, com letras e números.', ac: 'new-password' })}
        <div class="err" id="er" role="alert"></div>
        <div class="grow"></div>
        <button type="submit" class="p">${icone('ok')}Cadastrar e continuar</button>
        <button type="button" data-a="go" data-to="welcome">${icone('prev')}Voltar</button>
      </form>`
  });

  SE.telas.login = () => ({
    title: 'Entrar',
    body: `
      <h1 class="t2" id="ttl" tabindex="-1">Bem-vindo de volta</h1>
      <form class="frm" data-form="login" novalidate>
        ${campo({ id: 'email', label: 'E-mail', icon: 'mail', type: 'email', ph: 'voce@email.com', ac: 'email' })}
        ${campo({ id: 'senha', label: 'Senha', icon: 'lock', type: 'password', ac: 'current-password' })}
        <div class="err" id="er" role="alert"></div>
        <div class="grow"></div>
        <button type="submit" class="p">${icone('next')}Entrar</button>
        <button type="button" data-a="go" data-to="welcome">${icone('prev')}Voltar</button>
      </form>`
  });

})(SE.ui);

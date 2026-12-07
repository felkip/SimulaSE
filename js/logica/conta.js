window.SE = window.SE || {};

SE.conta = (() => {
  const S = SE.estado;
  const { $ } = SE.util;
  const valor = id => $(id).value;
  const emailValido = e => /\S+@\S+\.\S+/.test(e);

  function erro(id, msg) {
    SE.render.app.querySelectorAll('input').forEach(i => i.removeAttribute('aria-invalid'));
    const el = $(id);
    el.setAttribute('aria-invalid', 'true');
    $('er').textContent = msg;
    el.focus();
  }

  function cadastrar() {
    const nome = valor('nome').trim(), email = valor('email').trim(), senha = valor('senha');
    if (nome.length < 3) return erro('nome', 'Digite seu nome completo.');
    if (!emailValido(email)) return erro('email', 'Digite um e-mail válido.');
    if (senha.length < 6 || !/[A-Za-z]/.test(senha) || !/\d/.test(senha)) {
      return erro('senha', 'A senha precisa ter 6 ou mais caracteres, com letras e números.');
    }
    S.usuario = { nome, email, senha };
    SE.render.ir('menu');
  }

  function entrar() {
    const email = valor('email').trim(), senha = valor('senha');
    if (!emailValido(email)) return erro('email', 'Preencha e-mail e senha.');
    if (!senha) return erro('senha', 'Preencha e-mail e senha.');
    if (S.usuario.email && (S.usuario.email !== email || S.usuario.senha !== senha)) {
      return erro('senha', 'E-mail ou senha incorretos.');
    }
    // Sem cadastro prévio, o protótipo aceita qualquer login válido
    if (!S.usuario.email) S.usuario = { nome: email.split('@')[0], email, senha };
    SE.render.ir('menu');
  }

  return { cadastrar, entrar };
})();

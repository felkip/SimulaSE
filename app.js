/* ==========================================================
   SimulaSE – protótipo (telas e lógica)
   Depende de js/questoes.js (constante QUESTOES).
   ========================================================== */
(() => {
  'use strict';

  const Q = QUESTOES;
  const TEMPO_TOTAL = 45 * 60;                 // segundos
  const NOTA_MIN = 0.7;                        // 70% de acertos para aprovação
  const MIN_ACERTOS = Math.ceil(Q.length * NOTA_MIN);
  const LETRAS = 'ABCD';
  const AVISOS = {
    300: 'Restam 5 minutos.',
    60: 'Resta 1 minuto.',
    0: 'Tempo esgotado. A prova foi finalizada.'
  };
  const AJUDA = {
    welcome: 'Toque em “Criar conta” se é seu primeiro acesso, ou em “Entrar”.',
    cad: 'Preencha os 3 campos. Os textos cinza abaixo de cada campo explicam o que digitar.',
    login: 'Use o e-mail e a senha cadastrados.',
    menu: 'A categoria “1ª Habilitação” já vem marcada. Toque em “Iniciar simulado” para começar; você tem 45 minutos.',
    prova: 'Toque numa alternativa para marcar. O botão “Revisar” guarda a questão para rever depois (ela fica amarela no mapa). Toque num número do mapa para pular entre questões.',
    res: 'Veja sua nota, o desempenho por matéria e leia o gabarito comentado.'
  };

  const app = document.getElementById('app');
  const live = document.getElementById('live');

  /* ---------- Estado ---------- */
  const S = {
    scr: 'welcome',   // tela atual
    cur: 0,           // questão atual
    ans: [],          // respostas (índice da alternativa)
    flag: [],         // questões marcadas para revisão
    t: TEMPO_TOTAL,   // tempo restante
    tid: null,        // id do setInterval
    help: false,      // painel de ajuda aberto?
    u: {},            // usuário cadastrado (só em memória)
    modal: null,      // { miss, rev } quando a confirmação está aberta
    origem: null,     // botão que abriu a confirmação (para devolver o foco)
    g: 0,             // posição no gabarito comentado
    usado: 0          // segundos gastos na última prova
  };

  /* ---------- Utilitários ---------- */
  const $ = id => document.getElementById(id);
  const fmt = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  const plural = (n, um, varios) => (n === 1 ? um : varios);
  const juntar = l => (l.length > 1 ? l.slice(0, -1).join(', ') + ' e ' + l[l.length - 1] : l[0]);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const icone = (nome, estilo = '') =>
    `<svg class="ic" aria-hidden="true" focusable="false"${estilo ? ` style="${estilo}"` : ''}><use href="#${nome}"/></svg>`;

  // Fala uma mensagem para leitores de tela
  function anunciar(msg) {
    live.textContent = '';
    setTimeout(() => { live.textContent = msg; }, 60);
  }

  const erradasLista = () => Q.map((q, i) => ({ q, i })).filter(x => S.ans[x.i] !== x.q.c);
  const marca = ok => ok
    ? `<span class="okc">${icone('ok')}</span><span class="sr">(certa)</span>`
    : `<span class="errc">${icone('x')}</span><span class="sr">(errada)</span>`;

  /* ---------- Peças reutilizáveis ---------- */
  function etapas(n) {
    const nomes = ['1 Dados', '2 Menu', '3 Simulado'];
    return `<ol class="stp" aria-label="Etapas">${nomes.map((t, i) =>
      `<li${i < n ? ' class="on"' : ''}${i === n - 1 ? ' aria-current="step"' : ''}>${t}</li>`).join('')}</ol>`;
  }

  function campo({ id, label, icon, type = 'text', ph = '', hint = '', ac = '' }) {
    const olho = type === 'password'
      ? `<button type="button" class="eye" data-a="eye" data-for="${id}" aria-label="Mostrar senha" aria-pressed="false">${icone('eye')}</button>`
      : '';
    const extra = type === 'email' ? ' autocapitalize="none" spellcheck="false"' : '';
    return `<div>
      <label for="${id}">${label}</label>
      <div class="fld">${icone(icon)}<input id="${id}" name="${id}" type="${type}" placeholder="${ph}" autocomplete="${ac}"${extra} aria-describedby="${hint ? id + '-h ' : ''}er">${olho}</div>
      ${hint ? `<div class="hint" id="${id}-h">${hint}</div>` : ''}
    </div>`;
  }

  /* ---------- Telas ----------
     Cada tela devolve { title, extra?, body }.
     O <h1 id="ttl"> de cada tela recebe o foco quando a tela (ou a questão) muda. */
  const TELAS = {
    welcome() {
      return {
        title: 'SimulaSE',
        body: `
          <div class="hero">${icone('car', 'width:56px;height:56px;color:var(--bl)')}</div>
          <h1 id="ttl" tabindex="-1">Treine para a prova teórica do DETRANSE</h1>
          <p>Simulados com tempo, mapa de questões e gabarito comentado.</p>
          <div class="grow"></div>
          <button type="button" class="p" data-a="go" data-to="cad" data-k="cad">${icone('user')}Criar conta</button>
          <button type="button" data-a="go" data-to="login" data-k="login">${icone('next')}Entrar</button>`
      };
    },

    cad() {
      return {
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
      };
    },

    login() {
      return {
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
      };
    },

    menu() {
      const nome = esc((S.u.n || 'aluno').split(' ')[0]);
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
              <span class="cat-t"><span class="cat-h">1ª Habilitação</span><span class="cat-p">${Q.length} questões · 45 min · aprovação com ${Math.round(NOTA_MIN * 100)}% de acertos</span></span>
            </label>
            <label class="op cat dis">
              <input type="radio" name="cat" value="renovacao" disabled>
              <span class="rad" aria-hidden="true"></span>
              <span class="cat-t"><span class="cat-h">Renovação de CNH<span class="badge">Em breve</span></span><span class="cat-p">Disponível em uma próxima versão</span></span>
            </label>
          </div>
          <p class="hint">Toque em “Iniciar simulado” para começar. O cronômetro inicia na hora.</p>
          <div class="grow"></div>
          <button type="button" class="g" data-a="start" data-k="start">${icone('car')}Iniciar simulado</button>
          <button type="button" class="lk" data-a="go" data-to="welcome">Sair da conta</button>`
      };
    },

    prova() {
      const q = Q[S.cur];
      const resp = S.ans[S.cur];
      const marcada = !!S.flag[S.cur];
      const ultima = S.cur === Q.length - 1;
      const num = String(S.cur + 1).padStart(2, '0');

      const timer = `<span class="tm${S.t < 300 ? ' lw' : ''}" id="tm" role="timer" aria-label="Tempo restante">${icone('clock')}<span id="tmv">${fmt(S.t)}</span></span>`;

      const opcoes = q.o.map((o, i) => `
        <label class="op${resp === i ? ' s' : ''}">
          <input type="radio" name="alt" value="${i}" data-k="op${i}"${resp === i ? ' checked' : ''}>
          <span class="rad" aria-hidden="true"></span>
          <span><b>${LETRAS[i]}</b> · ${o}</span>
        </label>`).join('');

      const mapa = Q.map((_, i) => {
        const r = !!S.flag[i];
        const a = S.ans[i] != null;
        const cls = [r ? 'r' : a ? 'a' : '', i === S.cur ? 'c' : ''].join(' ').trim();
        const estado = (a ? 'respondida' : 'não respondida') + (r ? ', marcada para revisão' : '');
        return `<button type="button" class="${cls}" data-a="goq" data-i="${i}" data-k="m${i}"
          aria-label="Questão ${i + 1}, ${estado}"${i === S.cur ? ' aria-current="true"' : ''}>${i + 1}${r ? icone('flag') : a ? icone('ok') : ''}</button>`;
      }).join('');

      return {
        title: `<span class="hd-sm">1ª Habilitação</span><span class="nw">Questão ${num} de ${Q.length}</span>`,
        extra: timer,
        body: `
          <div class="bar pg" role="progressbar" aria-label="Progresso" aria-valuemin="1" aria-valuemax="${Q.length}" aria-valuenow="${S.cur + 1}"><i style="width:${(S.cur + 1) / Q.length * 100}%"></i></div>
          <h1 class="t2" id="ttl" tabindex="-1"><span class="sr">Questão ${S.cur + 1} de ${Q.length}: </span>${q.t}</h1>
          <p class="sub">Escolha a alternativa correta</p>
          <div class="cd">
            <p class="enun" id="enun">${q.q}</p>
            ${q.sign ? '<div class="pare" role="img" aria-label="Placa vermelha octogonal com a palavra PARE">PARE</div>' : ''}
          </div>
          <div class="opts" role="radiogroup" aria-labelledby="enun">${opcoes}</div>
          <div class="cd">
            <h2 class="sm">Mapa de questões</h2>
            <div class="map" style="--cols:${Math.min(6, Q.length)}">${mapa}</div>
            <div class="lg" aria-hidden="true">
              <span><i class="sw a">${icone('ok')}</i>Respondida</span>
              <span><i class="sw"></i>Não vista</span>
              <span><i class="sw r">${icone('flag')}</i>Em revisão</span>
            </div>
            <div class="hint">Toque num número para ir até a questão.</div>
          </div>
          <button type="button" class="g" data-a="fin" data-k="fin">${icone('ok')}Finalizar prova</button>
          <div class="nav-fix"><div class="row">
            <button type="button" data-a="prev" data-k="prev"${S.cur === 0 ? ' disabled' : ''}>${icone('prev')}Anterior</button>
            <button type="button" class="fl${marcada ? ' on' : ''}" data-a="flag" data-k="flag" aria-pressed="${marcada}">${icone('flag')}Revisar</button>
            ${ultima
              ? `<button type="button" class="g" data-a="fin" data-k="fin2">${icone('ok')}Finalizar</button>`
              : `<button type="button" class="p" data-a="next" data-k="next">Próxima${icone('next')}</button>`}
          </div></div>`
      };
    },

    res() {
      const n = S.ans.filter((a, i) => a === Q[i].c).length;
      const p = Math.round(n / Q.length * 100);
      const ok = n >= MIN_ACERTOS;
      const erradas = erradasLista();
      const w = erradas[Math.min(S.g, erradas.length - 1)] || { q: Q[0], i: 0 };
      const resp = S.ans[w.i];

      // Desempenho por matéria (agrupa as questões da mesma matéria)
      const grupos = {};
      Q.forEach((q, i) => {
        const g = grupos[q.t] || (grupos[q.t] = { nome: q.t, certas: 0, total: 0 });
        g.total++;
        if (S.ans[i] === q.c) g.certas++;
      });
      const materias = Object.values(grupos).map(g => ({ nome: g.nome, pct: Math.round(g.certas / g.total * 100) }));
      const pcts = materias.map(m => m.pct);
      const maior = Math.max(...pcts);
      const menor = Math.min(...pcts);
      const nomesCom = pct => materias.filter(m => m.pct === pct).map(m => m.nome);

      let resumo;
      if (maior === menor) {
        resumo = maior === 100
          ? 'Você foi bem em todas as matérias. Continue treinando para chegar com segurança à prova presencial.'
          : 'Seu desempenho ficou parecido em todas as matérias. Vale revisar o conteúdo com calma antes da prova presencial.';
      } else {
        const piores = nomesCom(menor);
        const melhores = nomesCom(maior);
        const inicio = melhores.length > 2 ? 'Você foi bem na maior parte das matérias.' : `Seu melhor desempenho foi em ${juntar(melhores)}.`;
        resumo = `${inicio} ${juntar(piores)} ${plural(piores.length, 'teve', 'tiveram')} o menor aproveitamento (${menor}%) e ${plural(piores.length, 'merece', 'merecem')} uma revisão antes da prova presencial.`;
      }

      const barras = materias.map(m => `
        <div class="mat"><span>${m.nome}</span><span class="mono">${m.pct}%</span></div>
        <div class="bar" aria-hidden="true"><i${m.pct ? '' : ' class="x"'} style="width:${m.pct}%"></i></div>`).join('');

      const pager = erradas.length > 1 ? `
        <div class="row mt">
          <button type="button" data-a="gprev" data-k="gprev">${icone('prev')}Anterior</button>
          <button type="button" data-a="gnext" data-k="gnext">Próxima${icone('next')}</button>
        </div>` : '';

      return {
        title: 'SimulaSE',
        extra: `<span class="tm" aria-label="Tempo usado">${icone('clock')}Tempo ${fmt(S.usado)}</span>`,
        body: `
          <div class="tag${ok ? '' : ' no'}">${icone(ok ? 'ok' : 'x')}${ok ? 'APROVADO' : 'REPROVADO'}</div>
          <h1 id="ttl" tabindex="-1">${ok ? 'Parabéns, você passou no simulado!' : 'Quase lá! Vamos revisar?'}</h1>
          <p class="sub">${n} de ${Q.length} acertos (<span class="mono">${p}%</span>) · Nota mínima: ${MIN_ACERTOS} ${plural(MIN_ACERTOS, 'acerto', 'acertos')}</p>
          <p>${resumo}</p>
          <div class="cd"><h2>Desempenho por matéria</h2>${barras}</div>
          <div class="cd">
            <h2>Gabarito comentado${erradas.length > 1 ? ` · <span class="mono">${S.g + 1}/${erradas.length}</span>` : ''}</h2>
            <p class="mv"><b>Questão ${w.i + 1}:</b> ${w.q.q}</p>
            <p>Sua resposta: <b>${resp != null ? LETRAS[resp] : '—'}</b> ${marca(resp === w.q.c)} · Correta: <b>${LETRAS[w.q.c]}</b> ${marca(true)}</p>
            <div class="why mt"><b>Por que a resposta ${LETRAS[w.q.c]} está correta</b><br>${w.q.w}</div>
            ${pager}
          </div>
          <div class="cd">
            <h2>Dicas para a prova presencial</h2>
            <p class="mt">Revise com calma os temas em que você errou, principalmente os de menor aproveitamento. Leia cada enunciado até o fim antes de marcar uma alternativa e, se tiver dúvida, marque a questão para revisão e volte a ela no final. Refazer o simulado algumas vezes ajuda a ganhar segurança e a controlar o tempo.</p>
          </div>
          <div class="row">
            <button type="button" class="p" data-a="start" data-k="start">${icone('redo')}Refazer simulado</button>
            <button type="button" data-a="go" data-to="menu" data-k="menu">${icone('home')}Voltar ao menu</button>
          </div>`
      };
    }
  };

  /* ---------- Janela de confirmação ---------- */
  function modalHTML() {
    const { miss, rev } = S.modal;
    const partes = [];
    if (miss) partes.push(`${plural(miss, 'Falta', 'Faltam')} <b>${miss}</b> ${plural(miss, 'questão', 'questões')} sem resposta.`);
    if (rev) partes.push(`<b>${rev}</b> ${plural(rev, 'questão está marcada', 'questões estão marcadas')} para revisão.`);
    return `
      <div class="mo">
        <div class="md" role="dialog" aria-modal="true" aria-labelledby="mt" aria-describedby="mp">
          <h2 id="mt">Finalizar a prova?</h2>
          <p id="mp">${partes.join(' ')} Depois de finalizar, não dá para mudar as respostas.</p>
          <button type="button" class="g" data-a="fin-force" data-k="mfin">${icone('ok')}Finalizar mesmo assim</button>
          <button type="button" data-a="modal-close" data-k="mback">${icone('prev')}Voltar e responder</button>
        </div>
      </div>`;
  }

  /* ---------- Renderização ----------
     opts.titulo → leva o foco ao <h1> (troca de tela ou de questão)
     opts.foco   → foca o elemento com esse data-k
     sem opts    → devolve o foco ao elemento que já estava focado */
  function render(opts = {}) {
    const ativo = document.activeElement;
    const chave = ativo && app.contains(ativo) ? ativo.dataset.k : null;

    const t = TELAS[S.scr]();
    const modal = S.scr === 'prova' && S.modal ? modalHTML() : '';

    app.innerHTML = `
      <div class="screen"${modal ? ' inert' : ''}>
        <header class="hd">
          <span class="hd-t">${t.title}</span>${t.extra || ''}
          <button type="button" class="hb" data-a="help" data-k="help" aria-label="Ajuda" aria-expanded="${S.help}" aria-controls="hp">${icone('q')}</button>
        </header>
        <div class="bd">
          <div id="hp" class="help${S.help ? ' on' : ''}"><b>Como usar:</b> ${AJUDA[S.scr]}</div>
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

  function go(tela) {
    S.scr = tela;
    S.modal = null;
    render({ titulo: true });
  }

  function irPara(n) {
    if (n < 0 || n >= Q.length) return;
    S.cur = n;
    render({ titulo: true });
  }

  /* ---------- Formulários ---------- */
  const val = id => $(id).value;

  function erro(id, msg) {
    app.querySelectorAll('input').forEach(i => i.removeAttribute('aria-invalid'));
    const el = $(id);
    el.setAttribute('aria-invalid', 'true');
    $('er').textContent = msg;
    el.focus();
  }

  function cadastrar() {
    const n = val('nome').trim(), e = val('email').trim(), s = val('senha');
    if (n.length < 3) return erro('nome', 'Digite seu nome completo.');
    if (!/\S+@\S+\.\S+/.test(e)) return erro('email', 'Digite um e-mail válido.');
    if (s.length < 6 || !/[A-Za-z]/.test(s) || !/\d/.test(s)) {
      return erro('senha', 'A senha precisa ter 6 ou mais caracteres, com letras e números.');
    }
    S.u = { n, e, s };
    go('menu');
  }

  function entrar() {
    const e = val('email').trim(), s = val('senha');
    if (!/\S+@\S+\.\S+/.test(e)) return erro('email', 'Preencha e-mail e senha.');
    if (!s) return erro('senha', 'Preencha e-mail e senha.');
    if (S.u.e && (S.u.e !== e || S.u.s !== s)) return erro('senha', 'E-mail ou senha incorretos.');
    if (!S.u.e) S.u = { n: e.split('@')[0], e, s };
    go('menu');
  }

  /* ---------- Prova ---------- */
  function iniciar() {
    S.g = 0; S.modal = null; S.cur = 0; S.ans = []; S.flag = []; S.t = TEMPO_TOTAL;
    clearInterval(S.tid);
    S.tid = setInterval(tick, 1000);
    go('prova');
  }

  function tick() {
    S.t--;
    const el = $('tm');
    if (el) {
      $('tmv').textContent = fmt(S.t);
      el.classList.toggle('lw', S.t < 300);
    }
    if (AVISOS[S.t]) anunciar(AVISOS[S.t]);
    if (S.t <= 0) finalizar();
  }

  function finalizar(forcar) {
    const miss = Q.length - S.ans.filter(a => a != null).length;
    const rev = S.flag.filter(Boolean).length;
    if ((miss || rev) && S.t > 0 && !forcar) {
      const ativo = document.activeElement;
      S.origem = ativo && ativo.dataset ? ativo.dataset.k : null;
      S.modal = { miss, rev };
      return render({ foco: 'mback' });
    }
    S.modal = null;
    clearInterval(S.tid);
    S.usado = TEMPO_TOTAL - S.t;
    go('res');
  }

  function fecharModal() {
    S.modal = null;
    render({ foco: S.origem || 'fin' });
  }

  function moverGabarito(delta) {
    const total = erradasLista().length;
    S.g = (S.g + delta + total) % total;
    render();
    anunciar(`Gabarito ${S.g + 1} de ${total}`);
  }

  /* ---------- Eventos (um ouvinte só, por data-a) ---------- */
  app.addEventListener('click', e => {
    const el = e.target.closest('[data-a]');
    if (!el || !app.contains(el)) return;

    switch (el.dataset.a) {
      case 'go': go(el.dataset.to); break;
      case 'start': iniciar(); break;
      case 'help':
        S.help = !S.help;
        $('hp').classList.toggle('on', S.help);
        el.setAttribute('aria-expanded', S.help);
        break;
      case 'eye': {
        const inp = $(el.dataset.for);
        const mostrar = inp.type === 'password';
        inp.type = mostrar ? 'text' : 'password';
        el.setAttribute('aria-pressed', mostrar);
        el.innerHTML = icone(mostrar ? 'eyeoff' : 'eye');
        break;
      }
      case 'goq': irPara(+el.dataset.i); break;
      case 'prev': irPara(S.cur - 1); break;
      case 'next': irPara(S.cur + 1); break;
      case 'flag': S.flag[S.cur] = !S.flag[S.cur]; render(); break;
      case 'fin': finalizar(); break;
      case 'fin-force': finalizar(true); break;
      case 'modal-close': fecharModal(); break;
      case 'gprev': moverGabarito(-1); break;
      case 'gnext': moverGabarito(1); break;
    }
  });

  // Escolha de alternativa (radio nativo: setas do teclado também funcionam)
  app.addEventListener('change', e => {
    if (e.target.name === 'alt') {
      S.ans[S.cur] = +e.target.value;
      render();
    }
  });

  // Enter envia os formulários
  app.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.dataset.form === 'cad') cadastrar();
    else if (e.target.dataset.form === 'login') entrar();
  });

  // Ao digitar, some o erro do campo
  app.addEventListener('input', e => {
    if (e.target.matches('input')) {
      e.target.removeAttribute('aria-invalid');
      const er = $('er');
      if (er) er.textContent = '';
    }
  });

  // Esc fecha a janela de confirmação
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && S.modal) fecharModal();
  });

  render();
})();

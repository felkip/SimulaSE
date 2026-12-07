window.SE = window.SE || {};

SE.ui = (() => {
  const icone = (nome, estilo = '') =>
    `<svg class="ic" aria-hidden="true" focusable="false"${estilo ? ` style="${estilo}"` : ''}><use href="#${nome}"/></svg>`;

  const marca = ok => ok
    ? `<span class="okc">${icone('ok')}</span><span class="sr">(certa)</span>`
    : `<span class="errc">${icone('x')}</span><span class="sr">(errada)</span>`;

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

  const PLACAS = {
    'R-1': {
      nome: 'Placa vermelha octogonal com a palavra PARE',
      svg: `<polygon points="30,2 70,2 98,30 98,70 70,98 30,98 2,70 2,30" fill="#D32F2F"/>
            <polygon points="32,7 68,7 93,32 93,68 68,93 32,93 7,68 7,32" fill="none" stroke="#fff" stroke-width="3"/>
            <text x="50" y="58" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="700" font-size="22" fill="#fff">PARE</text>`
    },
    'R-2': {
      nome: 'Placa triangular com a ponta para baixo, borda vermelha e centro branco',
      svg: `<polygon points="6,10 94,10 50,94" fill="#fff" stroke="#D32F2F" stroke-width="10" stroke-linejoin="round"/>`
    }
  };

  function placa(codigo) {
    const p = PLACAS[codigo];
    if (!p) return '';
    return `<svg class="placa" viewBox="0 0 100 100" role="img" aria-label="${p.nome}">${p.svg}</svg>`;
  }

  return { icone, marca, etapas, campo, placa };
})();

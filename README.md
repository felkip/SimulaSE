# SimulaSE – Protótipo

Protótipo navegável do redesign do simulador da prova teórica do DETRAN-SE (projeto de UI/UX, UNIT).

## Como abrir

Não precisa instalar nada. Abra o `index.html` no navegador.
(As fontes vêm do Google Fonts; sem internet o protótipo funciona com fontes padrão.)

## Estrutura

```
simulase/
├── index.html        estrutura da página e ícones (sprite SVG)
├── css/
│   └── style.css     estilos e variáveis de cor
└── js/
    ├── questoes.js   banco de questões (edite aqui para adicionar perguntas)
    └── app.js        telas, navegação, cronômetro e acessibilidade
```

## Observações

- É um protótipo: o cadastro fica só na memória e some ao recarregar a página.
- Para adicionar questões, siga o formato descrito no topo de `js/questoes.js`.

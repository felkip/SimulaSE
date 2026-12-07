window.SE = window.SE || {};

SE.estado = {
  tela: 'welcome',    // tela atual 
  ajuda: false,       // painel de ajuda aberto?
  usuario: {},        // { nome, email, senha } do cadastro

  // Prova em andamento
  prova: [],          // questões sorteadas para este simulado
  atual: 0,           // índice da questão na tela
  respostas: [],      // índice da alternativa marcada em cada questão
  revisar: [],        // true nas questões marcadas para revisão
  tempo: 0,           // segundos restantes
  timerId: null,      // id do setInterval do cronômetro
  modal: null,        // { faltam, revisao } quando a confirmação está aberta
  origemModal: null,  // data-k do botão que abriu a confirmação (para devolver o foco)

  // Resultado
  usado: 0,           // segundos gastos na última prova
  gabarito: 0         // posição no gabarito comentado
};

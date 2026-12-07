window.SE = window.SE || {};

SE.config = {
  QTD_QUESTOES: 20,        // questões sorteadas por simulado
  TEMPO_TOTAL: 45 * 60,    // duração da prova, em segundos
  NOTA_MIN: 0.7,           // 70% de acertos para aprovação
  LETRAS: 'ABCD',

  // Avisos falados para leitores de tela (segundos restantes → mensagem)
  AVISOS: {
    300: 'Restam 5 minutos.',
    60: 'Resta 1 minuto.',
    0: 'Tempo esgotado. A prova foi finalizada.'
  },

  // Texto do painel de ajuda (botão "?") de cada tela
  AJUDA: {
    welcome: 'Toque em “Criar conta” se é seu primeiro acesso, ou em “Entrar”.',
    cad: 'Preencha os 3 campos. Os textos cinza abaixo de cada campo explicam o que digitar.',
    login: 'Use o e-mail e a senha cadastrados.',
    menu: 'A categoria “1ª Habilitação” já vem marcada. Toque em “Iniciar simulado” para começar; você tem 45 minutos.',
    prova: 'Toque numa alternativa para marcar. O botão “Revisar” guarda a questão para rever depois (ela fica amarela no mapa). Toque num número do mapa para pular entre questões.',
    res: 'Veja sua nota, o desempenho por matéria e leia o gabarito comentado.'
  }
};

// Quantas questões cada simulado terá de fato (nunca mais do que o banco tem)
SE.config.qtd = () => Math.min(SE.config.QTD_QUESTOES, SE.QUESTOES.length);
SE.config.minAcertos = () => Math.ceil(SE.config.qtd() * SE.config.NOTA_MIN);

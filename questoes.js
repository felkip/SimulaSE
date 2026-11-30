/* ==========================================================
   SimulaSE – banco de questões (protótipo)

   t    = matéria
   q    = enunciado
   sign = (opcional) mostra a placa "PARE" junto do enunciado
   o    = alternativas
   c    = índice da alternativa correta (0 = A, 1 = B ...)
   w    = explicação mostrada no gabarito comentado
   ========================================================== */
const QUESTOES = [
  {
    t: 'Sinalização de trânsito',
    q: 'Qual a atitude correta do condutor ao se deparar com esta sinalização?',
    sign: true,
    o: ['Parar obrigatoriamente o veículo', 'Reduzir a velocidade e cruzar', 'Aumentar a velocidade', 'Buzinar para alertar os outros'],
    c: 0,
    w: 'A placa R-1 exige parada completa antes de seguir. Avançar sem parar é infração gravíssima (Art. 208 do CTB).'
  },
  {
    t: 'Legislação de Trânsito',
    q: 'O uso do cinto de segurança é obrigatório para:',
    o: ['Apenas o condutor', 'Condutor e passageiros', 'Só em rodovias', 'Só à noite'],
    c: 1,
    w: 'O cinto é obrigatório para todos os ocupantes, em qualquer via (Art. 167 do CTB).'
  },
  {
    t: 'Primeiros Socorros',
    q: 'Em um acidente com vítima, qual a primeira providência?',
    o: ['Retirar a vítima do carro', 'Dar água à vítima', 'Sinalizar o local e acionar o 192', 'Ir embora'],
    c: 2,
    w: 'Sinalizar evita novos acidentes e o SAMU (192) deve ser acionado logo no início.'
  },
  {
    t: 'Direção Defensiva',
    q: 'Em chuva forte, o condutor deve:',
    o: ['Aumentar a distância do veículo da frente', 'Frear bruscamente', 'Usar luz alta', 'Ultrapassar mais rápido'],
    c: 0,
    w: 'A pista molhada aumenta a distância de frenagem, então é preciso mais espaço.'
  },
  {
    t: 'Meio Ambiente e Cidadania',
    q: 'Manter o veículo regulado ajuda a:',
    o: ['Poluir mais', 'Reduzir a emissão de poluentes', 'Gastar mais', 'Nada muda'],
    c: 1,
    w: 'Motor regulado queima melhor o combustível e emite menos poluentes.'
  }
];

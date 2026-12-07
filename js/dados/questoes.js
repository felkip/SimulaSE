window.SE = window.SE || {};

SE.MATERIAS = {
  LEG: 'Legislação de Trânsito',
  SIN: 'Sinalização de Trânsito',
  DEF: 'Direção Defensiva',
  SOC: 'Primeiros Socorros',
  AMB: 'Meio Ambiente e Cidadania'
};

SE.QUESTOES = (({ LEG, SIN, DEF, SOC, AMB }) => [

  /* ---------- Legislação de Trânsito (10) ---------- */
  {
    materia: LEG,
    pergunta: 'O uso do cinto de segurança é obrigatório para:',
    opcoes: ['Apenas o condutor', 'Condutor e todos os passageiros', 'Somente em rodovias', 'Somente à noite'],
    correta: 1,
    porque: 'O cinto é obrigatório para todos os ocupantes, em qualquer via do território nacional (Arts. 65 e 167 do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'A Permissão para Dirigir, recebida pelo candidato aprovado nos exames, tem validade de:',
    opcoes: ['6 meses', '2 anos', '1 ano', '5 anos'],
    correta: 2,
    porque: 'A Permissão para Dirigir vale por 1 ano. Ao fim desse prazo, o condutor recebe a CNH definitiva se não tiver cometido infração grave ou gravíssima nem for reincidente em infração média (Art. 148 do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'Quantos pontos são registrados no prontuário do condutor por uma infração gravíssima?',
    opcoes: ['3 pontos', '4 pontos', '5 pontos', '7 pontos'],
    correta: 3,
    porque: 'Infração leve = 3 pontos, média = 4, grave = 5 e gravíssima = 7 (Art. 259 do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'Dirigir veículo sem possuir CNH, Permissão para Dirigir ou Autorização para Conduzir Ciclomotor é infração:',
    opcoes: ['Gravíssima, com multa multiplicada por 3', 'Leve, com advertência por escrito', 'Média, com retenção do veículo', 'Grave, com multa simples'],
    correta: 0,
    porque: 'É infração gravíssima, com multa multiplicada por três e retenção do veículo até a apresentação de condutor habilitado (Art. 162, I, do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'Dirigir segurando ou manuseando o telefone celular é infração:',
    opcoes: ['Leve', 'Gravíssima', 'Média', 'Não é infração se o carro estiver devagar'],
    correta: 1,
    porque: 'Usar o celular ao volante é infração média, mas segurar ou manusear o aparelho torna a infração gravíssima (Art. 252, parágrafo único, do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'Em uma via local sem placa indicando a velocidade, o limite máximo é de:',
    opcoes: ['20 km/h', '40 km/h', '30 km/h', '60 km/h'],
    correta: 2,
    porque: 'Sem sinalização, os limites urbanos são: 80 km/h em vias de trânsito rápido, 60 km/h nas arteriais, 40 km/h nas coletoras e 30 km/h nas locais (Art. 61 do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'Crianças com menos de 10 anos que ainda não atingiram 1,45 m de altura devem ser transportadas:',
    opcoes: ['No colo de um adulto no banco da frente', 'No banco da frente, só com o cinto', 'Em qualquer banco, sem exigência especial', 'No banco traseiro, em dispositivo de retenção adequado'],
    correta: 3,
    porque: 'Elas devem ir nos bancos traseiros, usando cadeirinha, assento de elevação ou outro dispositivo adequado ao peso e à altura (Art. 64 do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'Dirigir sob a influência de álcool resulta em:',
    opcoes: ['Infração gravíssima, multa multiplicada por 10 e suspensão do direito de dirigir por 12 meses', 'Apenas advertência por escrito', 'Infração média, sem suspensão', 'Multa simples, se não houver acidente'],
    correta: 0,
    porque: 'É infração gravíssima, com multa (10 vezes), suspensão do direito de dirigir por 12 meses, recolhimento da CNH e retenção do veículo (Art. 165 do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'Um condutor que não cometeu nenhuma infração gravíssima nos últimos 12 meses terá o direito de dirigir suspenso ao atingir:',
    opcoes: ['20 pontos', '40 pontos', '30 pontos', '50 pontos'],
    correta: 1,
    porque: 'Em 12 meses, o limite é de 20 pontos com duas ou mais gravíssimas, 30 pontos com uma gravíssima e 40 pontos sem nenhuma gravíssima (Art. 261 do CTB).'
  },
  {
    materia: LEG,
    pergunta: 'Em um cruzamento sem sinalização (que não seja rotatória), tem preferência de passagem:',
    opcoes: ['O veículo maior', 'O veículo que vier pela esquerda', 'O veículo que vier pela direita', 'Quem buzinar primeiro'],
    correta: 2,
    porque: 'Sem sinalização, a preferência é de quem vem pela direita. Na rotatória, a preferência é de quem já está circulando nela (Art. 29, III, do CTB).'
  },

  /* ---------- Sinalização de Trânsito (10) ---------- */
  {
    materia: SIN,
    pergunta: 'Qual a atitude correta do condutor ao se deparar com esta sinalização?',
    placa: 'R-1',
    opcoes: ['Parar obrigatoriamente o veículo', 'Reduzir a velocidade e cruzar', 'Aumentar a velocidade', 'Buzinar para alertar os outros'],
    correta: 0,
    porque: 'A placa R-1 exige parada completa antes de seguir. Avançar sem parar é infração gravíssima (Art. 208 do CTB).'
  },
  {
    materia: SIN,
    pergunta: 'O que esta placa determina ao condutor?',
    placa: 'R-2',
    opcoes: ['Proibido seguir em frente', 'Dar a preferência aos veículos da via em que vai entrar ou cruzar', 'Sentido único de circulação', 'Parada obrigatória em qualquer situação'],
    correta: 1,
    porque: 'A placa R-2 ("Dê a preferência") obriga o condutor a ceder passagem aos veículos da outra via, parando se for preciso.'
  },
  {
    materia: SIN,
    pergunta: 'As placas de advertência, que alertam sobre perigos na via, têm em geral:',
    opcoes: ['Formato circular e borda vermelha', 'Formato retangular e fundo azul', 'Formato de losango e fundo amarelo', 'Formato retangular e fundo verde'],
    correta: 2,
    porque: 'Placas de advertência têm, em geral, formato de losango, fundo amarelo e símbolos pretos. As de regulamentação são circulares com borda vermelha.'
  },
  {
    materia: SIN,
    pergunta: 'As placas de regulamentação, que informam obrigações, limitações e proibições, têm em geral:',
    opcoes: ['Formato de losango e fundo amarelo', 'Formato retangular e fundo azul', 'Formato triangular e fundo verde', 'Formato circular, fundo branco e borda vermelha'],
    correta: 3,
    porque: 'A maioria das placas de regulamentação é circular, com fundo branco e borda vermelha. As exceções são a R-1 (octógono) e a R-2 (triângulo invertido).'
  },
  {
    materia: SIN,
    pergunta: 'O agente de trânsito com o braço levantado verticalmente, com a palma da mão para a frente, indica:',
    opcoes: ['Ordem de parada para todos os veículos', 'Siga em frente', 'Diminua a velocidade', 'Vire à direita'],
    correta: 0,
    porque: 'Braço levantado na vertical, com a palma voltada para a frente, é ordem de parada para todos os veículos (Anexo II do CTB).'
  },
  {
    materia: SIN,
    pergunta: 'Se o semáforo estiver verde e o agente de trânsito mandar parar, o condutor deve:',
    opcoes: ['Seguir, porque o semáforo está verde', 'Obedecer ao agente de trânsito', 'Buzinar e seguir com cuidado', 'Parar só se houver pedestres'],
    correta: 1,
    porque: 'As ordens do agente de trânsito prevalecem sobre as normas de circulação e sobre os demais sinais (Art. 89 do CTB).'
  },
  {
    materia: SIN,
    pergunta: 'Uma linha amarela contínua no centro da pista indica:',
    opcoes: ['Fluxos no mesmo sentido, ultrapassagem permitida', 'Área de estacionamento', 'Fluxos em sentidos opostos, ultrapassagem proibida', 'Faixa exclusiva de ônibus'],
    correta: 2,
    porque: 'Linhas amarelas separam fluxos de sentidos opostos. Quando contínuas, proíbem ultrapassar e mudar de faixa.'
  },
  {
    materia: SIN,
    pergunta: 'As marcas longitudinais brancas na pista servem para:',
    opcoes: ['Separar fluxos de sentidos opostos', 'Indicar proibição de estacionar', 'Indicar área escolar', 'Separar fluxos de mesmo sentido'],
    correta: 3,
    porque: 'Linhas brancas separam faixas com tráfego no mesmo sentido. As amarelas separam sentidos opostos.'
  },
  {
    materia: SIN,
    pergunta: 'Diante da luz amarela do semáforo, o condutor deve:',
    opcoes: ['Parar o veículo, a menos que não consiga fazê-lo com segurança', 'Acelerar para passar antes do vermelho', 'Seguir normalmente, pois ainda não fechou', 'Buzinar e avançar'],
    correta: 0,
    porque: 'O amarelo indica que o sinal vai fechar: o condutor deve parar, salvo se a parada brusca colocar alguém em risco (Anexo II do CTB).'
  },
  {
    materia: SIN,
    pergunta: 'Dois silvos breves do apito do agente de trânsito significam:',
    opcoes: ['Siga', 'Pare', 'Diminua a marcha', 'Acenda os faróis'],
    correta: 1,
    porque: 'Um silvo breve = siga; dois silvos breves = pare; um silvo longo = diminua a marcha (Anexo II do CTB).'
  },

  /* ---------- Direção Defensiva (10) ---------- */
  {
    materia: DEF,
    pergunta: 'Em chuva forte, o condutor deve:',
    opcoes: ['Frear bruscamente', 'Usar luz alta', 'Aumentar a distância do veículo da frente', 'Ultrapassar mais rápido'],
    correta: 2,
    porque: 'A pista molhada aumenta a distância de frenagem, então é preciso deixar mais espaço até o veículo da frente.'
  },
  {
    materia: DEF,
    pergunta: 'São elementos da direção defensiva:',
    opcoes: ['Velocidade, potência e reflexo', 'Força, coragem e experiência', 'Buzina, farol e freio', 'Conhecimento, atenção, previsão, decisão e habilidade'],
    correta: 3,
    porque: 'A direção defensiva se apoia em cinco elementos: conhecimento, atenção, previsão, decisão e habilidade.'
  },
  {
    materia: DEF,
    pergunta: 'Se o veículo começar a aquaplanar (deslizar sobre a água), o condutor deve:',
    opcoes: ['Segurar firme o volante, tirar o pé do acelerador e não frear bruscamente', 'Frear com força até parar', 'Acelerar para sair da poça', 'Virar o volante rapidamente para os lados'],
    correta: 0,
    porque: 'Na aquaplanagem os pneus perdem contato com o asfalto. Frear ou virar bruscamente pode fazer o carro rodar; o certo é manter o volante firme e deixar a velocidade cair.'
  },
  {
    materia: DEF,
    pergunta: 'Uma forma prática de manter distância segura do veículo da frente, em pista seca, é:',
    opcoes: ['Ficar a um carro de distância', 'Usar a regra dos dois segundos', 'Acompanhar as luzes de freio do carro da frente', 'Ficar o mais perto possível para não ser cortado'],
    correta: 1,
    porque: 'Escolha um ponto fixo: quando o carro da frente passar por ele, conte dois segundos. Se você chegar ao ponto antes disso, está perto demais. Com chuva, aumente a contagem.'
  },
  {
    materia: DEF,
    pergunta: 'Ao dirigir com neblina, o condutor deve:',
    opcoes: ['Usar luz alta para enxergar mais longe', 'Ligar o pisca-alerta e seguir na mesma velocidade', 'Reduzir a velocidade e usar o farol baixo', 'Parar no meio da pista e esperar'],
    correta: 2,
    porque: 'A luz alta reflete na neblina e ofusca. Use farol baixo (e farol de neblina, se houver) e reduza a velocidade. O pisca-alerta é para o veículo parado ou em emergência (Art. 40 do CTB).'
  },
  {
    materia: DEF,
    pergunta: 'Antes de mudar de faixa, para evitar o "ponto cego", o condutor deve:',
    opcoes: ['Confiar apenas no retrovisor interno', 'Buzinar antes de mudar', 'Acelerar para mudar mais rápido', 'Olhar os retrovisores e virar rapidamente a cabeça para conferir a lateral'],
    correta: 3,
    porque: 'Os retrovisores não mostram tudo. Uma olhada rápida por cima do ombro revela veículos e motos escondidos no ponto cego.'
  },
  {
    materia: DEF,
    pergunta: 'Em uma descida longa de serra, o recomendado é:',
    opcoes: ['Usar o freio-motor, descendo engrenado em marcha reduzida', 'Descer em ponto morto para economizar combustível', 'Desligar o motor', 'Manter o pé no freio o tempo todo'],
    correta: 0,
    porque: 'O freio-motor segura o veículo sem superaquecer os freios. Descer em ponto morto ou com o motor desligado é perigoso e proibido.'
  },
  {
    materia: DEF,
    pergunta: 'Se o condutor sentir sono durante uma viagem, deve:',
    opcoes: ['Abrir a janela e aumentar o som', 'Parar em local seguro e descansar', 'Tomar café e continuar sem parar', 'Aumentar a velocidade para chegar logo'],
    correta: 1,
    porque: 'Truques como janela aberta ou som alto não eliminam o sono. A única solução segura é parar e descansar.'
  },
  {
    materia: DEF,
    pergunta: 'Se for ofuscado à noite pelo farol alto de um veículo em sentido contrário, o condutor deve:',
    opcoes: ['Ligar também a luz alta', 'Fechar os olhos por um instante', 'Olhar para a borda direita da pista e reduzir a velocidade', 'Frear bruscamente'],
    correta: 2,
    porque: 'Desviar o olhar para a faixa da direita mantém a referência da pista sem encarar a luz. Revidar com luz alta só ofusca o outro motorista.'
  },
  {
    materia: DEF,
    pergunta: 'Se um pneu estourar com o veículo em movimento, o condutor deve:',
    opcoes: ['Frear com força imediatamente', 'Acelerar para manter a direção', 'Virar o volante para o acostamento de uma vez', 'Segurar firme o volante e reduzir a velocidade aos poucos'],
    correta: 3,
    porque: 'Uma frenagem forte com o pneu estourado faz o carro puxar e perder o controle. Mantenha a direção, solte o acelerador e reduza gradualmente.'
  },

  /* ---------- Primeiros Socorros (10) ---------- */
  {
    materia: SOC,
    pergunta: 'Em um acidente com vítima, qual a primeira providência?',
    opcoes: ['Sinalizar o local e acionar o socorro (192 ou 193)', 'Retirar a vítima do carro', 'Dar água à vítima', 'Ir embora'],
    correta: 0,
    porque: 'Sinalizar evita novos acidentes, e o socorro especializado (SAMU 192 ou Bombeiros 193) deve ser acionado logo no início.'
  },
  {
    materia: SOC,
    pergunta: 'Um motociclista acidentado está consciente e de capacete. O que fazer com o capacete?',
    opcoes: ['Retirar logo para ele respirar melhor', 'Não retirar e esperar o socorro especializado', 'Retirar e colocar sob a cabeça dele', 'Retirar só a viseira e girar o capacete'],
    correta: 1,
    porque: 'Retirar o capacete pode agravar uma lesão na coluna cervical. Só o socorro especializado deve fazer isso.'
  },
  {
    materia: SOC,
    pergunta: 'O telefone do Corpo de Bombeiros é:',
    opcoes: ['190', '192', '193', '199'],
    correta: 2,
    porque: '190 = Polícia Militar, 192 = SAMU, 193 = Corpo de Bombeiros, 199 = Defesa Civil.'
  },
  {
    materia: SOC,
    pergunta: 'Em caso de sangramento externo intenso, o socorrista deve:',
    opcoes: ['Lavar o ferimento com álcool', 'Aplicar pó de café no ferimento', 'Deixar sangrar para limpar', 'Fazer compressão direta sobre o ferimento com um pano limpo'],
    correta: 3,
    porque: 'A compressão direta com pano limpo é a forma mais segura de conter a hemorragia até a chegada do socorro.'
  },
  {
    materia: SOC,
    pergunta: 'A vítima de um acidente só deve ser removida do local pelo leigo quando:',
    opcoes: ['Houver risco iminente, como incêndio ou explosão', 'Ela pedir', 'Estiver demorando para o socorro chegar', 'Estiver atrapalhando o trânsito'],
    correta: 0,
    porque: 'Mover a vítima pode agravar lesões, principalmente na coluna. Só se remove quando ficar no local for mais perigoso.'
  },
  {
    materia: SOC,
    pergunta: 'Para verificar se a vítima está respirando, o socorrista deve:',
    opcoes: ['Sacudir a vítima com força', 'Ver o movimento do peito, ouvir e sentir a respiração', 'Dar tapas no rosto da vítima', 'Jogar água no rosto da vítima'],
    correta: 1,
    porque: 'A técnica "ver, ouvir e sentir" (olhar o tórax, ouvir e sentir o ar saindo) avalia a respiração sem movimentar a vítima.'
  },
  {
    materia: SOC,
    pergunta: 'Em uma queimadura, o correto é:',
    opcoes: ['Passar pasta de dente ou manteiga', 'Estourar as bolhas', 'Resfriar o local com água corrente limpa', 'Arrancar a roupa grudada na pele'],
    correta: 2,
    porque: 'Água corrente limpa resfria e alivia a queimadura. Pasta de dente, manteiga e bolhas estouradas aumentam o risco de infecção.'
  },
  {
    materia: SOC,
    pergunta: 'Para sinalizar o local de um acidente, a sinalização deve começar a uma distância, em passos longos, igual:',
    opcoes: ['A 10 passos, em qualquer via', 'Ao número de veículos envolvidos', 'À metade da velocidade da via', 'À velocidade máxima permitida na via'],
    correta: 3,
    porque: 'Regra prática: em uma via de 80 km/h, comece a sinalizar 80 passos longos antes do acidente. Com chuva, neblina ou curva, aumente a distância.'
  },
  {
    materia: SOC,
    pergunta: 'Diante de uma fratura exposta (osso aparecendo), o socorrista deve:',
    opcoes: ['Cobrir o ferimento com pano limpo e não tentar recolocar o osso', 'Empurrar o osso de volta para dentro', 'Lavar com sabão e esfregar', 'Fazer a vítima andar para testar'],
    correta: 0,
    porque: 'Recolocar o osso causa dor, lesões e infecção. Proteja o ferimento, evite mexer no membro e aguarde o socorro.'
  },
  {
    materia: SOC,
    pergunta: 'Uma vítima pálida, com pele fria, suor e pulso rápido pode estar em estado de choque. O socorrista deve:',
    opcoes: ['Dar bebida alcoólica para aquecê-la', 'Mantê-la deitada, aquecida e acionar o socorro', 'Fazê-la caminhar', 'Oferecer comida'],
    correta: 1,
    porque: 'Manter a vítima deitada e aquecida ajuda a circulação enquanto o socorro especializado não chega. Nunca ofereça bebida ou comida.'
  },

  /* ---------- Meio Ambiente e Cidadania (10) ---------- */
  {
    materia: AMB,
    pergunta: 'Manter o veículo regulado ajuda a:',
    opcoes: ['Poluir mais', 'Gastar mais combustível', 'Reduzir a emissão de poluentes', 'Não faz diferença'],
    correta: 2,
    porque: 'Motor regulado queima melhor o combustível e emite menos poluentes.'
  },
  {
    materia: AMB,
    pergunta: 'O uso da buzina é proibido:',
    opcoes: ['Em toque breve para evitar acidentes', 'Fora das áreas urbanas', 'Durante o dia', 'Entre 22h e 6h'],
    correta: 3,
    porque: 'A buzina só pode ser usada em toque breve, para advertências. Entre 22h e 6h o uso é proibido (Arts. 41 e 227 do CTB).'
  },
  {
    materia: AMB,
    pergunta: 'Jogar lixo pela janela do veículo é:',
    opcoes: ['Infração média, além de prejudicar o meio ambiente', 'Permitido em rodovias', 'Permitido se o lixo for orgânico', 'Apenas falta de educação, sem penalidade'],
    correta: 0,
    porque: 'Atirar objetos ou substâncias do veículo é infração média (Art. 172 do CTB) e polui ruas, rios e acostamentos.'
  },
  {
    materia: AMB,
    pergunta: 'O monóxido de carbono (CO), emitido pelo escapamento, é um gás:',
    opcoes: ['Colorido e inofensivo', 'Incolor, sem cheiro e tóxico', 'Com cheiro forte e inofensivo', 'Que só existe em motores a diesel'],
    correta: 1,
    porque: 'O CO não tem cor nem cheiro, por isso é tão perigoso: em local fechado, pode intoxicar sem que a pessoa perceba.'
  },
  {
    materia: AMB,
    pergunta: 'O óleo lubrificante usado na troca de óleo deve ser:',
    opcoes: ['Jogado no ralo ou bueiro', 'Enterrado no quintal', 'Entregue a um ponto de coleta para reciclagem (rerrefino)', 'Queimado ao ar livre'],
    correta: 2,
    porque: 'Um litro de óleo pode contaminar milhares de litros de água. O óleo usado deve ir para coleta e rerrefino (Resolução CONAMA 362/2005).'
  },
  {
    materia: AMB,
    pergunta: 'O pedestre que já iniciou a travessia na faixa de pedestres:',
    opcoes: ['Deve correr para liberar a via', 'Perde a preferência se o sinal abrir', 'Só tem preferência em vias locais', 'Tem prioridade de passagem'],
    correta: 3,
    porque: 'Os pedestres que estão atravessando na faixa têm prioridade de passagem (Art. 70 do CTB).'
  },
  {
    materia: AMB,
    pergunta: 'Estacionar em vaga reservada a idosos ou pessoas com deficiência sem a credencial é infração:',
    opcoes: ['Gravíssima', 'Leve', 'Média', 'Não é infração por pouco tempo'],
    correta: 0,
    porque: 'É infração gravíssima, com remoção do veículo (Art. 181, XVII e XX, do CTB).'
  },
  {
    materia: AMB,
    pergunta: 'Ao ultrapassar um ciclista, o condutor deve manter distância lateral mínima de:',
    opcoes: ['50 centímetros', '1,5 metro', '3 metros', 'Não há distância mínima'],
    correta: 1,
    porque: 'O CTB exige pelo menos 1,50 m de distância lateral ao passar ou ultrapassar uma bicicleta (Art. 201).'
  },
  {
    materia: AMB,
    pergunta: 'Manter os pneus calibrados corretamente:',
    opcoes: ['Aumenta o consumo de combustível', 'Só importa em viagens longas', 'Reduz o consumo de combustível e o desgaste dos pneus', 'Não tem relação com o consumo'],
    correta: 2,
    porque: 'Pneus murchos aumentam o atrito com o asfalto, o consumo de combustível e as emissões, além de gastarem mais rápido.'
  },
  {
    materia: AMB,
    pergunta: 'O programa federal que estabelece limites de emissão de poluentes para veículos automotores é o:',
    opcoes: ['PROUNI', 'DPVAT', 'RENAVAM', 'PROCONVE'],
    correta: 3,
    porque: 'O PROCONVE (Programa de Controle da Poluição do Ar por Veículos Automotores), criado pelo CONAMA em 1986, limita as emissões dos veículos.'
  }

])(SE.MATERIAS);

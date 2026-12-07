# SimulaSE

Protótipo navegável do redesign do simulador da prova teórica do **DETRAN-SE**, feito para a disciplina de UI/UX da UNIT.

O aluno cria uma conta, inicia um simulado e responde **20 questões sorteadas de um banco de 50**, com cronômetro de 45 minutos. No final, vê a nota, o desempenho por matéria e o gabarito comentado das questões que errou. A cada simulado o sorteio muda.

## Como abrir

Não precisa instalar nada: basta abrir o `index.html` no navegador.

As fontes vêm do Google Fonts. Sem internet, o protótipo funciona com as fontes padrão do sistema.

## Funcionalidades

- Cadastro e login com validação dos campos (só na memória, sem servidor)
- Sorteio de 20 questões entre 50, equilibrado entre as 5 matérias da prova (4 de cada, em ordem aleatória):
  Legislação, Sinalização, Direção Defensiva, Primeiros Socorros e Meio Ambiente e Cidadania
- Cronômetro com aviso aos 5 minutos e ao 1 minuto
- Mapa de questões e opção de marcar uma questão para revisar depois
- Confirmação antes de finalizar se houver questões em branco ou em revisão
- Resultado com aprovação (70%), desempenho por matéria e gabarito comentado
- Acessibilidade: navegação por teclado, foco gerenciado, avisos para leitores de tela e contraste mínimo de 3:1 nos controles

## Link do site 

https://felkip.github.io/SimulaSE/index.html

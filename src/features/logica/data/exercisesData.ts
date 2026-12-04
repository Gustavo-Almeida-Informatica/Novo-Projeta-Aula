import { Exercise } from "../types";

export const EXERCISES_DATA: Exercise[] = [
  // --- LÓGICA E VISUALG: BÁSICO ---
  {
    id: "ex-vg-01",
    kind: "multipla",
    subject: "visualg",
    difficulty: "basico",
    prompt: "Qual das palavras reservadas a seguir marca o início exato da execução dos comandos no Visualg 3.0?",
    options: ["var", "algoritmo", "inicio", "fimalgoritmo"],
    correctIndex: 2,
    explanation: "A seção 'var' apenas declara variáveis. É a palavra 'inicio' que sinaliza para o interpretador onde os comandos executáveis começam.",
    points: 10
  },
  {
    id: "ex-vg-02",
    kind: "vf",
    subject: "logica",
    difficulty: "basico",
    prompt: "No Visualg 3.0, a variável do tipo 'inteiro' aceita números decimais como 3.14 sem gerar erro.",
    answer: false,
    explanation: "Falso! Números com ponto decimal pertencem exclusivamente ao tipo 'real'. O tipo 'inteiro' só aceita números inteiros positivos, negativos ou zero.",
    points: 10
  },
  {
    id: "ex-vg-03",
    kind: "completar",
    subject: "visualg",
    difficulty: "basico",
    prompt: "Complete o comando para ler o nome do usuário a partir do teclado:",
    code: `algoritmo "Leitura"
var
   nome: caractere
inicio
   escreva("Nome: ")
   ____(nome)
fimalgoritmo`,
    accepted: ["leia", "leia(nome)"],
    explanation: "O comando 'leia' recebe o que o usuário digita e guarda na variável indicada.",
    points: 15
  },
  {
    id: "ex-vg-04",
    kind: "erro",
    subject: "visualg",
    difficulty: "basico",
    prompt: "Qual linha contém um erro de sintaxe no código abaixo?",
    code: `1: algoritmo "Soma"
2: var
3:    x, y, total: inteiro
4: inicio
5:    x = 10
6:    y <- 5
7:    total <- x + y
8: fimalgoritmo`,
    options: ["Linha 3", "Linha 5 (usou = em vez de <- para atribuir)", "Linha 6", "Linha 7"],
    correctIndex: 1,
    explanation: "No Visualg, a atribuição de valor é feita com o operador seta '<-' (ou ':='). O sinal '=' simples é um operador relacional de comparação (teste de igualdade).",
    points: 15
  },
  {
    id: "ex-vg-05",
    kind: "multipla",
    subject: "logica",
    difficulty: "basico",
    prompt: "Qual é o resultado da expressão aritmética: 10 + 4 * 2?",
    options: ["28", "18", "24", "14"],
    correctIndex: 1,
    explanation: "Pelas regras de precedência matemática universal, a multiplicação (4 * 2 = 8) é calculada antes da adição. Logo, 10 + 8 = 18.",
    points: 10
  },
  {
    id: "ex-vg-06",
    kind: "multipla",
    subject: "visualg",
    difficulty: "basico",
    prompt: "O que o operador 'mod' (ou %) calcula no Visualg?",
    options: [
      "A divisão real com vírgula",
      "O valor absoluto do número",
      "O resto da divisão inteira entre dois números",
      "A média aritmética ponderada"
    ],
    correctIndex: 2,
    explanation: "O operador 'mod' devolve o resto. Por exemplo, 7 mod 2 resulta em 1 (pois 7 dividido por 2 dá 3 com resto 1).",
    points: 10
  },

  // --- LÓGICA E VISUALG: INTERMEDIÁRIO ---
  {
    id: "ex-vg-07",
    kind: "multipla",
    subject: "visualg",
    difficulty: "intermediario",
    prompt: "Qual estrutura de repetição testa a condição de parada obrigatoriamente no FINAL do laço, garantindo que o bloco rode pelo menos uma vez?",
    options: ["para..de..ate", "enquanto..faca", "repita..ate", "se..entao"],
    correctIndex: 2,
    explanation: "A estrutura 'repita..ate' executa os comandos primeiro e só depois testa a condição no final. Por isso, seu bloco sempre roda ao menos 1 vez.",
    points: 15
  },
  {
    id: "ex-vg-08",
    kind: "completar",
    subject: "visualg",
    difficulty: "intermediario",
    prompt: "Complete a declaração de um vetor com 5 posições de números reais:",
    code: `var
   medias: ____[1..5] de real`,
    accepted: ["vetor", "vetor[1..5] de real"],
    explanation: "No Visualg, arrays unidimensionais são declarados com a palavra reservada 'vetor'.",
    points: 15
  },
  {
    id: "ex-vg-09",
    kind: "vf",
    subject: "visualg",
    difficulty: "intermediario",
    prompt: "Um 'procedimento' no Visualg devolve obrigatoriamente um valor por meio da instrução 'retorne'.",
    answer: false,
    explanation: "Falso! Quem devolve valor com 'retorne' é uma FUNÇÃO. Procedimentos realizam uma rotina de comandos sem retorno direto.",
    points: 15
  },
  {
    id: "ex-vg-10",
    kind: "erro",
    subject: "visualg",
    difficulty: "intermediario",
    prompt: "O que está faltando para que o laço a seguir não entre em loop infinito?",
    code: `c <- 1
enquanto c <= 10 faca
   escreval("Numero: ", c)
fimenquanto`,
    options: [
      "Faltou a instrução fimenquanto",
      "Faltou incrementar a variável contadora: c <- c + 1",
      "A condição deveria usar = em vez de <=",
      "Deveria usar escreva em vez de escreval"
    ],
    correctIndex: 1,
    explanation: "Como a variável 'c' nunca é alterada dentro do laço, ela sempre valerá 1 e '1 <= 10' será eternamente verdadeiro, travando a máquina.",
    points: 20
  },

  // --- HTML: BÁSICO ---
  {
    id: "ex-html-01",
    kind: "multipla",
    subject: "html",
    difficulty: "basico",
    prompt: "Qual tag HTML é utilizada para criar um hiperlink para outra página?",
    options: ["<link>", "<href>", "<a>", "<url>"],
    correctIndex: 2,
    explanation: "A tag âncora <a> (anchor) acompanhada do atributo href é a forma padrão de criar links no HTML. A tag <link> serve para importar arquivos como folhas de estilo no cabeçalho.",
    points: 10
  },
  {
    id: "ex-html-02",
    kind: "completar",
    subject: "html",
    difficulty: "basico",
    prompt: "Complete o atributo fundamental de acessibilidade para descrever a imagem caso ela não carregue:",
    code: `<img src="computador.jpg" ____="Gabinete moderno com iluminação LED">`,
    accepted: ["alt", "alt="],
    explanation: "O atributo 'alt' (texto alternativo) é crucial para leitores de tela e SEO.",
    points: 15
  },
  {
    id: "ex-html-03",
    kind: "vf",
    subject: "html",
    difficulty: "basico",
    prompt: "A tag <br> necessita obrigatoriamente de uma tag de fechamento </br> no padrão moderno do HTML5.",
    answer: false,
    explanation: "Falso! A tag <br> é uma tag vazia (void element) e não possui tag de fechamento.",
    points: 10
  },
  {
    id: "ex-html-04",
    kind: "multipla",
    subject: "html",
    difficulty: "basico",
    prompt: "Qual é a tag recomendada para o título de maior nível hierárquico da página?",
    options: ["<h6>", "<header>", "<h1>", "<title>"],
    correctIndex: 2,
    explanation: "<h1> representa o cabeçalho máximo de conteúdo do documento. <title> fica no <head> e nomeia a aba da janela.",
    points: 10
  },

  // --- HTML: INTERMEDIÁRIO ---
  {
    id: "ex-html-05",
    kind: "multipla",
    subject: "html",
    difficulty: "intermediario",
    prompt: "Qual tag semântica do HTML5 é a mais indicada para envolver a barra de navegação com links do site?",
    options: ["<header>", "<nav>", "<section>", "<aside>"],
    correctIndex: 1,
    explanation: "A tag <nav> (navigation) foi criada especificamente para agrupar blocos de links de navegação.",
    points: 15
  },
  {
    id: "ex-html-06",
    kind: "multipla",
    subject: "html",
    difficulty: "intermediario",
    prompt: "Qual atributo de formulário garante que o usuário não conseguirá enviar os dados com o campo em branco?",
    options: ["disabled", "readonly", "required", "checked"],
    correctIndex: 2,
    explanation: "O atributo 'required' ativa a validação nativa do navegador impedindo o envio de campos vazios.",
    points: 15
  },

  // --- CSS: BÁSICO ---
  {
    id: "ex-css-01",
    kind: "multipla",
    subject: "css",
    difficulty: "basico",
    prompt: "Como selecionamos no CSS um elemento que possui a classe 'destaque'?",
    options: ["#destaque", ".destaque", "destaque", "*destaque"],
    correctIndex: 1,
    explanation: "No CSS, classes são precedidas por um ponto (.destaque). A cerquilha (#) é exclusiva para IDs.",
    points: 10
  },
  {
    id: "ex-css-02",
    kind: "completar",
    subject: "css",
    difficulty: "basico",
    prompt: "Qual propriedade CSS altera a cor do texto de um elemento?",
    code: `h1 {
  ____: #ea580c;
}`,
    accepted: ["color"],
    explanation: "A propriedade 'color' define a cor da fonte, enquanto 'background-color' define a cor do fundo.",
    points: 10
  },
  {
    id: "ex-css-03",
    kind: "vf",
    subject: "css",
    difficulty: "basico",
    prompt: "A propriedade 'margin' controla o espaçamento interno entre o texto e a borda do elemento.",
    answer: false,
    explanation: "Falso! O espaçamento interno é controlado pelo 'padding'. A 'margin' controla o espaço externo fora da borda.",
    points: 10
  },

  // --- CSS: INTERMEDIÁRIO ---
  {
    id: "ex-css-04",
    kind: "multipla",
    subject: "css",
    difficulty: "intermediario",
    prompt: "No Flexbox, qual propriedade alinha os itens ao longo do eixo principal (horizontal quando flex-direction é row)?",
    options: ["align-items", "justify-content", "flex-wrap", "align-content"],
    correctIndex: 1,
    explanation: "'justify-content' alinha no eixo principal (main axis), enquanto 'align-items' alinha no eixo transversal (cross axis).",
    points: 15
  },
  {
    id: "ex-css-05",
    kind: "multipla",
    subject: "css",
    difficulty: "intermediario",
    prompt: "Qual declaração torna uma grade CSS dividida em 3 colunas de larguras idênticas?",
    options: [
      "grid-columns: 3;",
      "grid-template-columns: repeat(3, 1fr);",
      "display: 3-column;",
      "columns: 33% 33% 33%;"
    ],
    correctIndex: 1,
    explanation: "'repeat(3, 1fr)' cria 3 frações idênticas do espaço livre no CSS Grid com alta precisão e responsividade.",
    points: 15
  },
  {
    id: "ex-css-06",
    kind: "multipla",
    subject: "css",
    difficulty: "intermediario",
    prompt: "Qual pseudo-classe é disparada no exato momento em que o usuário passa o cursor do mouse sobre o elemento?",
    options: [":focus", ":active", ":hover", ":visited"],
    correctIndex: 2,
    explanation: "A pseudo-classe ':hover' aplica estilos enquanto o ponteiro do mouse estiver sobre o elemento.",
    points: 15
  }
];

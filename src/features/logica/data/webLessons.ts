import { Lesson } from "../types";

export const HTML_BASICO_LESSONS: Lesson[] = [
  {
    id: "html-b-01",
    track: "html",
    level: "basico",
    title: "1. O que é HTML?",
    objective: "Compreender o papel do HTML como a linguagem de marcação que estrutura a World Wide Web.",
    explanation: [
      "HTML significa HyperText Markup Language (Linguagem de Marcação de Hipertexto).",
      "Ele não é uma linguagem de programação com variáveis e laços, mas sim uma linguagem de marcação: ela informa ao navegador o que é um título, o que é um parágrafo, uma imagem ou um link.",
      "O HTML fornece o esqueleto (a anatomia) de qualquer página da internet."
    ],
    code: `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8">
    <title>Primeira Pagina</title>
  </head>
  <body>
    <h1>Ola, Mundo!</h1>
    <p>Este e o meu primeiro documento HTML no Projeta Aula.</p>
  </body>
</html>`,
    css: `body {
  font-family: sans-serif;
  padding: 20px;
  background-color: #0f172a;
  color: #f8fafc;
}
h1 {
  color: #f97316;
}`,
    codeParts: [
      {
        code: "<!DOCTYPE html>",
        explanation: "Informa ao navegador que este documento segue a especificação moderna do HTML5."
      },
      {
        code: "<html lang=\"pt-BR\">",
        explanation: "Elemento raiz de toda a página, definindo o idioma como português do Brasil."
      },
      {
        code: "<body>",
        explanation: "Contém todo o conteúdo visível para a pessoa que visita o site."
      }
    ],
    expectedOutput: "Título 'Ola, Mundo!' na cor laranja e parágrafo explicativo em fundo escuro.",
    exercise: {
      prompt: "Adicione um segundo parágrafo abaixo dizendo 'Estou aprendendo desenvolvimento web!'",
      starterCode: `<!DOCTYPE html>
<html lang="pt-BR">
  <head><meta charset="UTF-8"><title>Exercicio</title></head>
  <body>
    <h1>Meu Site</h1>
    <p>Primeiro paragrafo.</p>
  </body>
</html>`,
      solution: `<!DOCTYPE html>
<html lang="pt-BR">
  <head><meta charset="UTF-8"><title>Exercicio</title></head>
  <body>
    <h1>Meu Site</h1>
    <p>Primeiro paragrafo.</p>
    <p>Estou aprendendo desenvolvimento web!</p>
  </body>
</html>`
    }
  },
  {
    id: "html-b-02",
    track: "html",
    level: "basico",
    title: "2. Como Funciona uma Página Web?",
    objective: "Entender o ciclo de requisição cliente-servidor e a renderização no navegador.",
    explanation: [
      "Quando você digita um endereço (URL) no navegador, ele faz uma requisição HTTP para um servidor.",
      "O servidor responde enviando três tipos de arquivos:",
      "1. HTML: o esqueleto e os textos da página.",
      "2. CSS: a aparência visual, cores e layout.",
      "3. JavaScript: as interações dinâmicas e o comportamento.",
      "O navegador então processa o HTML e desenha (renderiza) os elementos na tela."
    ],
    code: `<article>
  <h2>Como a Web Funciona</h2>
  <p><strong>Cliente (Navegador):</strong> Pede a pagina.</p>
  <p><strong>Servidor:</strong> Envia o HTML, CSS e imagens.</p>
</article>`,
    css: `article {
  background: #1e293b;
  padding: 24px;
  border-radius: 12px;
  border-left: 4px solid #38bdf8;
  color: #f1f5f9;
}
strong { color: #38bdf8; }`,
    codeParts: [
      {
        code: "<strong>Cliente (Navegador):</strong>",
        explanation: "A tag <strong> destaca termos com forte importância semântica e visual (negrito)."
      }
    ],
    expectedOutput: "Cartão escuro com borda azul ciano destacando os papéis do cliente e servidor.",
    exercise: {
      prompt: "Adicione uma terceira linha destacando o papel do 'Banco de Dados: Guarda os dados dos usuarios'.",
      solution: `<article>
  <h2>Como a Web Funciona</h2>
  <p><strong>Cliente (Navegador):</strong> Pede a pagina.</p>
  <p><strong>Servidor:</strong> Envia o HTML, CSS e imagens.</p>
  <p><strong>Banco de Dados:</strong> Guarda os dados dos usuarios.</p>
</article>`
    }
  },
  {
    id: "html-b-03",
    track: "html",
    level: "basico",
    title: "3. Estrutura Básica de um Documento HTML",
    objective: "Conhecer a divisão entre o cabeçalho técnico (<head>) e o corpo visível (<body>).",
    explanation: [
      "Um documento HTML sempre é dividido em duas partes fundamentais:",
      "• <head>: Metadados, título da aba (<title>), conjunto de caracteres (<meta charset='UTF-8'>) e links para arquivos CSS externos. Nada daqui aparece diretamente na página.",
      "• <body>: Onde fica tudo o que o usuário enxerga e interage (títulos, textos, botões, formulários, rodapés)."
    ],
    code: `<!DOCTYPE html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8">
    <title>Estrutura Basica</title>
  </head>
  <body>
    <header>
      <h1>Portal de Tecnologia</h1>
    </header>
    <main>
      <p>Conteudo principal da pagina.</p>
    </main>
  </body>
</html>`,
    css: `body { background: #0b0f17; color: #e2e8f0; font-family: sans-serif; padding: 20px; }
h1 { color: #f59e0b; }`,
    codeParts: [
      {
        code: "<title>Estrutura Basica</title>",
        explanation: "Texto que dá nome à aba do navegador e ao resultado nos motores de busca."
      }
    ],
    expectedOutput: "Página com cabeçalho h1 âmbar e conteúdo principal.",
    exercise: {
      prompt: "Adicione uma tag <footer> com o texto '© 2026 Projeta Aula' logo abaixo da tag </main>.",
      solution: `<!DOCTYPE html>
<html lang="pt-BR">
  <head><meta charset="UTF-8"><title>Estrutura</title></head>
  <body>
    <main><p>Conteudo.</p></main>
    <footer><p>© 2026 Projeta Aula</p></footer>
  </body>
</html>`
    }
  },
  {
    id: "html-b-04",
    track: "html",
    level: "basico",
    title: "4. Tags e Elementos",
    objective: "Entender como as tags abrem, contêm texto/filhos e fecham na árvore DOM.",
    explanation: [
      "A maioria das tags no HTML funciona em pares: uma tag de abertura (<tag>) e uma tag de fechamento (</tag>).",
      "O conjunto completo formado pela tag de abertura, o conteúdo interno e a tag de fechamento é chamado de ELEMENTO HTML.",
      "Existem também tags chamadas de 'vazias' ou 'auto-fecháveis' que não possuem tag de fechamento, como <img>, <br> e <input>."
    ],
    code: `<p>Este e um <em>paragrafo com enfase</em> e uma tag de <strong>destaque forte</strong>.</p>`,
    css: `p { font-size: 18px; color: #cbd5e1; background: #1e293b; padding: 16px; border-radius: 8px; }
em { color: #38bdf8; font-style: italic; }
strong { color: #f97316; }`,
    codeParts: [
      {
        code: "<em>paragrafo com enfase</em>",
        explanation: "Elemento de ênfase (itálico semântico)."
      }
    ],
    expectedOutput: "Parágrafo estilizado com termos em itálico azul e negrito laranja.",
    exercise: {
      prompt: "Escreva um parágrafo que contenha a palavra 'importante' dentro de uma tag <strong>.",
      solution: `<p>Aprender logica e <strong>importante</strong> para a carreira.</p>`
    }
  },
  {
    id: "html-b-05",
    track: "html",
    level: "basico",
    title: "5. Títulos: h1 até h6",
    objective: "Aplicar a hierarquia correta de títulos para acessibilidade e clareza.",
    explanation: [
      "O HTML fornece 6 níveis de cabeçalhos de conteúdo: de <h1> (mais importante) até <h6> (menos importante).",
      "Regra de ouro de SEO e acessibilidade: cada página deve ter preferencialmente apenas um único <h1> principal.",
      "Nunca escolha uma tag de título apenas pelo tamanho da letra (o tamanho é controlado com CSS). Escolha pela importância do assunto!"
    ],
    code: `<h1>Título Principal (H1)</h1>
<h2>Subtítulo de Seção (H2)</h2>
<h3>Tópico Específico (H3)</h3>
<h4>Subtópico Detalhado (H4)</h4>`,
    css: `body { background: #0f172a; color: #f8fafc; font-family: sans-serif; padding: 20px; }
h1 { color: #ea580c; border-bottom: 2px solid #ea580c; padding-bottom: 6px; }
h2 { color: #f59e0b; }
h3 { color: #38bdf8; }
h4 { color: #94a3b8; }`,
    codeParts: [
      {
        code: "<h1>Título Principal (H1)</h1>",
        explanation: "O título máximo da página."
      }
    ],
    expectedOutput: "Escala visual descendente com 4 níveis de títulos coloridos.",
    exercise: {
      prompt: "Crie um h1 com 'Hardware do Computador' e dois h2: 'Processador' e 'Memória RAM'.",
      solution: `<h1>Hardware do Computador</h1>
<h2>Processador</h2>
<h2>Memória RAM</h2>`
    }
  },
  {
    id: "html-b-06",
    track: "html",
    level: "basico",
    title: "6. Parágrafos e Formatação de Texto",
    objective: "Organizar blocos textuais legíveis usando a tag <p> e formatações auxiliares.",
    explanation: [
      "A tag <p> representa um parágrafo. O navegador adiciona automaticamente espaçamento acima e abaixo de cada parágrafo.",
      "Tags auxiliares úteis de formatação:",
      "• <mark> : Destaca o texto como um marca-texto amarelo.",
      "• <small> : Reduz levemente o tamanho da fonte (termos, avisos legais).",
      "• <del> e <ins> : Texto riscado e texto inserido (útil em promoções de preços)."
    ],
    code: `<p>Curso Técnico de Informática no Projeta Aula.</p>
<p>De <del>R$ 150,00</del> por <mark>GRATUITO</mark> para toda a comunidade!</p>
<p><small>* Certificado incluso na conclusão.</small></p>`,
    css: `body { background: #111827; color: #e5e7eb; font-family: sans-serif; padding: 20px; }
mark { background: #f59e0b; color: #000; padding: 2px 6px; border-radius: 4px; font-weight: bold; }
del { color: #ef4444; }`,
    codeParts: [
      {
        code: "<mark>GRATUITO</mark>",
        explanation: "Aplica destaque visual e semântico de relevância imediata."
      }
    ],
    expectedOutput: "Texto informativo com preço riscado em vermelho e selo GRATUITO em marca-texto.",
    exercise: {
      prompt: "Crie um parágrafo que use a tag <mark> para destacar a palavra 'Sucesso'.",
      solution: `<p>Com dedicação aos estudos, seu <mark>Sucesso</mark> e garantido!</p>`
    }
  },
  {
    id: "html-b-07",
    track: "html",
    level: "basico",
    title: "7. Quebras de Linha (br) e Divisórias (hr)",
    objective: "Controlar quebras manuais e divisões temáticas de conteúdo.",
    explanation: [
      "No HTML, teclar Enter no editor de código NÃO pula linha na tela do navegador (espaços múltiplos viram um só).",
      "Para quebrar uma linha dentro de um mesmo parágrafo, usamos a tag vazia <br>.",
      "Para criar uma divisória horizontal que separa blocos ou assuntos diferentes, usamos <hr>."
    ],
    code: `<p>Avenida das Tecnologias, 1000<br>
Bairro Silicon Valley<br>
CEP 12345-000</p>
<hr>
<p>Atendimento de segunda a sexta, das 8h as 18h.</p>`,
    css: `body { background: #1e293b; color: #f1f5f9; font-family: sans-serif; padding: 20px; }
hr { border: 0; height: 1px; background: #475569; margin: 16px 0; }`,
    codeParts: [
      {
        code: "<br>",
        explanation: "Força o texto seguinte a descer para a linha inferior imediata."
      },
      {
        code: "<hr>",
        explanation: "Cria uma régua horizontal de separação de tópicos."
      }
    ],
    expectedOutput: "Bloco de endereço com quebras de linha e separador horizontal.",
    exercise: {
      prompt: "Escreva duas linhas de poesia separadas por uma tag <br>.",
      solution: `<p>O codigo roda devagar,<br>ate o bug eu encontrar.</p>`
    }
  },
  {
    id: "html-b-08",
    track: "html",
    level: "basico",
    title: "8. Links e Hiperlinks (a href)",
    objective: "Conectar páginas e navegar pela internet com âncoras e atributos.",
    explanation: [
      "A tag <a> (âncora) cria hiperlinks para outros sites, outras páginas do mesmo site ou seções internas.",
      "O atributo obrigatório 'href' define o endereço de destino (URL).",
      "O atributo target='_blank' faz o link abrir em uma nova aba do navegador.",
      "Quando usar target='_blank', adicione sempre rel='noopener noreferrer' por segurança e desempenho."
    ],
    code: `<p>Conheca o nosso parceiro de ensino:</p>
<a href="https://code.visualstudio.com" target="_blank" rel="noopener noreferrer">
  Baixar Visual Studio Code
</a>`,
    css: `body { background: #0f172a; color: #f8fafc; font-family: sans-serif; padding: 20px; }
a {
  display: inline-block;
  padding: 10px 18px;
  background: #ea580c;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: bold;
}
a:hover { background: #c2410c; }`,
    codeParts: [
      {
        code: "href=\"https://code.visualstudio.com\"",
        explanation: "Destino absoluto do link externo."
      },
      {
        code: "target=\"_blank\"",
        explanation: "Instrui o navegador a abrir a página em uma nova aba."
      }
    ],
    expectedOutput: "Botão estilizado laranja clicável que leva para o download do VS Code.",
    exercise: {
      prompt: "Crie um link apontando para 'https://visualstudio.microsoft.com' com o texto 'Visual Studio Community'.",
      solution: `<a href="https://visualstudio.microsoft.com" target="_blank" rel="noopener noreferrer">Visual Studio Community</a>`
    }
  },
  {
    id: "html-b-09",
    track: "html",
    level: "basico",
    title: "9. Imagens (img src, alt)",
    objective: "Inserir imagens com boas práticas de acessibilidade e responsividade.",
    explanation: [
      "A tag <img> é vazia (não possui fechamento).",
      "Dois atributos são essenciais:",
      "• src: o caminho do arquivo (URL externa ou caminho relativo local).",
      "• alt: texto alternativo descritivo. Ele é lido por leitores de tela para pessoas com deficiência visual e exibido se a imagem falhar ao carregar."
    ],
    code: `<figure>
  <img src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&auto=format&fit=crop&q=60" alt="Notebook aberto sobre uma mesa de trabalho com linhas de codigo na tela">
  <figcaption>Ambiente de desenvolvimento web moderno.</figcaption>
</figure>`,
    css: `body { background: #0b0f17; color: #94a3b8; font-family: sans-serif; padding: 20px; }
figure { margin: 0; max-width: 400px; }
img { width: 100%; height: auto; border-radius: 12px; display: block; border: 1px solid #334155; }
figcaption { font-size: 13px; text-align: center; margin-top: 8px; }`,
    codeParts: [
      {
        code: "alt=\"Notebook aberto sobre uma mesa de trabalho com linhas de codigo na tela\"",
        explanation: "Descrição rica e acessível do conteúdo visual da imagem."
      }
    ],
    expectedOutput: "Fotografia nítida de notebook com código e legenda centralizada.",
    exercise: {
      prompt: "Escreva uma tag <img> com src='foto.jpg' e texto alternativo 'Logotipo oficial do Projeta Aula'.",
      solution: `<img src="foto.jpg" alt="Logotipo oficial do Projeta Aula">`
    }
  },
  {
    id: "html-b-10",
    track: "html",
    level: "basico",
    title: "10. Listas Ordenadas (ol) e Não Ordenadas (ul)",
    objective: "Estruturar itens em tópicos numerados ou marcadores de bolinhas.",
    explanation: [
      "• <ul> (Unordered List): lista com marcadores (bullets), usada quando a ordem dos itens não importa.",
      "• <ol> (Ordered List): lista numerada (1, 2, 3...), usada quando a sequência cronológica ou hierárquica é indispensável (ex: passos de uma receita).",
      "Cada item dentro de qualquer lista deve ser envolvido pela tag <li> (List Item)."
    ],
    code: `<h3>Passos para Montar o Algoritmo (Ordenada)</h3>
<ol>
  <li>Entender o problema</li>
  <li>Declarar as variáveis</li>
  <li>Escrever a lógica no início</li>
  <li>Testar com o botão Executar</li>
</ol>

<h3>Linguagens Populares (Não Ordenada)</h3>
<ul>
  <li>Portugol / Visualg</li>
  <li>HTML & CSS</li>
  <li>JavaScript</li>
  <li>Python</li>
</ul>`,
    css: `body { background: #0f172a; color: #f1f5f9; font-family: sans-serif; padding: 20px; }
h3 { color: #f59e0b; margin-top: 16px; }
ol, ul { padding-left: 24px; line-height: 1.8; }
li::marker { color: #38bdf8; }`,
    codeParts: [
      {
        code: "<ol> ... </ol>",
        explanation: "Gera a numeração sequencial automática."
      },
      {
        code: "<li>Entender o problema</li>",
        explanation: "Elemento de item individual da lista."
      }
    ],
    expectedOutput: "Duas listas estilizadas: uma ordenada (1, 2, 3, 4) e outra com marcadores azuis.",
    exercise: {
      prompt: "Crie uma lista não ordenada (ul) com 3 componentes de hardware: Placa-Mãe, Processador e Memória RAM.",
      solution: `<ul>
  <li>Placa-Mãe</li>
  <li>Processador</li>
  <li>Memória RAM</li>
</ul>`
    }
  },
  {
    id: "html-b-11",
    track: "html",
    level: "basico",
    title: "11. Tabelas (table, tr, th, td)",
    objective: "Apresentar dados tabulares organizados em colunas e linhas.",
    explanation: [
      "Tabelas devem ser usadas exclusivamente para exibir dados tabulares (nunca para criar o layout da página):",
      "• <table> : Container principal da tabela.",
      "• <tr> (Table Row) : Cria uma linha.",
      "• <th> (Table Header) : Célula de cabeçalho em negrito centralizado.",
      "• <td> (Table Data) : Célula comum de dado da tabela."
    ],
    code: `<table>
  <thead>
    <tr>
      <th>Componente</th>
      <th>Função Principal</th>
      <th>Tipo</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>CPU</td>
      <td>Cálculos e instruções</td>
      <td>Processamento</td>
    </tr>
    <tr>
      <td>RAM</td>
      <td>Armazenamento volátil temporário</td>
      <td>Memória</td>
    </tr>
    <tr>
      <td>SSD NVMe</td>
      <td>Armazenamento permanente veloz</td>
      <td>Armazenamento</td>
    </tr>
  </tbody>
</table>`,
    css: `table { width: 100%; border-collapse: collapse; background: #1e293b; color: #f8fafc; font-family: sans-serif; border-radius: 8px; overflow: hidden; }
th, td { padding: 12px 16px; text-align: left; border-bottom: 1px solid #334155; }
th { background: #0f172a; color: #f59e0b; font-weight: bold; }
tr:hover { background: #334155; }`,
    codeParts: [
      {
        code: "border-collapse: collapse;",
        explanation: "Regra CSS fundamental que une as bordas das células em linhas simples e elegantes."
      }
    ],
    expectedOutput: "Tabela moderna escura com cabeçalho âmbar e realce de linha ao passar o mouse.",
    exercise: {
      prompt: "Monte uma tabela simples com uma linha de cabeçalho (Aluno, Nota) e uma linha de dados (Carlos, 9.5).",
      solution: `<table>
  <tr><th>Aluno</th><th>Nota</th></tr>
  <tr><td>Carlos</td><td>9.5</td></tr>
</table>`
    }
  },
  {
    id: "html-b-12",
    track: "html",
    level: "basico",
    title: "12. Formulários (form)",
    objective: "Coletar informações inseridas pelos visitantes para envio ao servidor.",
    explanation: [
      "A tag <form> delimita a área onde os campos de entrada, seleções e botões de envio ficam agrupados.",
      "Atributos fundamentais:",
      "• action: URL para onde os dados serão enviados.",
      "• method: método HTTP de envio, quase sempre 'POST' para dados confidenciais ou cadastros, ou 'GET' para buscas públicas."
    ],
    code: `<form action="/enviar" method="POST">
  <p>Formulário de Contato Projeta Aula</p>
  <button type="submit">Enviar Mensagem</button>
</form>`,
    css: `form { background: #1e293b; padding: 20px; border-radius: 8px; color: white; font-family: sans-serif; }
button { background: #ea580c; color: white; padding: 8px 16px; border: 0; border-radius: 6px; font-weight: bold; cursor: pointer; }`,
    codeParts: [
      {
        code: "method=\"POST\"",
        explanation: "Envia os dados no corpo da requisição sem expor parâmetros na URL."
      }
    ],
    expectedOutput: "Caixa de formulário com botão de envio.",
    exercise: {
      prompt: "Crie a tag <form> com action='/cadastrar' e method='POST'.",
      solution: `<form action="/cadastrar" method="POST"></form>`
    }
  },
  {
    id: "html-b-13",
    track: "html",
    level: "basico",
    title: "13. Campos de Entrada (input)",
    objective: "Utilizar tipos de input específicos como text, email, number e password.",
    explanation: [
      "A tag <input> aceita múltiplos tipos através do atributo 'type':",
      "• type='text' : texto simples (ex: nome).",
      "• type='email' : valida automaticamente formato de e-mail (ex: nome@dominio.com).",
      "• type='password' : oculta os caracteres digitados com pontinhos.",
      "• type='number' : aceita apenas números e permite definir min e max.",
      "Sempre use a tag <label> associada com 'for' e 'id' para que clicar no texto foque o campo!"
    ],
    code: `<form class="campo-grupo">
  <div>
    <label for="nome">Nome Completo:</label>
    <input type="text" id="nome" placeholder="Digite seu nome">
  </div>
  <div>
    <label for="email">E-mail Educacional:</label>
    <input type="email" id="email" placeholder="aluno@projetaaula.com">
  </div>
</form>`,
    css: `body { background: #0b0f17; color: #f8fafc; font-family: sans-serif; padding: 20px; }
.campo-grupo div { margin-bottom: 12px; }
label { display: block; font-size: 13px; color: #94a3b8; margin-bottom: 4px; }
input { width: 100%; max-width: 320px; padding: 8px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: white; }
input:focus { border-color: #ea580c; outline: none; }`,
    codeParts: [
      {
        code: "for=\"nome\" e id=\"nome\"",
        explanation: "Conecta o rótulo ao campo de texto correspondente, garantindo acessibilidade."
      }
    ],
    expectedOutput: "Dois campos de formulário escuros elegantes com rótulos e foco na cor laranja.",
    exercise: {
      prompt: "Crie um campo com label 'Idade:' e um input do tipo 'number' com id 'idade'.",
      solution: `<div>
  <label for="idade">Idade:</label>
  <input type="number" id="idade" min="1" max="120">
</div>`
    }
  },
  {
    id: "html-b-14",
    track: "html",
    level: "basico",
    title: "14. Botões (button, submit)",
    objective: "Criar botões de envio, reset e ações interativas.",
    explanation: [
      "A tag <button> é o elemento correto para disparar ações interativas ou submeter formulários:",
      "• type='submit' : envia os dados do formulário.",
      "• type='reset' : limpa todos os campos do formulário para o estado inicial.",
      "• type='button' : botão comum neutro, ideal para ser acionado com JavaScript."
    ],
    code: `<div class="acoes">
  <button type="button" class="btn-secundario">Cancelar</button>
  <button type="submit" class="btn-primario">Confirmar Matricula</button>
</div>`,
    css: `body { background: #0f172a; padding: 20px; font-family: sans-serif; }
.acoes { display: flex; gap: 12px; }
button { padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; border: 0; }
.btn-primario { background: #ea580c; color: white; }
.btn-secundario { background: #334155; color: #cbd5e1; }
button:hover { opacity: 0.9; }`,
    codeParts: [
      {
        code: "class=\"btn-primario\"",
        explanation: "Permite aplicar estilos CSS específicos ao botão de maior destaque."
      }
    ],
    expectedOutput: "Dois botões lado a lado: um cinza secundário e um laranja de ação principal.",
    exercise: {
      prompt: "Escreva um botão com type='submit' e o texto 'Salvar Projeto'.",
      solution: `<button type="submit">Salvar Projeto</button>`
    }
  },
  {
    id: "html-b-15",
    track: "html",
    level: "basico",
    title: "15. Atributos HTML (id, class, title, target)",
    objective: "Adicionar propriedades e identificadores aos elementos HTML.",
    explanation: [
      "Atributos são palavras especiais dentro da tag de abertura que configuram seu comportamento:",
      "• id : Identificador ÚNICO na página inteira (como o CPF do elemento). Usado para âncoras e scripts específicos.",
      "• class : Identificador compartilhado por múltiplos elementos (como uma categoria de estilo).",
      "• title : Exibe uma caixinha de dica (tooltip nativo) quando o mouse passa por cima."
    ],
    code: `<p id="aviso-principal" class="alerta destaque" title="Clique para mais detalhes">
  Aviso: As inscricoes para a maratona de logica estao abertas!
</p>`,
    css: `body { background: #0f172a; padding: 20px; font-family: sans-serif; }
.alerta { padding: 14px 18px; border-radius: 8px; font-size: 14px; }
.destaque { background: #78350f; color: #fef3c7; border: 1px solid #f59e0b; }`,
    codeParts: [
      {
        code: "class=\"alerta destaque\"",
        explanation: "Aplica duas classes CSS simultâneas no mesmo elemento separadas por espaço."
      }
    ],
    expectedOutput: "Caixa de aviso estilizada em tons dourados/âmbar com dica flutuante.",
    exercise: {
      prompt: "Crie uma tag div com o atributo id='card-perfil' e a classe 'cartao'.",
      solution: `<div id="card-perfil" class="cartao">Perfil</div>`
    }
  },
  {
    id: "html-b-16",
    track: "html",
    level: "basico",
    title: "16. Organização e Boas Práticas de Código",
    objective: "Praticar indentação limpa, fechamento rigoroso de tags e estruturação legível.",
    explanation: [
      "Código limpo é a marca de um desenvolvedor profissional:",
      "1. Indentação consistente: dê 2 espaços de recuo para cada nível hierárquico dentro de outra tag.",
      "2. Fechamento rigoroso de todas as tags.",
      "3. Letras minúsculas nos nomes das tags e atributos.",
      "4. Aspas duplas em todos os valores de atributos (ex: class=\"item\")."
    ],
    code: `<div class="card-usuario">
  <div class="card-topo">
    <span class="badge">Estudante</span>
  </div>
  <div class="card-corpo">
    <h3>Guilherme Santos</h3>
    <p>Curso Tecnico em Informatica</p>
  </div>
</div>`,
    css: `body { background: #0b0f17; font-family: sans-serif; padding: 20px; }
.card-usuario { max-width: 280px; background: #1e293b; border-radius: 12px; border: 1px solid #334155; padding: 16px; color: white; }
.badge { background: #059669; color: #d1fae5; font-size: 11px; padding: 3px 8px; border-radius: 20px; font-weight: bold; }
h3 { margin: 12px 0 4px; color: #f8fafc; }
p { margin: 0; font-size: 13px; color: #94a3b8; }`,
    codeParts: [
      {
        code: "class=\"badge\"",
        explanation: "Etiqueta verde indicando o papel do usuário no sistema."
      }
    ],
    expectedOutput: "Cartão de usuário bem alinhado com tag verde e tipografia organizada.",
    exercise: {
      prompt: "Indente corretamente uma tag <ul> que contenha dois itens <li>.",
      solution: `<ul>
  <li>Item A</li>
  <li>Item B</li>
</ul>`
    }
  }
];

export const HTML_INTERMEDIARIO_LESSONS: Lesson[] = [
  {
    id: "html-i-01",
    track: "html",
    level: "intermediario",
    title: "1. HTML Semântico",
    objective: "Substituir divs genéricas por tags com significado real para humanos, robôs de busca e leitores de tela.",
    explanation: [
      "No HTML antigo, tudo era construído usando <div> e <span>. Isso funciona visualmente, mas não diz nada sobre o que o conteúdo realmente é.",
      "O HTML5 introduziu tags semânticas para dar significado estrutural:",
      "• <header> : cabeçalho da página ou de um artigo.",
      "• <nav> : bloco de links de navegação principal.",
      "• <main> : conteúdo central e exclusivo da página.",
      "• <section> : seção temática agrupando conteúdos correlatos.",
      "• <article> : publicação independente que faz sentido por si só (notícia, post, card).",
      "• <aside> : conteúdo lateral ou complementar (sidebar).",
      "• <footer> : rodapé com dados de contato, direitos autorais e links secundários."
    ],
    code: `<header>
  <h1>Projeta Aula Tech</h1>
  <nav>
    <a href="#cursos">Cursos</a> |
    <a href="#lab">Laboratório</a>
  </nav>
</header>
<main>
  <section>
    <h2>Destaques de Aprendizado</h2>
    <p>Aprenda lógica de programação de forma visual e intuitiva.</p>
  </section>
</main>
<footer>
  <p>© 2026 Projeta Aula. Todos os direitos reservados.</p>
</footer>`,
    css: `body { background: #0f172a; color: #f8fafc; font-family: sans-serif; padding: 20px; }
header, footer { background: #1e293b; padding: 16px; border-radius: 8px; }
main { margin: 16px 0; padding: 16px; background: #111827; border-radius: 8px; border: 1px solid #334155; }
nav a { color: #f59e0b; text-decoration: none; font-weight: bold; }`,
    codeParts: [
      {
        code: "<header> e <footer>",
        explanation: "Demarcam explicitamente o topo e a base da arquitetura da página."
      }
    ],
    expectedOutput: "Layout semântico completo dividido em header, main, section e footer.",
    exercise: {
      prompt: "Estruture uma página contendo um <header>, um <main> com <p>Ola</p> e um <footer>.",
      solution: `<header><h1>Meu Site</h1></header>
<main><p>Ola</p></main>
<footer><p>Fim</p></footer>`
    }
  },
  {
    id: "html-i-02",
    track: "html",
    level: "intermediario",
    title: "2. header, main, section e footer",
    objective: "Construir a espinha dorsal de uma landing page profissional.",
    explanation: [
      "A combinação dessas 4 tags cria a espinha dorsal de 99% das páginas modernas na web.",
      "Regra prática:",
      "• Nunca coloque mais de um <main> visível por página.",
      "• Uma <section> deve quase sempre ter um título próprio (h2 ou h3) para definir seu tema."
    ],
    code: `<main class="site-container">
  <section class="hero-section">
    <h2>Aprenda Informatica do Zero</h2>
    <p>Cursos 100% gratuitos para transformar sua carreira técnica.</p>
  </section>
</main>`,
    css: `body { background: #0a0c10; padding: 20px; font-family: sans-serif; }
.hero-section {
  background: linear-gradient(135deg, #ea580c 0%, #d97706 100%);
  padding: 36px;
  border-radius: 16px;
  color: white;
  text-align: center;
}
.hero-section h2 { margin: 0 0 10px; font-size: 28px; }
.hero-section p { margin: 0; opacity: 0.95; }`,
    codeParts: [
      {
        code: "class=\"hero-section\"",
        explanation: "Seção de impacto visual inicial da página (hero banner)."
      }
    ],
    expectedOutput: "Hero banner chamativo em gradiente laranja/âmbar.",
    exercise: {
      prompt: "Crie uma <section> com classe 'servicos' e um título <h2> 'Nossos Modulos'.",
      solution: `<section class="servicos">
  <h2>Nossos Modulos</h2>
</section>`
    }
  },
  {
    id: "html-i-03",
    track: "html",
    level: "intermediario",
    title: "3. nav e article",
    objective: "Organizar barras de navegação com menus acessíveis e cartões de posts independentes.",
    explanation: [
      "• <nav> : Indica um bloco que contém links essenciais para navegação no site ou na página atual.",
      "• <article> : Usado para um bloco independente que poderia ser distribuído sozinho (por exemplo em um feed RSS ou compartilhado em redes sociais), como uma notícia, uma postagem de blog ou a ficha de um produto."
    ],
    code: `<article class="post-card">
  <header>
    <span class="categoria">LÓGICA</span>
    <h3>Como dominar laços de repetição</h3>
    <small>Publicado em 10 de Março de 2026</small>
  </header>
  <p>Entenda quando usar para, enquanto ou repita em seus algoritmos.</p>
  <a href="#ler" class="link-leitura">Ler artigo completo →</a>
</article>`,
    css: `body { background: #0f172a; font-family: sans-serif; padding: 20px; }
.post-card { background: #1e293b; padding: 20px; border-radius: 12px; max-width: 380px; color: #f1f5f9; border: 1px solid #334155; }
.categoria { color: #f59e0b; font-size: 11px; font-weight: bold; letter-spacing: 1px; }
.post-card h3 { margin: 6px 0; color: #f8fafc; }
small { color: #64748b; display: block; margin-bottom: 12px; }
.link-leitura { color: #38bdf8; text-decoration: none; font-weight: bold; font-size: 14px; }`,
    codeParts: [
      {
        code: "<article class=\"post-card\">",
        explanation: "Demarca a postagem como unidade de informação completa e autônoma."
      }
    ],
    expectedOutput: "Cartão de artigo jornalístico/educativo bem diagramado.",
    exercise: {
      prompt: "Crie uma tag <nav> contendo três links: Início, Sobre e Contato.",
      solution: `<nav>
  <a href="/">Início</a>
  <a href="/sobre">Sobre</a>
  <a href="/contato">Contato</a>
</nav>`
    }
  },
  {
    id: "html-i-04",
    track: "html",
    level: "intermediario",
    title: "4. Formulários Avançados (select, textarea, datalist)",
    objective: "Coletar textos longos, opções em listas suspensas e sugestões dinâmicas.",
    explanation: [
      "Além dos campos básicos de input, formulários avançados utilizam:",
      "• <textarea> : Campo de texto de múltiplas linhas para mensagens ou comentários.",
      "• <select> e <option> : Menu suspenso (dropdown) para escolher uma entre várias alternativas.",
      "• <fieldset> e <legend> : Agrupamento visual e semântico de blocos de campos com uma legenda explicativa.",
      "• <datalist> : Fornece sugestões de autopreenchimento enquanto a pessoa digita em um input."
    ],
    code: `<form>
  <fieldset>
    <legend>Escolha seu Módulo de Interesse</legend>
    <label for="modulo">Módulo:</label>
    <select id="modulo">
      <option value="vg">Lógica com Visualg 3.0</option>
      <option value="web">HTML5 e CSS3 Moderno</option>
      <option value="hw">Montagem e Manutenção</option>
    </select>

    <label for="obs" style="margin-top: 12px;">Comentários ou dúvidas:</label>
    <textarea id="obs" rows="3" placeholder="Escreva aqui..."></textarea>
  </fieldset>
</form>`,
    css: `body { background: #0f172a; color: #f8fafc; font-family: sans-serif; padding: 20px; }
fieldset { border: 1px solid #334155; border-radius: 8px; padding: 16px; }
legend { color: #f59e0b; padding: 0 8px; font-weight: bold; }
label { display: block; font-size: 13px; color: #94a3b8; margin-bottom: 4px; }
select, textarea { width: 100%; padding: 8px 12px; background: #1e293b; border: 1px solid #475569; border-radius: 6px; color: white; }`,
    codeParts: [
      {
        code: "<fieldset> e <legend>",
        explanation: "Agrupa semanticamente opções relacionadas dentro do formulário."
      }
    ],
    expectedOutput: "Caixa agrupada com seletor suspenso e área de texto multilinha.",
    exercise: {
      prompt: "Crie um <textarea> com id='mensagem' e placeholder='Digite seu recado'.",
      solution: `<textarea id="mensagem" placeholder="Digite seu recado"></textarea>`
    }
  },
  {
    id: "html-i-05",
    track: "html",
    level: "intermediario",
    title: "5. Validação Nativa de Campos",
    objective: "Garantir a integridade dos dados diretamente no navegador sem precisar de JavaScript.",
    explanation: [
      "O HTML5 valida campos automaticamente antes de enviar o formulário:",
      "• required : Torna o preenchimento obrigatório.",
      "• minlength e maxlength : Limita o número mínimo e máximo de caracteres.",
      "• min e max : Define limites para valores numéricos ou datas.",
      "• pattern : Valida através de expressões regulares (regex), como CPF ou CEP."
    ],
    code: `<form>
  <label for="cep">CEP (apenas 8 digitos):</label>
  <input type="text" id="cep" required pattern="[0-9]{8}" placeholder="Ex: 40000000" title="Digite exatamente 8 números">
  <button type="submit" style="margin-top: 12px;">Validar e Enviar</button>
</form>`,
    css: `body { background: #0b0f17; color: white; font-family: sans-serif; padding: 20px; }
input { padding: 8px 12px; background: #1e293b; border: 1px solid #334155; border-radius: 6px; color: white; display: block; margin-top: 4px; }
input:valid { border-color: #10b981; }
input:invalid:not(:placeholder-shown) { border-color: #ef4444; }
button { background: #ea580c; color: white; padding: 8px 16px; border: 0; border-radius: 6px; cursor: pointer; }`,
    codeParts: [
      {
        code: "required pattern=\"[0-9]{8}\"",
        explanation: "Exige preenchimento obrigatório com exatamente 8 dígitos de 0 a 9."
      }
    ],
    expectedOutput: "Campo que fica verde com 8 números ou vermelho caso haja erro.",
    exercise: {
      prompt: "Crie um input de senha com required e minlength='6'.",
      solution: `<input type="password" required minlength="6">`
    }
  },
  {
    id: "html-i-06",
    track: "html",
    level: "intermediario",
    title: "6. Áudio e Vídeo Nativos (audio e video)",
    objective: "Incorporar mídia rica de forma direta e multiplataforma.",
    explanation: [
      "As tags <audio> e <video> reproduzem mídia diretamente no navegador sem depender de plugins antigos.",
      "Atributos importantes:",
      "• controls : Exibe os controles padrão de play, pausa, volume e tela cheia.",
      "• autoplay : Inicia a reprodução automaticamente (na maioria dos navegadores só funciona com som mudo/muted).",
      "• loop : Reinicia a mídia ao chegar ao fim.",
      "• poster : Imagem exibida como capa antes de dar play no vídeo."
    ],
    code: `<div class="player-container">
  <h3>Video Educativo com Player Nativo</h3>
  <video controls width="100%" poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=60">
    <source src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4" type="video/mp4">
    Seu navegador nao suporta a tag de video.
  </video>
</div>`,
    css: `body { background: #0f172a; color: white; font-family: sans-serif; padding: 20px; }
.player-container { max-width: 480px; background: #1e293b; padding: 16px; border-radius: 12px; }
video { border-radius: 8px; }
h3 { margin-top: 0; color: #f59e0b; }`,
    codeParts: [
      {
        code: "<source src=\"...\" type=\"video/mp4\">",
        explanation: "Indica o arquivo de mídia e seu formato MIME correspondente."
      }
    ],
    expectedOutput: "Player de vídeo nativo estilizado com controles interativos.",
    exercise: {
      prompt: "Escreva uma tag <audio> com o atributo controls e um <source src='som.mp3' type='audio/mpeg'>.",
      solution: `<audio controls>
  <source src="som.mp3" type="audio/mpeg">
</audio>`
    }
  },
  {
    id: "html-i-07",
    track: "html",
    level: "intermediario",
    title: "7. Incorporação de Conteúdo com iframe",
    objective: "Embutir mapas, apresentações ou páginas externas com sandbox de segurança.",
    explanation: [
      "A tag <iframe> permite incorporar outro documento HTML dentro da página atual.",
      "Casos de uso comuns: vídeos do YouTube, mapas do Google Maps ou pré-visualizações isoladas em laboratórios de código.",
      "O atributo 'sandbox' restringe ações inseguras como execução de popups e redirecionamentos arbitrários."
    ],
    code: `<div class="frame-wrapper">
  <h4>Documento Embutido Seguro (sandbox)</h4>
  <iframe srcdoc="<h2 style='color:#ea580c;font-family:sans-serif;'>Ola dentro do iframe!</h2><p style='font-family:sans-serif;'>Conteudo isolado com sucesso.</p>"
          width="100%" height="140"
          sandbox="allow-scripts"
          title="Exemplo Sandbox">
  </iframe>
</div>`,
    css: `body { background: #0b0f17; color: white; font-family: sans-serif; padding: 20px; }
.frame-wrapper { max-width: 420px; background: #1e293b; padding: 16px; border-radius: 12px; }
iframe { border: 1px solid #475569; border-radius: 8px; background: white; }
h4 { margin-top: 0; color: #38bdf8; }`,
    codeParts: [
      {
        code: "sandbox=\"allow-scripts\"",
        explanation: "Aplica restrições de segurança essenciais no iframe."
      }
    ],
    expectedOutput: "Quadro incorporado seguro renderizando HTML dinâmico.",
    exercise: {
      prompt: "Crie um iframe com width='300', height='200' e title='Mapa do Campus'.",
      solution: `<iframe width="300" height="200" title="Mapa do Campus"></iframe>`
    }
  },
  {
    id: "html-i-08",
    track: "html",
    level: "intermediario",
    title: "8. Acessibilidade Básica na Web (a11y)",
    objective: "Garantir que pessoas com deficiência visual, motora ou cognitiva consigam utilizar o site.",
    explanation: [
      "Acessibilidade web (frequentemente abreviada como a11y) significa construir para todas as pessoas:",
      "• Contraste adequado entre a cor do texto e do fundo.",
      "• Textos alternativos descritivos em imagens (alt).",
      "• Navegação completa apenas pelo teclado (Tab e Shift+Tab).",
      "• Atributos ARIA (Accessible Rich Internet Applications) como aria-label quando um botão usa apenas um ícone sem texto visível."
    ],
    code: `<button class="btn-icone" aria-label="Fechar janela de notificacoes">
  <span aria-hidden="true">✕</span>
</button>
<p class="legenda">O leitor de tela lê o aria-label, enquanto pessoas videntes veem o X.</p>`,
    css: `body { background: #0f172a; color: #cbd5e1; font-family: sans-serif; padding: 20px; }
.btn-icone {
  background: #334155;
  color: white;
  border: 0;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.btn-icone:focus-visible { outline: 3px solid #f59e0b; }
.legenda { font-size: 13px; margin-top: 10px; }`,
    codeParts: [
      {
        code: "aria-label=\"Fechar janela de notificacoes\"",
        explanation: "Descreve verbalmente a ação do botão para leitores de tela."
      }
    ],
    expectedOutput: "Botão circular acessível com foco visível.",
    exercise: {
      prompt: "Crie um botão com ícone '🔍' e aria-label='Pesquisar no site'.",
      solution: `<button aria-label="Pesquisar no site">🔍</button>`
    }
  },
  {
    id: "html-i-09",
    track: "html",
    level: "intermediario",
    title: "9. Organização e Arquitetura de Projetos Web",
    objective: "Estruturar pastas e nomes de arquivos de forma padronizada.",
    explanation: [
      "Em projetos web profissionais, os arquivos são rigorosamente separados em pastas:",
      "projeto/",
      "├── index.html (página inicial padrão)",
      "├── sobre.html",
      "├── css/ (arquivos .css de estilos)",
      "├── js/ (scripts .js de comportamento)",
      "└── assets/ (imagens, vídeos e fontes)",
      "Nomes de arquivos devem ser sempre em minúsculas, sem espaços e com traços (ex: quem-somos.html)."
    ],
    code: `<nav class="migalhas" aria-label="Caminho de navegação">
  <ol>
    <li><a href="/">Home</a> / </li>
    <li><a href="/cursos">Cursos</a> / </li>
    <li aria-current="page">Tecnologia Web</li>
  </ol>
</nav>`,
    css: `body { background: #0b0f17; font-family: sans-serif; padding: 20px; }
.migalhas ol { list-style: none; padding: 0; display: flex; gap: 8px; font-size: 14px; }
.migalhas a { color: #ea580c; text-decoration: none; }
.migalhas li { color: #94a3b8; }`,
    codeParts: [
      {
        code: "aria-current=\"page\"",
        explanation: "Informa aos leitores de tela qual item representa a página atual."
      }
    ],
    expectedOutput: "Breadcrumb (trilha de navegação) profissional.",
    exercise: {
      prompt: "Crie um link relativo que aponte para 'sobre.html' com o texto 'Sobre Nós'.",
      solution: `<a href="sobre.html">Sobre Nós</a>`
    }
  },
  {
    id: "html-i-10",
    track: "html",
    level: "intermediario",
    title: "10. Boas Práticas e SEO Técnico Básico",
    objective: "Otimizar tags meta para mecanismos de busca como Google e compartilhamento social.",
    explanation: [
      "SEO (Search Engine Optimization) começa no HTML bem estruturado:",
      "• <meta name='description' content='...'> : Resumo de até 160 caracteres exibido no resultado do Google.",
      "• OpenGraph (<meta property='og:title'> e <meta property='og:image'>) : Controla o cartão exibido no WhatsApp, Twitter e Discord.",
      "• URLs canônicas e textos âncora descritivos (evite 'clique aqui')."
    ],
    code: `<div class="card-compartilhar">
  <span class="preview-tag">Preview de Compartilhamento</span>
  <h4>Projeta Aula — Ensino Técnico de Informática</h4>
  <p>Aprenda lógica de programação, hardware e desenvolvimento web com materiais interativos gratuitos.</p>
  <small class="dominio">projetaaula.org</small>
</div>`,
    css: `body { background: #0f172a; padding: 20px; font-family: sans-serif; }
.card-compartilhar { max-width: 420px; background: #1e293b; border-radius: 12px; padding: 18px; border: 1px solid #475569; color: white; }
.preview-tag { font-size: 11px; text-transform: uppercase; color: #f59e0b; font-weight: bold; }
h4 { margin: 8px 0; color: #f8fafc; font-size: 18px; }
p { font-size: 13px; color: #cbd5e1; line-height: 1.5; }
.dominio { color: #64748b; font-size: 12px; }`,
    codeParts: [
      {
        code: "class=\"card-compartilhar\"",
        explanation: "Simula visualmente o card gerado pelas tags OpenGraph nas redes sociais."
      }
    ],
    expectedOutput: "Preview de share card para redes sociais elegante e moderno.",
    exercise: {
      prompt: "Crie uma tag <meta> com name='description' e content='Curso de Programação gratuito'.",
      solution: `<meta name="description" content="Curso de Programação gratuito">`
    }
  }
];

export const CSS_BASICO_LESSONS: Lesson[] = [
  {
    id: "css-b-01",
    track: "css",
    level: "basico",
    title: "1. O que é CSS?",
    objective: "Entender o papel das folhas de estilo em cascata (Cascading Style Sheets).",
    explanation: [
      "Enquanto o HTML é o esqueleto e o conteúdo, o CSS (Cascading Style Sheets) é o design, a roupa e a maquiagem da página.",
      "Ele controla cores, tamanhos de fontes, margens, alinhamentos, fundos, animações e a adaptação para celulares.",
      "O termo 'Cascata' significa que as regras de estilo fluem de cima para baixo e que declarações mais específicas ou posteriores têm precedência."
    ],
    code: `<h1>Estilizado com CSS!</h1>
<p>O texto agora ganha vida com cores, tipografia e bordas.</p>`,
    css: `h1 {
  color: #ea580c;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  letter-spacing: -0.5px;
}
p {
  color: #38bdf8;
  font-size: 16px;
  background: #1e293b;
  padding: 12px 16px;
  border-radius: 8px;
}`,
    codeParts: [
      {
        code: "color: #ea580c;",
        explanation: "Propriedade 'color' altera a cor da fonte do texto."
      }
    ],
    expectedOutput: "Título laranja e parágrafo ciano dentro de uma caixa escura arredondada.",
    exercise: {
      prompt: "Escreva uma regra CSS que mude a cor do h1 para 'red'.",
      starterCode: `<h1>Titulo Vermelho</h1>`,
      starterCss: `/* Adicione seu CSS aqui */`,
      solution: `<h1>Titulo Vermelho</h1>`,
      solutionCss: `h1 { color: red; }`
    }
  },
  {
    id: "css-b-02",
    track: "css",
    level: "basico",
    title: "2. Formas de Adicionar CSS ao HTML",
    objective: "Conhecer os 3 métodos: inline, interno (<style>) e externo (<link>).",
    explanation: [
      "Existem três maneiras de aplicar estilos CSS:",
      "1. Inline: direto na tag usando style='...' (evite, pois mistura design e conteúdo).",
      "2. Interno: dentro de <style>...</style> no <head> da página.",
      "3. Externo: em um arquivo separado (.css), vinculado com <link rel='stylesheet' href='estilos.css'> (forma padrão da indústria!)."
    ],
    code: `<p class="destaque">Estilo vindo da folha externa padronizada.</p>`,
    css: `.destaque {
  background: #0f172a;
  color: #f59e0b;
  padding: 16px;
  border-left: 4px solid #f59e0b;
  font-family: sans-serif;
}`,
    codeParts: [
      {
        code: "border-left: 4px solid #f59e0b;",
        explanation: "Adiciona uma faixa sólida dourada apenas no lado esquerdo."
      }
    ],
    expectedOutput: "Parágrafo estilizado com borda vertical âmbar à esquerda.",
    exercise: {
      prompt: "Crie a tag <link> que conecta o arquivo 'estilo.css' no HTML.",
      solution: `<link rel="stylesheet" href="estilo.css">`
    }
  },
  {
    id: "css-b-03",
    track: "css",
    level: "basico",
    title: "3. Seletores CSS (Elemento, Classe e ID)",
    objective: "Selecionar com precisão quais elementos devem receber cada conjunto de estilos.",
    explanation: [
      "• Seletor de Elemento (ex: p, h1, button): seleciona TODAS as tags daquele tipo na página.",
      "• Seletor de Classe (.nome-classe): seleciona elementos marcados com class='nome-classe'. Inicia com ponto final (.) no CSS.",
      "• Seletor de ID (#meu-id): seleciona o elemento único com id='meu-id'. Inicia com cerquilha (#) no CSS."
    ],
    code: `<h2>Titulo Geral</h2>
<p class="aviso">Parágrafo com classe aviso.</p>
<button id="btn-comprar">Comprar Agora</button>`,
    css: `h2 { color: #94a3b8; font-family: sans-serif; }
.aviso { color: #f59e0b; font-weight: bold; }
#btn-comprar {
  background: #ea580c;
  color: white;
  border: 0;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
}`,
    codeParts: [
      {
        code: ".aviso { color: #f59e0b; }",
        explanation: "O ponto indica que estamos estilizando uma classe."
      },
      {
        code: "#btn-comprar",
        explanation: "A cerquilha indica que estamos estilizando um ID exclusivo."
      }
    ],
    expectedOutput: "Três elementos estilizados com seletores distintos.",
    exercise: {
      prompt: "Escreva uma regra CSS para a classe '.card' definindo background: blue.",
      solution: `<div class="card">Azul</div>`,
      solutionCss: `.card { background: blue; }`
    }
  },
  {
    id: "css-b-04",
    track: "css",
    level: "basico",
    title: "4. Cores no CSS (Hexadecimal, RGB e HSL)",
    objective: "Dominar os sistemas de especificação de cores na tela.",
    explanation: [
      "Você pode declarar cores de 4 maneiras principais:",
      "• Nomes: red, orange, white, black.",
      "• Hexadecimal: #ea580c (6 caracteres de 0-F representando Vermelho, Verde e Azul).",
      "• RGB: rgb(234, 88, 12) ou com transparência rgba(234, 88, 12, 0.5).",
      "• HSL: hsl(28, 100%, 55%) — Matiz (graus de 0 a 360), Saturação (%) e Luminosidade (%). Muito intuitivo!"
    ],
    code: `<div class="paleta">
  <div class="bloco hex">Hexadecimal #ea580c</div>
  <div class="bloco rgb">RGB (56, 189, 248)</div>
  <div class="bloco hsl">HSL (142, 70%, 45%)</div>
</div>`,
    css: `.paleta { display: flex; flex-direction: column; gap: 10px; font-family: sans-serif; }
.bloco { padding: 14px; border-radius: 8px; color: white; font-weight: bold; }
.hex { background-color: #ea580c; }
.rgb { background-color: rgb(56, 189, 248); color: #000; }
.hsl { background-color: hsl(142, 70%, 45%); }`,
    codeParts: [
      {
        code: "background-color: hsl(142, 70%, 45%);",
        explanation: "Aplica verde esmeralda com matiz 142 graus e 70% de saturação."
      }
    ],
    expectedOutput: "Três barras horizontais coloridas representando cada formato de cor.",
    exercise: {
      prompt: "Defina a cor de fundo de um elemento com background: #10b981 (verde).",
      solution: `<div class="verde">Verde</div>`,
      solutionCss: `.verde { background: #10b981; color: white; padding: 10px; }`
    }
  },
  {
    id: "css-b-05",
    track: "css",
    level: "basico",
    title: "5. Fontes e Textos (font-family, size, weight)",
    objective: "Controlar tipografia, peso, alinhamento e espaçamento de linhas.",
    explanation: [
      "Propriedades tipográficas indispensáveis:",
      "• font-family: define a família tipográfica com fontes reservas (fallbacks).",
      "• font-size: tamanho do texto (em px, rem ou em).",
      "• font-weight: espessura da fonte (normal, bold, ou números como 400, 700).",
      "• line-height: altura da linha para garantir leitura confortável (ex: 1.6).",
      "• text-align: alinhamento horizontal (left, center, right, justify)."
    ],
    code: `<div class="tipografia">
  <h2>Design Tipográfico</h2>
  <p>Uma boa tipografia guia o olhar do leitor e transforma a experiência do usuário em algo fluido e agradável.</p>
</div>`,
    css: `.tipografia { background: #0f172a; padding: 24px; border-radius: 12px; color: #f8fafc; }
h2 {
  font-family: 'Segoe UI', Tahoma, sans-serif;
  font-size: 26px;
  font-weight: 800;
  color: #f59e0b;
  text-align: center;
  margin-top: 0;
}
p {
  font-size: 16px;
  line-height: 1.7;
  color: #cbd5e1;
  text-align: center;
}`,
    codeParts: [
      {
        code: "line-height: 1.7;",
        explanation: "Espaçamento vertical confortável entre as linhas do parágrafo."
      }
    ],
    expectedOutput: "Cartão com título centralizado e parágrafo arejado e legível.",
    exercise: {
      prompt: "Faça o texto de uma tag p ter 'text-align: center' e 'font-size: 20px'.",
      solution: `<p>Centralizado</p>`,
      solutionCss: `p { text-align: center; font-size: 20px; }`
    }
  },
  {
    id: "css-b-06",
    track: "css",
    level: "basico",
    title: "6. Background e Planos de Fundo",
    objective: "Aplicar fundos com cores sólidas, imagens e repetições controladas.",
    explanation: [
      "Propriedades de plano de fundo:",
      "• background-color: cor de fundo sólida.",
      "• background-image: define uma imagem de fundo (ex: url('imagem.jpg')).",
      "• background-size: cover (cobre todo o container) ou contain (mostra a imagem inteira sem cortar).",
      "• background-position: centraliza a imagem (center center)."
    ],
    code: `<div class="hero-bg">
  <h3>Banner com Imagem de Fundo</h3>
  <p>Texto legível sobre overlay escuro.</p>
</div>`,
    css: `.hero-bg {
  background: linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)),
              url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&auto=format&fit=crop&q=60');
  background-size: cover;
  background-position: center;
  padding: 40px 20px;
  border-radius: 12px;
  color: white;
  text-align: center;
  font-family: sans-serif;
}
h3 { margin: 0 0 8px; font-size: 24px; color: #38bdf8; }`,
    codeParts: [
      {
        code: "linear-gradient(rgba(15, 23, 42, 0.8), ...)",
        explanation: "Máscara semitransparente para que o texto nunca perca o contraste sobre a foto."
      }
    ],
    expectedOutput: "Hero banner com foto de tecnologia ao fundo e texto nítido em primeiro plano.",
    exercise: {
      prompt: "Defina background-color: #1e293b para um card.",
      solution: `<div class="card">Card Escuro</div>`,
      solutionCss: `.card { background-color: #1e293b; color: white; padding: 16px; }`
    }
  },
  {
    id: "css-b-07",
    track: "css",
    level: "basico",
    title: "7. Bordas e border-radius",
    objective: "Criar contornos retos ou arredondados elegantes em botões e cards.",
    explanation: [
      "A propriedade 'border' é um atalho que define três valores: espessura, estilo e cor (ex: border: 2px solid #ea580c).",
      "Estilos de borda: solid (sólida), dashed (tracejada), dotted (pontilhada).",
      "border-radius: arredonda os cantos do elemento. Se for 50%, transforma um quadrado em um círculo perfeito!"
    ],
    code: `<div class="borda-exemplo">
  <button class="btn-arredondado">Botão Arredondado</button>
  <div class="avatar-circulo">PA</div>
</div>`,
    css: `.borda-exemplo { display: flex; align-items: center; gap: 16px; font-family: sans-serif; }
.btn-arredondado {
  background: transparent;
  color: #ea580c;
  border: 2px solid #ea580c;
  padding: 10px 20px;
  border-radius: 25px;
  font-weight: bold;
  cursor: pointer;
}
.avatar-circulo {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #ea580c;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
}`,
    codeParts: [
      {
        code: "border-radius: 50%;",
        explanation: "Cria o formato perfeitamente circular do avatar."
      }
    ],
    expectedOutput: "Botão com borda laranja em formato pílula e avatar circular.",
    exercise: {
      prompt: "Aplique 'border-radius: 12px' e 'border: 1px solid gray' em uma div.",
      solution: `<div class="caixa">Caixa</div>`,
      solutionCss: `.caixa { border-radius: 12px; border: 1px solid gray; padding: 10px; }`
    }
  },
  {
    id: "css-b-08",
    track: "css",
    level: "basico",
    title: "8. Margens (margin e auto-centralização)",
    objective: "Controlar o espaçamento EXTERNO entre elementos vizinhos.",
    explanation: [
      "A propriedade 'margin' empurra os outros elementos para longe do lado de fora.",
      "Você pode definir cada lado individualmente: margin-top, margin-right, margin-bottom, margin-left.",
      "Atalho clássico para centralizar um bloco horizontalmente na tela: defina uma largura (ex: max-width: 400px) e use margin: 0 auto!"
    ],
    code: `<div class="container-centralizado">
  <h3>Card Centralizado com margin: auto</h3>
  <p>Fica perfeitamente no meio da tela.</p>
</div>`,
    css: `body { background: #0f172a; padding: 20px; font-family: sans-serif; }
.container-centralizado {
  max-width: 320px;
  margin: 20px auto;
  background: #1e293b;
  padding: 20px;
  border-radius: 8px;
  color: white;
  text-align: center;
  border: 1px solid #334155;
}`,
    codeParts: [
      {
        code: "margin: 20px auto;",
        explanation: "20px de margem acima e abaixo, e 'auto' divide o espaço restante igualmente dos lados."
      }
    ],
    expectedOutput: "Caixa perfeitamente centralizada na horizontal.",
    exercise: {
      prompt: "Adicione margin-bottom: 24px em um título h2.",
      solution: `<h2>Titulo</h2>`,
      solutionCss: `h2 { margin-bottom: 24px; }`
    }
  },
  {
    id: "css-b-09",
    track: "css",
    level: "basico",
    title: "9. Espaçamento Interno (padding)",
    objective: "Controlar o respiro INTERNO entre a borda do elemento e seu conteúdo.",
    explanation: [
      "Enquanto a margem fica FORA da borda, o padding fica DENTRO da borda.",
      "Ele impede que o texto encoste nas bordas do botão ou do cartão.",
      "Atalhos de padding:",
      "• padding: 10px (aplica nos 4 lados igualmente).",
      "• padding: 10px 20px (10px em cima/baixo e 20px nas laterais)."
    ],
    code: `<div class="card-sem-padding">Sem padding: texto espremido na borda</div>
<div class="card-com-padding">Com padding: respiro e elegância visual</div>`,
    css: `body { background: #0b0f17; font-family: sans-serif; padding: 10px; display: flex; flex-direction: column; gap: 12px; }
.card-sem-padding { background: #1e293b; border: 1px solid #ef4444; color: white; }
.card-com-padding { background: #1e293b; border: 1px solid #10b981; color: white; padding: 16px 20px; border-radius: 8px; }`,
    codeParts: [
      {
        code: "padding: 16px 20px;",
        explanation: "Garante o respiro interno ideal."
      }
    ],
    expectedOutput: "Comparação clara entre caixa sem padding (espremida) e com padding (arejada).",
    exercise: {
      prompt: "Aplique padding: 15px em uma classe .alerta.",
      solution: `<div class="alerta">Mensagem</div>`,
      solutionCss: `.alerta { padding: 15px; background: #334155; color: white; }`
    }
  },
  {
    id: "css-b-10",
    track: "css",
    level: "basico",
    title: "10. Dimensões (width, height, max-width)",
    objective: "Definir larguras e alturas flexíveis e responsivas.",
    explanation: [
      "width: define a largura exata do elemento.",
      "height: define a altura do elemento (muitas vezes é melhor deixar height: auto para crescer conforme o texto!).",
      "max-width: largura MÁXIMA. Se a tela for menor que ela (como em celulares), o elemento encolhe automaticamente para 100%, evitando barras de rolagem horizontais quebradas!"
    ],
    code: `<div class="caixa-responsiva">
  <h3>Largura Flexível com max-width</h3>
  <p>Reduza a tela para ver como ela se adapta sem quebrar.</p>
</div>`,
    css: `body { background: #0f172a; padding: 20px; font-family: sans-serif; }
.caixa-responsiva {
  width: 100%;
  max-width: 450px;
  background: #1e293b;
  color: white;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #38bdf8;
}`,
    codeParts: [
      {
        code: "width: 100%; max-width: 450px;",
        explanation: "O segredo de ouro para componentes responsivos na web moderna."
      }
    ],
    expectedOutput: "Caixa azul delimitada em até 450px que se ajusta a telas menores.",
    exercise: {
      prompt: "Crie uma classe com max-width: 300px e width: 100%.",
      solution: `<div class="box">Conteudo</div>`,
      solutionCss: `.box { width: 100%; max-width: 300px; background: #334155; color: white; padding: 10px; }`
    }
  },
  {
    id: "css-b-11",
    track: "css",
    level: "basico",
    title: "11. O Modelo de Caixa (Box Model)",
    objective: "Dominar como o navegador calcula a largura total: Conteúdo + Padding + Borda + Margem.",
    explanation: [
      "Cada elemento na tela é interpretado pelo navegador como uma caixa retangular composta por 4 camadas concêntricas:",
      "1. Conteúdo: o texto ou imagem em si.",
      "2. Padding: o espaçamento interno.",
      "3. Border: a linha que contorna a caixa.",
      "4. Margin: o espaço vazio externo ao redor da borda.",
      "DICA ESSENCIAL: declare sempre 'box-sizing: border-box;' para que o padding e a borda não aumentem o tamanho total do elemento!"
    ],
    code: `<div class="camada-margin">
  <div class="camada-border">
    <div class="camada-padding">
      <div class="camada-content">Conteúdo (Content)</div>
    </div>
  </div>
</div>`,
    css: `.camada-margin { background: #ea580c; padding: 12px; border-radius: 8px; font-family: monospace; font-size: 12px; }
.camada-border { background: #f59e0b; padding: 12px; border-radius: 6px; }
.camada-padding { background: #10b981; padding: 12px; border-radius: 4px; }
.camada-content { background: #38bdf8; padding: 12px; text-align: center; color: black; font-weight: bold; border-radius: 2px; }`,
    codeParts: [
      {
        code: "box-sizing: border-box;",
        explanation: "Mantém a largura previsível incluindo padding e borda no cálculo."
      }
    ],
    expectedOutput: "Visualização didática colorida das 4 camadas concêntricas do Box Model.",
    exercise: {
      prompt: "Declare a regra universal * { box-sizing: border-box; }.",
      solution: `<div>Exemplo</div>`,
      solutionCss: `* { box-sizing: border-box; }`
    }
  },
  {
    id: "css-b-12",
    track: "css",
    level: "basico",
    title: "12. Classes vs IDs e Especificidade",
    objective: "Compreender como o navegador decide qual regra vence quando há conflito de estilos.",
    explanation: [
      "Especificidade é a pontuação de relevância que o navegador calcula:",
      "• Estilo inline (style='...') : 1000 pontos (vence quase tudo).",
      "• Seletor de ID (#item) : 100 pontos.",
      "• Seletor de Classe (.item) : 10 pontos.",
      "• Seletor de Tag (p) : 1 ponto.",
      "Por isso, um estilo aplicado via ID sempre sobrepõe um estilo aplicado via classe!"
    ],
    code: `<p id="especial" class="comum">Quem vence a disputa de cor?</p>`,
    css: `p { color: white; font-family: sans-serif; }
.comum { color: #38bdf8; font-size: 18px; }
#especial { color: #ea580c; font-weight: bold; }`,
    codeParts: [
      {
        code: "#especial { color: #ea580c; }",
        explanation: "O ID vence a classe .comum e pinta o texto de laranja."
      }
    ],
    expectedOutput: "Texto exibido em laranja porque o seletor por ID tem maior especificidade.",
    exercise: {
      prompt: "Crie uma classe '.primario' com color: green e veja ela prevalecer sobre a tag p { color: black }.",
      solution: `<p class="primario">Verde</p>`,
      solutionCss: `p { color: black; } .primario { color: green; }`
    }
  }
];

export const CSS_INTERMEDIARIO_LESSONS: Lesson[] = [
  {
    id: "css-i-01",
    track: "css",
    level: "intermediario",
    title: "1. Flexbox Básico",
    objective: "Alinhar e distribuir itens em uma dimensão (linha ou coluna) com facilidade.",
    explanation: [
      "Flexbox revolucionou o desenvolvimento web ao aposentar as antigas gambiarras de floats.",
      "Para ativar, aplicamos no elemento pai: display: flex.",
      "Propriedades fundamentais no pai:",
      "• flex-direction: row (padrão em linha) ou column (em coluna).",
      "• justify-content: alinhamento no eixo principal (center, space-between, space-around, flex-start, flex-end).",
      "• align-items: alinhamento no eixo transversal (center, flex-start, flex-end, stretch)."
    ],
    code: `<div class="flex-container">
  <div class="item">Item 1</div>
  <div class="item">Item 2</div>
  <div class="item">Item 3</div>
</div>`,
    css: `.flex-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0f172a;
  padding: 16px;
  border-radius: 10px;
  font-family: sans-serif;
}
.item {
  background: #ea580c;
  color: white;
  padding: 14px 20px;
  border-radius: 6px;
  font-weight: bold;
}`,
    codeParts: [
      {
        code: "justify-content: space-between;",
        explanation: "Espalha o primeiro item no canto esquerdo, o último no direito e o do meio centralizado."
      }
    ],
    expectedOutput: "Três botões laranjas perfeitamente distribuídos em linha horizontal.",
    exercise: {
      prompt: "Configure um container com display: flex e justify-content: center.",
      solution: `<div class="box"><span>Centro</span></div>`,
      solutionCss: `.box { display: flex; justify-content: center; background: #1e293b; padding: 20px; color: white; }`
    }
  },
  {
    id: "css-i-02",
    track: "css",
    level: "intermediario",
    title: "2. Flexbox Avançado (gap, wrap, grow)",
    objective: "Quebrar linhas automaticamente e controlar expansão proporcional de itens.",
    explanation: [
      "Propriedades flexíveis de alta produtividade:",
      "• gap: 16px — define o espaçamento perfeito entre os itens sem precisar de margens nos filhos!",
      "• flex-wrap: wrap — permite que os itens quebrem para a linha de baixo quando não houver espaço na tela.",
      "• flex-grow: 1 — faz o item crescer para preencher todo o espaço vazio disponível."
    ],
    code: `<div class="barra-pesquisa">
  <input type="text" placeholder="Pesquisar conteudo..." class="campo-busca">
  <button class="btn-busca">Buscar</button>
</div>`,
    css: `.barra-pesquisa {
  display: flex;
  gap: 10px;
  background: #1e293b;
  padding: 12px;
  border-radius: 8px;
  font-family: sans-serif;
}
.campo-busca {
  flex-grow: 1; /* Ocupa todo o espaco livre */
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 6px;
  padding: 8px 12px;
  color: white;
}
.btn-busca {
  background: #ea580c;
  color: white;
  border: 0;
  padding: 8px 18px;
  border-radius: 6px;
  font-weight: bold;
  cursor: pointer;
}`,
    codeParts: [
      {
        code: "flex-grow: 1;",
        explanation: "Faz o campo de texto esticar e ocupar toda a largura restante até o botão."
      }
    ],
    expectedOutput: "Barra de busca profissional com campo que se expande automaticamente.",
    exercise: {
      prompt: "Use flex-wrap: wrap e gap: 12px em uma galeria flexível.",
      solution: `<div class="galeria"><div>1</div><div>2</div></div>`,
      solutionCss: `.galeria { display: flex; flex-wrap: wrap; gap: 12px; }`
    }
  },
  {
    id: "css-i-03",
    track: "css",
    level: "intermediario",
    title: "3. CSS Grid",
    objective: "Construir grades bidimensionais em linhas e colunas simultâneas.",
    explanation: [
      "Enquanto o Flexbox é ideal para uma dimensão (apenas linha OU apenas coluna), o CSS Grid é o mestre das duas dimensões (linhas E colunas juntas!).",
      "Ativação: display: grid.",
      "• grid-template-columns: repeat(3, 1fr) — cria 3 colunas de larguras iguais (a unidade 'fr' significa fração do espaço livre).",
      "• gap: define o espaçamento entre as células."
    ],
    code: `<div class="grid-cards">
  <div class="card-g">Card A</div>
  <div class="card-g">Card B</div>
  <div class="card-g">Card C</div>
  <div class="card-g">Card D</div>
</div>`,
    css: `.grid-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  font-family: sans-serif;
}
.card-g {
  background: #1e293b;
  color: white;
  padding: 24px;
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
  border: 1px solid #334155;
}`,
    codeParts: [
      {
        code: "grid-template-columns: repeat(2, 1fr);",
        explanation: "Divide o espaço em duas colunas idênticas de 1 fração cada."
      }
    ],
    expectedOutput: "Grade 2x2 perfeitamente simétrica de cartões escuros.",
    exercise: {
      prompt: "Crie uma grade de 3 colunas iguais com grid-template-columns: repeat(3, 1fr).",
      solution: `<div class="grid"><div>1</div><div>2</div><div>3</div></div>`,
      solutionCss: `.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }`
    }
  },
  {
    id: "css-i-04",
    track: "css",
    level: "intermediario",
    title: "4. Posicionamento (relative, absolute, fixed, sticky)",
    objective: "Controlar as coordenadas exatas dos elementos fora do fluxo normal.",
    explanation: [
      "• static (padrão): segue a ordem normal do documento.",
      "• relative: permite mover o elemento sem tirar ele do espaço reservado, e serve como âncora para filhos absolutos.",
      "• absolute: posiciona em relação ao ancestral relative mais próximo usando top, right, bottom, left.",
      "• fixed: fica preso na janela do navegador mesmo rolando a página.",
      "• sticky: comporta-se como relativo até atingir o topo da tela, quando 'gruda' como fixo."
    ],
    code: `<div class="card-noticia">
  <span class="badge-flutuante">NOVO</span>
  <h3>Lançamento do Portal 3D</h3>
  <p>Ambiente completo para práticas de lógica.</p>
</div>`,
    css: `.card-noticia {
  position: relative;
  background: #1e293b;
  padding: 24px;
  border-radius: 12px;
  color: white;
  font-family: sans-serif;
  max-width: 320px;
}
.badge-flutuante {
  position: absolute;
  top: -8px;
  right: 16px;
  background: #ea580c;
  color: white;
  font-size: 11px;
  font-weight: bold;
  padding: 3px 10px;
  border-radius: 20px;
}`,
    codeParts: [
      {
        code: "position: absolute; top: -8px; right: 16px;",
        explanation: "Flutua o selo no canto superior direito do card pai."
      }
    ],
    expectedOutput: "Cartão com selo 'NOVO' flutuando na borda superior.",
    exercise: {
      prompt: "Posicione um elemento como 'position: absolute; bottom: 0; left: 0;' dentro de um pai relative.",
      solution: `<div class="pai"><span class="filho">Base</span></div>`,
      solutionCss: `.pai { position: relative; height: 100px; background: #334155; } .filho { position: absolute; bottom: 0; left: 0; color: white; }`
    }
  },
  {
    id: "css-i-05",
    track: "css",
    level: "intermediario",
    title: "5. Pseudo-Classes (:hover, :focus, :nth-child)",
    objective: "Estilizar elementos com base no seu estado ou na sua posição na lista.",
    explanation: [
      "Pseudo-classes selecionam elementos quando eles mudam de estado:",
      "• :hover : quando o cursor do mouse passa por cima.",
      "• :active : no momento exato do clique.",
      "• :focus : quando um input ou botão recebe o foco do teclado.",
      "• :nth-child(even) ou (odd) : estiliza linhas pares ou ímpares alternadas em tabelas e listas."
    ],
    code: `<button class="btn-interativo">Passe o Mouse Aqui</button>`,
    css: `.btn-interativo {
  background: #1e293b;
  color: #f8fafc;
  border: 1px solid #475569;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: sans-serif;
}
.btn-interativo:hover {
  background: #ea580c;
  border-color: #ea580c;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(234, 88, 12, 0.4);
}`,
    codeParts: [
      {
        code: ".btn-interativo:hover",
        explanation: "Muda a cor, eleva o botão e aplica sombra quando o mouse passa."
      }
    ],
    expectedOutput: "Botão cinza que se transforma em laranja brilhante ao passar o mouse.",
    exercise: {
      prompt: "Adicione uma pseudo-classe :hover em uma tag a com color: orange.",
      solution: `<a href="#">Link</a>`,
      solutionCss: `a { color: white; text-decoration: none; } a:hover { color: orange; }`
    }
  },
  {
    id: "css-i-06",
    track: "css",
    level: "intermediario",
    title: "6. Pseudo-Elementos (::before, ::after)",
    objective: "Inserir conteúdo decorativo e efeitos gráficos sem poluir o HTML.",
    explanation: [
      "Pseudo-elementos criam elementos virtuais via CSS:",
      "• ::before : insere um elemento antes do conteúdo da tag.",
      "• ::after : insere um elemento depois do conteúdo da tag.",
      "Regra obrigatória: todo ::before e ::after precisa da propriedade content: '' (mesmo que seja vazia) para existir na tela!"
    ],
    code: `<div class="citacao">A melhor forma de prever o futuro é inventá-lo.</div>`,
    css: `.citacao {
  position: relative;
  background: #1e293b;
  color: #e2e8f0;
  padding: 24px 30px;
  border-radius: 8px;
  font-style: italic;
  font-family: serif;
  font-size: 18px;
}
.citacao::before {
  content: '“';
  font-size: 50px;
  color: #ea580c;
  position: absolute;
  top: 0;
  left: 8px;
  line-height: 1;
}`,
    codeParts: [
      {
        code: "content: '“';",
        explanation: "Insere uma aspa gigante decorativa sem precisar adicionar uma tag no HTML."
      }
    ],
    expectedOutput: "Citação estilizada com aspa decorativa laranja.",
    exercise: {
      prompt: "Crie um ::after com content: ' →' para adicionar uma setinha a um link.",
      solution: `<a href="#" class="link-seta">Ver mais</a>`,
      solutionCss: `.link-seta::after { content: ' →'; }`
    }
  },
  {
    id: "css-i-07",
    track: "css",
    level: "intermediario",
    title: "7. Transições Suaves (transition)",
    objective: "Suavizar a mudança de propriedades visuais entre estados.",
    explanation: [
      "Sem transições, a mudança de cor ou tamanho no hover acontece de forma seca e instantânea.",
      "Com 'transition', o navegador anima a transição de forma fluida:",
      "transition: propriedade duracao timing-function;",
      "Exemplo: transition: all 0.3s ease; ou transition: background-color 0.2s linear;"
    ],
    code: `<div class="card-suave">
  <h4>Hover Suave</h4>
  <p>Transição de fundo e sombra.</p>
</div>`,
    css: `.card-suave {
  background: #1e293b;
  color: white;
  padding: 20px;
  border-radius: 8px;
  max-width: 260px;
  font-family: sans-serif;
  transition: transform 0.3s ease, background 0.3s ease;
  cursor: pointer;
}
.card-suave:hover {
  background: #0f172a;
  transform: scale(1.05);
}`,
    codeParts: [
      {
        code: "transition: transform 0.3s ease, background 0.3s ease;",
        explanation: "Anima o aumento de tamanho e a mudança de cor durante 300 milissegundos."
      }
    ],
    expectedOutput: "Cartão que cresce suavemente com efeito de zoom ao passar o mouse.",
    exercise: {
      prompt: "Aplique 'transition: opacity 0.5s ease;' em uma imagem.",
      solution: `<img src="foto.jpg" alt="Foto" class="fade">`,
      solutionCss: `.fade { transition: opacity 0.5s ease; } .fade:hover { opacity: 0.7; }`
    }
  },
  {
    id: "css-i-08",
    track: "css",
    level: "intermediario",
    title: "8. Animações CSS (@keyframes)",
    objective: "Criar animações contínuas e complexas com múltiplos passos de tempo.",
    explanation: [
      "Com a regra @keyframes você define o que acontece em cada porcentagem do tempo da animação (0%, 50%, 100%).",
      "Depois, vincula ao elemento usando a propriedade 'animation':",
      "animation: nome-animacao duracao repeticao;",
      "Exemplo: animation: pulsar 2s infinite ease-in-out;"
    ],
    code: `<div class="loader-pulse">
  <div class="circulo-pulsante"></div>
  <span>Processando algoritmo...</span>
</div>`,
    css: `.loader-pulse { display: flex; align-items: center; gap: 12px; color: #f8fafc; font-family: sans-serif; }
.circulo-pulsante {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ea580c;
  animation: pulso 1.5s infinite ease-in-out;
}
@keyframes pulso {
  0% { transform: scale(0.9); opacity: 0.6; }
  50% { transform: scale(1.3); opacity: 1; box-shadow: 0 0 16px #ea580c; }
  100% { transform: scale(0.9); opacity: 0.6; }
}`,
    codeParts: [
      {
        code: "@keyframes pulso { ... }",
        explanation: "Define os estágios da pulsação entre 0%, 50% e 100% do tempo."
      }
    ],
    expectedOutput: "Indicador circular pulsante com brilho suave e mensagem de status.",
    exercise: {
      prompt: "Crie uma animação que gire 360 graus com transform: rotate(360deg).",
      solution: `<div class="giro">Gira</div>`,
      solutionCss: `@keyframes rodar { to { transform: rotate(360deg); } } .giro { animation: rodar 2s infinite linear; }`
    }
  },
  {
    id: "css-i-09",
    track: "css",
    level: "intermediario",
    title: "9. Sombras Elegantes (box-shadow e text-shadow)",
    objective: "Criar profundidade e elevação visual na interface.",
    explanation: [
      "Sombras dão a sensação de camadas flutuantes (profundidade Z-index):",
      "box-shadow: X Y blur spread cor;",
      "Exemplo de sombra suave e moderna: box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);",
      "text-shadow: projeta sombra nas letras, excelente para aumentar o contraste em textos sobre imagens."
    ],
    code: `<div class="card-sombra">
  <h3 class="texto-brilho">Profundidade 3D</h3>
  <p>A elevação destaca o elemento sobre o fundo.</p>
</div>`,
    css: `.card-sombra {
  background: #1e293b;
  padding: 24px;
  border-radius: 12px;
  color: white;
  font-family: sans-serif;
  box-shadow: 0 20px 30px -10px rgba(0, 0, 0, 0.6), 0 0 1px 1px rgba(255, 255, 255, 0.1);
  max-width: 300px;
}
.texto-brilho {
  color: #f59e0b;
  text-shadow: 0 0 12px rgba(245, 158, 11, 0.5);
  margin-top: 0;
}`,
    codeParts: [
      {
        code: "text-shadow: 0 0 12px rgba(245, 158, 11, 0.5);",
        explanation: "Cria um brilho dourado etéreo ao redor do título."
      }
    ],
    expectedOutput: "Cartão elevado com sombra difusa elegante e título brilhante.",
    exercise: {
      prompt: "Aplique 'box-shadow: 0 4px 10px rgba(0,0,0,0.3);' em um botão.",
      solution: `<button class="btn-sombra">Botao</button>`,
      solutionCss: `.btn-sombra { box-shadow: 0 4px 10px rgba(0,0,0,0.3); padding: 10px; background: orange; border: 0; }`
    }
  },
  {
    id: "css-i-10",
    track: "css",
    level: "intermediario",
    title: "10. Gradientes Modernos (linear-gradient)",
    objective: "Mesclar duas ou mais cores com transições suaves e direcionais.",
    explanation: [
      "Gradientes são transições contínuas de cor muito populares no design contemporâneo:",
      "• linear-gradient(135deg, #cor1, #cor2) : transição em linha reta com ângulo especificado.",
      "• radial-gradient(circle, #cor1, #cor2) : transição em círculos partindo do centro.",
      "Dica: você também pode aplicar gradientes em textos usando background-clip: text!"
    ],
    code: `<div class="banner-gradiente">
  <h2>Texto em Gradiente Quente</h2>
  <button class="btn-gradiente">Explorar Cursos</button>
</div>`,
    css: `.banner-gradiente {
  background: #0f172a;
  padding: 30px;
  border-radius: 12px;
  text-align: center;
  font-family: sans-serif;
}
h2 {
  background: linear-gradient(135deg, #ff6b00, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 26px;
  margin-top: 0;
}
.btn-gradiente {
  background: linear-gradient(135deg, #ff6b00, #ea580c);
  color: white;
  border: 0;
  padding: 12px 28px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(255, 107, 0, 0.4);
}`,
    codeParts: [
      {
        code: "-webkit-background-clip: text; -webkit-text-fill-color: transparent;",
        explanation: "Recorta o fundo em gradiente exatamente no desenho das letras."
      }
    ],
    expectedOutput: "Título com efeito metálico em degradê laranja/ouro e botão vibrante.",
    exercise: {
      prompt: "Crie um fundo com 'background: linear-gradient(to right, red, yellow);'.",
      solution: `<div class="fogo">Fogo</div>`,
      solutionCss: `.fogo { background: linear-gradient(to right, red, yellow); padding: 20px; color: black; }`
    }
  },
  {
    id: "css-i-11",
    track: "css",
    level: "intermediario",
    title: "11. Responsividade e Meta Viewport",
    objective: "Garantir que a página se adapte com perfeição a qualquer tamanho de tela.",
    explanation: [
      "Responsividade é a capacidade de um site se reorganizar automaticamente em celulares, tablets e monitores ultrawide.",
      "Pré-requisito obrigatório no HTML:",
      "<meta name='viewport' content='width=device-width, initial-scale=1.0'>",
      "Sem essa linha no <head>, o navegador do celular renderiza a página minúscula como se fosse um desktop."
    ],
    code: `<div class="colunas-responsaveis">
  <div class="coluna">Módulo 1</div>
  <div class="coluna">Módulo 2</div>
</div>`,
    css: `.colunas-responsaveis {
  display: flex;
  flex-wrap: wrap; /* Permite quebrar em telas estreitas */
  gap: 16px;
  font-family: sans-serif;
}
.coluna {
  flex: 1 1 200px; /* Base de 200px, expande e encolhe */
  background: #1e293b;
  color: white;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
}`,
    codeParts: [
      {
        code: "flex: 1 1 200px;",
        explanation: "Atalho de flex-grow, flex-shrink e flex-basis para auto-adaptação."
      }
    ],
    expectedOutput: "Duas colunas lado a lado que empilham sozinhas quando a largura encolhe.",
    exercise: {
      prompt: "Configure uma imagem responsiva com max-width: 100% e height: auto.",
      solution: `<img src="foto.jpg" alt="Foto" class="img-resp">`,
      solutionCss: `.img-resp { max-width: 100%; height: auto; display: block; }`
    }
  },
  {
    id: "css-i-12",
    track: "css",
    level: "intermediario",
    title: "12. Media Queries (@media) e Mobile-First",
    objective: "Aplicar regras CSS condicionais baseadas na largura da tela.",
    explanation: [
      "Com as Media Queries, você altera estilos conforme o dispositivo:",
      "@media (min-width: 768px) { ... } — estilos que só entram em ação de telas médias (tablets/desktops) para cima.",
      "A abordagem 'Mobile-First' recomenda escrever os estilos base pensando primeiro na tela pequena do celular e depois acrescentar Media Queries progressivas para telas maiores!"
    ],
    code: `<div class="layout-adaptavel">
  <div class="bloco-menu">Navegação</div>
  <div class="bloco-conteudo">Área de Conteúdo Principal</div>
</div>`,
    css: `.layout-adaptavel {
  display: flex;
  flex-direction: column; /* No celular: empilhado */
  gap: 12px;
  font-family: sans-serif;
}
.bloco-menu { background: #334155; color: white; padding: 16px; border-radius: 8px; }
.bloco-conteudo { background: #1e293b; color: white; padding: 24px; border-radius: 8px; flex-grow: 1; }

/* Em telas maiores que 500px, vira lado a lado */
@media (min-width: 500px) {
  .layout-adaptavel {
    flex-direction: row;
  }
}`,
    codeParts: [
      {
        code: "@media (min-width: 500px) { ... }",
        explanation: "Condição que muda a direção do flex para linha horizontal em telas maiores."
      }
    ],
    expectedOutput: "Layout que altera de empilhado vertical para horizontal dependendo da largura.",
    exercise: {
      prompt: "Escreva uma media query '@media (max-width: 600px)' que mude a cor de fundo de body para black.",
      solution: `<div>Exemplo</div>`,
      solutionCss: `@media (max-width: 600px) { body { background: black; } }`
    }
  }
];

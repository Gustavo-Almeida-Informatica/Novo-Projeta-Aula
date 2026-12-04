import { Project } from "../types";

export const PROJECTS_DATA: Project[] = [
  // --- PROJETOS DE LÓGICA (VISUALG 3.0) ---
  {
    id: "proj-vg-01",
    module: "visualg",
    title: "Calculadora Simples de 4 Operações",
    description: "Crie um programa que leia dois números e a operação desejada (+, -, *, /) e exiba o resultado correto.",
    objective: "Praticar entrada e saída, operadores aritméticos e estrutura condicional 'se' ou 'escolha'.",
    requirements: [
      "Ler dois números reais (n1 e n2)",
      "Ler a operação desejada (caractere ou menu de 1 a 4)",
      "Calcular a soma, subtração, multiplicação ou divisão conforme escolhido",
      "Tratar a divisão por zero para não travar o programa com erro matemático"
    ],
    challenge: "Adicione uma opção para calcular também o resto da divisão inteira (mod) ou potência (^).",
    starterCode: `algoritmo "CalculadoraSimples"
var
   n1, n2, resultado: real
   opcao: inteiro
inicio
   escreval("=== CALCULADORA PROJETA AULA ===")
   escreva("Digite o primeiro numero: ")
   leia(n1)
   escreva("Digite o segundo numero: ")
   leia(n2)
   
   escreval("1. Soma (+)")
   escreval("2. Subtracao (-)")
   escreval("3. Multiplicacao (*)")
   escreval("4. Divisao (/)")
   escreva("Escolha a operacao (1 a 4): ")
   leia(opcao)
   
   escolha opcao
      caso 1
         resultado <- n1 + n2
         escreval("Resultado da soma: ", resultado)
      caso 2
         resultado <- n1 - n2
         escreval("Resultado da subtracao: ", resultado)
      caso 3
         resultado <- n1 * n2
         escreval("Resultado da multiplicacao: ", resultado)
      caso 4
         se n2 <> 0 entao
            resultado <- n1 / n2
            escreval("Resultado da divisao: ", resultado)
         senao
            escreval("Erro: Impossivel dividir por zero!")
         fimse
      outrocaso
         escreval("Operacao invalida!")
   fimescolha
fimalgoritmo`
  },
  {
    id: "proj-vg-02",
    module: "visualg",
    title: "Verificador de Maioridade e Voto",
    description: "Algoritmo que analisa o ano de nascimento de um cidadão e calcula sua situação eleitoral e maioridade civil.",
    objective: "Trabalhar com cálculos de data, operadores relacionais e condicionais encadeadas.",
    requirements: [
      "Ler o nome e o ano de nascimento da pessoa",
      "Calcular a idade atual com base no ano atual (2026)",
      "Informar se é menor de idade (menor de 18) ou maior de idade",
      "Informar a situação do voto: Não vota (menor de 16), Voto facultativo (16, 17 ou 70+) ou Voto obrigatório (18 a 69)"
    ],
    challenge: "Exiba quantos anos faltam para atingir a maioridade caso a pessoa seja menor.",
    starterCode: `algoritmo "VerificadorEleitoral"
var
   nome: caractere
   anoNasc, idade, anoAtual: inteiro
inicio
   anoAtual <- 2026
   escreva("Nome do cidadao: ")
   leia(nome)
   escreva("Ano de nascimento: ")
   leia(anoNasc)
   
   idade <- anoAtual - anoNasc
   escreval("--- RELATORIO ELEITORAL ---")
   escreval("Nome: ", nome)
   escreval("Idade calculada: ", idade, " anos")
   
   se idade < 16 entao
      escreval("Situacao: NAO PODE VOTAR.")
   senao
      se (idade = 16) ou (idade = 17) ou (idade >= 70) entao
         escreval("Situacao: VOTO FACULTATIVO.")
      senao
         escreval("Situacao: VOTO OBRIGATORIO.")
      fimse
   fimse
fimalgoritmo`
  },
  {
    id: "proj-vg-03",
    module: "visualg",
    title: "Sistema de Média Escolar com Pesos",
    description: "Calcula a média ponderada de 3 avaliações bimestrais e avalia o status acadêmico do aluno.",
    objective: "Aplicar média ponderada com pesos 2, 3 e 5 e validação de limites de nota.",
    requirements: [
      "Ler as 3 notas obtidas (0.0 a 10.0)",
      "Calcular a média ponderada: (n1*2 + n2*3 + n3*5) / 10",
      "Classificar: Média >= 7.0 Aprovado, entre 5.0 e 6.9 Recuperação, menor que 5.0 Reprovado"
    ],
    challenge: "Calcule quanto o aluno em recuperação precisa tirar para alcançar a aprovação.",
    starterCode: `algoritmo "MediaPonderada"
var
   n1, n2, n3, media: real
inicio
   escreval("=== SISTEMA DE MEDIAS DO PROJETA AULA ===")
   escreva("Nota 1 (peso 2): ")
   leia(n1)
   escreva("Nota 2 (peso 3): ")
   leia(n2)
   escreva("Nota 3 (peso 5): ")
   leia(n3)
   
   media <- (n1 * 2 + n2 * 3 + n3 * 5) / 10
   escreval("Media final ponderada: ", media)
   
   se media >= 7.0 entao
      escreval("Resultado: APROVADO COM EXCELENCIA!")
   senao
      se media >= 5.0 entao
         escreval("Resultado: EM RECUPERACAO.")
      senao
         escreval("Resultado: REPROVADO.")
      fimse
   fimse
fimalgoritmo`
  },
  {
    id: "proj-vg-04",
    module: "visualg",
    title: "Tabuada Interativa Personalizada",
    description: "Permite ao usuário escolher qualquer número e o limite máximo para gerar a tabuada completa.",
    objective: "Dominar o laço de repetição 'para' ou 'enquanto' com parâmetros dinâmicos.",
    requirements: [
      "Receber o número base da tabuada (ex: 7)",
      "Receber o limite final da multiplicação (ex: de 1 até 15)",
      "Imprimir no console cada linha formatada (7 x 1 = 7, etc.)"
    ],
    challenge: "Adicione uma opção para que o usuário escolha ver apenas os resultados pares da tabuada.",
    starterCode: `algoritmo "GeradorTabuada"
var
   base, limite, i, total: inteiro
inicio
   escreval("=== GERADOR DE TABUADA AUTOMATICO ===")
   escreva("Qual numero deseja calcular? ")
   leia(base)
   escreva("Ate qual multiplicador (ex: 10, 20)? ")
   leia(limite)
   
   escreval("-------------------------------------")
   para i de 1 ate limite faca
      total <- base * i
      escreval(base, " x ", i, " = ", total)
   fimpara
   escreval("-------------------------------------")
fimalgoritmo`
  },
  {
    id: "proj-vg-05",
    module: "visualg",
    title: "Sistema de Aprovação com Conceitos (A, B, C, D)",
    description: "Converte notas numéricas em conceitos acadêmicos e gera uma declaração final.",
    objective: "Praticar 'escolha/caso' ou 'se/senao' encadeados em classificações por faixas.",
    requirements: [
      "Ler a nota final de 0 a 100 pontos",
      "Faixas: 90 a 100 = Conceito A (Excelente), 75 a 89 = Conceito B (Bom), 50 a 74 = Conceito C (Regular), abaixo de 50 = Conceito D (Insuficiente)"
    ],
    challenge: "Contabilize a porcentagem de frequência do aluno (mínimo de 75% de presença para aprovação).",
    starterCode: `algoritmo "ConceitoEscolar"
var
   pontos: real
inicio
   escreva("Digite a pontuacao final do estudante (0 a 100): ")
   leia(pontos)
   
   se pontos >= 90 entao
      escreval("Conceito A: Desempenho Excelente!")
   senao
      se pontos >= 75 entao
         escreval("Conceito B: Bom desempenho!")
      senao
         se pontos >= 50 entao
            escreval("Conceito C: Regular / Atendeu aos requisitos minimos.")
         senao
            escreval("Conceito D: Insuficiente. Necessita reforco.")
         fimse
      fimse
   fimse
fimalgoritmo`
  },
  {
    id: "proj-vg-06",
    module: "visualg",
    title: "Cadastro de Contatos com Vetor",
    description: "Armazene os nomes e telefones de 3 contatos em vetores e permita a listagem completa.",
    objective: "Utilizar arrays unidimensionais paralelos (vetores de nomes e números).",
    requirements: [
      "Declarar vetor[1..3] de caractere para nomes e telefones",
      "Preencher os 3 registros usando um laço",
      "Exibir um relatório formatado de todos os contatos cadastrados"
    ],
    challenge: "Adicione uma busca simples para encontrar o telefone a partir do nome digitado.",
    starterCode: `algoritmo "AgendaTelefonica"
var
   nomes: vetor[1..3] de caractere
   telefones: vetor[1..3] de caractere
   i: inteiro
inicio
   escreval("=== CADASTRO DE CONTATOS (3 REGISTROS) ===")
   para i de 1 ate 3 faca
      escreva("Nome do contato ", i, ": ")
      leia(nomes[i])
      escreva("Telefone de ", nomes[i], ": ")
      leia(telefones[i])
   fimpara
   
   escreval("=== LISTAGEM DA AGENDA ===")
   para i de 1 ate 3 faca
      escreval(i, " - ", nomes[i], " | Tel: ", telefones[i])
   fimpara
fimalgoritmo`
  },
  {
    id: "proj-vg-07",
    module: "visualg",
    title: "Controle de Estoque Básico",
    description: "Gerencia a entrada e saída de peças de hardware em uma assistência técnica.",
    objective: "Integrar laço 'repita/ate', menu com 'escolha' e atualização de estoque.",
    requirements: [
      "Iniciar com estoque zerado ou inicial",
      "Menu: 1. Adicionar peças, 2. Registrar saída (venda), 3. Consultar saldo, 4. Sair",
      "Não permitir saídas maiores que o saldo disponível em estoque"
    ],
    challenge: "Adicione o valor em reais de cada peça e mostre o patrimônio financeiro total do estoque.",
    starterCode: `algoritmo "ControleEstoque"
var
   estoque, qtd, opcao: inteiro
inicio
   estoque <- 10 // Saldo inicial de pecas (ex: SSDs)
   repita
      escreval("=== ESTOQUE ATUAL: ", estoque, " UNIDADES ===")
      escreval("1. Entrada de pecas (reposicao)")
      escreval("2. Saida de pecas (venda)")
      escreval("3. Sair")
      escreva("Opcao: ")
      leia(opcao)
      
      escolha opcao
         caso 1
            escreva("Quantidade que entrou: ")
            leia(qtd)
            estoque <- estoque + qtd
            escreval("Estoque atualizado com sucesso!")
         caso 2
            escreva("Quantidade vendida: ")
            leia(qtd)
            se qtd <= estoque entao
               estoque <- estoque - qtd
               escreval("Venda confirmada!")
            senao
               escreval("ERRO: Quantidade insuficiente em estoque!")
            fimse
         caso 3
            escreval("Encerrando o controle de estoque...")
         outrocaso
            escreval("Opcao invalida.")
      fimescolha
   ate opcao = 3
fimalgoritmo`
  },

  // --- PROJETOS DE HTML E CSS ---
  {
    id: "proj-web-01",
    module: "web",
    title: "Página Pessoal do Estudante",
    description: "Desenvolva uma página biográfica apresentando suas metas de carreira, tecnologias favoritas e links.",
    objective: "Combinar tags semânticas (header, main, section), listas, imagens e estilização moderna.",
    requirements: [
      "Foto de perfil arredondada",
      "Nome e biografia curta de apresentação",
      "Lista de habilidades e tecnologias em estudo",
      "Links para contato ou redes sociais estilizados como botões"
    ],
    challenge: "Adicione um modo escuro elegante com transição suave nos links ao passar o mouse.",
    starterCode: `<header class="perfil-topo">
  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80" alt="Foto de Perfil" class="foto-perfil">
  <h1>Beatriz Silva</h1>
  <p class="profissao">Estudante de Informática | Desenvolvedora Front-end Júnior</p>
</header>
<main class="perfil-corpo">
  <section class="sobre">
    <h2>Sobre Mim</h2>
    <p>Apaixonada por computadores, design de interfaces e algoritmos. Atualmente estudando no Projeta Aula.</p>
  </section>
  <section class="habilidades">
    <h2>Habilidades em Progresso</h2>
    <div class="tags">
      <span class="tag">Visualg 3.0</span>
      <span class="tag">HTML5 Semântico</span>
      <span class="tag">CSS3 Moderno</span>
      <span class="tag">Manutenção de Hardware</span>
    </div>
  </section>
</main>`,
    starterCss: `body {
  background-color: #0a0c10;
  color: #f1f5f9;
  font-family: 'Segoe UI', Tahoma, sans-serif;
  margin: 0;
  padding: 30px 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.perfil-topo {
  text-align: center;
  margin-bottom: 24px;
}
.foto-perfil {
  width: 110px;
  height: 110px;
  border-radius: 50%;
  border: 3px solid #ff6b00;
  box-shadow: 0 0 25px rgba(255, 107, 0, 0.4);
}
h1 { margin: 12px 0 4px; font-size: 26px; color: #ffffff; }
.profissao { color: #ff6b00; margin: 0; font-size: 14px; font-weight: 600; }
.perfil-corpo { max-width: 480px; width: 100%; }
section { background: #131722; padding: 20px; border-radius: 12px; border: 1px solid #232936; margin-bottom: 16px; }
h2 { color: #ff6b00; font-size: 18px; margin-top: 0; border-bottom: 1px solid #232936; padding-bottom: 8px; }
p { font-size: 14px; line-height: 1.6; color: #94a3b8; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tag { background: #1e2538; color: #38bdf8; padding: 6px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }`
  },
  {
    id: "proj-web-02",
    module: "web",
    title: "Cartão de Perfil (Dev Card)",
    description: "Crie um card de desenvolvedor compacto e moderno com avatar, estatísticas de projetos e status online.",
    objective: "Praticar Flexbox, posicionamento absoluto para badge de status e sombras refinadas.",
    requirements: [
      "Container com largura máxima e centralizado",
      "Ponto de luz verde indicando status online (position: absolute)",
      "Grade de números estatísticos (Projetos, Cursos, Pontos)"
    ],
    challenge: "Adicione um efeito de brilho em gradiente na borda do card.",
    starterCode: `<div class="dev-card">
  <div class="avatar-area">
    <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80" alt="Dev" class="avatar-img">
    <span class="status-online" title="Online agora"></span>
  </div>
  <h3>Lucas Fernandes</h3>
  <p class="cargo">Técnico em Redes & Software</p>
  
  <div class="stats-row">
    <div class="stat"><span class="num">14</span><span class="lbl">Aulas</span></div>
    <div class="stat"><span class="num">8</span><span class="lbl">Projetos</span></div>
    <div class="stat"><span class="num">920</span><span class="lbl">Pontos</span></div>
  </div>
  <button class="btn-conectar">Conectar Perfil</button>
</div>`,
    starterCss: `body {
  background: #0f172a;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  font-family: sans-serif;
}
.dev-card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
  width: 280px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.5);
  color: white;
}
.avatar-area { position: relative; width: 80px; height: 80px; margin: 0 auto; }
.avatar-img { width: 100%; height: 100%; border-radius: 50%; border: 2px solid #38bdf8; }
.status-online {
  position: absolute; bottom: 4px; right: 4px; width: 14px; height: 14px;
  background: #10b981; border: 2px solid #1e293b; border-radius: 50%;
}
h3 { margin: 12px 0 2px; font-size: 18px; }
.cargo { font-size: 13px; color: #94a3b8; margin: 0 0 16px; }
.stats-row {
  display: flex; justify-content: space-around;
  background: #0f172a; padding: 12px; border-radius: 10px; margin-bottom: 16px;
}
.stat .num { display: block; font-size: 16px; font-weight: bold; color: #38bdf8; }
.stat .lbl { font-size: 11px; color: #64748b; }
.btn-conectar {
  width: 100%; background: #ea580c; color: white; border: 0; padding: 10px;
  border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s;
}
.btn-conectar:hover { background: #c2410c; }`
  },
  {
    id: "proj-web-03",
    module: "web",
    title: "Página de Apresentação de Produto Tech",
    description: "Crie um showroom para um produto de hardware (ex: Teclado Mecânico RGB ou Placa de Vídeo).",
    objective: "Combinar galeria de fotos, especificações em tópicos e botão de compra com destaque.",
    requirements: [
      "Imagem grande em destaque",
      "Título com preço formatado",
      "Lista de recursos técnicos com ícones ou marcadores estilizados",
      "Botão de chamada para ação (CTA) 'Comprar com Desconto'"
    ],
    challenge: "Adicione um seletor de cores ou switches mecânicos usando botões de rádio estilizados.",
    starterCode: `<div class="produto-box">
  <div class="produto-foto">
    <img src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=80" alt="Teclado Mecânico RGB">
  </div>
  <div class="produto-detalhes">
    <span class="selo-oferta">OFERTA ESPECIAL</span>
    <h2>Teclado Mecânico Projeta Aula</h2>
    <div class="preco-area">
      <span class="de">R$ 380,00</span>
      <span class="por">R$ 249,90</span>
    </div>
    <ul class="recursos">
      <li>✓ Switches azuis táteis de resposta rápida</li>
      <li>✓ Iluminação RGB 16.8 milhões de cores</li>
      <li>✓ Cabo USB-C removível reforçado</li>
    </ul>
    <button class="btn-cta">Adicionar ao Carrinho</button>
  </div>
</div>`,
    starterCss: `body { background: #0b0f17; font-family: sans-serif; padding: 20px; display: flex; justify-content: center; }
.produto-box {
  display: flex; flex-direction: column; max-width: 420px; background: #131722;
  border: 1px solid #232936; border-radius: 16px; overflow: hidden; color: white;
}
.produto-foto img { width: 100%; height: 220px; object-fit: cover; }
.produto-detalhes { padding: 24px; }
.selo-oferta { background: #ea580c; color: white; font-size: 11px; font-weight: bold; padding: 4px 8px; border-radius: 4px; }
h2 { margin: 12px 0 8px; font-size: 22px; }
.preco-area { margin-bottom: 16px; }
.de { color: #64748b; text-decoration: line-through; margin-right: 8px; font-size: 14px; }
.por { color: #10b981; font-size: 24px; font-weight: bold; }
.recursos { list-style: none; padding: 0; margin: 0 0 20px; color: #94a3b8; font-size: 13px; line-height: 1.8; }
.btn-cta { width: 100%; background: #ea580c; color: white; border: 0; padding: 12px; border-radius: 8px; font-weight: bold; cursor: pointer; }`
  },
  {
    id: "proj-web-04",
    module: "web",
    title: "Página de Login Moderna com Formulário",
    description: "Construa uma interface de autenticação completa com campos de e-mail, senha e 'Lembrar de mim'.",
    objective: "Trabalhar com tags <form>, validação nativa de campos, checkbox customizado e foco de bordas.",
    requirements: [
      "Logotipo ou ícone centralizado no topo",
      "Campos com validação automática (type='email' e type='password')",
      "Link de 'Esqueceu a senha?'",
      "Botão de login estilizado com efeito hover"
    ],
    challenge: "Adicione um divisor com 'ou continue com GitHub / Google'.",
    starterCode: `<div class="login-wrapper">
  <div class="login-card">
    <div class="logo">⚡ Projeta Aula</div>
    <h2>Acesse sua conta</h2>
    <p class="sub">Continue de onde parou no curso de Lógica</p>
    
    <form>
      <div class="campo">
        <label for="email">E-mail</label>
        <input type="email" id="email" required placeholder="aluno@projetaaula.com.br">
      </div>
      <div class="campo">
        <label for="senha">Senha</label>
        <input type="password" id="senha" required minlength="6" placeholder="••••••••">
      </div>
      
      <div class="opcoes">
        <label><input type="checkbox"> Lembrar acesso</label>
        <a href="#recuperar">Esqueceu a senha?</a>
      </div>
      
      <button type="submit" class="btn-login">Entrar na Plataforma</button>
    </form>
  </div>
</div>`,
    starterCss: `body { background: #0a0c10; font-family: sans-serif; margin: 0; display: flex; justify-content: center; align-items: center; min-height: 100vh; }
.login-card {
  background: #121620; border: 1px solid #1f2638; border-radius: 16px;
  padding: 32px; width: 100%; max-width: 340px; color: white;
  box-shadow: 0 25px 50px rgba(0,0,0,0.6);
}
.logo { color: #ff6b00; font-weight: 800; font-size: 20px; text-align: center; margin-bottom: 12px; }
h2 { margin: 0; font-size: 22px; text-align: center; }
.sub { color: #64748b; font-size: 13px; text-align: center; margin: 6px 0 24px; }
.campo { margin-bottom: 16px; }
label { display: block; font-size: 12px; color: #94a3b8; margin-bottom: 4px; }
input[type="email"], input[type="password"] {
  width: 100%; box-sizing: border-box; padding: 10px 12px; background: #0a0c10;
  border: 1px solid #232c40; border-radius: 8px; color: white;
}
input:focus { border-color: #ff6b00; outline: none; }
.opcoes { display: flex; justify-content: space-between; font-size: 12px; margin-bottom: 20px; color: #94a3b8; }
.opcoes a { color: #ff6b00; text-decoration: none; }
.btn-login {
  width: 100%; background: #ff6b00; color: white; border: 0; padding: 12px;
  border-radius: 8px; font-weight: bold; cursor: pointer; transition: 0.2s;
}
.btn-login:hover { background: #ea580c; }`
  },
  {
    id: "proj-web-05",
    module: "web",
    title: "Página de Contato com Validação",
    description: "Crie um formulário de mensagem com campo de seleção de assunto e área de texto.",
    objective: "Utilizar tags de formulário semânticas completas com feedback visual de preenchimento.",
    requirements: [
      "Campos: Nome, E-mail, Assunto (select) e Mensagem (textarea)",
      "Validação com bordas verdes em campos preenchidos",
      "Informações de contato e horário de suporte ao lado"
    ],
    challenge: "Adicione um campo de upload de arquivo (input type='file') para anexo de prints de erros.",
    starterCode: `<div class="contato-container">
  <h2>Fale com os Professores</h2>
  <p>Tire suas dúvidas sobre os exercícios de Visualg ou HTML/CSS.</p>
  <form>
    <div class="linha">
      <input type="text" placeholder="Seu nome" required>
      <input type="email" placeholder="Seu e-mail" required>
    </div>
    <select required>
      <option value="">Selecione o assunto...</option>
      <option value="duvida">Dúvida em Algoritmo</option>
      <option value="erro">Erro no Laboratório</option>
      <option value="sugestao">Sugestão de Aula</option>
    </select>
    <textarea rows="4" placeholder="Descreva sua dúvida detalhadamente..." required></textarea>
    <button type="submit">Enviar Dúvida</button>
  </form>
</div>`,
    starterCss: `body { background: #0f172a; font-family: sans-serif; padding: 20px; display: flex; justify-content: center; }
.contato-container { max-width: 440px; width: 100%; background: #1e293b; padding: 28px; border-radius: 14px; color: white; }
h2 { margin-top: 0; color: #f59e0b; }
p { font-size: 13px; color: #94a3b8; margin-bottom: 20px; }
.linha { display: flex; gap: 10px; margin-bottom: 12px; }
input, select, textarea {
  width: 100%; box-sizing: border-box; background: #0f172a; border: 1px solid #334155;
  border-radius: 6px; padding: 10px; color: white; margin-bottom: 12px;
}
input:focus, textarea:focus, select:focus { border-color: #f59e0b; outline: none; }
button { width: 100%; background: #ea580c; color: white; border: 0; padding: 12px; border-radius: 6px; font-weight: bold; cursor: pointer; }`
  },
  {
    id: "proj-web-06",
    module: "web",
    title: "Portfólio de Projetos Tech",
    description: "Apresente uma galeria com os trabalhos desenvolvidos no curso técnico usando grade CSS Grid.",
    objective: "Dominar CSS Grid com repeat e autofit para criar layouts perfeitamente responsivos.",
    requirements: [
      "Cabeçalho com título e filtro de categorias",
      "Grade com 3 cartões de projetos contendo imagem, título e tags",
      "Efeito de elevação suave ao passar o mouse sobre cada cartão"
    ],
    challenge: "Adicione botões 'Ver Código' e 'Demonstração' em cada card de projeto.",
    starterCode: `<header class="portfolio-header">
  <h2>Meus Projetos Desenvolvidos</h2>
  <p>Trabalhos práticos de lógica e programação web</p>
</header>
<div class="portfolio-grid">
  <div class="p-card">
    <div class="p-thumb p1"></div>
    <div class="p-info">
      <span class="tag-cat">VISUALG</span>
      <h3>Calculadora Eleitoral</h3>
      <p>Algoritmo de validação de maioridade e obrigatoriedade de voto.</p>
    </div>
  </div>
  <div class="p-card">
    <div class="p-thumb p2"></div>
    <div class="p-info">
      <span class="tag-cat">HTML & CSS</span>
      <h3>Landing Page Tech</h3>
      <p>Site institucional moderno com flexbox e gradientes escuros.</p>
    </div>
  </div>
</div>`,
    starterCss: `body { background: #0a0c10; font-family: sans-serif; color: white; padding: 24px; }
.portfolio-header { text-align: center; margin-bottom: 24px; }
.portfolio-header h2 { color: #ff6b00; margin: 0 0 6px; }
.portfolio-header p { color: #64748b; font-size: 14px; margin: 0; }
.portfolio-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
.p-card { background: #131722; border: 1px solid #232936; border-radius: 12px; overflow: hidden; transition: 0.3s; }
.p-card:hover { transform: translateY(-4px); border-color: #ff6b00; }
.p-thumb { height: 110px; background: #1e2538; }
.p1 { background: linear-gradient(135deg, #ea580c, #f59e0b); }
.p2 { background: linear-gradient(135deg, #0284c7, #38bdf8); }
.p-info { padding: 16px; }
.tag-cat { font-size: 10px; font-weight: bold; color: #ff6b00; letter-spacing: 1px; }
h3 { margin: 6px 0; font-size: 16px; }
p { font-size: 12px; color: #94a3b8; margin: 0; }`
  },
  {
    id: "proj-web-07",
    module: "web",
    title: "Página Inicial de um Site (Landing Page Completa)",
    description: "Construa a página inicial completa de uma escola de tecnologia: Navbar, Hero, Seção de Cursos e Rodapé.",
    objective: "Consolidar 100% dos conceitos de HTML semântico e CSS moderno em um projeto real de ponta a ponta.",
    requirements: [
      "Navbar fixo ou destacado com logotipo e links",
      "Hero banner com título impactante, subtítulo e botão de ação",
      "Seção de cartões de benefícios ou módulos",
      "Rodapé semântico com copyright e contatos"
    ],
    challenge: "Torne a barra de navegação adaptável para celulares com botão de menu hamburguer.",
    starterCode: `<nav class="navbar">
  <div class="logo">PROJETA <span>AULA</span></div>
  <div class="nav-links">
    <a href="#cursos">Cursos</a>
    <a href="#lab">Laboratório</a>
    <a href="#sobre">Sobre</a>
  </div>
</nav>

<section class="hero">
  <h1>Aprenda a Programar do Absoluto Zero</h1>
  <p>Lógica de programação com Visualg 3.0 e desenvolvimento web com HTML e CSS explicados passo a passo.</p>
  <button class="btn-hero">Começar Agora Gratuitamente</button>
</section>

<section class="modulos-grid">
  <div class="mod-card">
    <div class="icon">💻</div>
    <h3>Lógica com Visualg</h3>
    <p>Comandos em português para treinar raciocínio sem barreiras.</p>
  </div>
  <div class="mod-card">
    <div class="icon">🌐</div>
    <h3>HTML & CSS Moderno</h3>
    <p>Crie páginas reais e aprenda as tecnologias que movem a internet.</p>
  </div>
  <div class="mod-card">
    <div class="icon">⚡</div>
    <h3>Laboratório Prático</h3>
    <p>Execute algoritmos e visualize códigos instantaneamente.</p>
  </div>
</section>

<footer class="footer">
  <p>© 2026 Projeta Aula — Informática para Todos.</p>
</footer>`,
    starterCss: `body { background: #0a0c10; color: #f8fafc; font-family: 'Segoe UI', Tahoma, sans-serif; margin: 0; }
.navbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 24px; background: #121620; border-bottom: 1px solid #1f2638;
}
.logo { font-weight: 800; font-size: 18px; letter-spacing: 1px; }
.logo span { color: #ff6b00; }
.nav-links a { color: #94a3b8; text-decoration: none; margin-left: 16px; font-size: 13px; font-weight: 600; }
.nav-links a:hover { color: #ff6b00; }
.hero { text-align: center; padding: 50px 20px; max-width: 650px; margin: 0 auto; }
.hero h1 { font-size: 32px; margin: 0 0 16px; background: linear-gradient(135deg, #ffffff, #94a3b8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
.hero p { color: #94a3b8; font-size: 15px; line-height: 1.6; margin-bottom: 24px; }
.btn-hero { background: #ff6b00; color: white; border: 0; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 14px; cursor: pointer; box-shadow: 0 4px 20px rgba(255, 107, 0, 0.4); }
.modulos-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; max-width: 800px; margin: 0 auto 50px; padding: 0 20px; }
.mod-card { background: #121620; border: 1px solid #1f2638; padding: 20px; border-radius: 12px; text-align: center; }
.icon { font-size: 28px; margin-bottom: 8px; }
.mod-card h3 { color: #ff6b00; font-size: 16px; margin: 6px 0; }
.mod-card p { font-size: 12px; color: #94a3b8; margin: 0; }
.footer { text-align: center; padding: 24px; border-top: 1px solid #1f2638; font-size: 12px; color: #64748b; }`
  }
];

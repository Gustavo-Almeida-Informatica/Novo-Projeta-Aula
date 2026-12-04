import { Lesson } from "../types";

export const VISUALG_BASICO_LESSONS: Lesson[] = [
  {
    id: "vg-b-01",
    track: "visualg",
    level: "basico",
    title: "1. O que é Lógica de Programação?",
    objective: "Compreender o conceito fundamental de raciocínio lógico aplicado a computadores.",
    explanation: [
      "A lógica de programação é a forma de organizar pensamentos e instruções para que o computador consiga resolver um determinado problema ou executar uma tarefa.",
      "O computador não 'pensa' sozinho; ele apenas executa com extrema velocidade e precisão as ordens exatas que recebe de nós, desenvolvedores.",
      "Pensar logicamente na programação significa decompor um problema grande em passos simples, ordenados e sem ambiguidades."
    ],
    steps: [
      "Identifique o objetivo final (ex: somar dois números).",
      "Defina quais dados são necessários (ex: primeiro número e segundo número).",
      "Determine a sequência de ações lógicas para alcançar o objetivo.",
      "Mostre o resultado final ao usuário."
    ],
    code: `algoritmo "Minha Primeira Mensagem"
// Objetivo: Exibir uma mensagem de boas-vindas na tela
var
   // Nenhuma variável necessária por enquanto
inicio
   escreval("Ola! Seja bem-vindo ao mundo da programacao!")
   escreval("A logica e a base de todo bom desenvolvedor.")
fimalgoritmo`,
    codeParts: [
      {
        code: 'algoritmo "Minha Primeira Mensagem"',
        explanation: "Indica o início do algoritmo e define seu nome identificador."
      },
      {
        code: "var",
        explanation: "Área reservada para declarar as variáveis que o algoritmo usará."
      },
      {
        code: "inicio",
        explanation: "Marca o ponto exato onde os comandos começam a ser executados."
      },
      {
        code: 'escreval("Ola! Seja bem-vindo ao mundo da programacao!")',
        explanation: "Exibe o texto na tela e salta para a próxima linha (o 'l' no final de escreval significa linha nova)."
      },
      {
        code: "fimalgoritmo",
        explanation: "Indica o encerramento do algoritmo."
      }
    ],
    expectedOutput: `Ola! Seja bem-vindo ao mundo da programacao!
A logica e a base de todo bom desenvolvedor.`,
    exercise: {
      prompt: "Crie um algoritmo que mostre na tela o seu nome e o curso Técnico em Informática do Projeta Aula.",
      hint: "Use duas linhas com o comando escreval.",
      starterCode: `algoritmo "Apresentacao"
var
inicio
   // Escreva seus comandos aqui
fimalgoritmo`,
      solution: `algoritmo "Apresentacao"
var
inicio
   escreval("Meu nome e Aluno Projeta Aula")
   escreval("Curso: Tecnico em Informatica")
fimalgoritmo`
    }
  },
  {
    id: "vg-b-02",
    track: "visualg",
    level: "basico",
    title: "2. O que é Algoritmo?",
    objective: "Entender o que caracteriza uma sequência finita de passos e suas propriedades.",
    explanation: [
      "Um algoritmo é uma sequência finita de instruções bem definidas, não ambíguas e executáveis para realizar uma tarefa.",
      "No nosso cotidiano usamos algoritmos o tempo todo: uma receita de bolo, o manual de montagem de um móvel ou as instruções para trocar o pneu de um carro.",
      "Três características fundamentais de qualquer algoritmo: ter início e fim (finitude), não deixar dúvidas sobre cada ação (clareza) e atingir o objetivo proposto (eficácia)."
    ],
    steps: [
      "Entrada: os dados que você recebe (ex: dois valores).",
      "Processamento: o que você faz com esses dados (ex: soma).",
      "Saída: o resultado que você entrega (ex: total)."
    ],
    code: `algoritmo "Rotina Matinal"
// Representando uma sequência finita de passos
var
inicio
   escreval("Passo 1: Despertar as 06:30")
   escreval("Passo 2: Escovar os dentes e lavar o rosto")
   escreval("Passo 3: Tomar cafe da manha nutritivo")
   escreval("Passo 4: Ligar o computador e estudar logica")
fimalgoritmo`,
    codeParts: [
      {
        code: "algoritmo \"Rotina Matinal\"",
        explanation: "Título representativo do que o algoritmo executa."
      },
      {
        code: "escreval(\"Passo 1: Despertar as 06:30\")",
        explanation: "Primeira instrução da sequência linear."
      }
    ],
    expectedOutput: `Passo 1: Despertar as 06:30
Passo 2: Escovar os dentes e lavar o rosto
Passo 3: Tomar cafe da manha nutritivo
Passo 4: Ligar o computador e estudar logica`,
    exercise: {
      prompt: "Escreva um algoritmo com 4 passos para ligar um computador e abrir o navegador.",
      solution: `algoritmo "Ligar Computador"
var
inicio
   escreval("1. Pressionar o botao power no gabinete")
   escreval("2. Aguardar o sistema operacional inicializar")
   escreval("3. Fazer login com usuario e senha")
   escreval("4. Clicar duas vezes no icone do navegador")
fimalgoritmo`
    }
  },
  {
    id: "vg-b-03",
    track: "visualg",
    level: "basico",
    title: "3. O que é o Visualg 3.0?",
    objective: "Conhecer a ferramenta didática padrão das escolas técnicas brasileiras e o Portugol.",
    explanation: [
      "O Visualg (Visualizador de Algoritmos) é um software criado para o ensino de algoritmos utilizando a linguagem Portugol (pseudocódigo em língua portuguesa).",
      "Ele permite que estudantes foquem no raciocínio lógico sem o obstáculo inicial da sintaxe em inglês de linguagens como C, Java ou Python.",
      "No Visualg 3.0, os comandos são palavras naturais em português: escreva, leia, se, senao, enquanto, para, inicio e fimalgoritmo."
    ],
    code: `algoritmo "Conhecendo o Visualg"
var
inicio
   escreval("Visualg 3.0: Ambiente educacional de Portugol")
   escreval("Comandos em portugues facilitam o aprendizado!")
fimalgoritmo`,
    codeParts: [
      {
        code: "algoritmo",
        explanation: "Palavra reservada que abre o programa."
      },
      {
        code: "fimalgoritmo",
        explanation: "Palavra reservada que encerra o programa."
      }
    ],
    expectedOutput: `Visualg 3.0: Ambiente educacional de Portugol
Comandos em portugues facilitam o aprendizado!`,
    exercise: {
      prompt: "Crie um algoritmo chamado 'BoasVindasVisualg' que imprima 'Aprendendo Portugol no Projeta Aula!'.",
      solution: `algoritmo "BoasVindasVisualg"
var
inicio
   escreval("Aprendendo Portugol no Projeta Aula!")
fimalgoritmo`
    }
  },
  {
    id: "vg-b-04",
    track: "visualg",
    level: "basico",
    title: "4. Estrutura Básica de um Algoritmo",
    objective: "Dominar o esqueleto obrigatório de todo programa no Visualg.",
    explanation: [
      "Todo algoritmo no Visualg obedece rigorosamente a quatro seções estruturais:",
      "1. Cabeçalho: algoritmo \"Nome do Programa\"",
      "2. Declaração: var (onde listamos variáveis)",
      "3. Início dos comandos: inicio",
      "4. Fim do bloco: fimalgoritmo",
      "Qualquer instrução fora desse esqueleto gerará um erro de sintaxe."
    ],
    code: `algoritmo "Esqueleto Completo"
var
   idade: inteiro
inicio
   idade <- 17
   escreval("Estrutura basica dominada! Idade cadastrada: ", idade)
fimalgoritmo`,
    codeParts: [
      {
        code: "idade: inteiro",
        explanation: "Declaração de uma variável chamada idade do tipo número inteiro."
      },
      {
        code: "idade <- 17",
        explanation: "Operador de atribuição (<-): guarda o valor 17 dentro da gaveta de memória 'idade'."
      }
    ],
    expectedOutput: `Estrutura basica dominada! Idade cadastrada: 17`,
    exercise: {
      prompt: "Monte a estrutura completa com uma variável 'ano' do tipo inteiro que receba o ano atual e exiba na tela.",
      solution: `algoritmo "AnoAtual"
var
   ano: inteiro
inicio
   ano <- 2026
   escreval("Ano registrado: ", ano)
fimalgoritmo`
    }
  },
  {
    id: "vg-b-05",
    track: "visualg",
    level: "basico",
    title: "5. Variáveis e Constantes",
    objective: "Entender como a memória RAM armazena informações durante a execução do programa.",
    explanation: [
      "Uma variável é um espaço nomeado na memória do computador destinado a guardar um valor que pode mudar durante a execução.",
      "Imagine uma gaveta com uma etiqueta. O nome da etiqueta é o identificador da variável (ex: preco) e o conteúdo dentro da gaveta é o valor (ex: 49.90).",
      "Regras para nomes de variáveis no Visualg: devem começar com letra, não podem ter espaços, não podem ter caracteres especiais (apenas letras, números e sublinhado) e não podem ser palavras reservadas."
    ],
    code: `algoritmo "Trabalhando com Variaveis"
var
   pontos: inteiro
   nomeJogador: caractere
inicio
   nomeJogador <- "Carlos"
   pontos <- 100
   escreval("Jogador: ", nomeJogador)
   escreval("Pontos iniciais: ", pontos)
   
   // Atualizando o valor da variavel
   pontos <- pontos + 50
   escreval("Pontos apos vitoria: ", pontos)
fimalgoritmo`,
    codeParts: [
      {
        code: "pontos <- pontos + 50",
        explanation: "O computador calcula o lado direito primeiro (100 + 50 = 150) e então guarda o novo valor na variável 'pontos'."
      }
    ],
    expectedOutput: `Jogador: Carlos
Pontos iniciais: 100
Pontos apos vitoria: 150`,
    exercise: {
      prompt: "Declare uma variável 'saldo' do tipo real com 200.0, some 80.0 e exiba o resultado.",
      solution: `algoritmo "SaldoBancario"
var
   saldo: real
inicio
   saldo <- 200.0
   saldo <- saldo + 80.0
   escreval("Saldo final: R$ ", saldo)
fimalgoritmo`
    }
  },
  {
    id: "vg-b-06",
    track: "visualg",
    level: "basico",
    title: "6. Tipos de Dados: Inteiro, Real, Caractere e Lógico",
    objective: "Diferenciar os 4 tipos primitivos de dados suportados pelo Visualg 3.0.",
    explanation: [
      "O computador precisa saber que tipo de dado está guardando para reservar a memória correta:",
      "• inteiro: números positivos, negativos ou zero sem casas decimais (ex: -5, 0, 10, 42).",
      "• real: números com casas decimais (ex: 3.14, 99.90, -0.5). No código usamos ponto, nunca vírgula.",
      "• caractere: textos, palavras ou letras, sempre delimitados por aspas duplas (ex: \"Maria\", \"Avenida Brasil\").",
      "• logico: assume apenas dois estados verdadeiros ou falsos: VERDADEIRO ou FALSO."
    ],
    code: `algoritmo "Demonstrando Tipos"
var
   idade: inteiro
   altura: real
   aluno: caractere
   matriculado: logico
inicio
   idade <- 16
   altura <- 1.75
   aluno <- "Beatriz Silva"
   matriculado <- verdadeiro

   escreval("Aluno: ", aluno)
   escreval("Idade: ", idade, " anos")
   escreval("Altura: ", altura, " m")
   escreval("Matricula ativa: ", matriculado)
fimalgoritmo`,
    codeParts: [
      {
        code: "matriculado <- verdadeiro",
        explanation: "Atribui o valor booleano verdadeiro (tipo lógico)."
      }
    ],
    expectedOutput: `Aluno: Beatriz Silva
Idade: 16 anos
Altura: 1.75 m
Matricula ativa: VERDADEIRO`,
    exercise: {
      prompt: "Declare 4 variáveis (uma de cada tipo) para representar um produto: codigo (inteiro), preco (real), descricao (caractere) e emEstoque (logico).",
      solution: `algoritmo "ProdutoLoja"
var
   codigo: inteiro
   preco: real
   descricao: caractere
   emEstoque: logico
inicio
   codigo <- 101
   preco <- 29.90
   descricao <- "Mouse USB"
   emEstoque <- verdadeiro
   escreval(descricao, " - R$ ", preco)
fimalgoritmo`
    }
  },
  {
    id: "vg-b-07",
    track: "visualg",
    level: "basico",
    title: "7. Comandos escreva e escreval",
    objective: "Dominar a exibição de dados no console e saber quando pular linha.",
    explanation: [
      "escreva: exibe o texto ou o conteúdo das variáveis e mantém o cursor na mesma linha.",
      "escreval: exibe o texto e pula para a linha de baixo automaticamente (escreva com linha nova).",
      "Você pode separar múltiplos valores por vírgula para combiná-los na mesma linha."
    ],
    code: `algoritmo "Diferenca Escreva e Escreval"
var
inicio
   escreva("Carregando")
   escreva(".")
   escreva(".")
   escreval(".") // este pula linha no final
   escreval("Sistema pronto!")
fimalgoritmo`,
    codeParts: [
      {
        code: "escreva(\"Carregando\")",
        explanation: "Imprime 'Carregando' sem pular linha."
      },
      {
        code: "escreval(\".\")",
        explanation: "Imprime o terceiro ponto e salta o cursor para a próxima linha."
      }
    ],
    expectedOutput: `Carregando...
Sistema pronto!`,
    exercise: {
      prompt: "Use o comando escreva para imprimir 'A' e 'B' na mesma linha, e em seguida escreval para 'C' que pula linha.",
      solution: `algoritmo "LinhaUnica"
var
inicio
   escreva("A")
   escreva("B")
   escreval("C")
   escreval("Fim")
fimalgoritmo`
    }
  },
  {
    id: "vg-b-08",
    track: "visualg",
    level: "basico",
    title: "8. Comando leia",
    objective: "Permitir que o usuário forneça dados ao programa durante a execução.",
    explanation: [
      "O comando leia faz o programa pausar a execução e aguardar que a pessoa digite algo no teclado e aperte ENTER.",
      "O valor digitado é convertido para o tipo da variável indicada e guardado nela.",
      "Boa prática fundamental: sempre coloque um escreva antes de um leia para que o usuário saiba o que deve digitar!"
    ],
    sampleInput: ["Lucas", "19"],
    code: `algoritmo "Leitura de Dados"
var
   nome: caractere
   idade: inteiro
inicio
   escreva("Qual e o seu nome? ")
   leia(nome)
   
   escreva("Quantos anos voce tem? ")
   leia(idade)
   
   escreval("Prazer, ", nome, "! Voce tem ", idade, " anos.")
fimalgoritmo`,
    codeParts: [
      {
        code: "leia(nome)",
        explanation: "Pausa o algoritmo, aguarda a digitação e guarda o texto na variável 'nome'."
      }
    ],
    expectedOutput: `Qual e o seu nome? Lucas
Quantos anos voce tem? 19
Prazer, Lucas! Voce tem 19 anos.`,
    exercise: {
      prompt: "Faça um programa que leia a cidade onde o aluno mora e imprima 'Voce mora em [cidade]!'.",
      solution: `algoritmo "CidadeNatal"
var
   cidade: caractere
inicio
   escreva("Digite sua cidade: ")
   leia(cidade)
   escreval("Voce mora em ", cidade, "!")
fimalgoritmo`
    }
  },
  {
    id: "vg-b-09",
    track: "visualg",
    level: "basico",
    title: "9. Operadores Aritméticos",
    objective: "Realizar cálculos matemáticos de adição, subtração, multiplicação, divisão e resto.",
    explanation: [
      "O Visualg disponibiliza os operadores aritméticos padrão:",
      "• + : Adição (ex: 5 + 3 = 8)",
      "• - : Subtração (ex: 10 - 4 = 6)",
      "• * : Multiplicação (ex: 6 * 7 = 42)",
      "• / : Divisão real (ex: 7 / 2 = 3.5)",
      "• \\ : Divisão inteira (ex: 7 \\ 2 = 3)",
      "• mod ou % : Resto da divisão inteira (ex: 7 mod 2 = 1)",
      "• ^ : Potenciação (ex: 2 ^ 3 = 8)"
    ],
    code: `algoritmo "Calculos Basicos"
var
   n1, n2: inteiro
   soma, subtracao, multiplicacao, resto: inteiro
   divisao: real
inicio
   n1 <- 10
   n2 <- 3
   
   soma <- n1 + n2
   subtracao <- n1 - n2
   multiplicacao <- n1 * n2
   divisao <- n1 / n2
   resto <- n1 mod n2
   
   escreval("Soma: ", soma)
   escreval("Subtracao: ", subtracao)
   escreval("Multiplicacao: ", multiplicacao)
   escreval("Divisao real: ", divisao)
   escreval("Resto da divisao (mod): ", resto)
fimalgoritmo`,
    codeParts: [
      {
        code: "resto <- n1 mod n2",
        explanation: "Calcula o resto da divisão de 10 por 3, que é 1."
      }
    ],
    expectedOutput: `Soma: 13
Subtracao: 7
Multiplicacao: 30
Divisao real: 3.33333333333
Resto da divisao (mod): 1`,
    exercise: {
      prompt: "Crie um algoritmo que declare duas notas (reais), calcule a média simples (nota1 + nota2) / 2 e exiba na tela.",
      solution: `algoritmo "MediaSimples"
var
   n1, n2, media: real
inicio
   n1 <- 8.0
   n2 <- 6.0
   media <- (n1 + n2) / 2
   escreval("Media: ", media)
fimalgoritmo`
    }
  },
  {
    id: "vg-b-10",
    track: "visualg",
    level: "basico",
    title: "10. Operadores Relacionais",
    objective: "Comparar dois valores e obter um resultado lógico (verdadeiro ou falso).",
    explanation: [
      "Operadores relacionais são usados para fazer comparações:",
      "• = : Igual a",
      "• <> : Diferente de",
      "• > : Maior que",
      "• < : Menor que",
      "• >= : Maior ou igual a",
      "• <= : Menor ou igual a",
      "O resultado de qualquer comparação relacional é sempre do tipo LOGICO (verdadeiro ou falso)."
    ],
    code: `algoritmo "Testando Comparacoes"
var
   a, b: inteiro
   resultado: logico
inicio
   a <- 10
   b <- 20
   
   escreval("a = b ? ", a = b)
   escreval("a <> b ? ", a <> b)
   escreval("a < b ? ", a < b)
   escreval("a > b ? ", a > b)
   escreval("a >= 10 ? ", a >= 10)
fimalgoritmo`,
    codeParts: [
      {
        code: "a <> b",
        explanation: "Testa se 'a' é diferente de 'b'. Como 10 é diferente de 20, resulta em VERDADEIRO."
      }
    ],
    expectedOutput: `a = b ? FALSO
a <> b ? VERDADEIRO
a < b ? VERDADEIRO
a > b ? FALSO
a >= 10 ? VERDADEIRO`,
    exercise: {
      prompt: "Crie uma variável idade com valor 18 e mostre se 'idade >= 18' é verdadeiro ou falso.",
      solution: `algoritmo "MaioridadeSimples"
var
   idade: inteiro
inicio
   idade <- 18
   escreval("E maior de idade? ", idade >= 18)
fimalgoritmo`
    }
  },
  {
    id: "vg-b-11",
    track: "visualg",
    level: "basico",
    title: "11. Operadores Lógicos (e, ou, nao)",
    objective: "Combinar múltiplas condições em uma única expressão lógica.",
    explanation: [
      "Quando precisamos testar mais de uma regra ao mesmo tempo, usamos os operadores lógicos:",
      "• e : Retorna VERDADEIRO somente se TODAS as condições forem verdadeiras.",
      "• ou : Retorna VERDADEIRO se pelo menos UMA das condições for verdadeira.",
      "• nao : Inverte o valor lógico (o que era verdadeiro vira falso e vice-versa)."
    ],
    code: `algoritmo "Operadores Logicos"
var
   temIngresso: logico
   temDocumento: logico
   podeEntrar: logico
inicio
   temIngresso <- verdadeiro
   temDocumento <- verdadeiro
   
   podeEntrar <- temIngresso e temDocumento
   escreval("Tem ingresso E documento? Pode entrar: ", podeEntrar)
   
   escreval("Invertendo com nao: ", nao podeEntrar)
fimalgoritmo`,
    codeParts: [
      {
        code: "podeEntrar <- temIngresso e temDocumento",
        explanation: "Ambas precisam ser verdadeiras para 'podeEntrar' receber verdadeiro."
      }
    ],
    expectedOutput: `Tem ingresso E documento? Pode entrar: VERDADEIRO
Invertendo com nao: FALSO`,
    exercise: {
      prompt: "Crie um algoritmo com as variáveis temDinheiro e temPix. Mostre se podePagar (temDinheiro ou temPix) é verdadeiro.",
      solution: `algoritmo "Pagamento"
var
   temDinheiro, temPix, podePagar: logico
inicio
   temDinheiro <- falso
   temPix <- verdadeiro
   podePagar <- temDinheiro ou temPix
   escreval("Consegue pagar a conta? ", podePagar)
fimalgoritmo`
    }
  },
  {
    id: "vg-b-12",
    track: "visualg",
    level: "basico",
    title: "12. Entrada e Saída de Dados Completa",
    objective: "Unir leitura do usuário, processamento aritmético e exibição formatada.",
    explanation: [
      "O fluxo clássico de qualquer sistema de computador é:",
      "1. ENTRADA: leia(...) recebe os dados externos.",
      "2. PROCESSAMENTO: cálculos, comparações e regras de negócio com atribuição (<-).",
      "3. SAÍDA: escreval(...) entrega o resultado pronto."
    ],
    sampleInput: ["5", "8"],
    code: `algoritmo "Calculadora de Area do Retangulo"
var
   base, altura, area, perimetro: real
inicio
   escreval("=== CALCULADORA DE RETANGULO ===")
   escreva("Digite a base do retangulo: ")
   leia(base)
   
   escreva("Digite a altura do retangulo: ")
   leia(altura)
   
   // Processamento
   area <- base * altura
   perimetro <- 2 * (base + altura)
   
   // Saida
   escreval("Area calculada: ", area, " m2")
   escreval("Perimetro: ", perimetro, " m")
fimalgoritmo`,
    codeParts: [
      {
        code: "area <- base * altura",
        explanation: "Calcula o produto entre base e altura fornecidas pelo usuário."
      }
    ],
    expectedOutput: `=== CALCULADORA DE RETANGULO ===
Digite a base do retangulo: 5
Digite a altura do retangulo: 8
Area calculada: 40 m2
Perimetro: 26 m`,
    exercise: {
      prompt: "Construa um algoritmo que leia o valor de um produto e a quantidade comprada, calculando o total a pagar.",
      solution: `algoritmo "TotalCompra"
var
   preco, total: real
   quantidade: inteiro
inicio
   escreva("Preco unitario: ")
   leia(preco)
   escreva("Quantidade: ")
   leia(quantidade)
   total <- preco * quantidade
   escreval("Total a pagar: R$ ", total)
fimalgoritmo`
    }
  },
  {
    id: "vg-b-13",
    track: "visualg",
    level: "basico",
    title: "13. Operações Matemáticas Avançadas",
    objective: "Utilizar funções matemáticas embutidas como raiz quadrada, valor absoluto e arredondamento.",
    explanation: [
      "O Visualg possui funções matemáticas nativas:",
      "• raizq(x) : Raiz quadrada de x",
      "• abs(x) : Valor absoluto (módulo, remove o sinal negativo)",
      "• int(x) : Parte inteira de um número real",
      "• exp(b, e) : Exponenciação (base elevada ao expoente)"
    ],
    code: `algoritmo "Funcoes Matematicas"
var
   numero: real
inicio
   numero <- 25
   escreval("Numero: ", numero)
   escreval("Raiz quadrada: ", raizq(numero))
   escreval("Valor absoluto de -15: ", abs(-15))
   escreval("Parte inteira de 9.87: ", int(9.87))
fimalgoritmo`,
    codeParts: [
      {
        code: "raizq(numero)",
        explanation: "Chama a função embutida que extrai a raiz quadrada de 25, resultando em 5."
      }
    ],
    expectedOutput: `Numero: 25
Raiz quadrada: 5
Valor absoluto de -15: 15
Parte inteira de 9.87: 9`,
    exercise: {
      prompt: "Crie um algoritmo que leia um número real e mostre sua parte inteira usando a função int().",
      solution: `algoritmo "ParteInteira"
var
   valor: real
inicio
   escreva("Digite um valor real: ")
   leia(valor)
   escreval("Parte inteira: ", int(valor))
fimalgoritmo`
    }
  },
  {
    id: "vg-b-14",
    track: "visualg",
    level: "basico",
    title: "14. Comentários no Código",
    objective: "Documentar o raciocínio sem afetar a execução do programa.",
    explanation: [
      "Comentários são anotações feitas pelo programador para explicar o que uma parte do código faz.",
      "No Visualg, qualquer linha ou trecho após duas barras (//) é completamente ignorado pelo interpretador.",
      "A documentação é essencial para que outros programadores (ou você mesmo no futuro) entendam a lógica adotada."
    ],
    code: `algoritmo "Exemplo de Comentarios"
// Autor: Equipe Projeta Aula
// Data: 2026
// Descricao: Mostra como documentar adequadamente
var
   taxa: real // Taxa de entrega fixa em reais
inicio
   taxa <- 7.50 // Atribui valor inicial
   escreval("Taxa de entrega: R$ ", taxa)
fimalgoritmo`,
    codeParts: [
      {
        code: "// Taxa de entrega fixa em reais",
        explanation: "Comentário de linha explicativo."
      }
    ],
    expectedOutput: `Taxa de entrega: R$ 7.5`,
    exercise: {
      prompt: "Escreva um algoritmo com seu nome em um comentário no topo e um escreval exibindo 'Codigo comentado!'.",
      solution: `algoritmo "MeuCodigo"
// Desenvolvido por Aluno Projeta Aula
var
inicio
   escreval("Codigo comentado!")
fimalgoritmo`
    }
  }
];

export const VISUALG_INTERMEDIARIO_LESSONS: Lesson[] = [
  {
    id: "vg-i-01",
    track: "visualg",
    level: "intermediario",
    title: "1. Estrutura Condicional: se, entao e senao",
    objective: "Tomar decisões no código executando comandos diferentes dependendo de uma condição.",
    explanation: [
      "A estrutura 'se' permite que o programa tome caminhos diferentes com base em uma condição lógica:",
      "se <condicao> entao",
      "   // comandos se a condição for VERDADEIRA",
      "senao",
      "   // comandos se a condição for FALSA",
      "fimse",
      "A cláusula 'senao' é opcional. Todo 'se' precisa obrigatoriamente fechar com 'fimse'."
    ],
    sampleInput: ["17"],
    code: `algoritmo "Verificador de Maioridade"
var
   idade: inteiro
inicio
   escreva("Digite sua idade: ")
   leia(idade)
   
   se idade >= 18 entao
      escreval("Voce e maior de idade.")
   senao
      escreval("Voce e menor de idade.")
   fimse
   
   escreval("Fim da verificacao.")
fimalgoritmo`,
    codeParts: [
      {
        code: "se idade >= 18 entao",
        explanation: "Avalia a expressão lógica. Se idade for maior ou igual a 18, entra no primeiro bloco."
      },
      {
        code: "senao",
        explanation: "Executado caso o teste do 'se' retorne falso."
      },
      {
        code: "fimse",
        explanation: "Palavra obrigatória que encerra o bloco condicional."
      }
    ],
    expectedOutput: `Digite sua idade: 17
Voce e menor de idade.
Fim da verificacao.`,
    exercise: {
      prompt: "Faça um programa que leia um número inteiro e diga se ele é 'Positivo' ou 'Negativo ou Zero'.",
      solution: `algoritmo "SinalNumero"
var
   n: inteiro
inicio
   escreva("Digite um numero: ")
   leia(n)
   se n > 0 entao
      escreval("Positivo")
   senao
      escreval("Negativo ou Zero")
   fimse
fimalgoritmo`
    }
  },
  {
    id: "vg-i-02",
    track: "visualg",
    level: "intermediario",
    title: "2. Condições Compostas (se encadeados)",
    objective: "Avaliar múltiplas possibilidades em cascata (ex: Aprovado, Recuperação ou Reprovado).",
    explanation: [
      "Frequentemente um problema possui mais de dois resultados possíveis. Nesses casos, colocamos outro 'se' dentro do 'senao':",
      "se <condicao1> entao",
      "   ...",
      "senao",
      "   se <condicao2> entao",
      "      ...",
      "   senao",
      "      ...",
      "   fimse",
      "fimse"
    ],
    sampleInput: ["6.5"],
    code: `algoritmo "Situacao Aluno"
var
   media: real
inicio
   escreva("Digite a media final: ")
   leia(media)
   
   se media >= 7.0 entao
      escreval("Status: APROVADO! Parabens!")
   senao
      se media >= 5.0 entao
         escreval("Status: RECUPERACAO. Estude mais um pouco.")
      senao
         escreval("Status: REPROVADO.")
      fimse
   fimse
fimalgoritmo`,
    codeParts: [
      {
        code: "se media >= 5.0 entao",
        explanation: "Condição secundária testada somente se media for menor que 7.0."
      }
    ],
    expectedOutput: `Digite a media final: 6.5
Status: RECUPERACAO. Estude mais um pouco.`,
    exercise: {
      prompt: "Crie um algoritmo que leia a idade e classifique: 'Crianca' (menor que 12), 'Adolescente' (12 a 17) ou 'Adulto' (18 ou mais).",
      solution: `algoritmo "FaixaEtaria"
var
   idade: inteiro
inicio
   escreva("Digite a idade: ")
   leia(idade)
   se idade < 12 entao
      escreval("Crianca")
   senao
      se idade <= 17 entao
         escreval("Adolescente")
      senao
         escreval("Adulto")
      fimse
   fimse
fimalgoritmo`
    }
  },
  {
    id: "vg-i-03",
    track: "visualg",
    level: "intermediario",
    title: "3. Estrutura escolha e caso",
    objective: "Simplificar menus e comparações diretas de igualdade usando switch/case.",
    explanation: [
      "A estrutura 'escolha' compara o valor de uma variável contra vários valores pré-definidos nos blocos 'caso':",
      "escolha <variavel>",
      "   caso <valor1>",
      "      ...",
      "   caso <valor2>",
      "      ...",
      "   outrocaso",
      "      // executado se nenhum caso combinou",
      "fimescolha"
    ],
    sampleInput: ["2"],
    code: `algoritmo "Menu de Opcoes"
var
   opcao: inteiro
inicio
   escreval("=== MENU PRINCIPAL ===")
   escreval("1. Consultar saldo")
   escreval("2. Fazer deposito")
   escreval("3. Sair")
   escreva("Escolha uma opcao: ")
   leia(opcao)
   
   escolha opcao
      caso 1
         escreval("Voce escolheu: Consultar Saldo.")
      caso 2
         escreval("Voce escolheu: Fazer Deposito.")
      caso 3
         escreval("Saindo do sistema... Ate logo!")
      outrocaso
         escreval("Opcao invalida! Tente novamente.")
   fimescolha
fimalgoritmo`,
    codeParts: [
      {
        code: "escolha opcao",
        explanation: "Inicia a estrutura que testará o valor da variável 'opcao'."
      },
      {
        code: "outrocaso",
        explanation: "Comportamento padrão para valores não previstos nos casos acima."
      },
      {
        code: "fimescolha",
        explanation: "Finaliza o bloco de escolha."
      }
    ],
    expectedOutput: `=== MENU PRINCIPAL ===
1. Consultar saldo
2. Fazer deposito
3. Sair
Escolha uma opcao: 2
Voce escolheu: Fazer Deposito.`,
    exercise: {
      prompt: "Faça um algoritmo que leia o dia da semana em número (1 a 7) e diga se é 1 (Domingo), 7 (Sabado) ou outrocaso (Dia util).",
      solution: `algoritmo "DiaSemana"
var
   dia: inteiro
inicio
   escreva("Dia (1 a 7): ")
   leia(dia)
   escolha dia
      caso 1
         escreval("Domingo")
      caso 7
         escreval("Sabado")
      outrocaso
         escreval("Dia util")
   fimescolha
fimalgoritmo`
    }
  },
  {
    id: "vg-i-04",
    track: "visualg",
    level: "intermediario",
    title: "4. Operadores Lógicos e, ou e nao na Prática",
    objective: "Construir testes complexos de validação (ex: intervalos numéricos e senhas).",
    explanation: [
      "Na prática profissional, quase todas as decisões dependem da combinação de regras.",
      "Para testar se um número está dentro de um intervalo, combinamos com 'e':",
      "(nota >= 0) e (nota <= 10)",
      "Para testar se uma pessoa tem direito a meia-entrada (estudante OU idoso), usamos 'ou':",
      "(eEstudante = verdadeiro) ou (idade >= 60)"
    ],
    sampleInput: ["8.5"],
    code: `algoritmo "Validacao de Nota"
var
   nota: real
inicio
   escreva("Digite uma nota de 0 a 10: ")
   leia(nota)
   
   se (nota >= 0) e (nota <= 10) entao
      escreval("Nota valida recebida com sucesso: ", nota)
   senao
      escreval("ERRO: A nota precisa estar entre 0 e 10.")
   fimse
fimalgoritmo`,
    codeParts: [
      {
        code: "(nota >= 0) e (nota <= 10)",
        explanation: "Garante que a nota não seja nem menor que zero, nem maior que dez."
      }
    ],
    expectedOutput: `Digite uma nota de 0 a 10: 8.5
Nota valida recebida com sucesso: 8.5`,
    exercise: {
      prompt: "Escreva um algoritmo que leia a idade e se a pessoa possui CNH (logico). Ela só pode dirigir se tiver idade >= 18 E cnh = verdadeiro.",
      solution: `algoritmo "PodeDirigir"
var
   idade: inteiro
   temCNH: logico
inicio
   escreva("Sua idade: ")
   leia(idade)
   escreva("Possui CNH (verdadeiro/falso)? ")
   leia(temCNH)
   se (idade >= 18) e temCNH entao
      escreval("Permitido dirigir.")
   senao
      escreval("Nao permitido dirigir.")
   fimse
fimalgoritmo`
    }
  },
  {
    id: "vg-i-05",
    track: "visualg",
    level: "intermediario",
    title: "5. Estrutura de Repetição para (Laço Contado)",
    objective: "Repetir um bloco de comandos um número exato e conhecido de vezes.",
    explanation: [
      "O laço 'para' é ideal quando sabemos antecipadamente quantas repetições devem acontecer.",
      "Sintaxe:",
      "para <variavel> de <inicio> ate <fim> faca",
      "   // comandos repetidos",
      "fimpara",
      "Também podemos especificar o 'passo' para avançar de 2 em 2, ou passo negativo para contagem regressiva."
    ],
    code: `algoritmo "Tabuada do Cinco"
var
   i, resultado: inteiro
inicio
   escreval("=== TABUADA DO 5 ===")
   para i de 1 ate 10 faca
      resultado <- 5 * i
      escreval("5 x ", i, " = ", resultado)
   fimpara
fimalgoritmo`,
    codeParts: [
      {
        code: "para i de 1 ate 10 faca",
        explanation: "A variável 'i' começa em 1 e aumenta de 1 em 1 automaticamente até atingir 10."
      },
      {
        code: "fimpara",
        explanation: "Indica o fim do bloco a ser repetido."
      }
    ],
    expectedOutput: `=== TABUADA DO 5 ===
5 x 1 = 5
5 x 2 = 10
5 x 3 = 15
5 x 4 = 20
5 x 5 = 25
5 x 6 = 30
5 x 7 = 35
5 x 8 = 40
5 x 9 = 45
5 x 10 = 50`,
    exercise: {
      prompt: "Faça um programa que imprima os números pares de 2 até 10 usando 'passo 2' no laço para.",
      solution: `algoritmo "NumerosPares"
var
   i: inteiro
inicio
   para i de 2 ate 10 passo 2 faca
      escreval("Par: ", i)
   fimpara
fimalgoritmo`
    }
  },
  {
    id: "vg-i-06",
    track: "visualg",
    level: "intermediario",
    title: "6. Estrutura de Repetição enquanto",
    objective: "Repetir comandos enquanto uma condição lógica continuar verdadeira.",
    explanation: [
      "O laço 'enquanto' testa a condição ANTES de entrar no bloco.",
      "Se a condição for falsa logo de início, o bloco não executa nenhuma vez.",
      "Cuidado com o loop infinito: dentro do bloco, alguma variável precisa ser alterada para que a condição em algum momento se torne falsa!"
    ],
    sampleInput: ["1234"],
    code: `algoritmo "Validando Senha"
var
   senha: caractere
inicio
   senha <- ""
   enquanto senha <> "1234" faca
      escreva("Digite a senha de 4 digitos: ")
      leia(senha)
      se senha <> "1234" entao
         escreval("Senha incorreta! Tente novamente.")
      fimse
   fimenquanto
   
   escreval("Acesso concedido com sucesso!")
fimalgoritmo`,
    codeParts: [
      {
        code: "enquanto senha <> \"1234\" faca",
        explanation: "Continua executando enquanto a senha digitada for diferente de '1234'."
      },
      {
        code: "fimenquanto",
        explanation: "Marca o encerramento do laço enquanto."
      }
    ],
    expectedOutput: `Digite a senha de 4 digitos: 1234
Acesso concedido com sucesso!`,
    exercise: {
      prompt: "Crie um algoritmo com 'enquanto' que conte de 1 até 5 usando uma variável contadora.",
      solution: `algoritmo "ContadorEnquanto"
var
   c: inteiro
inicio
   c <- 1
   enquanto c <= 5 faca
      escreval("Contagem: ", c)
      c <- c + 1
   fimenquanto
fimalgoritmo`
    }
  },
  {
    id: "vg-i-07",
    track: "visualg",
    level: "intermediario",
    title: "7. Estrutura repita e ate",
    objective: "Garantir que os comandos executem pelo menos uma vez antes do teste de saída.",
    explanation: [
      "Diferente do 'enquanto', o laço 'repita' testa a condição no FINAL.",
      "Ele repete o bloco ATÉ QUE a condição se torne VERDADEIRA.",
      "Sintaxe:",
      "repita",
      "   // comandos (executam pelo menos 1 vez)",
      "ate <condicao>"
    ],
    sampleInput: ["3"],
    code: `algoritmo "Repita Ate Sair"
var
   opcao: inteiro
inicio
   repita
      escreval("--- MENU DO SISTEMA ---")
      escreval("1. Continuar")
      escreval("2. Ver ajuda")
      escreval("3. Sair")
      escreva("Digite sua escolha: ")
      leia(opcao)
   ate opcao = 3
   
   escreval("Programa encerrado.")
fimalgoritmo`,
    codeParts: [
      {
        code: "repita",
        explanation: "Abre o laço sem testar nada no topo."
      },
      {
        code: "ate opcao = 3",
        explanation: "Para o laço assim que opcao for igual a 3."
      }
    ],
    expectedOutput: `--- MENU DO SISTEMA ---
1. Continuar
2. Ver ajuda
3. Sair
Digite sua escolha: 3
Programa encerrado.`,
    exercise: {
      prompt: "Faça um programa que use 'repita' para pedir um número positivo até que o usuário digite um valor maior que 0.",
      solution: `algoritmo "NumeroPositivo"
var
   n: inteiro
inicio
   repita
      escreva("Digite um numero positivo: ")
      leia(n)
   ate n > 0
   escreval("Valor aceito: ", n)
fimalgoritmo`
    }
  },
  {
    id: "vg-i-08",
    track: "visualg",
    level: "intermediario",
    title: "8. Contadores e Acumuladores",
    objective: "Contar ocorrências e totalizar somatórios em laços de repetição.",
    explanation: [
      "Contador: variável que soma uma quantidade fixa (normalmente +1) a cada iteração (ex: qtd <- qtd + 1).",
      "Acumulador (ou somador): variável que soma quantidades variáveis recebidas em cada volta (ex: soma <- soma + valor).",
      "Ambos precisam ser inicializados com zero antes do laço iniciar!"
    ],
    code: `algoritmo "Contador e Acumulador"
var
   i, contador, acumulador: inteiro
inicio
   contador <- 0
   acumulador <- 0
   
   para i de 1 ate 5 faca
      contador <- contador + 1
      acumulador <- acumulador + (i * 10)
   fimpara
   
   escreval("Total de voltas contadas: ", contador)
   escreval("Valor acumulado: ", acumulador)
fimalgoritmo`,
    codeParts: [
      {
        code: "acumulador <- acumulador + (i * 10)",
        explanation: "Soma o valor atual de acumulador com o novo valor da rodada."
      }
    ],
    expectedOutput: `Total de voltas contadas: 5
Valor acumulado: 150`,
    exercise: {
      prompt: "Some os números de 1 até 4 usando um laço para e mostre o total acumulado (deve dar 10).",
      solution: `algoritmo "SomaUmAQuatro"
var
   i, soma: inteiro
inicio
   soma <- 0
   para i de 1 ate 4 faca
      soma <- soma + i
   fimpara
   escreval("Soma total: ", soma)
fimalgoritmo`
    }
  },
  {
    id: "vg-i-09",
    track: "visualg",
    level: "intermediario",
    title: "9. Vetores (Arrays Unidimensionais)",
    objective: "Armazenar uma coleção de elementos do mesmo tipo sob um único identificador.",
    explanation: [
      "Um vetor é uma lista de variáveis do mesmo tipo acessadas por um índice numérico.",
      "Declaração no Visualg:",
      "nomes: vetor[1..5] de caractere",
      "notas: vetor[1..4] de real",
      "Para acessar um item específico usamos colchetes: notas[1] <- 9.5."
    ],
    code: `algoritmo "Vetor de Notas"
var
   notas: vetor[1..3] de real
   i: inteiro
   soma, media: real
inicio
   notas[1] <- 8.0
   notas[2] <- 7.5
   notas[3] <- 9.5
   
   soma <- 0
   para i de 1 ate 3 faca
      escreval("Nota ", i, ": ", notas[i])
      soma <- soma + notas[i]
   fimpara
   
   media <- soma / 3
   escreval("Media final da turma: ", media)
fimalgoritmo`,
    codeParts: [
      {
        code: "notas: vetor[1..3] de real",
        explanation: "Cria 3 posições de memória na sequência para números reais."
      },
      {
        code: "notas[i]",
        explanation: "Acessa a posição apontada pelo valor de 'i'."
      }
    ],
    expectedOutput: `Nota 1: 8
Nota 2: 7.5
Nota 3: 9.5
Media final da turma: 8.33333333333`,
    exercise: {
      prompt: "Declare um vetor com 3 nomes de pessoas e imprima o primeiro e o último.",
      solution: `algoritmo "VetorNomes"
var
   nomes: vetor[1..3] de caractere
inicio
   nomes[1] <- "Ana"
   nomes[2] <- "Bruno"
   nomes[3] <- "Carla"
   escreval("Primeiro: ", nomes[1])
   escreval("Ultimo: ", nomes[3])
fimalgoritmo`
    }
  },
  {
    id: "vg-i-10",
    track: "visualg",
    level: "intermediario",
    title: "10. Matrizes (Arrays Bidimensionais)",
    objective: "Organizar dados em linhas e colunas (como uma planilha ou tabuleiro).",
    explanation: [
      "Uma matriz possui duas ou mais dimensões.",
      "Declaração no Visualg:",
      "tabela: vetor[1..2, 1..2] de inteiro",
      "O primeiro índice indica a LINHA e o segundo indica a COLUNA: tabela[linha, coluna].",
      "Para percorrer uma matriz completa, usamos dois laços 'para' aninhados."
    ],
    code: `algoritmo "Matriz Identidade 2x2"
var
   m: vetor[1..2, 1..2] de inteiro
   l, c: inteiro
inicio
   m[1, 1] <- 1
   m[1, 2] <- 0
   m[2, 1] <- 0
   m[2, 2] <- 1
   
   para l de 1 ate 2 faca
      para c de 1 ate 2 faca
         escreva(m[l, c], " ")
      fimpara
      escreval("") // pular linha ao fim de cada linha da matriz
   fimpara
fimalgoritmo`,
    codeParts: [
      {
        code: "m: vetor[1..2, 1..2] de inteiro",
        explanation: "Declara matriz com 2 linhas e 2 colunas (4 células no total)."
      }
    ],
    expectedOutput: `1 0 
0 1 `,
    exercise: {
      prompt: "Crie uma matriz 2x2 preenchida com o número 5 em todas as posições e exiba na tela.",
      solution: `algoritmo "MatrizCincos"
var
   mat: vetor[1..2, 1..2] de inteiro
   i, j: inteiro
inicio
   para i de 1 ate 2 faca
      para j de 1 ate 2 faca
         mat[i, j] <- 5
         escreva(mat[i, j], " ")
      fimpara
      escreval("")
   fimpara
fimalgoritmo`
    }
  },
  {
    id: "vg-i-11",
    track: "visualg",
    level: "intermediario",
    title: "11. Procedimentos e Funções",
    objective: "Modularizar o programa dividindo-o em blocos reutilizáveis.",
    explanation: [
      "Modularização é a prática de quebrar um algoritmo grande em partes menores especializadas.",
      "• Procedimento: executa uma rotina de comandos, mas NÃO retorna nenhum valor direto para quem o chamou.",
      "• Função: executa cálculos e DEVOLVE obrigatoriamente um resultado através do comando 'retorne'."
    ],
    code: `algoritmo "Procedimento e Funcao"
var
   resultado: real

procedimento linhaSeparadora()
inicio
   escreval("-----------------------------")
fimprocedimento

funcao somar(a, b: real): real
inicio
   retorne a + b
fimfuncao

inicio
   linhaSeparadora()
   resultado <- somar(15.5, 4.5)
   escreval("Soma calculada pela funcao: ", resultado)
   linhaSeparadora()
fimalgoritmo`,
    codeParts: [
      {
        code: "procedimento linhaSeparadora()",
        explanation: "Declara o procedimento sem retorno."
      },
      {
        code: "retorne a + b",
        explanation: "Devolve o resultado da soma para a linha que chamou a função."
      }
    ],
    expectedOutput: `-----------------------------
Soma calculada pela funcao: 20
-----------------------------`,
    exercise: {
      prompt: "Crie uma função chamada 'dobro(x: inteiro): inteiro' que retorne o dobro do valor recebido.",
      solution: `algoritmo "TesteDobro"
var
   res: inteiro

funcao dobro(n: inteiro): inteiro
inicio
   retorne n * 2
fimfuncao

inicio
   res <- dobro(7)
   escreval("O dobro de 7 e: ", res)
fimalgoritmo`
    }
  },
  {
    id: "vg-i-12",
    track: "visualg",
    level: "intermediario",
    title: "12. Passagem de Parâmetros",
    objective: "Compreender como enviar dados para funções e procedimentos.",
    explanation: [
      "Parâmetros são as variáveis declaradas nos parênteses da função ou procedimento que recebem os valores de entrada.",
      "Quando chamamos somar(10, 20), os valores 10 e 20 são copiados para os parâmetros 'a' e 'b'.",
      "Isso torna a função genérica e capaz de somar quaisquer números sem depender de variáveis globais."
    ],
    code: `algoritmo "Parametros na Pratica"
var
   t: real

funcao calcularDesconto(valor, percentual: real): real
inicio
   retorne valor - (valor * (percentual / 100))
fimfuncao

inicio
   t <- calcularDesconto(100.0, 15.0)
   escreval("Valor com 15% de desconto: R$ ", t)
fimalgoritmo`,
    codeParts: [
      {
        code: "funcao calcularDesconto(valor, percentual: real): real",
        explanation: "Define dois parâmetros do tipo real e o tipo do retorno final (real)."
      }
    ],
    expectedOutput: `Valor com 15% de desconto: R$ 85`,
    exercise: {
      prompt: "Crie um procedimento chamado 'saudacao(nome: caractere)' que escreva 'Bem-vindo(a), [nome]!'.",
      solution: `algoritmo "OlaParametro"
var

procedimento saudacao(nome: caractere)
inicio
   escreval("Bem-vindo(a), ", nome, "!")
fimprocedimento

inicio
   saudacao("Mariana")
fimalgoritmo`
    }
  },
  {
    id: "vg-i-13",
    track: "visualg",
    level: "intermediario",
    title: "13. Algoritmos com Situações do Cotidiano",
    objective: "Aplicar a lógica para resolver problemas práticos como consumo de combustível.",
    explanation: [
      "No dia a dia do suporte e desenvolvimento, os algoritmos resolvem necessidades reais.",
      "Problema: calcular o consumo médio de combustível de um veículo (km/l) e o custo total da viagem.",
      "Entradas: distância percorrida (km), total de litros gastos e preço do litro de combustível."
    ],
    sampleInput: ["450", "30", "5.80"],
    code: `algoritmo "Consumo de Combustivel"
var
   km, litros, precoLitro: real
   consumoMedio, custoTotal: real
inicio
   escreva("Distancia percorrida (km): ")
   leia(km)
   escreva("Litros abastecidos: ")
   leia(litros)
   escreva("Preco por litro (R$): ")
   leia(precoLitro)
   
   consumoMedio <- km / litros
   custoTotal <- litros * precoLitro
   
   escreval("--- RELATORIO DE VIAGEM ---")
   escreval("Consumo medio: ", consumoMedio, " km/l")
   escreval("Custo total com combustivel: R$ ", custoTotal)
fimalgoritmo`,
    codeParts: [
      {
        code: "consumoMedio <- km / litros",
        explanation: "Fórmula matemática padrão para saber quantos quilômetros o carro roda com 1 litro."
      }
    ],
    expectedOutput: `Distancia percorrida (km): 450
Litros abastecidos: 30
Preco por litro (R$): 5.80
--- RELATORIO DE VIAGEM ---
Consumo medio: 15 km/l
Custo total com combustivel: R$ 174`,
    exercise: {
      prompt: "Calcule a conversão de temperatura de Celsius para Fahrenheit: F = (C * 1.8) + 32.",
      solution: `algoritmo "ConversorTemperatura"
var
   c, f: real
inicio
   escreva("Temperatura em Celsius: ")
   leia(c)
   f <- (c * 1.8) + 32
   escreval("Em Fahrenheit: ", f, " F")
fimalgoritmo`
    }
  },
  {
    id: "vg-i-14",
    track: "visualg",
    level: "intermediario",
    title: "14. Desenvolvimento de Pequenos Programas Completos",
    objective: "Integrar variáveis, laços, condicionais e vetores em uma aplicação funcional.",
    explanation: [
      "Parabéns! Você chegou ao final do curso de Lógica com Visualg 3.0.",
      "Agora unimos todos os conhecimentos: um mini sistema de cadastro que lê 3 notas de alunos, armazena em vetor, calcula a média da turma e identifica quantos foram aprovados."
    ],
    code: `algoritmo "Sistema Escolar Projeta Aula"
var
   notas: vetor[1..3] de real
   i, aprovados: inteiro
   soma, media: real
inicio
   notas[1] <- 7.0
   notas[2] <- 8.5
   notas[3] <- 4.0
   
   soma <- 0
   aprovados <- 0
   
   para i de 1 ate 3 faca
      soma <- soma + notas[i]
      se notas[i] >= 6.0 entao
         aprovados <- aprovados + 1
      fimse
   fimpara
   
   media <- soma / 3
   escreval("=== RELATORIO ESCOLAR ===")
   escreval("Media geral da turma: ", media)
   escreval("Total de alunos aprovados: ", aprovados, " de 3")
fimalgoritmo`,
    codeParts: [
      {
        code: "aprovados <- aprovados + 1",
        explanation: "Contador condicional que registra apenas as notas acima da média escolar (6.0)."
      }
    ],
    expectedOutput: `=== RELATORIO ESCOLAR ===
Media geral da turma: 6.5
Total de alunos aprovados: 2 de 3`,
    exercise: {
      prompt: "Modifique o código para que a média mínima de aprovação seja 7.0 e veja o novo resultado.",
      solution: `algoritmo "AprovacaoSete"
var
   notas: vetor[1..3] de real
   i, aprovados: inteiro
inicio
   notas[1] <- 7.0
   notas[2] <- 8.5
   notas[3] <- 4.0
   aprovados <- 0
   para i de 1 ate 3 faca
      se notas[i] >= 7.0 entao
         aprovados <- aprovados + 1
      fimse
   fimpara
   escreval("Aprovados com media >= 7: ", aprovados)
fimalgoritmo`
    }
  }
];

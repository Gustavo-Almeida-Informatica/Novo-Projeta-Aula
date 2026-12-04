import React, { useState, useRef, useEffect } from "react";
import { Play, RotateCcw, Eraser, Code2, Terminal, CheckCircle2, AlertCircle, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CodeEditor } from "./CodeEditor";
import { VisualgMachine, type InputRequest, type VariableView } from "../visualg/interpreter";

interface VisualgLabProps {
  initialCode?: string;
  onCodeChange?: (code: string) => void;
}

const TEMPLATES: { label: string; code: string }[] = [
  {
    label: "1. Primeiro Programa",
    code: `algoritmo "Meu Primeiro Programa"
var
   nome: caractere
inicio
   escreva("Digite seu nome: ")
   leia(nome)
   escreval("Ola, ", nome, "! Seja bem-vindo ao Visualg 3.0!")
fimalgoritmo`,
  },
  {
    label: "2. Média de Notas",
    code: `algoritmo "CalculoMedia"
var
   nota1, nota2, media: real
inicio
   escreva("Digite a primeira nota: ")
   leia(nota1)
   escreva("Digite a segunda nota: ")
   leia(nota2)

   media <- (nota1 + nota2) / 2
   escreval("Media final: ", media)

   se media >= 7.0 entao
      escreval("Situacao: APROVADO!")
   senao
      escreval("Situacao: RECUPERACAO.")
   fimse
fimalgoritmo`,
  },
  {
    label: "3. Tabuada (Laço Para)",
    code: `algoritmo "TabuadaDoNumero"
var
   n, i, res: inteiro
inicio
   escreva("Digite um numero para ver a tabuada: ")
   leia(n)
   escreval("=== TABUADA DO ", n, " ===")
   para i de 1 ate 10 faca
      res <- n * i
      escreval(n, " x ", i, " = ", res)
   fimpara
fimalgoritmo`,
  },
  {
    label: "4. Validador de Senha (Enquanto)",
    code: `algoritmo "ValidadorSenha"
var
   chave: caractere
inicio
   chave <- ""
   enquanto chave <> "1234" faca
      escreva("Digite a senha de 4 digitos: ")
      leia(chave)
      se chave <> "1234" entao
         escreval("Senha incorreta! Tente novamente.")
      fimse
   fimenquanto
   escreval("Senha correta! Acesso liberado.")
fimalgoritmo`,
  },
  {
    label: "5. Vetor de Nomes",
    code: `algoritmo "ListaAmigos"
var
   amigos: vetor[1..3] de caractere
   i: inteiro
inicio
   amigos[1] <- "Beatriz"
   amigos[2] <- "Carlos"
   amigos[3] <- "Guilherme"

   escreval("=== LISTAGEM DE ALUNOS ===")
   para i de 1 ate 3 faca
      escreval(i, " - ", amigos[i])
   fimpara
fimalgoritmo`,
  },
];

export const VisualgLab: React.FC<VisualgLabProps> = ({ initialCode, onCodeChange }) => {
  const [code, setCode] = useState<string>(initialCode || TEMPLATES[0].code);
  const [output, setOutput] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "running" | "waiting_input" | "finished" | "error">("idle");
  const [inputRequest, setInputRequest] = useState<InputRequest | null>(null);
  const [userInput, setUserInput] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<{ line: number; text: string } | null>(null);
  const [variables, setVariables] = useState<VariableView[]>([]);
  const machineRef = useRef<VisualgMachine | null>(null);
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const inputFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialCode && initialCode !== code) {
      setCode(initialCode);
      resetMachine();
    }
  }, [initialCode]);

  useEffect(() => {
    if (!output && !inputRequest) return;
    const el = terminalScrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [output, inputRequest]);

  useEffect(() => {
    if (status === "waiting_input") {
      inputFieldRef.current?.focus({ preventScroll: true });
    }
  }, [status]);

  const resetMachine = () => {
    machineRef.current = null;
    setOutput("");
    setStatus("idle");
    setInputRequest(null);
    setUserInput("");
    setErrorMessage(null);
    setVariables([]);
  };

  const advanceMachine = (machine: VisualgMachine, inputValue?: string) => {
    const res = machine.step(inputValue);
    setOutput(machine.output);
    setVariables(machine.variables());

    if (res.status === "input") {
      setStatus("waiting_input");
      setInputRequest(res.request);
      setUserInput("");
    } else if (res.status === "error") {
      setStatus("error");
      setInputRequest(null);
      setErrorMessage({
        line: res.line,
        text: res.message,
      });
    } else if (res.status === "done") {
      setStatus("finished");
      setInputRequest(null);
    }
  };

  const handleStartRun = () => {
    setOutput("");
    setErrorMessage(null);
    setStatus("running");

    try {
      const machine = new VisualgMachine(code, (stream) => {
        setOutput(stream);
      });
      machineRef.current = machine;
      advanceMachine(machine);
    } catch (err: unknown) {
      const ex = err as { line?: number; message?: string };
      setStatus("error");
      setErrorMessage({
        line: ex?.line || 0,
        text: ex?.message || "Erro de sintaxe ao interpretar o código Visualg.",
      });
    }
  };

  const handleSendInput = (e: React.FormEvent) => {
    e.preventDefault();
    if (!machineRef.current || status !== "waiting_input") return;

    const val = userInput;
    setUserInput("");
    setStatus("running");
    setInputRequest(null);
    advanceMachine(machineRef.current, val);
  };

  const handleCodeUpdate = (nextCode: string) => {
    setCode(nextCode);
    onCodeChange?.(nextCode);
  };

  return (
    <div className="glass p-4 sm:p-5 space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/60">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
            <Code2 className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-foreground">
              Editor Visualg 3.0
            </h4>
            <p className="text-[11px] text-muted-foreground">
              Portugol com execução real no navegador
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Carregar exemplo pronto"
            className="h-9 rounded-lg bg-secondary/70 border border-border text-xs text-foreground px-2.5 focus:outline-none focus:ring-2 focus:ring-ring"
            onChange={(e) => {
              const tmpl = TEMPLATES.find((t) => t.label === e.target.value);
              if (tmpl) {
                handleCodeUpdate(tmpl.code);
                resetMachine();
              }
            }}
            defaultValue=""
          >
            <option value="" disabled>
              Exemplos prontos...
            </option>
            {TEMPLATES.map((t) => (
              <option key={t.label} value={t.label}>
                {t.label}
              </option>
            ))}
          </select>

          <Button
            size="sm"
            onClick={handleStartRun}
            disabled={status === "running"}
            className="gradient-warm text-primary-foreground font-semibold warm-glow-sm hover:opacity-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Executar
          </Button>

          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              handleCodeUpdate(TEMPLATES[0].code);
              resetMachine();
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reiniciar
          </Button>

          <Button size="sm" variant="outline" onClick={() => setOutput("")}>
            <Eraser className="w-3.5 h-3.5" />
            Limpar
          </Button>
        </div>
      </div>

      {/* Main Grid: Instructions + Editor + Console */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Editor Column */}
        <div className="lg:col-span-7 space-y-2 min-w-0">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Código em Portugol (.alg)</span>
            <span className="font-mono text-[11px]">{code.split("\n").length} linhas</span>
          </div>
          <CodeEditor
            value={code}
            onChange={handleCodeUpdate}
            lang="visualg"
            label="Editor de código Visualg 3.0"
            minRows={14}
            errorLine={errorMessage?.line}
          />
        </div>

        {/* Console Column */}
        <div className="lg:col-span-5 flex flex-col gap-3 min-w-0">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              <Terminal className="w-3.5 h-3.5 text-primary" />
              Console de Saída
            </span>

            <span className="text-[11px] font-mono flex items-center gap-1" aria-live="polite">
              {status === "idle" && <span className="text-muted-foreground">Pronto para executar</span>}
              {status === "running" && (
                <span className="text-primary flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" /> Executando...
                </span>
              )}
              {status === "waiting_input" && (
                <span className="text-primary flex items-center gap-1">
                  <Loader2 className="w-3 h-3 animate-spin" /> Aguardando entrada...
                </span>
              )}
              {status === "finished" && (
                <span className="text-primary flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Concluído
                </span>
              )}
              {status === "error" && (
                <span className="text-destructive flex items-center gap-1 font-medium">
                  <AlertCircle className="w-3.5 h-3.5" /> Erro
                </span>
              )}
            </span>
          </div>

          <div className="flex-1 rounded-xl border border-border bg-background/80 p-3.5 flex flex-col justify-between min-h-[260px]">
            <div
              ref={terminalScrollRef}
              className="font-mono text-[13px] text-foreground whitespace-pre-wrap overflow-y-auto max-h-[260px] leading-relaxed"
            >
              {output === "" && status === "idle" && (
                <div className="text-muted-foreground text-xs text-center py-10 space-y-2 select-none">
                  <Sparkles className="w-5 h-5 text-primary mx-auto opacity-70" />
                  <p>Clique em <strong className="text-foreground">Executar</strong> para rodar o algoritmo.</p>
                </div>
              )}

              {output}

              {errorMessage && (
                <div className="mt-3 p-3 rounded-lg border border-destructive/40 bg-destructive/10 text-destructive text-xs">
                  <p className="font-bold mb-0.5">
                    {errorMessage.line > 0 ? `Linha ${errorMessage.line}:` : "Erro de execução:"}
                  </p>
                  <p className="text-foreground/90 font-body">{errorMessage.text}</p>
                </div>
              )}
            </div>

            {status === "waiting_input" && inputRequest && (
              <form onSubmit={handleSendInput} className="mt-3 pt-3 border-t border-border/60 space-y-1.5">
                <label className="block text-[11px] font-mono text-primary">
                  Entrada para <strong>{inputRequest.varName}</strong> ({inputRequest.type}):
                </label>
                {inputRequest.error && (
                  <p className="text-[11px] text-destructive">{inputRequest.error}</p>
                )}
                <div className="flex gap-2">
                  <Input
                    ref={inputFieldRef}
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder={`Digite ${inputRequest.type}...`}
                    className="h-9 font-mono text-xs"
                  />
                  <Button type="submit" size="sm" className="gradient-warm text-primary-foreground">
                    Enviar
                  </Button>
                </div>
              </form>
            )}
          </div>

          {/* Variables Watch */}
          {variables.length > 0 && (
            <div className="rounded-xl border border-border bg-secondary/30 p-3">
              <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-2">
                <span className="font-medium text-foreground">Variáveis na Memória</span>
                <span>{variables.length} declaradas</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 max-h-28 overflow-y-auto">
                {variables.map((v) => (
                  <div
                    key={v.name}
                    className="rounded-md bg-background/80 border border-border/60 px-2 py-1 text-[11px] font-mono flex items-center justify-between gap-1"
                  >
                    <span className="text-primary font-semibold truncate">{v.name}</span>
                    <span className="text-foreground/80 truncate">{v.value || '""'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Support Note */}
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Suporta variáveis, vetores, matrizes, <code className="text-primary">escreva/leia</code>, <code className="text-primary">se/senao</code>, <code className="text-primary">escolha/caso</code>, <code className="text-primary">para/enquanto/repita</code>, procedimentos e funções.
          </p>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Award, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EXERCISES_DATA } from "../data/exercisesData";
import { Exercise } from "../types";

interface ExercisesSectionProps {
  onScoreEarned?: (exerciseId: string, isCorrect: boolean, points: number) => void;
  solvedMap: Record<string, { isCorrect: boolean; points: number }>;
}

export const ExercisesSection: React.FC<ExercisesSectionProps> = ({
  onScoreEarned,
  solvedMap,
}) => {
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [diffFilter, setDiffFilter] = useState<string>("all");
  const [userAnswers, setUserAnswers] = useState<Record<string, any>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});

  const filtered = EXERCISES_DATA.filter((ex) => {
    if (subjectFilter !== "all" && ex.subject !== subjectFilter) return false;
    if (diffFilter !== "all" && ex.difficulty !== diffFilter) return false;
    return true;
  });

  const handleSelectOption = (exId: string, optionIdx: number) => {
    if (submitted[exId]) return;
    setUserAnswers((prev) => ({ ...prev, [exId]: optionIdx }));
  };

  const handleSelectVF = (exId: string, val: boolean) => {
    if (submitted[exId]) return;
    setUserAnswers((prev) => ({ ...prev, [exId]: val }));
  };

  const handleFillInput = (exId: string, text: string) => {
    if (submitted[exId]) return;
    setUserAnswers((prev) => ({ ...prev, [exId]: text }));
  };

  const handleSubmitAnswer = (ex: Exercise) => {
    const ans = userAnswers[ex.id];
    if (ans === undefined) return;

    let isCorrect = false;
    if (ex.kind === "multipla" || ex.kind === "erro") {
      isCorrect = ans === ex.correctIndex;
    } else if (ex.kind === "vf") {
      isCorrect = ans === ex.answer;
    } else if (ex.kind === "completar") {
      const cleanAns = String(ans).trim().toLowerCase();
      isCorrect = ex.accepted.some((acc) => acc.toLowerCase() === cleanAns);
    }

    setSubmitted((prev) => ({ ...prev, [ex.id]: true }));
    onScoreEarned?.(ex.id, isCorrect, ex.points);
  };

  const handleRetry = (exId: string) => {
    setSubmitted((prev) => ({ ...prev, [exId]: false }));
    setUserAnswers((prev) => {
      const copy = { ...prev };
      delete copy[exId];
      return copy;
    });
  };

  const totalPoints = Object.values(solvedMap).reduce((sum, s) => sum + (s.points || 0), 0);
  const solvedCount = Object.values(solvedMap).filter((s) => s.isCorrect).length;

  return (
    <div className="space-y-6">
      {/* Overview Banner & Stats */}
      <div className="glass p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Award className="w-5 h-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-foreground tracking-wide">
              Teste seus Conhecimentos
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed">
            Responda questões de múltipla escolha, verdadeiro ou falso, caça a erros e completar código com explicações pedagógicas.
          </p>
        </div>

        <div className="flex items-center gap-4 bg-background/70 border border-border px-4 py-2.5 rounded-xl self-start sm:self-auto">
          <div>
            <div className="text-[10px] font-mono uppercase text-muted-foreground">Pontuação</div>
            <div className="font-display text-xl font-bold text-primary">{totalPoints} pts</div>
          </div>
          <div className="h-8 w-px bg-border" />
          <div>
            <div className="text-[10px] font-mono uppercase text-muted-foreground">Acertos</div>
            <div className="font-display text-xl font-bold text-foreground">
              {solvedCount} / {EXERCISES_DATA.length}
            </div>
          </div>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="glass flex flex-wrap items-center justify-between gap-3 p-3.5">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-primary" />
          <span className="text-xs font-medium text-muted-foreground">Filtrar por:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="bg-secondary border border-border text-foreground text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">Todos os Assuntos</option>
            <option value="visualg">Visualg 3.0</option>
            <option value="logica">Lógica Pura</option>
            <option value="html">HTML5</option>
            <option value="css">CSS3</option>
          </select>

          <select
            value={diffFilter}
            onChange={(e) => setDiffFilter(e.target.value)}
            className="bg-secondary border border-border text-foreground text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="all">Todas as Dificuldades</option>
            <option value="basico">Nível Básico</option>
            <option value="intermediario">Nível Intermediário</option>
            <option value="desafio">Desafios</option>
          </select>
        </div>
      </div>

      {/* Exercise Cards List */}
      <div className="space-y-4">
        {filtered.map((ex, index) => {
          const isDone = submitted[ex.id] || solvedMap[ex.id] !== undefined;
          const userAns = userAnswers[ex.id];
          const hasAnswered = userAns !== undefined;

          let isCorrect = false;
          if (isDone) {
            if (ex.kind === "multipla" || ex.kind === "erro") {
              isCorrect = userAns === ex.correctIndex || (solvedMap[ex.id]?.isCorrect ?? false);
            } else if (ex.kind === "vf") {
              isCorrect = userAns === ex.answer || (solvedMap[ex.id]?.isCorrect ?? false);
            } else if (ex.kind === "completar") {
              const clean = String(userAns || "").trim().toLowerCase();
              isCorrect = ex.accepted.some((a) => a.toLowerCase() === clean) || (solvedMap[ex.id]?.isCorrect ?? false);
            }
          }

          return (
            <div
              key={ex.id}
              className={`glass p-5 sm:p-6 transition-all ${
                isDone
                  ? isCorrect
                    ? "border-primary/40 bg-primary/5"
                    : "border-destructive/40 bg-destructive/5"
                  : "hover:border-primary/25"
              }`}
            >
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-primary">
                    #{index + 1}
                  </span>
                  <span className="text-[11px] font-medium uppercase px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                    {ex.subject.toUpperCase()}
                  </span>
                  <span className="text-[11px] font-medium uppercase px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                    {ex.difficulty}
                  </span>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-warm-amber/15 text-warm-gold border border-warm-amber/30">
                    +{ex.points} pts
                  </span>
                </div>

                {isDone && (
                  <div className="flex items-center gap-1 text-xs font-semibold">
                    {isCorrect ? (
                      <span className="text-primary flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Correto!
                      </span>
                    ) : (
                      <span className="text-destructive flex items-center gap-1">
                        <XCircle className="w-4 h-4" /> Incorreto
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Prompt Question */}
              <h4 className="text-sm sm:text-base font-semibold text-foreground mb-2 leading-relaxed">
                {ex.prompt}
              </h4>

              {/* Code Snippet */}
              {ex.code && (
                <pre className="bg-background/80 border border-border rounded-xl p-3.5 my-3 font-mono text-xs sm:text-sm text-warm-gold overflow-x-auto whitespace-pre leading-relaxed">
                  {ex.code}
                </pre>
              )}

              {/* Multiple Choice Options */}
              {(ex.kind === "multipla" || ex.kind === "erro") && (
                <div className="space-y-2 my-3">
                  {ex.options.map((opt, optIdx) => {
                    const isSelected = userAns === optIdx;
                    return (
                      <button
                        key={optIdx}
                        disabled={isDone}
                        onClick={() => handleSelectOption(ex.id, optIdx)}
                        className={`w-full text-left p-3 rounded-xl text-xs sm:text-sm flex items-start gap-3 transition-all border cursor-pointer disabled:cursor-default ${
                          isDone
                            ? optIdx === ex.correctIndex
                              ? "bg-primary/15 border-primary text-foreground font-medium"
                              : isSelected
                              ? "bg-destructive/15 border-destructive text-destructive"
                              : "bg-background/50 border-border text-muted-foreground opacity-60"
                            : isSelected
                            ? "bg-primary/15 border-primary text-foreground font-semibold"
                            : "bg-background/60 hover:bg-secondary/70 border-border text-foreground/90"
                        }`}
                      >
                        <span className="font-mono font-bold text-xs w-6 h-6 rounded-md bg-secondary border border-border flex items-center justify-center shrink-0 mt-0.5 text-primary">
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="pt-0.5">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* True/False Options */}
              {ex.kind === "vf" && (
                <div className="flex gap-3 my-3">
                  {[true, false].map((val) => {
                    const isSelected = userAns === val;
                    return (
                      <button
                        key={String(val)}
                        disabled={isDone}
                        onClick={() => handleSelectVF(ex.id, val)}
                        className={`flex-1 p-3 rounded-xl font-mono text-xs sm:text-sm font-bold border transition-all cursor-pointer disabled:cursor-default ${
                          isDone
                            ? val === ex.answer
                              ? "bg-primary/15 border-primary text-primary"
                              : isSelected
                              ? "bg-destructive/15 border-destructive text-destructive"
                              : "bg-background/50 border-border text-muted-foreground opacity-50"
                            : isSelected
                            ? "bg-primary/15 border-primary text-primary"
                            : "bg-background/60 hover:bg-secondary/70 border-border text-foreground/90"
                        }`}
                      >
                        {val ? "VERDADEIRO" : "FALSO"}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Fill in the Blank Input */}
              {ex.kind === "completar" && (
                <div className="my-3 flex gap-2">
                  <Input
                    type="text"
                    disabled={isDone}
                    value={userAns || ""}
                    onChange={(e) => handleFillInput(ex.id, e.target.value)}
                    placeholder="Digite a palavra que preenche a lacuna..."
                    className="flex-1 bg-background/80 font-mono text-xs sm:text-sm"
                  />
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                {!isDone ? (
                  <Button
                    size="sm"
                    disabled={!hasAnswered}
                    onClick={() => handleSubmitAnswer(ex)}
                    className="gradient-warm text-primary-foreground warm-glow-sm disabled:opacity-40"
                  >
                    Confirmar Resposta
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleRetry(ex.id)}
                    className="gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Tentar Novamente
                  </Button>
                )}
              </div>

              {/* Feedback and Explanation */}
              {isDone && (
                <div
                  className={`mt-4 p-4 rounded-xl text-xs sm:text-sm leading-relaxed border ${
                    isCorrect
                      ? "bg-primary/10 border-primary/30 text-foreground"
                      : "bg-destructive/10 border-destructive/30 text-foreground"
                  }`}
                >
                  <div className={`font-display font-bold uppercase text-xs mb-1 ${isCorrect ? "text-primary" : "text-destructive"}`}>
                    {isCorrect ? "Explicação da Resposta" : "Por que não é essa resposta?"}
                  </div>
                  <p className="text-foreground/90">{ex.explanation}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState, useEffect } from "react";
import { CheckCircle2, ChevronLeft, ChevronRight, Copy, Check, FlaskConical, BookOpen, Target, Lightbulb, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Lesson } from "../types";

interface LessonViewerProps {
  lesson: Lesson;
  onNext?: () => void;
  onPrev?: () => void;
  hasNext: boolean;
  hasPrev: boolean;
  isCompleted: boolean;
  onToggleCompleted: (id: string) => void;
  onOpenInLab: (code: string, css?: string, track?: string) => void;
}

export const LessonViewer: React.FC<LessonViewerProps> = ({
  lesson,
  onNext,
  onPrev,
  hasNext,
  hasPrev,
  isCompleted,
  onToggleCompleted,
  onOpenInLab,
}) => {
  const [copied, setCopied] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setShowSolution(false);
  }, [lesson.id]);

  const handleCopy = () => {
    navigator.clipboard.writeText(lesson.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="glass p-5 sm:p-7 space-y-6">
      {/* Lesson Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border/60">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
              {lesson.track === "visualg" ? "Visualg 3.0" : lesson.track.toUpperCase()}
            </span>
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
              {lesson.level === "basico" ? "Nível Básico" : "Nível Intermediário"}
            </span>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground break-words">
            {lesson.title}
          </h2>
        </div>

        <Button
          size="sm"
          variant={isCompleted ? "outline" : "default"}
          onClick={() => onToggleCompleted(lesson.id)}
          className={
            isCompleted
              ? "border-primary/40 text-primary hover:bg-primary/10 self-start sm:self-auto shrink-0"
              : "gradient-warm text-primary-foreground warm-glow-sm self-start sm:self-auto shrink-0"
          }
        >
          <CheckCircle2 className="w-4 h-4" />
          {isCompleted ? "Aula concluída ✓" : "Marcar como concluída"}
        </Button>
      </header>

      {/* Objective Card */}
      <div className="rounded-xl bg-secondary/40 border border-border border-l-4 border-l-primary p-4 flex items-start gap-3">
        <Target className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div>
          <h3 className="text-xs font-display font-bold text-primary uppercase tracking-wider mb-1">
            Objetivo da Aula
          </h3>
          <p className="text-sm text-foreground/90 leading-relaxed">{lesson.objective}</p>
        </div>
      </div>

      {/* Explanation */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-display font-bold text-foreground">
          <BookOpen className="w-4 h-4 text-primary" />
          <span>Explicação do Conteúdo</span>
        </div>
        <div className="text-sm text-foreground/90 space-y-2.5 leading-relaxed rounded-xl bg-background/70 p-4 border border-border">
          {lesson.explanation.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>
      </div>

      {/* Steps */}
      {lesson.steps && lesson.steps.length > 0 && (
        <div className="glass p-4 border border-border/60">
          <h3 className="text-xs font-display font-bold text-primary uppercase tracking-wider mb-2">
            Passo a passo
          </h3>
          <ol className="space-y-1.5 text-sm text-foreground/90 list-decimal pl-5">
            {lesson.steps.map((st, i) => (
              <li key={i}>{st}</li>
            ))}
          </ol>
        </div>
      )}

      {/* Code Example */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-display font-bold text-foreground">
            <Code2 className="w-4 h-4 text-primary" />
            <span>Código de Exemplo ({lesson.track === "visualg" ? "Portugol" : "HTML / CSS"})</span>
          </div>

          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" onClick={handleCopy}>
              {copied ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Copiado!" : "Copiar"}
            </Button>
            <Button
              size="sm"
              onClick={() => onOpenInLab(lesson.code, lesson.css, lesson.track)}
              className="gradient-warm text-primary-foreground warm-glow-sm"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              Abrir no laboratório
            </Button>
          </div>
        </div>

        <pre className="rounded-xl bg-background border border-border p-4 font-mono text-[13px] text-foreground overflow-x-auto whitespace-pre leading-relaxed">
          {lesson.code}
        </pre>

        {lesson.css && (
          <div className="space-y-1 pt-1">
            <span className="text-xs font-mono text-primary block">CSS correspondente:</span>
            <pre className="rounded-xl bg-background border border-border p-4 font-mono text-[13px] text-foreground/90 overflow-x-auto whitespace-pre leading-relaxed">
              {lesson.css}
            </pre>
          </div>
        )}
      </div>

      {/* Code Breakdown */}
      {lesson.codeParts && lesson.codeParts.length > 0 && (
        <div className="space-y-2.5">
          <h3 className="text-xs font-display font-bold text-foreground uppercase tracking-wider">
            Entendendo o código por partes
          </h3>
          <ul className="space-y-2">
            {lesson.codeParts.map((part, i) => (
              <li key={i} className="rounded-xl bg-secondary/35 border border-border/70 p-3 space-y-1">
                <code className="block font-mono text-xs text-primary whitespace-pre-wrap break-all">
                  {part.code}
                </code>
                <span className="block text-sm text-foreground/90 leading-relaxed">
                  {part.explanation}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Expected Output */}
      <div className="rounded-xl bg-background/80 border border-border p-4">
        <h3 className="text-xs font-display font-bold text-primary uppercase tracking-wider mb-1.5">
          ▶ Resultado esperado
        </h3>
        {lesson.sampleInput?.length ? (
          <p className="text-xs text-muted-foreground mb-1.5">
            Valores digitados no exemplo: {lesson.sampleInput.join(", ")}
          </p>
        ) : null}
        <pre
          className={`text-[13px] whitespace-pre-wrap text-foreground/90 leading-relaxed ${
            lesson.track === "visualg" ? "font-mono" : "font-body"
          }`}
        >
          {lesson.expectedOutput}
        </pre>
      </div>

      {/* Exercise */}
      {lesson.exercise && (
        <div className="glass p-5 border border-primary/30 space-y-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-primary" />
            <h3 className="font-display text-sm font-bold text-primary uppercase tracking-wide">
              Exercício Prático
            </h3>
          </div>
          <p className="text-sm text-foreground/90 leading-relaxed">{lesson.exercise.prompt}</p>

          {lesson.exercise.hint && (
            <p className="text-xs text-muted-foreground">💡 Dica: {lesson.exercise.hint}</p>
          )}

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              size="sm"
              onClick={() =>
                onOpenInLab(
                  lesson.exercise.starterCode || lesson.code,
                  lesson.exercise.starterCss ?? lesson.css,
                  lesson.track
                )
              }
              className="gradient-warm text-primary-foreground warm-glow-sm"
            >
              Resolver no laboratório
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setShowSolution(!showSolution)}
            >
              {showSolution ? "Esconder resolução" : "Ver uma resolução"}
            </Button>
          </div>

          {showSolution && (
            <pre className="mt-2 p-3.5 rounded-xl bg-background border border-border font-mono text-[13px] text-foreground overflow-x-auto whitespace-pre">
              {lesson.exercise.solution}
              {lesson.exercise.solutionCss ? `\n\n/* CSS */\n${lesson.exercise.solutionCss}` : ""}
            </pre>
          )}
        </div>
      )}

      {/* Navigation Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border/60">
        <Button variant="outline" disabled={!hasPrev} onClick={onPrev}>
          <ChevronLeft className="w-4 h-4" />
          Aula anterior
        </Button>

        <Button
          disabled={!hasNext}
          onClick={() => {
            if (!isCompleted) onToggleCompleted(lesson.id);
            onNext?.();
          }}
          className="gradient-warm text-primary-foreground warm-glow-sm"
        >
          Próxima aula
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </article>
  );
};

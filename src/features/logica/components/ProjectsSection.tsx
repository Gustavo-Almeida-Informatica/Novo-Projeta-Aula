import React, { useState } from "react";
import { FolderGit2, Play, Sparkles, Check, Code2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PROJECTS_DATA } from "../data/projectsData";

interface ProjectsSectionProps {
  onOpenInVisualgLab: (code: string) => void;
  onOpenInWebLab: (html: string, css?: string) => void;
  completedProjectIds: string[];
  onToggleProjectCompleted: (id: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenInVisualgLab,
  onOpenInWebLab,
  completedProjectIds,
  onToggleProjectCompleted,
}) => {
  const [moduleFilter, setModuleFilter] = useState<"all" | "visualg" | "web">("all");

  const filtered = PROJECTS_DATA.filter((p) => {
    if (moduleFilter !== "all" && p.module !== moduleFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <FolderGit2 className="w-5 h-5 text-primary" />
            <h3 className="font-display text-lg font-bold text-foreground tracking-wide">
              Projetos Práticos
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl leading-relaxed">
            Aplique o que você aprendeu desenvolvendo pequenos programas em Visualg 3.0 e páginas completas em HTML/CSS.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center gap-1.5 bg-background/70 p-1 border border-border rounded-xl self-start sm:self-auto">
          <button
            onClick={() => setModuleFilter("all")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              moduleFilter === "all"
                ? "gradient-warm text-primary-foreground warm-glow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Todos ({PROJECTS_DATA.length})
          </button>
          <button
            onClick={() => setModuleFilter("visualg")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              moduleFilter === "visualg"
                ? "gradient-warm text-primary-foreground warm-glow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            Visualg (7)
          </button>
          <button
            onClick={() => setModuleFilter("web")}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              moduleFilter === "web"
                ? "gradient-warm text-primary-foreground warm-glow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            HTML &amp; CSS (7)
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((proj) => {
          const isDone = completedProjectIds.includes(proj.id);

          return (
            <div
              key={proj.id}
              className={`glass p-5 sm:p-6 flex flex-col justify-between transition-all ${
                isDone
                  ? "border-primary/40 bg-primary/5"
                  : "hover:border-primary/30"
              }`}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full border ${
                      proj.module === "visualg"
                        ? "bg-primary/15 text-primary border-primary/30"
                        : "bg-warm-amber/15 text-warm-gold border-warm-amber/30"
                    }`}
                  >
                    {proj.module === "visualg" ? "Lógica • Visualg 3.0" : "Desenvolvimento Web • HTML/CSS"}
                  </span>

                  <button
                    onClick={() => onToggleProjectCompleted(proj.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                      isDone
                        ? "bg-primary/15 text-primary border-primary/30"
                        : "bg-secondary/60 hover:bg-secondary text-muted-foreground hover:text-foreground border-border"
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {isDone ? "Concluído ✓" : "Marcar Concluído"}
                  </button>
                </div>

                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {proj.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-4 leading-relaxed">
                  {proj.description}
                </p>

                {/* Requirements Checklist */}
                <div className="bg-background/70 border border-border rounded-xl p-3.5 mb-3.5">
                  <span className="text-[11px] font-display text-primary uppercase font-bold tracking-wider block mb-2">
                    Requisitos do Projeto
                  </span>
                  <ul className="space-y-1.5 text-xs text-foreground/90">
                    {proj.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Challenge Box */}
                {proj.challenge && (
                  <div className="bg-warm-amber/10 border border-warm-amber/25 rounded-xl p-3 mb-4 text-xs text-foreground/90 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-warm-amber shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-display text-[11px] uppercase text-warm-gold block mb-0.5">
                        Desafio Extra
                      </strong>
                      <span>{proj.challenge}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action */}
              <div className="pt-3 border-t border-border/60 flex items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">
                  Código inicial pronto
                </span>

                <Button
                  size="sm"
                  onClick={() => {
                    if (proj.module === "visualg") {
                      onOpenInVisualgLab(proj.starterCode);
                    } else {
                      onOpenInWebLab(proj.starterCode, proj.starterCss);
                    }
                  }}
                  className="gradient-warm text-primary-foreground warm-glow-sm gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Abrir no Laboratório
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState, useRef } from "react";
import {
  Code2,
  Globe,
  Terminal,
  FolderGit2,
  Download,
  Flame,
} from "lucide-react";
import { VISUALG_BASICO_LESSONS, VISUALG_INTERMEDIARIO_LESSONS } from "./data/visualgLessons";
import { HTML_BASICO_LESSONS, HTML_INTERMEDIARIO_LESSONS, CSS_BASICO_LESSONS, CSS_INTERMEDIARIO_LESSONS } from "./data/webLessons";
import { LessonViewer } from "./components/LessonViewer";
import { LessonSelectorBar } from "./components/LessonSelectorBar";
import { VisualgLab } from "./components/VisualgLab";
import { WebLab } from "./components/WebLab";
import { ProjectsSection } from "./components/ProjectsSection";
import { ToolsDownloadSection } from "./components/ToolsDownloadSection";
import { useLogicaProgress } from "./hooks/useLogicaProgress";

export const LogicaBasicaHub: React.FC = () => {
  const {
    progress,
    toggleLessonCompleted,
    toggleProjectCompleted,
  } = useLogicaProgress();

  const [mainTab, setMainTab] = useState<"visualg" | "web" | "lab" | "projetos" | "ferramentas">("visualg");

  // Visualg state
  const [vgLevel, setVgLevel] = useState<"basico" | "intermediario">("basico");
  const [selectedVgLessonId, setSelectedVgLessonId] = useState<string>("vg-b-01");
  const [customVisualgCode, setCustomVisualgCode] = useState<string | undefined>(undefined);

  // Web state
  const [webCategory, setWebCategory] = useState<"html-b" | "html-i" | "css-b" | "css-i">("html-b");
  const [selectedWebLessonId, setSelectedWebLessonId] = useState<string>("html-b-01");
  const [customWebHtml, setCustomWebHtml] = useState<string | undefined>(undefined);
  const [customWebCss, setCustomWebCss] = useState<string | undefined>(undefined);

  // Lab direct tab
  const [directLabMode, setDirectLabMode] = useState<"visualg" | "web">("visualg");

  const labSectionRef = useRef<HTMLDivElement>(null);

  const scrollToHubStart = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSelectMainTab = (tab: "visualg" | "web" | "lab" | "projetos" | "ferramentas") => {
    setMainTab(tab);
    scrollToHubStart();
  };

  // Selected visualg lesson calculation
  const currentVgLessons = vgLevel === "basico" ? VISUALG_BASICO_LESSONS : VISUALG_INTERMEDIARIO_LESSONS;
  const currentVgLessonIndex = currentVgLessons.findIndex((l) => l.id === selectedVgLessonId);
  const currentVgLesson = currentVgLessons[currentVgLessonIndex !== -1 ? currentVgLessonIndex : 0];

  // Selected web lesson calculation
  const currentWebLessons =
    webCategory === "html-b"
      ? HTML_BASICO_LESSONS
      : webCategory === "html-i"
      ? HTML_INTERMEDIARIO_LESSONS
      : webCategory === "css-b"
      ? CSS_BASICO_LESSONS
      : CSS_INTERMEDIARIO_LESSONS;
  const currentWebLessonIndex = currentWebLessons.findIndex((l) => l.id === selectedWebLessonId);
  const currentWebLesson = currentWebLessons[currentWebLessonIndex !== -1 ? currentWebLessonIndex : 0];

  const handleOpenInVisualgLab = (code: string) => {
    setCustomVisualgCode(code);
    setMainTab("lab");
    setDirectLabMode("visualg");
    setTimeout(() => {
      labSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const handleOpenInWebLab = (html: string, css?: string) => {
    setCustomWebHtml(html);
    setCustomWebCss(css ?? "");
    setMainTab("lab");
    setDirectLabMode("web");
    setTimeout(() => {
      labSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="glass p-6 sm:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/25 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              Módulo Educativo de Programação
            </span>
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border">
              Curso Técnico em Informática
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold gradient-warm-text">
            Lógica Básica &amp; Desenvolvimento Web
          </h2>

          <p className="text-muted-foreground text-sm sm:text-base max-w-2xl leading-relaxed">
            Do raciocínio algorítmico no <strong className="text-foreground">Visualg 3.0</strong> à criação de páginas com{" "}
            <strong className="text-foreground">HTML5 &amp; CSS3</strong>. Aulas interativas, laboratórios com interpretador real e projetos guiados.
          </p>
        </div>
      </div>

      {/* Main Module Tabs Navigation */}
      <div className="flex flex-wrap items-center gap-2 justify-center">
        <button
          onClick={() => handleSelectMainTab("visualg")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            mainTab === "visualg"
              ? "gradient-warm text-primary-foreground warm-glow-sm"
              : "glass text-muted-foreground hover:text-foreground"
          }`}
        >
          <Code2 className="w-4 h-4" />
          1. Visualg 3.0
        </button>

        <button
          onClick={() => handleSelectMainTab("web")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            mainTab === "web"
              ? "gradient-warm text-primary-foreground warm-glow-sm"
              : "glass text-muted-foreground hover:text-foreground"
          }`}
        >
          <Globe className="w-4 h-4" />
          2. HTML &amp; CSS
        </button>

        <button
          onClick={() => handleSelectMainTab("lab")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            mainTab === "lab"
              ? "gradient-warm text-primary-foreground warm-glow-sm"
              : "glass text-muted-foreground hover:text-foreground"
          }`}
        >
          <Terminal className="w-4 h-4" />
          3. Laboratório de Prática
        </button>

        <button
          onClick={() => handleSelectMainTab("projetos")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            mainTab === "projetos"
              ? "gradient-warm text-primary-foreground warm-glow-sm"
              : "glass text-muted-foreground hover:text-foreground"
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          4. Projetos
        </button>

        <button
          onClick={() => handleSelectMainTab("ferramentas")}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer ${
            mainTab === "ferramentas"
              ? "gradient-warm text-primary-foreground warm-glow-sm"
              : "glass text-muted-foreground hover:text-foreground"
          }`}
        >
          <Download className="w-4 h-4" />
          5. Ferramentas
        </button>
      </div>

      {/* TAB 1: VISUALG 3.0 COURSE */}
      {mainTab === "visualg" && (
        <div className="space-y-6">
          {/* Sub-level Switcher */}
          <div className="glass flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
            <div>
              <span className="text-[11px] font-mono text-primary uppercase tracking-wider block">
                Curso de Lógica de Programação
              </span>
              <h3 className="font-display text-lg font-bold text-foreground">
                Portugol com Visualg 3.0
              </h3>
            </div>

            <div className="flex items-center gap-2 bg-background/70 p-1 border border-border rounded-xl">
              <button
                onClick={() => {
                  setVgLevel("basico");
                  setSelectedVgLessonId("vg-b-01");
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  vgLevel === "basico"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Nível Básico (14 Aulas)
              </button>
              <button
                onClick={() => {
                  setVgLevel("intermediario");
                  setSelectedVgLessonId("vg-i-01");
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  vgLevel === "intermediario"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Nível Intermediário (14 Aulas)
              </button>
            </div>
          </div>

          {/* Lessons Horizontal Selector */}
          <LessonSelectorBar
            lessons={currentVgLessons}
            selectedLessonId={selectedVgLessonId}
            completedLessonIds={progress.completedLessons}
            onSelectLesson={setSelectedVgLessonId}
          />

          {/* Active Lesson View */}
          {currentVgLesson && (
            <LessonViewer
              lesson={currentVgLesson}
              isCompleted={progress.completedLessons.includes(currentVgLesson.id)}
              onToggleCompleted={toggleLessonCompleted}
              hasNext={currentVgLessonIndex < currentVgLessons.length - 1}
              hasPrev={currentVgLessonIndex > 0}
              onNext={() => {
                if (currentVgLessonIndex < currentVgLessons.length - 1) {
                  setSelectedVgLessonId(currentVgLessons[currentVgLessonIndex + 1].id);
                  scrollToHubStart();
                }
              }}
              onPrev={() => {
                if (currentVgLessonIndex > 0) {
                  setSelectedVgLessonId(currentVgLessons[currentVgLessonIndex - 1].id);
                  scrollToHubStart();
                }
              }}
              onOpenInLab={handleOpenInVisualgLab}
            />
          )}

          {/* Embedded Visualg Lab right below lesson */}
          <div className="pt-6 border-t border-border/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary" />
                <h3 className="font-display text-lg font-bold text-foreground">
                  Laboratório Visualg 3.0 Integrado
                </h3>
              </div>
              <span className="text-xs text-muted-foreground">
                Digite, edite e execute algoritmos reais em tempo de execução
              </span>
            </div>

            <VisualgLab initialCode={customVisualgCode || currentVgLesson?.code} />
          </div>
        </div>
      )}

      {/* TAB 2: HTML & CSS COURSE */}
      {mainTab === "web" && (
        <div className="space-y-6">
          {/* Sub-category Selector */}
          <div className="glass flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
            <div>
              <span className="text-[11px] font-mono text-primary uppercase tracking-wider block">
                Desenvolvimento Web
              </span>
              <h3 className="font-display text-lg font-bold text-foreground">
                HTML5 &amp; CSS3 Moderno
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-background/70 p-1 border border-border rounded-xl">
              <button
                onClick={() => {
                  setWebCategory("html-b");
                  setSelectedWebLessonId("html-b-01");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  webCategory === "html-b"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                HTML Básico (16)
              </button>
              <button
                onClick={() => {
                  setWebCategory("html-i");
                  setSelectedWebLessonId("html-i-01");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  webCategory === "html-i"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                HTML Intermediário (10)
              </button>
              <button
                onClick={() => {
                  setWebCategory("css-b");
                  setSelectedWebLessonId("css-b-01");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  webCategory === "css-b"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                CSS Básico (12)
              </button>
              <button
                onClick={() => {
                  setWebCategory("css-i");
                  setSelectedWebLessonId("css-i-01");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  webCategory === "css-i"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                CSS Intermediário (12)
              </button>
            </div>
          </div>

          {/* Lessons Horizontal Selector */}
          <LessonSelectorBar
            lessons={currentWebLessons}
            selectedLessonId={selectedWebLessonId}
            completedLessonIds={progress.completedLessons}
            onSelectLesson={setSelectedWebLessonId}
          />

          {/* Active Web Lesson View */}
          {currentWebLesson && (
            <LessonViewer
              lesson={currentWebLesson}
              isCompleted={progress.completedLessons.includes(currentWebLesson.id)}
              onToggleCompleted={toggleLessonCompleted}
              hasNext={currentWebLessonIndex < currentWebLessons.length - 1}
              hasPrev={currentWebLessonIndex > 0}
              onNext={() => {
                if (currentWebLessonIndex < currentWebLessons.length - 1) {
                  setSelectedWebLessonId(currentWebLessons[currentWebLessonIndex + 1].id);
                  scrollToHubStart();
                }
              }}
              onPrev={() => {
                if (currentWebLessonIndex > 0) {
                  setSelectedWebLessonId(currentWebLessons[currentWebLessonIndex - 1].id);
                  scrollToHubStart();
                }
              }}
              onOpenInLab={handleOpenInWebLab}
            />
          )}

          {/* Embedded Web Lab right below lesson */}
          <div className="pt-6 border-t border-border/60 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-primary" />
                <h3 className="font-display text-lg font-bold text-foreground">
                  Laboratório Web Integrado (HTML &amp; CSS)
                </h3>
              </div>
              <span className="text-xs text-muted-foreground">
                Pré-visualização imediata com alternância de tela para computador ou celular
              </span>
            </div>

            <WebLab
              initialHtml={currentWebLesson?.code}
              initialCss={currentWebLesson?.css}
            />
          </div>
        </div>
      )}

      {/* TAB 3: STANDALONE LAB ENVIRONMENT */}
      {mainTab === "lab" && (
        <div ref={labSectionRef} className="space-y-6 scroll-mt-20">
          {/* Lab Selector Toggle */}
          <div className="glass flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
            <div>
              <span className="text-[11px] font-mono text-primary uppercase tracking-wider block">
                Ambiente de Execução
              </span>
              <h3 className="font-display text-lg font-bold text-foreground">
                {directLabMode === "visualg"
                  ? "Laboratório de Algoritmos (Visualg 3.0)"
                  : "Laboratório de Desenvolvimento Web (HTML & CSS)"}
              </h3>
            </div>

            <div className="flex items-center gap-2 bg-background/70 p-1 border border-border rounded-xl">
              <button
                onClick={() => setDirectLabMode("visualg")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  directLabMode === "visualg"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Code2 className="w-4 h-4" />
                Visualg 3.0
              </button>
              <button
                onClick={() => setDirectLabMode("web")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  directLabMode === "web"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Globe className="w-4 h-4" />
                HTML &amp; CSS
              </button>
            </div>
          </div>

          {directLabMode === "visualg" ? (
            <VisualgLab initialCode={customVisualgCode} />
          ) : (
            <WebLab initialHtml={customWebHtml} initialCss={customWebCss} />
          )}
        </div>
      )}

      {/* TAB 4: PROJECTS */}
      {mainTab === "projetos" && (
        <ProjectsSection
          completedProjectIds={progress.completedProjects}
          onToggleProjectCompleted={toggleProjectCompleted}
          onOpenInVisualgLab={handleOpenInVisualgLab}
          onOpenInWebLab={handleOpenInWebLab}
        />
      )}

      {/* TAB 5: TOOLS DOWNLOAD */}
      {mainTab === "ferramentas" && <ToolsDownloadSection />}
    </div>
  );
};

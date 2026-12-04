import React, { useState, useEffect, useRef, useCallback } from "react";
import { Play, RotateCcw, Eraser, Monitor, Smartphone, Code, Palette, Sparkles, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CodeEditor } from "./CodeEditor";

interface WebLabProps {
  initialHtml?: string;
  initialCss?: string;
}

const TEMPLATES = [
  {
    name: "1. Olá Mundo Simples",
    html: `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Minha primeira página</title>
</head>
<body>
  <div class="card">
    <h1>Olá, mundo!</h1>
    <p>Estou aprendendo HTML e CSS no <strong>Projeta Aula</strong>.</p>
    <button class="btn">Explorar Mais</button>
  </div>
</body>
</html>`,
    css: `body {
  background-color: #ffffff;
  color: #1e293b;
  font-family: 'Inter', Arial, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  margin: 0;
}
.card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 28px;
  text-align: center;
  max-width: 340px;
}
h1 {
  color: #ea580c;
  margin-top: 0;
  font-size: 24px;
}
p {
  color: #475569;
  font-size: 14px;
  line-height: 1.6;
}
strong { color: #0f172a; }
.btn {
  background: linear-gradient(135deg, #ff8c1a, #ffa500);
  color: #ffffff;
  border: 0;
  padding: 10px 22px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
}`,
  },
  {
    name: "2. Cartão de Perfil Tech",
    html: `<div class="profile-card">
  <div class="avatar">👨‍💻</div>
  <h2>Carlos Eduardo</h2>
  <span class="badge">Estudante de TI</span>
  <p>Estudante de Informática apaixonado por hardware, Visualg e desenvolvimento web.</p>
  <div class="skills">
    <span>Visualg 3.0</span>
    <span>HTML5</span>
    <span>CSS3</span>
  </div>
</div>`,
    css: `body {
  background: #0a0a0a;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 90vh;
  margin: 0;
  font-family: sans-serif;
}
.profile-card {
  background: #141414;
  border: 1px solid #262626;
  border-radius: 14px;
  padding: 24px;
  width: 280px;
  text-align: center;
  color: #ededed;
}
.avatar { font-size: 48px; margin-bottom: 8px; }
h2 { margin: 0 0 6px; }
.badge {
  background: #ff8c1a;
  color: #050505;
  font-size: 11px;
  padding: 3px 10px;
  border-radius: 20px;
  font-weight: bold;
}
p { color: #a3a3a3; font-size: 13px; line-height: 1.5; margin: 16px 0; }
.skills { display: flex; justify-content: center; gap: 6px; flex-wrap: wrap; }
.skills span {
  background: #1c1c1c;
  color: #ff8c1a;
  font-size: 11px;
  padding: 4px 8px;
  border-radius: 6px;
}`,
  },
  {
    name: "3. Layout Flexbox Responsivo",
    html: `<div class="container">
  <div class="card">
    <h3>Módulo 1</h3>
    <p>Lógica com Visualg 3.0</p>
  </div>
  <div class="card">
    <h3>Módulo 2</h3>
    <p>HTML & CSS Moderno</p>
  </div>
  <div class="card">
    <h3>Módulo 3</h3>
    <p>Laboratório Prático</p>
  </div>
</div>`,
    css: `body {
  background: #0a0a0a;
  margin: 0;
  padding: 20px;
  font-family: sans-serif;
}
.container {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  justify-content: center;
}
.card {
  flex: 1 1 160px;
  max-width: 240px;
  padding: 20px;
  border-radius: 12px;
  background: #141414;
  border: 1px solid #ff8c1a55;
  color: #ededed;
  text-align: center;
}
h3 { margin-top: 0; color: #ff8c1a; }
p { margin-bottom: 0; color: #a3a3a3; font-size: 13px; }`,
  },
];

export function buildWebPreviewDoc(html: string, css: string) {
  const hasCss = css.trim().length > 0;
  const style = hasCss ? `<style>${css}</style>` : "";

  if (!hasCss) {
    return /<\/head>/i.test(html)
      ? html
      : `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head><body>${html}</body></html>`;
  }

  // Se o HTML já possui um bloco <style> próprio no <head>, injeta o style.css antes
  // para que o estilo explícito do documento HTML tenha prioridade na cascata.
  if (/<head[^>]*>/i.test(html) && /<style[\s>]/i.test(html)) {
    return html.replace(/<head([^>]*)>/i, `<head$1>${style}`);
  }

  return /<\/head>/i.test(html)
    ? html.replace(/<\/head>/i, `${style}</head>`)
    : `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">${style}</head><body>${html}</body></html>`;
}

export const WebLab: React.FC<WebLabProps> = ({ initialHtml, initialCss }) => {
  const [activeTab, setActiveTab] = useState<"html" | "css">("html");
  const [htmlCode, setHtmlCode] = useState<string>(initialHtml ?? TEMPLATES[0].html);
  const [cssCode, setCssCode] = useState<string>(
    initialHtml !== undefined ? (initialCss ?? "") : (initialCss ?? TEMPLATES[0].css)
  );
  const [compiledSrcDoc, setCompiledSrcDoc] = useState<string>(() =>
    buildWebPreviewDoc(
      initialHtml ?? TEMPLATES[0].html,
      initialHtml !== undefined ? (initialCss ?? "") : (initialCss ?? TEMPLATES[0].css)
    )
  );
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile">("desktop");
  const [isNativeFullscreen, setIsNativeFullscreen] = useState(false);
  const [isExpandedFallback, setIsExpandedFallback] = useState(false);
  const previewContainerRef = useRef<HTMLDivElement>(null);

  const isFullscreen = isNativeFullscreen || isExpandedFallback;

  useEffect(() => {
    if (initialHtml === undefined && initialCss === undefined) return;
    const nextHtml = initialHtml ?? "";
    const nextCss = initialCss ?? "";
    setHtmlCode(nextHtml);
    setCssCode(nextCss);
    setCompiledSrcDoc(buildWebPreviewDoc(nextHtml, nextCss));
  }, [initialHtml, initialCss]);

  const handleRun = () => {
    setCompiledSrcDoc(buildWebPreviewDoc(htmlCode, cssCode));
  };

  const handleReset = () => {
    setHtmlCode(TEMPLATES[0].html);
    setCssCode(TEMPLATES[0].css);
    setCompiledSrcDoc(buildWebPreviewDoc(TEMPLATES[0].html, TEMPLATES[0].css));
  };

  const handleClear = () => {
    setHtmlCode("");
    setCssCode("");
    setCompiledSrcDoc(buildWebPreviewDoc("", ""));
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = document.fullscreenElement === previewContainerRef.current;
      setIsNativeFullscreen(active);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (!isExpandedFallback) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsExpandedFallback(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isExpandedFallback]);

  const handleToggleFullscreen = useCallback(async () => {
    const el = previewContainerRef.current;
    if (!el) return;

    if (isFullscreen) {
      if (document.fullscreenElement === el && typeof document.exitFullscreen === "function") {
        try {
          await document.exitFullscreen();
        } catch {
          // ignore exit errors
        }
      }
      setIsExpandedFallback(false);
      return;
    }

    if (typeof el.requestFullscreen === "function") {
      try {
        await el.requestFullscreen();
        if (document.fullscreenElement !== el) {
          setIsExpandedFallback(true);
        }
        return;
      } catch {
        // Fallback when Fullscreen API is blocked (e.g. inside sandboxed iframe)
      }
    }

    setIsExpandedFallback(true);
  }, [isFullscreen]);

  return (
    <div className="glass p-4 sm:p-5 space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/60">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-primary/10 text-primary border border-primary/20">
            <Code className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-foreground">
              Editor HTML &amp; CSS
            </h4>
            <p className="text-[11px] text-muted-foreground">
              Edite o código e visualize o resultado isolado ao lado
            </p>
          </div>
        </div>

        {/* Device Mode Switcher */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-secondary/60 border border-border">
          <button
            type="button"
            onClick={() => setDeviceMode("desktop")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
              deviceMode === "desktop"
                ? "gradient-warm text-primary-foreground warm-glow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Computador</span>
          </button>
          <button
            type="button"
            onClick={() => setDeviceMode("mobile")}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all cursor-pointer ${
              deviceMode === "mobile"
                ? "gradient-warm text-primary-foreground warm-glow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Celular</span>
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Carregar exemplo web"
            className="h-9 rounded-lg bg-secondary/70 border border-border text-xs text-foreground px-2.5 focus:outline-none focus:ring-2 focus:ring-ring"
            onChange={(e) => {
              const tmpl = TEMPLATES.find((t) => t.name === e.target.value);
              if (tmpl) {
                setHtmlCode(tmpl.html);
                setCssCode(tmpl.css);
                setCompiledSrcDoc(buildWebPreviewDoc(tmpl.html, tmpl.css));
              }
            }}
            defaultValue=""
          >
            <option value="" disabled>
              Exemplos prontos...
            </option>
            {TEMPLATES.map((t) => (
              <option key={t.name} value={t.name}>
                {t.name}
              </option>
            ))}
          </select>

          <Button
            size="sm"
            onClick={handleRun}
            className="gradient-warm text-primary-foreground font-semibold warm-glow-sm hover:opacity-95"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Executar
          </Button>

          <Button size="sm" variant="outline" onClick={handleReset}>
            <RotateCcw className="w-3.5 h-3.5" />
            Restaurar
          </Button>

          <Button size="sm" variant="outline" onClick={handleClear}>
            <Eraser className="w-3.5 h-3.5" />
            Limpar
          </Button>
        </div>
      </div>

      {/* Editor & Live Preview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Code Editor */}
        <div className="lg:col-span-6 space-y-2 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveTab("html")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                  activeTab === "html"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-border/60"
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                index.html
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("css")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer ${
                  activeTab === "css"
                    ? "gradient-warm text-primary-foreground warm-glow-sm"
                    : "bg-secondary/50 text-muted-foreground hover:text-foreground border border-border/60"
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                style.css
              </button>
            </div>
            <span className="text-[11px] font-mono text-muted-foreground">
              {(activeTab === "html" ? htmlCode : cssCode).split("\n").length} linhas
            </span>
          </div>

          {activeTab === "html" ? (
            <CodeEditor
              value={htmlCode}
              onChange={setHtmlCode}
              lang="html"
              label="Editor HTML"
              minRows={15}
            />
          ) : (
            <CodeEditor
              value={cssCode}
              onChange={setCssCode}
              lang="css"
              label="Editor CSS"
              minRows={15}
            />
          )}
        </div>

        {/* Right: Isolated Live Preview */}
        <div
          ref={previewContainerRef}
          className={
            isFullscreen
              ? `${
                  isExpandedFallback ? "fixed inset-0 z-[60]" : "w-screen h-screen"
                } bg-background p-3 sm:p-5 flex flex-col gap-3 min-w-0`
              : "lg:col-span-6 flex flex-col gap-2 min-w-0"
          }
        >
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-secondary/75 border border-border/80 text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-foreground">
              <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
              Pré-visualização
            </span>

            <div className="flex items-center gap-2 ml-auto">
              <span className="text-[11px] font-mono text-foreground/80 bg-background/60 border border-border/70 px-2 py-0.5 rounded-md">
                {deviceMode === "desktop" ? "100% Desktop" : "375px Celular"}
              </span>

              <button
                type="button"
                onClick={handleToggleFullscreen}
                aria-label={isFullscreen ? "Sair da tela cheia" : "Abrir pré-visualização em tela cheia"}
                title={isFullscreen ? "Sair da tela cheia (ESC)" : "Tela cheia"}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold bg-primary/15 text-primary border border-primary/35 hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer shrink-0"
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" />
                    <span>Sair da tela cheia</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Tela cheia</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div
            className={`flex-1 rounded-xl border border-border bg-secondary/30 p-3 flex justify-center overflow-auto ${
              isFullscreen ? "items-stretch min-h-0" : "items-center min-h-[376px]"
            }`}
          >
            <iframe
              title="Pré-visualização da página"
              srcDoc={compiledSrcDoc}
              sandbox=""
              className="rounded-lg border border-border bg-white transition-all shrink-0"
              style={{
                width: deviceMode === "mobile" ? 375 : "100%",
                maxWidth: "100%",
                height: isFullscreen ? "100%" : deviceMode === "mobile" ? 460 : 360,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

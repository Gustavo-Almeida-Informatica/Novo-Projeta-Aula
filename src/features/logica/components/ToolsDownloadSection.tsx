import React from "react";
import { Download, ExternalLink, CheckCircle2, Info } from "lucide-react";

export const ToolsDownloadSection: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Section Header */}
      <div className="glass p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-2">
          <Download className="w-5 h-5 text-primary" />
          <h3 className="font-display text-lg sm:text-xl font-bold text-foreground tracking-wide">
            Ferramentas para Continuar Aprendendo
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Após dominar a lógica de programação com o Visualg 3.0 e as noções de HTML/CSS, você estará pronto para instalar ambientes profissionais de desenvolvimento usados pela indústria de software em todo o mundo.
        </p>
      </div>

      {/* Difference Clarification Banner */}
      <div className="glass border-l-4 border-l-primary p-4 sm:p-5 flex items-start gap-3.5">
        <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="space-y-1.5 text-xs sm:text-sm text-foreground/90">
          <strong className="font-display text-xs text-primary uppercase tracking-wide block">
            Importante: Visualg 3.0 vs. Visual Studio
          </strong>
          <p className="leading-relaxed text-muted-foreground">
            O <strong className="text-foreground">Visualg 3.0</strong> e o <strong className="text-foreground">Visual Studio</strong> são programas completamente diferentes com propósitos complementares:
          </p>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground text-xs">
            <li>
              <strong className="text-foreground">Visualg 3.0:</strong> Ferramenta didática para iniciantes, focada em aprender o raciocínio lógico e algoritmos com comandos em português (Portugol). Não serve para criar sites ou apps comerciais.
            </li>
            <li>
              <strong className="text-foreground">Visual Studio:</strong> Ambiente de Desenvolvimento Integrado (IDE) profissional e robusto da Microsoft, utilizado por engenheiros de software para criar programas reais em C#, C++, .NET e aplicações em nuvem.
            </li>
          </ul>
        </div>
      </div>

      {/* Tools Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tool 1: Visual Studio Community */}
        <div className="glass p-6 flex flex-col justify-between hover:border-primary/30 transition-all">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center font-display text-xl font-bold text-primary">
                VS
              </div>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/30">
                IDE Profissional
              </span>
            </div>

            <h4 className="font-display text-xl font-bold text-foreground mb-2">
              Visual Studio Community 2022
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
              Ambiente de desenvolvimento completo, gratuito e extensível da Microsoft para estudantes, desenvolvedores individuais e projetos de código aberto.
            </p>

            <div className="bg-background/70 p-3.5 rounded-xl border border-border mb-5 space-y-2 text-xs text-foreground/90">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Ideal para C#, C++, .NET e desenvolvimento desktop</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Depurador avançado com pontos de interrupção (breakpoints)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Integração nativa com Git e GitHub</span>
              </div>
            </div>
          </div>

          <a
            href="https://visualstudio.microsoft.com/pt-br/vs/community/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl gradient-warm text-primary-foreground text-xs font-semibold warm-glow-sm hover:opacity-95 transition-opacity"
          >
            <Download className="w-4 h-4" />
            Baixar Visual Studio Community
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>

        {/* Tool 2: Visual Studio Code */}
        <div className="glass p-6 flex flex-col justify-between hover:border-primary/30 transition-all">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-warm-amber/15 border border-warm-amber/30 flex items-center justify-center font-mono text-xl font-bold text-warm-gold">
                {"{ }"}
              </div>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                Editor de Código
              </span>
            </div>

            <h4 className="font-display text-xl font-bold text-foreground mb-2">
              Visual Studio Code (VS Code)
            </h4>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
              Editor de código-fonte leve, ultra rápido e moderno, considerado o editor mais popular do mundo para desenvolvimento web (HTML, CSS, JavaScript, TypeScript, Python).
            </p>

            <div className="bg-background/70 p-3.5 rounded-xl border border-border mb-5 space-y-2 text-xs text-foreground/90">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Perfeito para praticar HTML5, CSS3 e JavaScript</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Extensão Live Server para ver alterações em tempo real</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Milhares de temas e extensões gratuitas</span>
              </div>
            </div>
          </div>

          <a
            href="https://code.visualstudio.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl gradient-warm text-primary-foreground text-xs font-semibold warm-glow-sm hover:opacity-95 transition-opacity"
          >
            <Download className="w-4 h-4" />
            Baixar Visual Studio Code
            <ExternalLink className="w-3.5 h-3.5 opacity-80" />
          </a>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { HARDWARE_PARTS, PC_BUILD_STEPS } from '../../data/techData';
import { HardwarePart, PCBuildStep } from '../../types/tech';
import { 
  Cpu, 
  Layers, 
  Wrench, 
  CheckCircle2, 
  Circle, 
  AlertTriangle, 
  Youtube, 
  ExternalLink, 
  Sliders, 
  Clock, 
  Zap, 
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Flame,
  Award
} from 'lucide-react';

export const HardwareTab: React.FC = () => {
  const [viewMode, setViewMode] = useState<'both' | 'vintage' | 'modern'>('both');
  const [activeComponentId, setActiveComponentId] = useState<string>('cpu');
  const [completedSteps, setCompletedSteps] = useState<{ [key: number]: boolean }>({ 1: true });
  const [selectedStep, setSelectedStep] = useState<PCBuildStep>(PC_BUILD_STEPS[0]);
  const [selectedVideo, setSelectedVideo] = useState<'pc_build' | 'cpu_3d'>('pc_build');

  const toggleStepCompleted = (stepNum: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepNum]: !prev[stepNum]
    }));
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / PC_BUILD_STEPS.length) * 100);

  return (
    <div className="w-full flex flex-col gap-16 py-8">
      {/* Top Banner & Header */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-[#ff6b00]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-20 w-80 h-80 bg-[#00F0FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#12151D] font-mono text-xs text-[#ff6b00] border border-[#ff6b00]/30 font-bold">
                <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-ping" />
                SYS_HARDWARE // MÓDULO BANCADA
              </span>
              <span className="font-mono text-xs text-[#8A94A6]">|</span>
              <span className="font-mono text-xs text-[#00F0FF] uppercase">
                Anatomia do Silício &amp; Montagem
              </span>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs text-[#8A94A6] bg-[#12151D] px-3 py-1.5 rounded-lg border border-white/5">
              <span className="text-[#10B981]">TELEMETRIA ATIVA</span>
              <span>•</span>
              <span>6 COMPONENTES ANALISADOS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F4F6FB] tracking-tight leading-tight">
                Anatomia do <span className="text-[#ff6b00]">Silício</span> &amp; Engenharia de Montagem de PC
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#8A94A6] max-w-3xl leading-relaxed">
                Compare o salto colossal entre os primeiros componentes eletrônicos dos anos 1940-1980 e as peças de silício monolítico modernas em 3 nanômetros. Além disso, aprenda o passo a passo seguro para montar seu computador sem queimar peças.
              </p>
            </div>

            {/* Workbench Progress Card */}
            <div className="lg:col-span-4 flex flex-col gap-3 bg-[#12151D] p-5 rounded-2xl border border-[#ff6b00]/30 shadow-xl">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#8A94A6] uppercase">PROGRESSO DA MONTAGEM</span>
                <span className="text-[#ff6b00] font-bold">
                  {completedCount} / {PC_BUILD_STEPS.length} CONCLUÍDOS ({progressPercent}%)
                </span>
              </div>

              <div className="w-full bg-[#0A0C10] h-2.5 rounded-full overflow-hidden p-0.5 border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-[#ff8a00] to-[#ff5100] rounded-full transition-all duration-500 shadow-[0_0_12px_rgba(255,107,0,0.8)]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <div className="flex justify-between items-center text-[11px] font-mono text-[#8A94A6] pt-1 border-t border-white/5">
                <span>SEGURANÇA ESD: <strong className="text-[#10B981]">PROTEÇÃO ATIVA</strong></span>
                <span>PADRÃO: <strong className="text-[#F4F6FB]">ATX 3.1 READY</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* SECTION 1: HARDWARE COMPARATIVO (VINTAGE VS MODERNO) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Layers className="w-5 h-5 text-[#ff6b00]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
                MÓDULO DE HARDWARE // COMPARAÇÃO TEMPORAL
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F4F6FB]">
              Peças do Computador: <span className="text-[#8A94A6]">Antigas</span> vs <span className="text-[#ff6b00]">Modernas</span>
            </h2>
          </div>

          {/* View Filter Toggle */}
          <div className="inline-flex p-1 bg-[#12151D] rounded-xl border border-white/10 self-start sm:self-auto shadow-inner">
            <button
              onClick={() => setViewMode('both')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading uppercase tracking-wider transition-all ${
                viewMode === 'both'
                  ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_12px_rgba(255,107,0,0.5)]'
                  : 'text-[#8A94A6] hover:text-[#F4F6FB]'
              }`}
            >
              Visão Comparativa
            </button>
            <button
              onClick={() => setViewMode('vintage')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading uppercase tracking-wider transition-all ${
                viewMode === 'vintage'
                  ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_12px_rgba(255,107,0,0.5)]'
                  : 'text-[#8A94A6] hover:text-[#F4F6FB]'
              }`}
            >
              Apenas Antigas (Vintage)
            </button>
            <button
              onClick={() => setViewMode('modern')}
              className={`px-3 py-1.5 rounded-lg text-xs font-heading uppercase tracking-wider transition-all ${
                viewMode === 'modern'
                  ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_12px_rgba(255,107,0,0.5)]'
                  : 'text-[#8A94A6] hover:text-[#F4F6FB]'
              }`}
            >
              Apenas Modernas
            </button>
          </div>
        </div>

        {/* Hardware Component Cards */}
        <div className="grid grid-cols-1 gap-8">
          {HARDWARE_PARTS.map((part) => (
            <div
              key={part.id}
              className="bg-[#12151D] rounded-2xl p-6 sm:p-8 border border-white/10 hover:border-[#ff6b00]/40 transition-all duration-300 shadow-xl relative overflow-hidden"
            >
              {/* Card Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/20 flex items-center justify-center text-[#ff6b00] font-bold border border-[#ff6b00]/30">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A94A6] block">
                      {part.category}
                    </span>
                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
                      {part.name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-[#0A0C10] font-mono text-xs text-[#00F0FF] border border-[#00F0FF]/30 font-bold flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#ff6b00]" />
                    SALTO HISTÓRICO: {part.jumpFactor}
                  </span>
                </div>
              </div>

              {/* Grid: Vintage vs Modern */}
              <div className={`grid gap-6 ${viewMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
                
                {/* Vintage Block */}
                {(viewMode === 'both' || viewMode === 'vintage') && (
                  <div className="bg-[#0A0C10] p-5 sm:p-6 rounded-xl border border-white/5 flex flex-col justify-between gap-4 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#5a4136] to-[#a98a7d]" />

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded bg-[#1a1c22] text-[#e2bfb0] font-mono text-xs font-bold uppercase">
                          {part.vintage.era}
                        </span>
                        <span className="text-xs font-mono text-[#8A94A6]">
                          {part.vintage.specs}
                        </span>
                      </div>

                      <h4 className="font-heading text-lg font-bold text-[#F4F6FB] mb-2">
                        {part.vintage.name}
                      </h4>

                      <p className="font-sans text-xs sm:text-sm text-[#8A94A6] leading-relaxed mb-4">
                        {part.vintage.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-[#12151D] p-3 rounded-lg font-mono text-xs">
                      <div>
                        <span className="text-[#8A94A6] text-[10px] block">EFICIÊNCIA:</span>
                        <span className="text-[#F59E0B] font-bold">{part.vintage.efficiency}</span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] text-[10px] block">TAMANHO FÍSICO:</span>
                        <span className="text-[#F4F6FB]">{part.vintage.physicalSize}</span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] text-[10px] block">VOLTAGEM:</span>
                        <span className="text-[#F4F6FB]">{part.vintage.voltage}</span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] text-[10px] block">INTERCONEXÃO:</span>
                        <span className="text-[#F4F6FB] truncate block">{part.vintage.interconnect}</span>
                      </div>
                    </div>

                    <div className="text-[11px] font-sans text-[#e2bfb0] italic bg-[#1a1c22]/50 p-2.5 rounded-lg border border-white/5">
                      💡 <strong>Curiosidade Histórica:</strong> {part.vintage.curiosity}
                    </div>
                  </div>
                )}

                {/* Modern Block */}
                {(viewMode === 'both' || viewMode === 'modern') && (
                  <div className="bg-[#161a24] p-5 sm:p-6 rounded-xl border border-[#ff6b00]/30 flex flex-col justify-between gap-4 relative overflow-hidden shadow-lg">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff8a00] to-[#ff5100]" />
                    <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-[#ff6b00]/10 rounded-full blur-2xl pointer-events-none" />

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded bg-[#ff6b00] text-black font-mono text-xs font-bold uppercase shadow-sm">
                          {part.modern.era}
                        </span>
                        <span className="text-xs font-mono text-[#00F0FF] font-bold">
                          {part.modern.specs}
                        </span>
                      </div>

                      <h4 className="font-heading text-lg font-bold text-[#F4F6FB] mb-2">
                        {part.modern.name}
                      </h4>

                      <p className="font-sans text-xs sm:text-sm text-[#8A94A6] leading-relaxed mb-4">
                        {part.modern.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-[#0A0C10] p-3 rounded-lg font-mono text-xs border border-white/5">
                      <div>
                        <span className="text-[#8A94A6] text-[10px] block">LITOGRAFIA:</span>
                        <span className="text-[#ff6b00] font-bold">{part.modern.lithography}</span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] text-[10px] block">EFICIÊNCIA:</span>
                        <span className="text-[#10B981] font-bold truncate block">{part.modern.efficiency}</span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] text-[10px] block">POTÊNCIA / TDP:</span>
                        <span className="text-[#F4F6FB]">{part.modern.powerTdp}</span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] text-[10px] block">BARRAMENTO:</span>
                        <span className="text-[#00F0FF] truncate block">{part.modern.interfaceBus}</span>
                      </div>
                    </div>

                    <div className="text-[11px] font-sans text-[#ffb693] italic bg-[#ff6b00]/10 p-2.5 rounded-lg border border-[#ff6b00]/25">
                      ⚡ <strong>Poder Moderno:</strong> {part.modern.curiosity}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: VÍDEO DO YOUTUBE EXPLICATIVO DE HARDWARE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#12151D] p-6 sm:p-8 rounded-2xl border border-[#ff6b00]/30 shadow-2xl flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#ff0000]/20 flex items-center justify-center text-[#ff4444] border border-[#ff0000]/30 shrink-0">
                <Youtube className="w-6 h-6" />
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
                  VÍDEO EXPLICATIVO // YOUTUBE EMBEDDED
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
                  Como Funciona um Computador por Dentro (CPU, GPU, RAM e Barramentos)
                </h3>
              </div>
            </div>

            <span className="text-xs font-mono text-[#8A94A6] bg-[#0A0C10] px-3 py-1.5 rounded-lg border border-white/5 self-start sm:self-auto">
              ALTA DEFINIÇÃO • ÁUDIO &amp; LEGENDAS
            </span>
          </div>

          <p className="font-sans text-sm text-[#8A94A6]">
            Assista a uma explicação visual detalhada demonstrando em 3D como a corrente elétrica viaja do soquete até os núcleos do processador, o fluxo de texturas na VRAM da GPU e a orquestração do chipset da placa-mãe.
          </p>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#8A94A6]">Escolha o Vídeo:</span>
            <button
              onClick={() => setSelectedVideo('pc_build')}
              className={`px-3 py-1 rounded-lg font-mono text-xs transition-all ${
                selectedVideo === 'pc_build'
                  ? 'bg-[#ff6b00] text-black font-bold'
                  : 'bg-[#0A0C10] text-[#8A94A6] hover:text-[#F4F6FB] border border-white/5'
              }`}
            >
              Guia Completo de Montagem
            </button>
            <button
              onClick={() => setSelectedVideo('cpu_3d')}
              className={`px-3 py-1 rounded-lg font-mono text-xs transition-all ${
                selectedVideo === 'cpu_3d'
                  ? 'bg-[#ff6b00] text-black font-bold'
                  : 'bg-[#0A0C10] text-[#8A94A6] hover:text-[#F4F6FB] border border-white/5'
              }`}
            >
              Animação 3D da CPU por Dentro
            </button>
          </div>

          <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-white/10 shadow-2xl bg-black">
            <iframe
              className="w-full h-full"
              src={
                selectedVideo === 'pc_build'
                  ? 'https://www.youtube-nocookie.com/embed/BL4DCEp7blY?rel=0&modestbranding=1'
                  : 'https://www.youtube-nocookie.com/embed/cNN_tTXABUA?rel=0&modestbranding=1'
              }
              title="Vídeo Explicativo de Hardware"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-[#0A0C10] p-3 rounded-lg border border-white/5 text-xs font-sans">
              <strong className="text-[#ff6b00] block mb-1">1. Ciclo de Clock:</strong>
              O oscilador de cristal de quartzo envia bilhões de pulsos elétricos por segundo para sincronizar todas as operações.
            </div>
            <div className="bg-[#0A0C10] p-3 rounded-lg border border-white/5 text-xs font-sans">
              <strong className="text-[#00F0FF] block mb-1">2. Barramento PCIe:</strong>
              Canais seriais ponto a ponto que transferem dezenas de Gigabytes por segundo entre GPU, SSD e Processador.
            </div>
            <div className="bg-[#0A0C10] p-3 rounded-lg border border-white/5 text-xs font-sans">
              <strong className="text-[#10B981] block mb-1">3. Dissipação Térmica:</strong>
              Tubo de calor (heatpipe) com água em baixa pressão que evapora e condensa para resfriar os chips de alta potência.
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3: GUIA DETALHADO COMO MONTAR UM PC DO ZERO */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Wrench className="w-5 h-5 text-[#ff6b00]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
                BANCADA INTERATIVA // GUIA PRÁTICO
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F4F6FB]">
              Área Detalhada: Como Montar um PC do Zero
            </h2>
            <p className="font-sans text-sm text-[#8A94A6] max-w-2xl mt-1">
              Siga os 8 passos essenciais com orientações de segurança anti-estática (ESD), macetes de oficina e advertências cruciais para não danificar nenhuma peça.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#12151D] px-4 py-2 rounded-xl border border-[#ff6b00]/30">
            <span className="font-mono text-xs text-[#8A94A6]">Checklist:</span>
            <span className="font-mono text-xs text-[#ff6b00] font-bold">
              {completedCount} de {PC_BUILD_STEPS.length} Etapas Feitas
            </span>
          </div>
        </div>

        {/* 8 Step Pipeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Step Selector List (Left Column) */}
          <div className="lg:col-span-5 flex flex-col gap-2.5">
            {PC_BUILD_STEPS.map((step) => {
              const isSelected = selectedStep.id === step.id;
              const isDone = !!completedSteps[step.stepNumber];

              return (
                <div
                  key={step.id}
                  onClick={() => setSelectedStep(step)}
                  className={`p-3.5 rounded-xl transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 border ${
                    isSelected
                      ? 'bg-[#181c26] border-[#ff6b00] shadow-[0_0_15px_rgba(255,107,0,0.3)]'
                      : 'bg-[#12151D] border-white/5 hover:border-white/20 hover:bg-[#161a22]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleStepCompleted(step.stepNumber);
                      }}
                      className="p-1 text-[#ff6b00] hover:scale-110 transition-transform"
                      title={isDone ? 'Desmarcar' : 'Marcar como Concluído'}
                    >
                      {isDone ? (
                        <CheckCircle2 className="w-5 h-5 text-[#10B981] fill-[#10B981]/20" />
                      ) : (
                        <Circle className="w-5 h-5 text-[#8A94A6]" />
                      )}
                    </button>

                    <div className="flex flex-col text-left">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-black text-[#ff6b00] font-bold">
                          PASSO 0{step.stepNumber}
                        </span>
                        <span className="font-mono text-[10px] text-[#8A94A6]">
                          ~{step.estimatedMinutes} min
                        </span>
                      </div>
                      <span className={`font-heading text-sm font-bold truncate mt-0.5 ${
                        isSelected ? 'text-[#F4F6FB]' : isDone ? 'text-[#8A94A6]' : 'text-[#e2e2e8]'
                      }`}>
                        {step.title}
                      </span>
                    </div>
                  </div>

                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? 'text-[#ff6b00] translate-x-1' : 'text-[#8A94A6]/50'
                  }`} />
                </div>
              );
            })}
          </div>

          {/* Detailed Active Step Workbench (Right Column) */}
          <div className="lg:col-span-7 bg-[#12151D] p-6 sm:p-8 rounded-2xl border border-[#ff6b00]/40 shadow-2xl flex flex-col gap-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff8a00] via-[#ff6b00] to-[#00F0FF]" />

            {/* Header of Active Step */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-lg bg-[#ff6b00] text-black flex items-center justify-center font-mono font-bold text-sm shadow-[0_0_15px_rgba(255,107,0,0.5)]">
                  0{selectedStep.stepNumber}
                </span>
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#8A94A6]">
                    ETAPA DA BANCADA DE MONTAGEM
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
                    {selectedStep.title}
                  </h3>
                </div>
              </div>

              <button
                onClick={() => toggleStepCompleted(selectedStep.stepNumber)}
                className={`px-4 py-2 rounded-lg font-mono text-xs font-bold uppercase transition-all flex items-center gap-1.5 ${
                  completedSteps[selectedStep.stepNumber]
                    ? 'bg-[#10B981]/20 text-[#10B981] border border-[#10B981]/40'
                    : 'bg-[#ff6b00] text-black shadow-[0_0_15px_rgba(255,107,0,0.5)] hover:scale-105'
                }`}
              >
                {completedSteps[selectedStep.stepNumber] ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Concluído
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4" /> Marcar Concluído
                  </>
                )}
              </button>
            </div>

            {/* Warning Box */}
            <div className="bg-[#EF4444]/10 border border-[#EF4444]/30 p-4 rounded-xl flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#EF4444] shrink-0 mt-0.5" />
              <div className="flex flex-col text-xs font-sans text-[#e2e2e8]">
                <strong className="text-[#ff8a80] font-heading uppercase tracking-wider text-xs mb-0.5">
                  ATENÇÃO CRÍTICA (NÃO PULE ESTA REGRA):
                </strong>
                <span>{selectedStep.keyWarning}</span>
              </div>
            </div>

            {/* Step-by-Step Instructions */}
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[#00F0FF] font-bold">
                Instruções Passo a Passo:
              </span>
              <div className="flex flex-col gap-2.5">
                {selectedStep.detailedGuide.map((instruction, idx) => (
                  <div key={idx} className="flex items-start gap-3 bg-[#0A0C10] p-3 rounded-xl border border-white/5">
                    <span className="w-5 h-5 rounded-full bg-[#1a1c22] text-[#ff6b00] flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="font-sans text-xs sm:text-sm text-[#8A94A6] leading-relaxed">
                      {instruction}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tools Needed Footer */}
            <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2">
                <span className="text-[#8A94A6]">Ferramentas Necessárias:</span>
                {selectedStep.toolsNeeded.map((tool, tIdx) => (
                  <span key={tIdx} className="px-2 py-0.5 rounded bg-[#1a1c22] text-[#F4F6FB] border border-white/10">
                    {tool}
                  </span>
                ))}
              </div>

              {selectedStep.stepNumber < PC_BUILD_STEPS.length && (
                <button
                  onClick={() => setSelectedStep(PC_BUILD_STEPS[selectedStep.stepNumber])}
                  className="text-[#ff6b00] hover:underline flex items-center gap-1 font-bold"
                >
                  Próxima Etapa ➔
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

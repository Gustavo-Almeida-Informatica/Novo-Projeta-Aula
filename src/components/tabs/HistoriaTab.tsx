import React, { useState } from 'react';
import { TIMELINE_ERAS } from '../../data/techData';
import { TimelineEra } from '../../types/tech';
import { ThreeComputerCanvas } from '../ThreeComputerCanvas';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2, 
  Radio, 
  Calendar, 
  Cpu, 
  Clock, 
  HardDrive, 
  Layers, 
  Sparkles, 
  ChevronRight, 
  Zap, 
  ExternalLink 
} from 'lucide-react';

export const HistoriaTab: React.FC = () => {
  const [selectedEra, setSelectedEra] = useState<TimelineEra>(TIMELINE_ERAS[0]);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(35);
  const [activeNarrativeVoice, setActiveNarrativeVoice] = useState<boolean>(true);

  const handleEraSelect = (era: TimelineEra) => {
    setSelectedEra(era);
    const element = document.getElementById(`era-card-${era.id}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="w-full flex flex-col gap-16 py-8">
      {/* Top Ambient Glow */}
      <div className="relative w-full">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#ff6b00]/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-20 right-[-80px] w-[350px] h-[350px] bg-[#00F0FF]/10 rounded-full blur-[120px] pointer-events-none" />

        {/* Header Breadcrumbs & Title */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2 bg-[#12151D] px-3.5 py-1.5 rounded-full border border-[#ff6b00]/25 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-ping" />
              <span className="text-xs font-mono text-[#8A94A6] uppercase tracking-widest">
                ARQUIVO CRONOLÓGICO
              </span>
              <span className="text-[#8A94A6] font-mono">/</span>
              <span className="text-xs font-mono text-[#ff6b00] font-bold uppercase tracking-wider">
                MÓDULO HISTÓRIA COMPLETA
              </span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-[#8A94A6]">
              <div className="bg-[#12151D] border border-white/5 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>DELTATIME: <strong className="text-[#00F0FF]">1943 → 2035+</strong></span>
              </div>
              <div className="bg-[#12151D] border border-white/5 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[#10B981]" />
                <span>6 ERAS MAPEADAS</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
            <div className="lg:col-span-8 flex flex-col gap-3">
              <div className="inline-flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-[#12151D] text-xs font-mono uppercase text-[#ff8a00] border border-[#ff6b00]/25">
                  EVOLUÇÃO DA COMPUTAÇÃO
                </span>
                <span className="px-2.5 py-1 rounded bg-[#ff6b00]/20 text-[#ff6b00] text-xs font-mono font-bold uppercase">
                  DO PRIMEIRO AO FUTURO
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#F4F6FB] leading-tight">
                A Grande Odisséia do Computador: <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff8a00] via-[#ff6b00] to-[#00F0FF]">
                  Das Válvulas à Supremacia Quântica
                </span>
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#8A94A6] max-w-3xl leading-relaxed">
                Navegue pelos 90 anos que revolucionaram o mundo: salas colossais com 18.000 válvulas incandescentes em 1946, a conquista da Lua com 2 KB de RAM, o nascimento do PC doméstico, até os supercomputadores modernos de 3 nanômetros e a iminente era quântica e fotônica.
              </p>
            </div>

            {/* Quick Era Jump Matrix */}
            <div className="lg:col-span-4 flex flex-col gap-3 bg-[#12151D] p-4 rounded-2xl border border-[#ff6b00]/30 shadow-xl">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-[#F4F6FB] font-bold uppercase tracking-wider">
                  Saltar para Era
                </span>
                <span className="text-[#ff6b00] flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> 6 Marcos
                </span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {TIMELINE_ERAS.map((era) => (
                  <button
                    key={era.id}
                    onClick={() => handleEraSelect(era)}
                    className={`px-2 py-2 rounded-lg text-center font-mono text-xs transition-all ${
                      selectedEra.id === era.id
                        ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_12px_rgba(255,107,0,0.5)]'
                        : 'bg-[#1a1c22] text-[#8A94A6] hover:text-[#F4F6FB] hover:bg-[#252830] border border-white/5'
                    }`}
                  >
                    {era.yearRange}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3D INTERACTIVE CANVAS MODULE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#ff6b00]" />
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
              Simulação 3D Interativa: Chassi & Silício Modular
            </h2>
          </div>
          <span className="hidden sm:inline-block font-mono text-xs text-[#00F0FF] bg-[#00F0FF]/10 px-2.5 py-1 rounded-lg border border-[#00F0FF]/25">
            Interaja com mouse / toque: Gire, exploda componentes e ative wireframe
          </span>
        </div>

        <ThreeComputerCanvas />
      </div>

      {/* VIDEO 3D EXPLICATIVO INTERATIVO */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="relative rounded-2xl overflow-hidden bg-[#0c0e14] border border-[#ff6b00]/35 shadow-2xl p-1">
          <div className="relative rounded-xl overflow-hidden bg-[#12151D] min-h-[380px] sm:min-h-[460px] flex flex-col justify-between">
            {/* Ambient background preview */}
            <div 
              className="absolute inset-0 bg-cover bg-center mix-blend-luminosity opacity-20 pointer-events-none scale-105 transition-transform duration-700"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80')`
              }}
            />

            {/* Video Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10] via-[#0A0C10]/60 to-transparent z-10" />

            {/* Top Video HUD Header */}
            <div className="relative z-20 p-4 sm:p-6 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#0A0C10]/80 backdrop-blur-md font-mono text-xs text-[#ff6b00] border border-[#ff6b00]/30 font-bold">
                  <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
                  VÍDEO 3D EXPLICATIVO // MICRO-DOCUMENTÁRIO
                </span>
                <span className="hidden sm:inline-block font-mono text-xs text-[#8A94A6] bg-[#0A0C10]/80 px-2.5 py-1 rounded-lg border border-white/10">
                  DURAÇÃO: 07:42
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveNarrativeVoice(!activeNarrativeVoice)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-all ${
                    activeNarrativeVoice
                      ? 'bg-[#ff6b00]/20 text-[#ff6b00] border border-[#ff6b00]/40'
                      : 'bg-[#0A0C10]/80 text-[#8A94A6] hover:text-[#F4F6FB]'
                  }`}
                  title="Voz Narrativa Educativa"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Voz Narrativa</span>
                </button>

                <button
                  onClick={() => setIsVideoMuted(!isVideoMuted)}
                  className="p-1.5 rounded-lg bg-[#0A0C10]/80 text-[#8A94A6] hover:text-[#F4F6FB] transition-colors"
                  title="Mudo"
                >
                  {isVideoMuted ? <VolumeX className="w-4 h-4 text-[#EF4444]" /> : <Volume2 className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Center Video Content / Play State */}
            <div className="relative z-20 flex flex-col items-center justify-center my-auto text-center px-4 py-8">
              {!isPlayingVideo ? (
                <>
                  <button
                    onClick={() => setIsPlayingVideo(true)}
                    className="group relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#ff6b00]/20 hover:bg-[#ff6b00]/30 transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,107,0,0.4)]"
                  >
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#ff6b00] flex items-center justify-center text-black shadow-[0_0_25px_rgba(255,107,0,0.8)] group-hover:shadow-[0_0_40px_rgba(255,107,0,1)] transition-all">
                      <Play className="w-8 h-8 font-bold fill-current ml-1" />
                    </div>
                  </button>

                  <div className="mt-5 max-w-xl">
                    <h3 className="font-heading text-lg sm:text-2xl font-bold text-[#F4F6FB]">
                      Documentário: A Evolução do Silício ao Qubit
                    </h3>
                    <p className="font-sans text-xs sm:text-sm text-[#8A94A6] mt-2">
                      Apresentação imersiva com modelagem 3D dos componentes, diagramas animados da arquitetura de Von Neumann e simulação das câmaras criogênicas quânticas.
                    </p>
                  </div>
                </>
              ) : (
                <div className="w-full max-w-4xl rounded-xl overflow-hidden border border-[#ff6b00]/40 shadow-2xl bg-black">
                  <div className="relative aspect-video w-full">
                    <iframe
                      className="w-full h-full"
                      src="https://www.youtube-nocookie.com/embed/AkFi90lZ3rk?autoplay=1&rel=0&modestbranding=1"
                      title="História dos Computadores e Evolução do Silício"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Scrubber & Chapters */}
            <div className="relative z-20 p-4 bg-[#0A0C10]/90 backdrop-blur-md border-t border-white/5 flex flex-col gap-2">
              <div className="w-full flex items-center gap-3">
                <span className="font-mono text-xs text-[#ff6b00]">
                  {isPlayingVideo ? 'EM REPRODUÇÃO' : '02:45'}
                </span>
                <div 
                  className="relative flex-1 h-2 bg-[#252830] rounded-full overflow-hidden cursor-pointer"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const clickX = e.clientX - rect.left;
                    setVideoProgress(Math.round((clickX / rect.width) * 100));
                  }}
                >
                  <div 
                    className="h-full bg-gradient-to-r from-[#ff8a00] to-[#ff5100] rounded-full"
                    style={{ width: `${videoProgress}%` }}
                  />
                </div>
                <span className="font-mono text-xs text-[#8A94A6]">07:42</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[11px] text-[#8A94A6]">
                <div className="flex items-center gap-3">
                  <span className="text-[#00F0FF]">Cap. 01: Válvulas & ENIAC</span>
                  <span>•</span>
                  <span>Cap. 02: O Microchip</span>
                  <span>•</span>
                  <span className="hidden sm:inline">Cap. 03: GPUs & IA</span>
                  <span>•</span>
                  <span className="hidden sm:inline text-[#ff6b00]">Cap. 04: Qubits</span>
                </div>
                <button
                  onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                  className="text-[#ff6b00] hover:underline flex items-center gap-1 font-bold"
                >
                  {isPlayingVideo ? 'Fechar Player ✕' : 'Ver em Tela Cheia ↗'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CHRONOLOGICAL TIMELINE OF 6 ERAS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#ff6b00]" />
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#F4F6FB]">
              Cronologia Completa: 6 Eras Revolucionárias
            </h2>
          </div>
          <p className="font-sans text-sm text-[#8A94A6] max-w-2xl">
            Clique em cada era para detalhar as especificações da época, os pioneiros históricos e o impacto transformador no mundo digital.
          </p>
        </div>

        {/* Timeline Stack */}
        <div className="flex flex-col gap-6 relative">
          {/* Vertical Connecting Line */}
          <div className="hidden lg:block absolute left-8 top-10 bottom-10 w-0.5 bg-gradient-to-b from-[#ff8a00] via-[#ff6b00] to-[#00F0FF] opacity-30" />

          {TIMELINE_ERAS.map((era, index) => {
            const isSelected = selectedEra.id === era.id;
            return (
              <div
                id={`era-card-${era.id}`}
                key={era.id}
                onClick={() => setSelectedEra(era)}
                className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-300 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#12151D] border-[#ff6b00] shadow-[0_0_35px_rgba(255,107,0,0.25)]'
                    : 'bg-[#0E1017] border-white/5 hover:border-[#ff6b00]/40 hover:bg-[#12151D]/70'
                }`}
              >
                <div className="flex flex-col lg:flex-row gap-6 justify-between items-start">
                  
                  {/* Left Column: Number + Info */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-base shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-[#ff6b00] text-black shadow-[0_0_15px_rgba(255,107,0,0.6)]'
                        : 'bg-[#1a1c22] text-[#ff6b00] border border-[#ff6b00]/30'
                    }`}>
                      0{index + 1}
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#ff6b00]/20 text-[#ff6b00] font-bold uppercase">
                          {era.period}
                        </span>
                        <span className="font-mono text-xs text-[#00F0FF] bg-[#00F0FF]/10 px-2 py-0.5 rounded">
                          {era.badge}
                        </span>
                      </div>

                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
                        {era.title}
                      </h3>

                      <p className="font-sans text-sm text-[#8A94A6] leading-relaxed max-w-3xl">
                        {era.description}
                      </p>

                      {/* Milestones list */}
                      <div className="mt-3 flex flex-col gap-2 bg-[#0A0C10]/60 p-4 rounded-xl border border-white/5">
                        <span className="font-mono text-xs uppercase tracking-wider text-[#F4F6FB] font-bold">
                          Marcos Tecnológicos Chave:
                        </span>
                        <ul className="flex flex-col gap-1.5 text-xs font-sans text-[#8A94A6]">
                          {era.techMilestones.map((item, mIdx) => (
                            <li key={mIdx} className="flex items-start gap-2">
                              <span className="text-[#ff6b00] font-bold shrink-0">▸</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Specs & Key Figures Box */}
                  <div className="w-full lg:w-80 flex flex-col gap-3 bg-[#0A0C10] p-4 rounded-xl border border-white/10 shrink-0">
                    <div className="flex justify-between items-center text-xs font-mono pb-2 border-b border-white/5">
                      <span className="text-[#8A94A6] uppercase">TELEMETRIA DA ERA</span>
                      <span className="text-[#10B981]">REGISTRO VERIFICADO</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div>
                        <span className="text-[#8A94A6] block text-[10px]">TRANSISTORES:</span>
                        <span className="text-[#F4F6FB] font-bold text-[11px] truncate block">
                          {era.specs.transistorCount}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] block text-[10px]">CLOCK / FREQ:</span>
                        <span className="text-[#ff6b00] font-bold text-[11px] truncate block">
                          {era.specs.clockSpeed}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] block text-[10px]">ARMAZENAMENTO:</span>
                        <span className="text-[#00F0FF] font-bold text-[11px] truncate block">
                          {era.specs.storage}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#8A94A6] block text-[10px]">ARQUITETURA:</span>
                        <span className="text-[#F4F6FB] font-bold text-[11px] truncate block">
                          {era.specs.architecture}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5 flex flex-col gap-1">
                      <span className="text-[10px] font-mono text-[#8A94A6] uppercase">PIONEIROS NOTÁVEIS:</span>
                      <div className="flex flex-wrap gap-1">
                        {era.keyFigures.map((person, pIdx) => (
                          <span
                            key={pIdx}
                            className="px-2 py-0.5 rounded bg-[#1a1c22] text-[#F4F6FB] text-[10px] font-mono"
                          >
                            {person}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5 text-[11px] font-sans text-[#8A94A6] italic">
                      "{era.impact}"
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

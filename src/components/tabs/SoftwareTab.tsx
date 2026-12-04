import React, { useState } from 'react';
import { OPERATING_SYSTEMS } from '../../data/techData';
import { OperatingSystem } from '../../types/tech';
import { 
  Terminal, 
  Layers, 
  Cpu, 
  Monitor, 
  Laptop, 
  Server, 
  CheckCircle2, 
  XCircle, 
  Play, 
  Code2, 
  Sparkles,
  BarChart3,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const SoftwareTab: React.FC = () => {
  const [selectedOsId, setSelectedOsId] = useState<'windows' | 'linux' | 'macos'>('windows');
  const [terminalInput, setTerminalInput] = useState<string>('');
  const [terminalHistory, setTerminalHistory] = useState<string[]>([]);

  const selectedOs = OPERATING_SYSTEMS.find(os => os.id === selectedOsId) || OPERATING_SYSTEMS[0];

  const handleRunCommand = (cmd: string) => {
    let response = '';
    const cleanCmd = cmd.trim().toLowerCase();

    if (cleanCmd.includes('uname') || cleanCmd.includes('sysctl') || cleanCmd.includes('get-computerinfo')) {
      response = `${selectedOs.kernel} [OK] - Node Sincronizado com Sucesso`;
    } else if (cleanCmd.includes('help') || cleanCmd.includes('ajuda')) {
      response = 'Comandos disponíveis: status, kernel, specs, clear, echo';
    } else if (cleanCmd === 'clear') {
      setTerminalHistory([]);
      setTerminalInput('');
      return;
    } else if (cleanCmd.includes('status')) {
      response = `Status: Ativo | Ring 0 Privilegiado | Memória Estável | Arquitetura: 64-bit`;
    } else {
      response = `Executado: "${cmd}" -> Retorno: Código 0 (Sucesso)`;
    }

    setTerminalHistory(prev => [
      ...prev,
      `${selectedOs.terminalSample.prompt} ${cmd}`,
      response
    ]);
    setTerminalInput('');
  };

  return (
    <div className="w-full flex flex-col gap-16 py-8">
      {/* Top Hero & Software Fundamentals */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-[#ff6b00]/10 blur-[130px] pointer-events-none rounded-full" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4 pb-8">
            <div className="flex flex-col max-w-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="inline-block w-2 h-2 bg-[#ff6b00] rounded-full animate-ping" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
                  MÓDULO DE SOFTWARE // CAMADA LÓGICA
                </span>
              </div>
              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F4F6FB] tracking-tight leading-tight">
                O que é <span className="text-[#ff6b00]">Software</span> &amp; Ecossistemas Operacionais
              </h1>
              <p className="font-sans text-base sm:text-lg text-[#8A94A6] mt-2 leading-relaxed">
                Software é a inteligência abstrata que dá vida ao silício. Da lógica booleana e transistores ao compilador e espaço de usuário. Escolha abaixo entre os três grandes pilares para explorar explicações exclusivas de cada arquitetura.
              </p>
            </div>

            <div className="flex items-center gap-3 bg-[#12151D] p-3 rounded-xl border border-white/10 self-start md:self-auto">
              <div className="flex flex-col text-right">
                <span className="font-mono text-[10px] text-[#8A94A6] uppercase">MODO PRIVILEGIADO</span>
                <span className="font-mono text-sm text-[#00F0FF] font-bold">KERNEL RING-0 ATIVO</span>
              </div>
              <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/20 flex items-center justify-center text-[#ff6b00] border border-[#ff6b00]/30">
                <Cpu className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Software Definition Card + Abstraction Stack */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-2">
            
            {/* Left Card: Fundamentals */}
            <div className="lg:col-span-5 bg-[#12151D] rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-[#ff6b00]/25 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff6b00]/5 rounded-bl-full pointer-events-none" />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-[#ff6b00] uppercase tracking-wider font-bold">
                    [FUNDAMENTOS DA COMPUTAÇÃO]
                  </span>
                  <span className="font-mono text-xs text-[#8A94A6]">ISO/IEC 2382</span>
                </div>

                <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB] mb-3">
                  Como o Software Funciona?
                </h2>

                <p className="font-sans text-xs sm:text-sm text-[#8A94A6] leading-relaxed mb-4">
                  Software é o conjunto orquestrado de sequências lógicas e representações simbólicas codificadas que instruem semicondutores a chavear estados de voltagem elétrica. Ele traduz pensamento humano algorítmico em operações físicas de transistores através de sucessivas camadas de isolamento e abstração.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div className="p-3 bg-[#0A0C10] rounded-xl border border-white/5">
                    <span className="font-mono text-xs text-[#00F0FF] block mb-1 font-bold">
                      BINÁRIO &amp; ASSEMBLY
                    </span>
                    <p className="font-sans text-xs text-[#8A94A6]">
                      Opcode puro (0s e 1s) decodificado pelo ciclo Fetch-Decode-Execute da CPU.
                    </p>
                  </div>
                  <div className="p-3 bg-[#0A0C10] rounded-xl border border-white/5">
                    <span className="font-mono text-xs text-[#ff6b00] block mb-1 font-bold">
                      USERSPACE &amp; APIS
                    </span>
                    <p className="font-sans text-xs text-[#8A94A6]">
                      Interfaces protegidas de alto nível operadas pelo usuário sem risco de danificar o hardware.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 bg-[#0A0C10] p-3 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-[#F4F6FB] font-mono text-xs">
                  <Terminal className="w-4 h-4 text-[#ff6b00]" />
                  <span>SYSCALL::ENTER_EXECUTION</span>
                </div>
                <span className="font-mono text-xs text-[#10B981] uppercase font-bold">
                  Abstração Ativa
                </span>
              </div>
            </div>

            {/* Right Card: 6 Layers Abstraction Stack */}
            <div className="lg:col-span-7 bg-[#12151D] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="font-mono text-xs text-[#00F0FF] uppercase tracking-wider font-bold">
                    [HIERARQUIA ESTRUTURAL]
                  </span>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#F4F6FB]">
                    Pilha de Abstração Computacional
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#8A94A6] bg-[#0A0C10] px-2.5 py-1 rounded">
                  RING-3 → RING-0
                </span>
              </div>

              <div className="flex flex-col gap-2">
                {[
                  { num: '06', title: 'Aplicações do Usuário (Userspace / Ring 3)', desc: 'Browsers, IDEs, Jogos 3D, Softwares Criativos', badge: 'UI / GUI / CLI', color: 'bg-[#ff6b00] text-black' },
                  { num: '05', title: 'APIs, Frameworks & Bibliotecas Gráficas', desc: 'DirectX 12, Vulkan, Metal, POSIX, Win32, Cocoa', badge: 'LIB RUNTIMES', color: 'bg-[#ff6b00]/20 text-[#ff6b00]' },
                  { num: '04', title: 'Drivers de Dispositivos (Device Drivers)', desc: 'Controladores de GPU NVIDIA, NVMe, Wi-Fi 7, Som', badge: 'HARDWARE BRIDGE', color: 'bg-[#00F0FF]/20 text-[#00F0FF]' },
                  { num: '03', title: 'Sistema Operacional & Daemons de Sistema', desc: 'Gerenciador de memória virtual, escalonador de threads, systemd', badge: 'SCHEDULER / VFS', color: 'bg-white/10 text-[#F4F6FB]' },
                  { num: '02', title: 'Kernel do Sistema (Núcleo / Ring 0)', desc: 'Windows NT Kernel, Linux Monolítico, Darwin / XNU Mach', badge: 'PRIVILEGIADO', color: 'bg-[#ff6b00]/30 text-[#ff6b00]' },
                  { num: '01', title: 'Hardware Físico e Microarquitetura', desc: 'CPU (x86_64 / ARM), Memória RAM, Registradores e Barramentos PCIe', badge: 'SILÍCIO', color: 'bg-[#1a1c22] text-[#8A94A6]' },
                ].map((layer) => (
                  <div 
                    key={layer.num}
                    className="p-2.5 rounded-xl bg-[#0A0C10] flex items-center justify-between border border-white/5 hover:border-[#ff6b00]/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-7 h-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${layer.color}`}>
                        {layer.num}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-heading text-xs sm:text-sm font-bold text-[#F4F6FB]">
                          {layer.title}
                        </span>
                        <span className="font-sans text-[11px] text-[#8A94A6]">
                          {layer.desc}
                        </span>
                      </div>
                    </div>
                    <span className="hidden sm:inline-block font-mono text-[10px] text-[#8A94A6]">
                      {layer.badge}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[#8A94A6] font-mono text-xs pt-3 mt-2 border-t border-white/5">
                <span>Fluxo descendente via Interrupções de Software (Syscalls)</span>
                <span className="text-[#ff6b00]">INT 0x80 / SYSENTER</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* THREE OS CARDS & SELECTION SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Terminal className="w-5 h-5 text-[#ff6b00]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
              ESCOLHA UMA OPÇÃO PARA VER A EXPLICAÇÃO COMPLETA
            </span>
          </div>
          <h2 className="font-heading text-2xl sm:text-4xl font-bold text-[#F4F6FB]">
            Matriz dos Três Pilares: Windows, Linux &amp; macOS
          </h2>
          <p className="font-sans text-sm text-[#8A94A6] mt-1">
            Clique em qualquer um dos três sistemas para carregar a arquitetura de kernel correspondente, benchmarks comparativos e terminal interativo.
          </p>
        </div>

        {/* 3 Prominent Option Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {OPERATING_SYSTEMS.map((os) => {
            const isSelected = selectedOsId === os.id;
            return (
              <div
                key={os.id}
                onClick={() => setSelectedOsId(os.id)}
                className={`cursor-pointer p-6 sm:p-7 rounded-2xl transition-all duration-300 relative overflow-hidden flex flex-col justify-between gap-6 border ${
                  isSelected
                    ? 'bg-[#181c26] border-[#ff6b00] shadow-[0_0_30px_rgba(255,107,0,0.35)] scale-[1.02]'
                    : 'bg-[#12151D] border-white/10 hover:border-[#ff6b00]/40 hover:bg-[#161922]'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-2xl ${
                    isSelected
                      ? 'bg-[#ff6b00] text-black shadow-[0_0_20px_rgba(255,107,0,0.6)]'
                      : 'bg-[#0A0C10] text-[#ff6b00] border border-white/10'
                  }`}>
                    {os.id === 'windows' && <Monitor className="w-7 h-7" />}
                    {os.id === 'linux' && <Terminal className="w-7 h-7" />}
                    {os.id === 'macos' && <Laptop className="w-7 h-7" />}
                  </div>

                  <span className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold uppercase ${
                    isSelected ? 'bg-[#ff6b00]/20 text-[#ff6b00]' : 'bg-[#0A0C10] text-[#8A94A6]'
                  }`}>
                    {os.marketShare}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-2xl font-bold text-[#F4F6FB] mb-1">
                    {os.name}
                  </h3>
                  <p className="text-xs font-mono text-[#ff8a00] mb-3">
                    {os.subtitle}
                  </p>
                  <p className="font-sans text-xs text-[#8A94A6] leading-relaxed line-clamp-3">
                    {os.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/5 font-mono text-xs">
                  <span className="text-[#8A94A6]">KERNEL:</span>
                  <span className="text-[#00F0FF] font-bold">{os.kernel}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* DETAILED DYNAMIC OS EXPLANATION SECTION (CARREGADO CONFORME A ESCOLHA) */}
        <div className="bg-[#12151D] rounded-2xl p-6 sm:p-10 border border-[#ff6b00]/35 shadow-2xl flex flex-col gap-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ff8a00] via-[#ff6b00] to-[#00F0FF]" />

          {/* Header of Selected OS */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#ff6b00] text-black flex items-center justify-center font-bold shrink-0 shadow-[0_0_25px_rgba(255,107,0,0.6)]">
                {selectedOs.id === 'windows' && <Monitor className="w-8 h-8" />}
                {selectedOs.id === 'linux' && <Terminal className="w-8 h-8" />}
                {selectedOs.id === 'macos' && <Laptop className="w-8 h-8" />}
              </div>
              <div className="flex flex-col">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-[#ff6b00]/20 text-[#ff6b00] font-bold uppercase">
                    PLATAFORMA SELECIONADA
                  </span>
                  <span className="font-mono text-xs text-[#8A94A6]">
                    DESDE {selectedOs.releaseYear}
                  </span>
                </div>
                <h3 className="font-heading text-2xl sm:text-4xl font-bold text-[#F4F6FB] mt-1">
                  {selectedOs.name}
                </h3>
                <span className="text-sm font-sans text-[#ff8a00]">
                  Criador / Mantenedor: {selectedOs.creator}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1 bg-[#0A0C10] p-4 rounded-xl border border-white/5 font-mono text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-[#8A94A6]">ARQUITETURA DO KERNEL:</span>
                <span className="text-[#00F0FF] font-bold">{selectedOs.kernel}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#8A94A6]">CASO DE USO PRINCIPAL:</span>
                <span className="text-[#10B981] font-bold truncate max-w-[200px]">{selectedOs.primaryUse}</span>
              </div>
            </div>
          </div>

          {/* Deep Dive Description */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div>
                <h4 className="font-heading text-lg font-bold text-[#F4F6FB] mb-2">
                  Análise Técnica Aprofundada
                </h4>
                <p className="font-sans text-sm text-[#8A94A6] leading-relaxed">
                  {selectedOs.description}
                </p>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Strengths */}
                <div className="bg-[#0A0C10] p-4 rounded-xl border border-[#10B981]/25 flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-[#10B981] uppercase font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Pontos Fortes
                  </span>
                  <ul className="flex flex-col gap-2 text-xs font-sans text-[#8A94A6]">
                    {selectedOs.strengths.map((str, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#10B981] font-bold">✓</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="bg-[#0A0C10] p-4 rounded-xl border border-[#EF4444]/25 flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-[#EF4444] uppercase font-bold flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" /> Desafios & Limitações
                  </span>
                  <ul className="flex flex-col gap-2 text-xs font-sans text-[#8A94A6]">
                    {selectedOs.weaknesses.map((wk, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-[#EF4444] font-bold">✕</span>
                        <span>{wk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Kernel Architecture Layers specific to this OS */}
              <div className="bg-[#0A0C10] p-5 rounded-xl border border-white/5 flex flex-col gap-3">
                <span className="font-mono text-xs uppercase tracking-wider text-[#00F0FF] font-bold">
                  Camadas de Arquitetura de Kernel ({selectedOs.name}):
                </span>
                <div className="flex flex-col gap-2">
                  {selectedOs.architectureLayers.map((layer, lIdx) => (
                    <div key={lIdx} className="flex items-center justify-between p-2.5 rounded-lg bg-[#12151D] border border-white/5 text-xs">
                      <span className="font-mono font-bold text-[#F4F6FB]">{layer.name}</span>
                      <span className="font-sans text-[#8A94A6] text-[11px] truncate max-w-[260px]">{layer.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Benchmarks & Interactive Terminal */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              {/* Benchmark Radar Meters */}
              <div className="bg-[#0A0C10] p-5 rounded-xl border border-white/10 flex flex-col gap-3.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-[#F4F6FB] font-bold uppercase flex items-center gap-1.5">
                    <BarChart3 className="w-4 h-4 text-[#ff6b00]" />
                    Métricas de Eficiência por Domínio
                  </span>
                  <span className="text-[#ff6b00]">ÍNDICE / 100</span>
                </div>

                {[
                  { label: 'Jogos AAA & DirectX (Gaming)', value: selectedOs.benchmarks.gaming, color: 'from-[#ff8a00] to-[#ff5100]' },
                  { label: 'Servidores & Datacenter', value: selectedOs.benchmarks.servers, color: 'from-[#00F0FF] to-[#00a9b4]' },
                  { label: 'Desenvolvimento & Compilação', value: selectedOs.benchmarks.developer, color: 'from-[#10B981] to-[#059669]' },
                  { label: 'Suíte Criativa & Áudio/Vídeo', value: selectedOs.benchmarks.creative, color: 'from-[#F59E0B] to-[#D97706]' },
                  { label: 'Eficiência de Energia & RAM', value: selectedOs.benchmarks.efficiency, color: 'from-[#8B5CF6] to-[#6D28D9]' },
                ].map((bench, bIdx) => (
                  <div key={bIdx} className="flex flex-col gap-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-[#8A94A6]">{bench.label}</span>
                      <span className="text-[#F4F6FB] font-bold">{bench.value}%</span>
                    </div>
                    <div className="w-full bg-[#181c26] h-2 rounded-full overflow-hidden p-0.5">
                      <div
                        className={`h-full bg-gradient-to-r ${bench.color} rounded-full transition-all duration-700`}
                        style={{ width: `${bench.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Terminal Simulator for selected OS */}
              <div className="bg-[#0c0e14] rounded-xl border border-[#ff6b00]/30 shadow-xl overflow-hidden flex flex-col">
                <div className="bg-[#181c26] px-4 py-2.5 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
                    <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                    <span className="w-3 h-3 rounded-full bg-[#10B981]" />
                    <span className="ml-2 font-mono text-xs text-[#8A94A6]">
                      {selectedOs.terminalSample.shellName}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#00F0FF] uppercase">
                    INTERATIVO
                  </span>
                </div>

                <div className="p-4 flex flex-col gap-2 font-mono text-xs max-h-64 overflow-y-auto">
                  <div className="text-[#8A94A6] text-[11px]">
                    // Digite comandos como "status", "kernel", "specs" ou execute o comando padrão abaixo:
                  </div>

                  {/* Sample default command */}
                  <div className="flex items-center gap-2 text-[#ff6b00]">
                    <span>{selectedOs.terminalSample.prompt}</span>
                    <span className="text-[#F4F6FB]">{selectedOs.terminalSample.command}</span>
                  </div>

                  {/* Sample default output */}
                  <div className="flex flex-col gap-1 text-[#8A94A6] pl-2 border-l border-white/10 my-1">
                    {selectedOs.terminalSample.output.map((line, oIdx) => (
                      <span key={oIdx} className="leading-tight">{line}</span>
                    ))}
                  </div>

                  {/* Custom terminal history */}
                  {terminalHistory.map((item, hIdx) => (
                    <div key={hIdx} className={item.startsWith(selectedOs.terminalSample.prompt) ? 'text-[#00F0FF]' : 'text-[#10B981] pl-2'}>
                      {item}
                    </div>
                  ))}

                  {/* Command input prompt */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (terminalInput.trim()) {
                        handleRunCommand(terminalInput);
                      }
                    }}
                    className="flex items-center gap-2 mt-2 pt-2 border-t border-white/10"
                  >
                    <span className="text-[#ff6b00] shrink-0">{selectedOs.terminalSample.prompt}</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="digite um comando..."
                      className="w-full bg-transparent text-[#F4F6FB] focus:outline-none placeholder:text-[#8A94A6]/40"
                    />
                    <button
                      type="submit"
                      className="px-2.5 py-1 bg-[#ff6b00] text-black text-[10px] font-bold rounded uppercase hover:brightness-110"
                    >
                      Executar
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

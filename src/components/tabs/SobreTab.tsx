import React, { useState } from 'react';
import { TECH_QUIZ_QUESTIONS, GLOSSARY_TERMS } from '../../data/techData';
import { 
  Info, 
  Sparkles, 
  BookOpen, 
  HelpCircle, 
  Lightbulb, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Search, 
  Terminal, 
  Cpu, 
  Users, 
  ShieldCheck, 
  Zap, 
  Globe2,
  Code
} from 'lucide-react';

export const SobreTab: React.FC = () => {
  // Logic Gate Simulator State
  const [activeGate, setActiveGate] = useState<'AND' | 'OR' | 'NOT' | 'XOR'>('AND');
  const [inputA, setInputA] = useState<boolean>(true);
  const [inputB, setInputB] = useState<boolean>(false);

  // Compute logic gate output
  const calculateOutput = (gate: string, a: boolean, b: boolean): boolean => {
    switch (gate) {
      case 'AND': return a && b;
      case 'OR': return a || b;
      case 'NOT': return !a;
      case 'XOR': return (a || b) && !(a && b);
      default: return false;
    }
  };

  const gateOutput = calculateOutput(activeGate, inputA, inputB);

  // Quiz State
  const [currentQuizIndex, setCurrentQuizIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [score, setScore] = useState<number | null>(null);

  const handleSelectQuizOption = (questionId: number, optionIndex: number) => {
    if (score !== null) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  };

  const handleFinishQuiz = () => {
    let calculatedScore = 0;
    TECH_QUIZ_QUESTIONS.forEach(q => {
      if (selectedAnswers[q.id] === q.correctIndex) {
        calculatedScore += 20; // 5 questions = 100 max
      }
    });
    setScore(calculatedScore);
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setScore(null);
    setCurrentQuizIndex(0);
  };

  // Glossary filter
  const [glossarySearch, setGlossarySearch] = useState<string>('');
  const filteredGlossary = GLOSSARY_TERMS.filter(item => 
    item.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    item.def.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  return (
    <div className="w-full flex flex-col gap-16 py-8">
      {/* Hero: About Projeto Tech */}
      <div className="relative w-full overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[340px] bg-[#ff6b00]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-64 -right-24 w-80 h-80 bg-[#00F0FF]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6">
            <div className="flex items-center gap-2 bg-[#12151D] px-3.5 py-1.5 rounded-full border border-[#ff6b00]/25">
              <span className="w-2 h-2 rounded-full bg-[#ff6b00] animate-pulse" />
              <span className="text-xs font-mono uppercase text-[#8A94A6]">
                MANIFESTO // PROJETO TECH ACADEMY
              </span>
            </div>

            <div className="flex items-center gap-4 text-[#8A94A6] font-mono text-xs">
              <span>PROTOCOLO: <strong className="text-[#00F0FF]">OPEN_LEARN_V2.5</strong></span>
              <span>LICENÇA: <strong className="text-[#10B981]">100% ABERTO &amp; GRATUITO</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="inline-flex items-center gap-2 bg-[#12151D] px-3 py-1 rounded-lg w-max border border-[#ff6b00]/20">
                <Terminal className="w-4 h-4 text-[#ff6b00]" />
                <span className="font-mono text-xs uppercase tracking-wider text-[#ff6b00] font-bold">
                  Plataforma de Engenharia Computacional Aberta
                </span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl font-bold text-[#F4F6FB] tracking-tight leading-tight">
                Democratizando a Ciência do <span className="text-[#ff6b00]">Hardware</span> &amp; <span className="text-[#00F0FF]">Software</span>.
              </h1>

              <p className="font-sans text-base sm:text-lg text-[#8A94A6] max-w-2xl leading-relaxed">
                O Projeto Tech nasceu com o objetivo de desmistificar o que acontece no interior do computador. Desde as portas lógicas elementares e a arquitetura de Von Neumann até a montagem física de placas-mãe, GPUs e sistemas operacionais modernos, transformamos conceitos abstratos em simulações táteis, visuais e interativas.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-4">
                <div className="bg-[#12151D] p-3 rounded-xl border border-white/5">
                  <div className="font-mono text-[10px] text-[#8A94A6] uppercase">Multiplataforma</div>
                  <div className="font-heading text-sm sm:text-lg font-bold text-[#00F0FF]">Web &amp; Desktop</div>
                  <div className="font-sans text-[11px] text-[#8A94A6]">Render 3D WebGPU</div>
                </div>
                <div className="bg-[#12151D] p-3 rounded-xl border border-white/5">
                  <div className="font-mono text-[10px] text-[#8A94A6] uppercase">Comunidade</div>
                  <div className="font-heading text-sm sm:text-lg font-bold text-[#ff6b00]">100% Gratuito</div>
                  <div className="font-sans text-[11px] text-[#8A94A6]">Código Aberto</div>
                </div>
                <div className="bg-[#12151D] p-3 rounded-xl border border-white/5">
                  <div className="font-mono text-[10px] text-[#8A94A6] uppercase">Simulação Real</div>
                  <div className="font-heading text-sm sm:text-lg font-bold text-[#F4F6FB]">3D Interativo</div>
                  <div className="font-sans text-[11px] text-[#8A94A6]">Hardware desmontável</div>
                </div>
              </div>
            </div>

            {/* Right Side Futuristic Schematic Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative bg-[#12151D] p-5 rounded-2xl border border-[#ff6b00]/30 shadow-2xl flex flex-col gap-3">
                <div className="flex items-center justify-between pb-2 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                    <span className="font-mono text-xs text-[#8A94A6] ml-2">synth_schematic_core.vhd</span>
                  </div>
                  <span className="font-mono text-[10px] text-[#ff6b00] bg-[#ff6b00]/20 px-2 py-0.5 rounded font-bold">
                    ONLINE
                  </span>
                </div>

                <div className="relative w-full h-72 rounded-xl overflow-hidden border border-white/5 bg-[#0A0C10] flex items-center justify-center p-4">
                  {/* Visual Blueprint Schematic */}
                  <div className="w-full h-full border border-dashed border-[#ff6b00]/30 rounded-lg p-4 flex flex-col justify-between relative">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-[#00F0FF]">// BARRAMENTO DE 128-BITS</span>
                      <span className="text-[#ff6b00]">SYS_CLOCK: 4.8 GHz</span>
                    </div>

                    <div className="flex items-center justify-around my-auto">
                      <div className="p-3 rounded-lg bg-[#181c26] border border-[#ff6b00]/40 text-center">
                        <span className="text-[10px] font-mono text-[#8A94A6] block">ALU (Lógica)</span>
                        <span className="text-xs font-mono font-bold text-[#ff6b00]">ADD / SUB / XOR</span>
                      </div>
                      <div className="text-[#ff6b00] font-bold">➔</div>
                      <div className="p-3 rounded-lg bg-[#181c26] border border-[#00F0FF]/40 text-center">
                        <span className="text-[10px] font-mono text-[#8A94A6] block">REGISTRADORES</span>
                        <span className="text-xs font-mono font-bold text-[#00F0FF]">RAX / RBX / R15</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[11px] font-mono text-[#8A94A6]">
                      <span>Cache L1: 32 KB</span>
                      <span>Cache L2: 1 MB</span>
                      <span>Cache L3: 3D V-Cache</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-mono text-[#8A94A6]">
                  <span className="flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5 text-[#ff6b00]" /> ISA: RISC-V &amp; x86_64
                  </span>
                  <span className="text-[#10B981]">Telemetria em Tempo Real</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ÁREA EDUCATIVA: SIMULADOR DE PORTAS LÓGICAS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#12151D] p-6 sm:p-8 rounded-2xl border border-[#ff6b00]/30 shadow-2xl flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Lightbulb className="w-5 h-5 text-[#ff6b00]" />
                <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
                  LABORATÓRIO PRÁTICO // PORTAS LÓGICAS BOOLEANAS
                </span>
              </div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
                Simulador Interativo: Como os Chips Pensam em 0s e 1s
              </h2>
            </div>

            {/* Select Gate Type */}
            <div className="inline-flex p-1 bg-[#0A0C10] rounded-xl border border-white/10 self-start sm:self-auto">
              {(['AND', 'OR', 'NOT', 'XOR'] as const).map(gate => (
                <button
                  key={gate}
                  onClick={() => setActiveGate(gate)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                    activeGate === gate
                      ? 'bg-[#ff6b00] text-black shadow-[0_0_12px_rgba(255,107,0,0.5)]'
                      : 'text-[#8A94A6] hover:text-[#F4F6FB]'
                  }`}
                >
                  Porta {gate}
                </button>
              ))}
            </div>
          </div>

          <p className="font-sans text-xs sm:text-sm text-[#8A94A6] max-w-3xl">
            Toda a complexidade de um jogo 3D ou IA é construída a partir de bilhões dessas portas lógicas combinadas. Clique nas entradas (Interruptores A e B) para chavear entre 0 (Desligado) e 1 (Ligado) e observe a saída na lâmpada LED!
          </p>

          {/* Interactive Circuit Canvas */}
          <div className="bg-[#0A0C10] p-6 sm:p-8 rounded-xl border border-white/10 flex flex-col md:flex-row items-center justify-around gap-8">
            
            {/* Input Switches */}
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs text-[#8A94A6] uppercase tracking-wider">
                Entradas Binárias:
              </span>

              {/* Switch A */}
              <button
                onClick={() => setInputA(!inputA)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border font-mono text-xs font-bold transition-all ${
                  inputA
                    ? 'bg-[#ff6b00]/20 border-[#ff6b00] text-[#ff6b00] shadow-[0_0_15px_rgba(255,107,0,0.4)]'
                    : 'bg-[#181c26] border-white/10 text-[#8A94A6]'
                }`}
              >
                <span>INTERRUPTOR A:</span>
                <span className={`px-2 py-0.5 rounded ${inputA ? 'bg-[#ff6b00] text-black font-bold' : 'bg-black text-[#8A94A6]'}`}>
                  {inputA ? '1 (ALTO / 5V)' : '0 (BAIXO / 0V)'}
                </span>
              </button>

              {/* Switch B (if not NOT gate) */}
              {activeGate !== 'NOT' && (
                <button
                  onClick={() => setInputB(!inputB)}
                  className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border font-mono text-xs font-bold transition-all ${
                    inputB
                      ? 'bg-[#00F0FF]/20 border-[#00F0FF] text-[#00F0FF] shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                      : 'bg-[#181c26] border-white/10 text-[#8A94A6]'
                  }`}
                >
                  <span>INTERRUPTOR B:</span>
                  <span className={`px-2 py-0.5 rounded ${inputB ? 'bg-[#00F0FF] text-black font-bold' : 'bg-black text-[#8A94A6]'}`}>
                    {inputB ? '1 (ALTO / 5V)' : '0 (BAIXO / 0V)'}
                  </span>
                </button>
              )}
            </div>

            {/* Gate Logic Icon Representation */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-24 h-24 rounded-2xl bg-[#12151D] border-2 border-[#ff6b00] flex flex-col items-center justify-center font-heading font-bold text-lg text-[#F4F6FB] shadow-[0_0_20px_rgba(255,107,0,0.3)]">
                <span>PORTA</span>
                <span className="text-[#ff6b00] text-2xl">{activeGate}</span>
              </div>
              <span className="font-mono text-[10px] text-[#8A94A6]">Símbolo Lógico</span>
            </div>

            {/* Output LED */}
            <div className="flex flex-col items-center gap-3">
              <span className="font-mono text-xs text-[#8A94A6] uppercase tracking-wider">
                Saída do Circuito:
              </span>

              <div className={`w-20 h-20 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                gateOutput
                  ? 'bg-[#ff6b00] border-[#ffb693] text-black shadow-[0_0_40px_rgba(255,107,0,0.9)] scale-110'
                  : 'bg-[#181c26] border-white/20 text-[#8A94A6]'
              }`}>
                <Lightbulb className={`w-10 h-10 ${gateOutput ? 'fill-black text-black animate-pulse' : 'text-[#8A94A6]'}`} />
              </div>

              <div className="font-mono text-xs font-bold">
                SAÍDA: <span className={gateOutput ? 'text-[#ff6b00]' : 'text-[#8A94A6]'}>
                  {gateOutput ? '1 (LIGADA / TRUE)' : '0 (DESLIGADA / FALSE)'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ÁREA EDUCATIVA: QUIZ INTERATIVO DE CONHECIMENTO */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-[#12151D] p-6 sm:p-8 rounded-2xl border border-[#ff6b00]/30 shadow-2xl flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#ff6b00]/20 flex items-center justify-center text-[#ff6b00]">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
                  TESTE DE CONHECIMENTO // AVALIAÇÃO DE OPERADOR
                </span>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
                  Quiz do Computador: Teste Seus Conhecimentos
                </h3>
              </div>
            </div>

            {score !== null ? (
              <button
                onClick={handleResetQuiz}
                className="px-4 py-2 rounded-xl bg-[#ff6b00] text-black font-heading font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 hover:scale-105 transition-all shadow-[0_0_15px_rgba(255,107,0,0.5)]"
              >
                <RotateCcw className="w-4 h-4" /> Refazer Quiz
              </button>
            ) : (
              <button
                onClick={handleFinishQuiz}
                disabled={Object.keys(selectedAnswers).length < TECH_QUIZ_QUESTIONS.length}
                className="px-5 py-2.5 rounded-xl bg-[#ff6b00] text-black font-heading font-bold text-xs uppercase tracking-wider flex items-center gap-2 hover:scale-105 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(255,107,0,0.4)]"
              >
                <span>Finalizar e Ver Pontuação</span>
              </button>
            )}
          </div>

          {/* Score Reveal Banner */}
          {score !== null && (
            <div className={`p-6 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
              score >= 80
                ? 'bg-[#10B981]/15 border-[#10B981] text-[#10B981]'
                : score >= 60
                ? 'bg-[#F59E0B]/15 border-[#F59E0B] text-[#F59E0B]'
                : 'bg-[#ff6b00]/15 border-[#ff6b00] text-[#ff6b00]'
            }`}>
              <div className="flex items-center gap-4">
                <Sparkles className="w-8 h-8" />
                <div>
                  <h4 className="font-heading text-xl font-bold text-[#F4F6FB]">
                    Sua Pontuação: {score} de 100 Pontos!
                  </h4>
                  <p className="font-sans text-xs text-[#8A94A6]">
                    {score >= 80 ? 'Incrível! Você tem nível de Engenheiro de Silício!' : 'Bom trabalho! Revise os módulos de Hardware e Software para gabaritar.'}
                  </p>
                </div>
              </div>
              <span className="font-mono text-sm px-3 py-1 rounded bg-[#0A0C10] font-bold">
                {score >= 80 ? 'NÍVEL OPERADOR MESTRE' : 'NÍVEL APRENDIZ'}
              </span>
            </div>
          )}

          {/* Question List */}
          <div className="flex flex-col gap-6">
            {TECH_QUIZ_QUESTIONS.map((q, idx) => {
              const selectedOpt = selectedAnswers[q.id];
              const isAnswered = selectedOpt !== undefined;
              const isCorrect = selectedOpt === q.correctIndex;

              return (
                <div 
                  key={q.id}
                  className="bg-[#0A0C10] p-5 sm:p-6 rounded-xl border border-white/5 flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#ff6b00] font-bold">
                      QUESTÃO 0{idx + 1} DE 0{TECH_QUIZ_QUESTIONS.length}
                    </span>
                    <span className="font-mono text-[10px] text-[#8A94A6] uppercase bg-[#181c26] px-2 py-0.5 rounded">
                      CATEGORIA: {q.category}
                    </span>
                  </div>

                  <h4 className="font-heading text-base sm:text-lg font-bold text-[#F4F6FB]">
                    {q.question}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isOptionSelected = selectedOpt === optIdx;
                      let btnStyle = 'bg-[#12151D] border-white/10 text-[#8A94A6] hover:border-[#ff6b00]/40 hover:text-[#F4F6FB]';

                      if (score !== null) {
                        if (optIdx === q.correctIndex) {
                          btnStyle = 'bg-[#10B981]/20 border-[#10B981] text-[#10B981] font-bold';
                        } else if (isOptionSelected) {
                          btnStyle = 'bg-[#EF4444]/20 border-[#EF4444] text-[#EF4444]';
                        }
                      } else if (isOptionSelected) {
                        btnStyle = 'bg-[#ff6b00]/20 border-[#ff6b00] text-[#ff6b00] font-bold shadow-[0_0_12px_rgba(255,107,0,0.3)]';
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleSelectQuizOption(q.id, optIdx)}
                          className={`p-3 rounded-xl border text-left font-sans text-xs transition-all flex items-center justify-between gap-2 ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          {score !== null && optIdx === q.correctIndex && (
                            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                          )}
                          {score !== null && isOptionSelected && optIdx !== q.correctIndex && (
                            <XCircle className="w-4 h-4 text-[#EF4444] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {score !== null && (
                    <div className="pt-3 border-t border-white/5 font-sans text-xs text-[#8A94A6] italic bg-[#12151D]/60 p-3 rounded-lg">
                      💡 <strong>Explicação Técnica:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ÁREA EDUCATIVA: GLOSSÁRIO TÉCNICO */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <BookOpen className="w-5 h-5 text-[#ff6b00]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[#ff6b00] font-bold">
                GLOSSÁRIO TECNOLÓGICO
              </span>
            </div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
              Dicionário do Silício e da Computação
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-[#8A94A6] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={glossarySearch}
              onChange={(e) => setGlossarySearch(e.target.value)}
              placeholder="Buscar termo no glossário..."
              className="w-full bg-[#12151D] text-xs font-mono text-[#F4F6FB] placeholder:text-[#8A94A6]/60 rounded-xl pl-9 pr-3 py-2 border border-white/10 focus:outline-none focus:border-[#ff6b00]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredGlossary.map((item, idx) => (
            <div 
              key={idx}
              className="bg-[#12151D] p-5 rounded-xl border border-white/5 hover:border-[#ff6b00]/30 transition-all flex flex-col gap-2 shadow-lg"
            >
              <span className="font-heading text-sm font-bold text-[#ff6b00] border-b border-white/5 pb-1">
                {item.term}
              </span>
              <p className="font-sans text-xs text-[#8A94A6] leading-relaxed">
                {item.def}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

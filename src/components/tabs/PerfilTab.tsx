import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  User, 
  Lock, 
  Mail, 
  Tag, 
  Key, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  AlertCircle, 
  AlarmClock, 
  RefreshCw, 
  Cloud, 
  Moon, 
  Bell, 
  Zap, 
  Award,
  Terminal,
  Bug,
  Eye,
  EyeOff
} from 'lucide-react';

export const PerfilTab: React.FC = () => {
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState<string>('operador@synthcore.tech');
  const [password, setPassword] = useState<string>('synth_pass_2025');
  const [nickname, setNickname] = useState<string>('CyberSamurai_99');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Success state
  const [authSuccess, setAuthSuccess] = useState<boolean>(false);
  const [welcomeMessage, setWelcomeMessage] = useState<string>('');

  // Sloth Mascot Error State
  const [hasError, setHasError] = useState<boolean>(false);
  const [slothSleeping, setSlothSleeping] = useState<boolean>(true);
  const [currentErrorIndex, setCurrentErrorIndex] = useState<number>(0);

  const slothErrors = [
    {
      code: 'ERR_404_SLOTH_SLEEP',
      title: 'Erro 404: O bicho-preguiça dormiu no teclado!',
      desc: 'Credenciais incorretas ou conexão lenta demais para quem tem preguiça!',
      signText: 'ERR 404 // PREGUIÇA DORMIDINHA',
      tip: 'Dica da Preguiça: Verifique se sua senha tem ao menos 8 caracteres e tente novamente sem pressa.'
    },
    {
      code: 'ERR_401_HASH_MISMATCH',
      title: 'Erro 401: Chave criptográfica não conferiu!',
      desc: 'A chave mestra informada não bate com o hash de nó do operador.',
      signText: 'ERR 401 // SENHA INCORRETA',
      tip: 'Dica da Preguiça: Digite a senha devagarzinho para não errar nenhuma tecla.'
    },
    {
      code: 'ERR_504_LAZY_TIMEOUT',
      title: 'Erro 504: Timeout! O servidor deu uma esticada.',
      desc: 'A resposta demorou tanto que nosso mascote foi comer uma folha e tirar um cochilo.',
      signText: 'ERR 504 // TIMEOUT PREGUIÇOSO',
      tip: 'Dica da Preguiça: Clique em "Acordar Mascote e Revalidar" para recarregar o canal.'
    },
    {
      code: 'ERR_429_TOO_FAST',
      title: 'Erro 429: Calma aí, você está rápido demais!',
      desc: 'Tentativas repetidas em alta velocidade deixaram a preguiça tonta.',
      signText: 'ERR 429 // MUITA VELOCIDADE!',
      tip: 'Dica da Preguiça: Desacelere 5 segundos e curta o design noturno antes de clicar.'
    }
  ];

  const currentError = slothErrors[currentErrorIndex];

  // Password strength calculation
  const getPasswordStrength = (pwd: string) => {
    if (pwd.length === 0) return { score: 0, label: 'Vazia', color: 'bg-[#282a2e]' };
    if (pwd.length < 6) return { score: 1, label: 'Muito Fraca', color: 'bg-[#EF4444]' };
    if (pwd.length < 8) return { score: 2, label: 'Média', color: 'bg-[#F59E0B]' };
    if (/[A-Z]/.test(pwd) && /[0-9]/.test(pwd)) return { score: 4, label: 'Alta (Quântica)', color: 'bg-[#10B981]' };
    return { score: 3, label: 'Boa', color: 'bg-[#00F0FF]' };
  };

  const passwordStrength = getPasswordStrength(password);

  // Trigger Auth Success with Confetti & Animation
  const handleAuthSuccess = () => {
    setIsLoading(true);
    setHasError(false);

    setTimeout(() => {
      setIsLoading(false);
      setAuthSuccess(true);
      const msg = authMode === 'login'
        ? `Acesso Autorizado! Bem-vindo de volta ao Projeto Tech, Operador ${nickname || 'Kaelen'}!`
        : `Conta Criada com Sucesso! Identificador ${nickname} registrado no cluster da Tech Academy!`;
      setWelcomeMessage(msg);

      // Launch celebration confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff6b00', '#00F0FF', '#ffffff', '#ff8a00']
      });

      // Secondary burst
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#ff6b00', '#00F0FF']
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#ff6b00', '#00F0FF']
        });
      }, 250);
    }, 600);
  };

  // Trigger Sloth Error
  const handleTriggerError = (errorIdx?: number) => {
    setAuthSuccess(false);
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      setHasError(true);
      setSlothSleeping(true);
      if (typeof errorIdx === 'number') {
        setCurrentErrorIndex(errorIdx % slothErrors.length);
      } else {
        setCurrentErrorIndex((prev) => (prev + 1) % slothErrors.length);
      }
    }, 400);
  };

  // Wake Up Sloth action
  const handleWakeSloth = () => {
    setSlothSleeping(false);
    setTimeout(() => {
      setHasError(false);
      setSlothSleeping(true);
    }, 1500);
  };

  return (
    <div className="w-full flex flex-col gap-16 py-8">
      {/* Top Ambient Glow */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-8">
        
        {/* Operator Dashboard Card */}
        <div className="relative w-full rounded-2xl bg-[#12151D] p-6 sm:p-8 overflow-hidden border border-[#ff6b00]/30 shadow-2xl">
          <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#ff6b00]/10 blur-3xl pointer-events-none" />
          <div className="absolute left-1/3 -bottom-20 w-80 h-80 rounded-full bg-[#00F0FF]/5 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
              
              {/* Avatar with Glow Ring */}
              <div className="relative group">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(255,107,0,0.4)] bg-[#0A0C10] border-2 border-[#ff6b00] flex items-center justify-center p-1">
                  <div className="w-full h-full rounded-xl bg-gradient-to-br from-[#1a1e28] to-[#0A0C10] flex flex-col items-center justify-center text-[#ff6b00]">
                    <User className="w-16 h-16 text-[#ff6b00]" />
                  </div>
                </div>
                <div className="absolute -bottom-2 -right-2 px-2.5 py-0.5 rounded-lg bg-[#ff6b00] text-black font-mono text-[10px] uppercase font-bold tracking-wider shadow-lg flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-black animate-ping" />
                  LVL 07
                </div>
              </div>

              {/* Operator Info */}
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-[#0A0C10] font-mono text-xs text-[#00F0FF] font-bold tracking-wider border border-white/5">
                    UID: #SYNTH-9842
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-[#ff6b00]/20 text-[#ffb693] font-mono text-xs uppercase font-bold border border-[#ff6b00]/30">
                    Terminal Ativo
                  </span>
                </div>

                <h1 className="font-heading text-2xl sm:text-4xl font-bold text-[#F4F6FB] tracking-tight">
                  Kaelen Vance ({nickname || 'CyberSamurai'})
                </h1>
                <p className="font-mono text-xs sm:text-sm text-[#ff8a00] font-medium">
                  Nível 7 • Cyber Hardware Architect &amp; Kernel Dev
                </p>
                <p className="font-sans text-xs sm:text-sm text-[#8A94A6] max-w-md">
                  Especialista em Kernel Monolítico, microarquiteturas RISC-V, overclocking de barramentos e montagens de PC.
                </p>
              </div>
            </div>

            {/* XP Progress Card */}
            <div className="w-full lg:w-80 flex flex-col gap-2.5 bg-[#0A0C10]/90 p-4 sm:p-5 rounded-xl border border-white/10 backdrop-blur-md">
              <div className="flex justify-between items-center font-mono text-xs">
                <span className="text-[#8A94A6] flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-[#ff6b00]" /> EXPERIÊNCIA (XP)
                </span>
                <span className="text-[#F4F6FB] font-bold">
                  <span className="text-[#ff6b00]">8.450</span> / 10.000 XP
                </span>
              </div>

              <div className="w-full h-3 rounded-full bg-[#181c26] overflow-hidden p-0.5 border border-white/5">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-[#ff8a00] via-[#ff6b00] to-[#00F0FF] shadow-[0_0_12px_rgba(255,107,0,0.8)] transition-all duration-700 ease-out" 
                  style={{ width: '84.5%' }}
                />
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono text-[#8A94A6] pt-1">
                <span>Próximo nível: <span className="text-[#F4F6FB] font-bold">Kernel Overlord</span></span>
                <span className="text-[#ff6b00] font-bold">+1.550 XP</span>
              </div>
            </div>
          </div>

          {/* Badges / Conquistas */}
          <div className="w-full flex flex-col gap-2 mt-6 pt-6 border-t border-white/5">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="uppercase tracking-widest text-[#8A94A6]">
                Badges &amp; Conquistas Desbloqueadas
              </span>
              <span className="text-[#00F0FF] font-bold">3 / 8 DESBLOQUEADOS</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0A0C10] border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-[#ff6b00]/20 flex items-center justify-center text-[#ff6b00] border border-[#ff6b00]/30 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-heading text-xs font-bold text-[#F4F6FB] truncate">Mestre do Hardware</span>
                  <span className="font-sans text-[11px] text-[#8A94A6] truncate">Benchmark &amp; Clock Estável</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0A0C10] border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-[#00F0FF]/20 flex items-center justify-center text-[#00F0FF] border border-[#00F0FF]/30 shrink-0">
                  <Terminal className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-heading text-xs font-bold text-[#F4F6FB] truncate">Compilador Linux</span>
                  <span className="font-sans text-[11px] text-[#8A94A6] truncate">Compilou Gentoo e Kernel 6.x</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0A0C10] border border-white/5">
                <div className="w-10 h-10 rounded-lg bg-[#10B981]/20 flex items-center justify-center text-[#10B981] border border-[#10B981]/30 shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-heading text-xs font-bold text-[#F4F6FB] truncate">Montador de PCs</span>
                  <span className="font-sans text-[11px] text-[#8A94A6] truncate">Gestão de Cabos Impecável</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AUTHENTICATION & SLOTH ERROR INTERACTION GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Modern Authentication Terminal */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="rounded-2xl bg-[#12151D] p-6 sm:p-8 border border-[#ff6b00]/30 shadow-xl flex flex-col gap-6 relative overflow-hidden">
              <div className="flex items-center justify-between pb-3 border-b border-white/5">
                <div className="flex flex-col">
                  <span className="font-mono text-xs text-[#ff6b00] uppercase tracking-widest font-bold">
                    TERMINAL DE ACESSO // PROJETO TECH
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#F4F6FB]">
                    Autenticação do Operador
                  </h2>
                </div>

                {/* Tab Switcher: Fazer Login vs Criar Conta */}
                <div className="flex bg-[#0A0C10] p-1 rounded-xl border border-white/10">
                  <button
                    onClick={() => {
                      setAuthMode('login');
                      setHasError(false);
                      setAuthSuccess(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg font-heading text-xs uppercase tracking-wider transition-all ${
                      authMode === 'login'
                        ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_12px_rgba(255,107,0,0.5)]'
                        : 'text-[#8A94A6] hover:text-[#F4F6FB]'
                    }`}
                  >
                    Fazer Login
                  </button>

                  <button
                    onClick={() => {
                      setAuthMode('register');
                      setHasError(false);
                      setAuthSuccess(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-lg font-heading text-xs uppercase tracking-wider transition-all ${
                      authMode === 'register'
                        ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_12px_rgba(255,107,0,0.5)]'
                        : 'text-[#8A94A6] hover:text-[#F4F6FB]'
                    }`}
                  >
                    Criar Conta
                  </button>
                </div>
              </div>

              {/* Form Body */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  handleAuthSuccess();
                }}
                className="flex flex-col gap-4"
              >
                {/* Nickname (Register Mode) */}
                {authMode === 'register' && (
                  <div className="flex flex-col gap-1.5 animate-in fade-in duration-200">
                    <label className="font-mono text-xs text-[#8A94A6] uppercase tracking-wider flex items-center justify-between">
                      <span>Nickname do Operador / Identificador</span>
                      <span className="text-[#00F0FF]">OP_SYNTH</span>
                    </label>
                    <div className="relative flex items-center">
                      <Tag className="w-4 h-4 text-[#8A94A6] absolute left-3.5 pointer-events-none" />
                      <input
                        type="text"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="ex: CyberSamurai_99"
                        className="w-full bg-[#0A0C10] text-[#F4F6FB] placeholder:text-[#8A94A6]/50 font-mono text-xs rounded-xl pl-10 pr-4 py-3 border border-white/10 focus:outline-none focus:border-[#ff6b00] focus:ring-1 focus:ring-[#ff6b00] transition-all"
                      />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-xs text-[#8A94A6] uppercase tracking-wider flex items-center justify-between">
                    <span>E-mail Corporativo ou Cyber</span>
                    <span className="text-[#8A94A6]/60">NODE-TLS SECURE</span>
                  </label>
                  <div className="relative flex items-center">
                    <Mail className="w-4 h-4 text-[#8A94A6] absolute left-3.5 pointer-events-none" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="seu-email@synthcore.tech"
                      className="w-full bg-[#0A0C10] text-[#F4F6FB] placeholder:text-[#8A94A6]/50 font-mono text-xs rounded-xl pl-10 pr-4 py-3 border border-white/10 focus:outline-none focus:border-[#ff6b00] focus:ring-1 focus:ring-[#ff6b00] transition-all"
                    />
                  </div>
                </div>

                {/* Password with visibility toggle */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="font-mono text-xs text-[#8A94A6] uppercase tracking-wider">
                      Chave Criptográfica (Senha)
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="text-xs text-[#ff6b00] hover:underline font-mono flex items-center gap-1"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showPassword ? 'Ocultar' : 'Revelar'}</span>
                    </button>
                  </div>

                  <div className="relative flex items-center">
                    <Lock className="w-4 h-4 text-[#8A94A6] absolute left-3.5 pointer-events-none" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mínimo 8 caracteres e hashes seguros"
                      className="w-full bg-[#0A0C10] text-[#F4F6FB] placeholder:text-[#8A94A6]/50 font-mono text-xs rounded-xl pl-10 pr-10 py-3 border border-white/10 focus:outline-none focus:border-[#ff6b00] focus:ring-1 focus:ring-[#ff6b00] transition-all"
                    />
                  </div>

                  {/* Password strength indicator bar */}
                  <div className="flex flex-col gap-1 mt-1">
                    <div className="flex justify-between items-center text-[10px] font-mono text-[#8A94A6]">
                      <span>Força da Cifra:</span>
                      <span className="text-[#10B981] font-bold uppercase tracking-wider">
                        {passwordStrength.label}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#0A0C10] overflow-hidden flex gap-1">
                      {[1, 2, 3, 4].map((step) => (
                        <div
                          key={step}
                          className={`h-full flex-1 rounded ${
                            passwordStrength.score >= step ? passwordStrength.color : 'bg-[#181c26]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs font-mono text-[#8A94A6]">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 rounded bg-[#0A0C10] accent-[#ff6b00]"
                    />
                    <span>Manter autenticação ativa no Node</span>
                  </label>
                  <a href="#" className="text-[#ff6b00] hover:underline">
                    Recuperar chave mestra?
                  </a>
                </div>

                {/* Main Action Buttons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                  <button
                    type="button"
                    onClick={handleAuthSuccess}
                    disabled={isLoading}
                    className="w-full py-3 px-4 rounded-xl bg-[#ff6b00] text-black font-heading font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(255,107,0,0.4)] hover:brightness-110 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    <span>{authMode === 'login' ? 'Entrar com Sucesso' : 'Criar Conta com Sucesso'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTriggerError()}
                    disabled={isLoading}
                    className="w-full py-3 px-4 rounded-xl bg-[#1a1e28] text-[#ff8a00] font-heading font-bold text-xs uppercase tracking-wider hover:bg-[#222836] border border-[#ff6b00]/30 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <Bug className="w-4 h-4 text-[#F59E0B]" />
                    <span>Simular Erro do Bicho-Preguiça</span>
                  </button>
                </div>
              </form>

              {/* Success Banner Reveal */}
              {authSuccess && (
                <div className="rounded-xl bg-[#10B981]/10 border border-[#10B981] p-5 shadow-[0_0_30px_rgba(16,185,129,0.25)] relative overflow-hidden animate-in zoom-in-95 duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#10B981]/20 text-[#10B981] flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                      <span className="font-mono text-[10px] text-[#10B981] uppercase font-bold tracking-widest">
                        AUTENTICAÇÃO CONCLUÍDA
                      </span>
                      <h3 className="font-heading text-lg font-bold text-[#F4F6FB]">
                        {welcomeMessage}
                      </h3>
                      <p className="font-sans text-xs text-[#8A94A6]">
                        Terminal sincronizado com sucesso aos nós de computação central. As bibliotecas de circuitos e compiladores estão prontos para execução.
                      </p>
                      <div className="flex items-center gap-4 mt-2 font-mono text-xs">
                        <span className="text-[#00F0FF]">TOKEN: JWT_SYNTH_OK_200</span>
                        <button 
                          onClick={() => setAuthSuccess(false)}
                          className="text-[#ff6b00] hover:underline uppercase font-bold text-[11px]"
                        >
                          Dispensar Aviso ✕
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: BICHO-PREGUIÇA MASCOTE COM PLACA DE ERRO */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div 
              className={`rounded-2xl bg-[#12151D] p-6 sm:p-7 border shadow-xl flex flex-col gap-4 relative overflow-hidden transition-all duration-500 ${
                hasError 
                  ? 'border-[#ff6b00] shadow-[0_0_35px_rgba(255,107,0,0.35)]' 
                  : 'border-white/10'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${hasError ? 'bg-[#EF4444] animate-ping' : 'bg-[#F59E0B] animate-pulse'}`} />
                  <span className="font-mono text-xs uppercase tracking-widest text-[#8A94A6]">
                    MASCOTE &amp; DIAGNÓSTICO
                  </span>
                </div>
                <span className={`px-2.5 py-0.5 rounded font-mono text-[11px] ${
                  slothSleeping ? 'bg-[#0A0C10] text-[#ff8a00]' : 'bg-[#00F0FF]/20 text-[#00F0FF] font-bold'
                }`}>
                  {slothSleeping ? 'MODO SONO: PREGUIÇA' : 'MODO ATIVO: ACORDADA!'}
                </span>
              </div>

              {/* SLOTH MASCOT ANIMATED SVG STAGE */}
              <div className="relative w-full h-64 bg-[#0A0C10] rounded-xl flex items-center justify-center overflow-hidden border border-white/5 shadow-inner p-2">
                <div className="absolute inset-0 bg-gradient-to-b from-[#ff6b00]/5 to-transparent pointer-events-none" />

                {/* SVG Bicho Preguiça Pendurado Segurando Placa */}
                <svg
                  className={`w-full h-full max-h-56 transition-transform duration-500 ease-in-out ${
                    slothSleeping ? 'scale-100' : 'scale-105'
                  }`}
                  viewBox="0 0 280 200"
                >
                  {/* High Tech Fiber-Optic Tree Branch */}
                  <rect x="0" y="24" width="280" height="12" rx="6" fill="#1e2024" />
                  <rect x="0" y="28" width="280" height="4" fill="#00dbe9" opacity="0.4" />

                  {/* Sloth Body Group */}
                  <g id="sloth-body-group" className="transition-transform duration-700">
                    {/* Furry Body */}
                    <ellipse cx="140" cy="100" rx="46" ry="38" fill="#5a4136" />
                    {/* Belly */}
                    <ellipse cx="140" cy="104" rx="34" ry="26" fill="#37393e" />
                    {/* Head */}
                    <ellipse cx="140" cy="80" rx="30" ry="24" fill="#a98a7d" />

                    {/* Eye Patches */}
                    <ellipse cx="128" cy="82" rx="10" ry="6" fill="#1e2024" transform="rotate(-15 128 82)" />
                    <ellipse cx="152" cy="82" rx="10" ry="6" fill="#1e2024" transform="rotate(15 152 82)" />

                    {/* Eyes: Sleeping vs Awake */}
                    {slothSleeping ? (
                      <g id="sloth-eyes-sleeping">
                        <path d="M 124 82 Q 128 86 132 82" stroke="#ffb693" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                        <path d="M 148 82 Q 152 86 156 82" stroke="#ffb693" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                      </g>
                    ) : (
                      <g id="sloth-eyes-awake">
                        <circle cx="128" cy="82" r="4" fill="#00F0FF" />
                        <circle cx="152" cy="82" r="4" fill="#00F0FF" />
                        <circle cx="129" cy="81" r="1.5" fill="#ffffff" />
                        <circle cx="153" cy="81" r="1.5" fill="#ffffff" />
                      </g>
                    )}

                    {/* Nose and Mouth */}
                    <ellipse cx="140" cy="90" rx="6" ry="4" fill="#0A0C10" />
                    <path d="M 137 94 Q 140 97 143 94" stroke="#0A0C10" strokeWidth="1.5" fill="none" strokeLinecap="round" />

                    {/* Arms hanging from the branch */}
                    <path d="M 108 30 C 108 55, 114 85, 122 96" stroke="#5a4136" strokeWidth="14" strokeLinecap="round" fill="none" />
                    <path d="M 172 30 C 172 55, 166 85, 158 96" stroke="#5a4136" strokeWidth="14" strokeLinecap="round" fill="none" />

                    {/* Claws hooked on branch */}
                    <path d="M 105 24 Q 108 14 114 24" stroke="#ff8a00" strokeWidth="3" strokeLinecap="round" fill="none" />
                    <path d="M 166 24 Q 172 14 175 24" stroke="#ff8a00" strokeWidth="3" strokeLinecap="round" fill="none" />

                    {/* THE DIGITAL SIGN HELD BY THE SLOTH (A PLACA COM O DETERMINADO ERRO) */}
                    <rect 
                      x="60" 
                      y="130" 
                      width="160" 
                      height="50" 
                      rx="8" 
                      fill="#12151D" 
                      stroke={hasError ? '#FF6B00' : '#00F0FF'} 
                      strokeWidth="2" 
                    />

                    {/* Digital LED Sign Content */}
                    <text 
                      x="140" 
                      y="152" 
                      textAnchor="middle" 
                      fill={hasError ? '#FF6B00' : '#00F0FF'} 
                      fontFamily="'Space Grotesk', monospace" 
                      fontSize="9" 
                      fontWeight="bold" 
                      letterSpacing="0.8"
                    >
                      {hasError ? currentError.signText : 'SYNTH-CORE // NENHUM ERRO'}
                    </text>

                    <text 
                      x="140" 
                      y="168" 
                      textAnchor="middle" 
                      fill="#8A94A6" 
                      fontFamily="'Inter', sans-serif" 
                      fontSize="8"
                    >
                      {hasError ? 'CLIQUE PARA REVALIDAR' : 'MASCOTE EM STANDBY'}
                    </text>
                  </g>

                  {/* Sleeping ZZZ Particles */}
                  {slothSleeping && (
                    <g id="sloth-zzz" className="animate-pulse">
                      <text x="175" y="65" fill="#ffb77f" fontSize="12" fontWeight="bold" fontFamily="'Space Grotesk'" opacity="0.8">Z</text>
                      <text x="188" y="52" fill="#ffb77f" fontSize="16" fontWeight="bold" fontFamily="'Space Grotesk'" opacity="0.6">Z</text>
                      <text x="202" y="38" fill="#ff6b00" fontSize="20" fontWeight="bold" fontFamily="'Space Grotesk'" opacity="0.4">Z</text>
                    </g>
                  )}
                </svg>
              </div>

              {/* Error Explanation Card */}
              <div className="flex flex-col gap-2 bg-[#0A0C10] p-4 rounded-xl border border-white/5">
                <div className="flex items-center gap-2 text-[#F59E0B]">
                  <AlertCircle className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span className="font-heading text-xs font-bold text-[#F4F6FB] uppercase">
                    {hasError ? currentError.title : 'Nenhuma Falha Detectada na Sessão'}
                  </span>
                </div>
                <p className="font-sans text-xs text-[#8A94A6]">
                  {hasError 
                    ? currentError.desc 
                    : 'Quando ocorrer qualquer erro de validação, login incorreto ou timeout, o bicho-preguiça acordará e levantará sua placa digital com a solução.'}
                </p>

                {hasError && (
                  <div className="mt-1 pt-2 border-t border-white/5 flex items-start gap-1.5 text-[#ffb693] text-xs font-sans italic">
                    <Sparkles className="w-3.5 h-3.5 text-[#ff6b00] shrink-0 mt-0.5" />
                    <span>{currentError.tip}</span>
                  </div>
                )}
              </div>

              {/* Sloth Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleWakeSloth}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#ff6b00]/20 hover:bg-[#ff6b00]/30 text-[#ff6b00] font-mono text-xs uppercase font-bold border border-[#ff6b00]/40 transition-all flex items-center justify-center gap-2 shadow-sm"
                >
                  <AlarmClock className="w-4 h-4" />
                  <span>Acordar Mascote e Revalidar</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleTriggerError()}
                  className="p-2.5 rounded-xl bg-[#0A0C10] hover:bg-[#181c26] text-[#8A94A6] hover:text-[#F4F6FB] border border-white/10 transition-colors"
                  title="Alternar Outro Erro do Mascote"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Account Settings */}
            <div className="rounded-2xl bg-[#12151D] p-6 border border-white/10 shadow-xl flex flex-col gap-4">
              <h3 className="font-heading text-base font-bold text-[#F4F6FB]">
                Preferências Multiplataforma
              </h3>

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#0A0C10] border border-white/5">
                  <div className="flex items-center gap-3">
                    <Cloud className="w-4 h-4 text-[#00F0FF]" />
                    <div className="flex flex-col">
                      <span className="font-mono text-xs font-bold text-[#F4F6FB]">Sincronização na Nuvem</span>
                      <span className="text-[11px] text-[#8A94A6]">Espelha progresso no Desktop &amp; Web</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981] font-mono text-[10px] font-bold">
                    ATIVO
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-[#0A0C10] border border-white/5">
                  <div className="flex items-center gap-3">
                    <Moon className="w-4 h-4 text-[#ff6b00]" />
                    <div className="flex flex-col">
                      <span className="font-mono text-xs font-bold text-[#F4F6FB]">Modo Dark / Detalhes Laranja</span>
                      <span className="text-[11px] text-[#8A94A6]">Cyber glassmorphism de alta luminescência</span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-[#ff6b00]/20 text-[#ff6b00] font-mono text-[10px] font-bold">
                    PADRÃO
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

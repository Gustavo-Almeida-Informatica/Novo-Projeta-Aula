import React, { useState } from 'react';
import { TabType } from '../types/tech';
import { 
  Cpu, 
  History, 
  HardDrive, 
  Terminal, 
  Info, 
  User, 
  Search, 
  Menu, 
  X, 
  Smartphone, 
  Monitor, 
  Laptop,
  Sparkles
} from 'lucide-react';

interface HeaderProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  userLevel?: number;
  userXp?: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  userLevel = 4,
  userXp = 8450
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs: { id: TabType; label: string; icon: React.ReactNode; desc: string }[] = [
    { id: 'historia', label: 'História', icon: <History className="w-4 h-4" />, desc: 'Das Válvulas ao Quântico' },
    { id: 'hardware', label: 'Hardware', icon: <HardDrive className="w-4 h-4" />, desc: 'Peças & Montagem de PC' },
    { id: 'software', label: 'Software', icon: <Terminal className="w-4 h-4" />, desc: 'Windows, Linux & macOS' },
    { id: 'sobre', label: 'Sobre', icon: <Info className="w-4 h-4" />, desc: 'Plataforma Educativa' },
    { id: 'perfil', label: 'Perfil', icon: <User className="w-4 h-4" />, desc: 'Operador & Mascote' },
  ];

  const handleTabClick = (tab: TabType) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0C10]/85 backdrop-blur-xl border-b border-[#ff6b00]/20 shadow-[0_4px_25px_rgba(0,0,0,0.6)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleTabClick('historia')}
            className="flex items-center gap-3 group text-left transition-transform hover:scale-[1.02] focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#ff8a00] to-[#ff5100] flex items-center justify-center text-black font-bold shadow-[0_0_20px_rgba(255,107,0,0.5)] group-hover:shadow-[0_0_30px_rgba(255,107,0,0.8)] transition-all">
              <Cpu className="w-6 h-6 text-black" />
            </div>
            <div className="flex flex-col">
              <span className="font-heading text-lg sm:text-xl font-bold tracking-wider text-[#F4F6FB] group-hover:text-[#ff6b00] transition-colors flex items-center gap-1.5">
                PROJETO TECH
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#ff6b00]/20 text-[#ff6b00] border border-[#ff6b00]/30 font-semibold uppercase">
                  3D v2.5
                </span>
              </span>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#8A94A6]">
                Portal do Computador
              </span>
            </div>
          </button>

          {/* Multiplatform Badge */}
          <div className="hidden xl:flex items-center gap-2 bg-[#12151D] border border-white/10 rounded-lg px-2.5 py-1 text-xs font-mono text-[#8A94A6]">
            <div className="flex items-center gap-1 text-[#00F0FF]">
              <Monitor className="w-3.5 h-3.5" />
              <Laptop className="w-3.5 h-3.5" />
              <Smartphone className="w-3.5 h-3.5" />
            </div>
            <span>MULTI-PLATAFORMA</span>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#12151D]/90 p-1.5 rounded-xl border border-white/5 shadow-inner">
          {tabs.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg font-heading text-xs tracking-wider uppercase transition-all duration-300 relative ${
                  isActive
                    ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_18px_rgba(255,107,0,0.45)]'
                    : 'text-[#8A94A6] hover:text-[#F4F6FB] hover:bg-white/5'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                {isActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-black rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right side search + profile preview */}
        <div className="flex items-center gap-3">
          {/* Quick Search */}
          <div className="relative hidden md:flex items-center">
            <Search className="w-4 h-4 text-[#8A94A6] absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar CPU, GPU, SO, RAM..."
              className="w-44 xl:w-56 bg-[#12151D] text-xs font-mono text-[#F4F6FB] placeholder:text-[#8A94A6]/60 rounded-lg pl-9 pr-3 py-2 border border-white/10 focus:outline-none focus:border-[#ff6b00] focus:ring-1 focus:ring-[#ff6b00] transition-all"
            />
          </div>

          {/* Profile Quick Pill */}
          <button
            onClick={() => handleTabClick('perfil')}
            className={`flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-1.5 rounded-xl border transition-all ${
              currentTab === 'perfil'
                ? 'bg-[#ff6b00]/20 border-[#ff6b00] shadow-[0_0_15px_rgba(255,107,0,0.3)]'
                : 'bg-[#12151D] border-white/10 hover:border-[#ff6b00]/40'
            }`}
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#ff6b00] to-[#00F0FF] p-0.5">
                <div className="w-full h-full rounded-full bg-[#0A0C10] flex items-center justify-center font-mono font-bold text-xs text-[#ff6b00]">
                  OP
                </div>
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#10B981] rounded-full ring-2 ring-[#0A0C10]" />
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="font-mono text-xs font-bold text-[#F4F6FB] leading-none">
                Operador
              </span>
              <span className="text-[10px] font-mono text-[#ff6b00] leading-none mt-1">
                Nível {userLevel} • {userXp} XP
              </span>
            </div>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#12151D] border border-white/10 text-[#F4F6FB] hover:text-[#ff6b00] transition-colors"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A0C10]/98 backdrop-blur-2xl border-b border-[#ff6b00]/30 px-4 pt-3 pb-6 flex flex-col gap-3 animate-in slide-in-from-top-4 duration-200">
          {/* Mobile Search */}
          <div className="relative flex items-center mb-2">
            <Search className="w-4 h-4 text-[#8A94A6] absolute left-3 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar módulos, hardware, SO..."
              className="w-full bg-[#12151D] text-xs font-mono text-[#F4F6FB] placeholder:text-[#8A94A6]/60 rounded-lg pl-9 pr-3 py-2.5 border border-white/10 focus:outline-none focus:border-[#ff6b00]"
            />
          </div>

          <div className="grid grid-cols-1 gap-2">
            {tabs.map((tab) => {
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`flex items-center justify-between p-3 rounded-xl font-heading text-sm uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-[#ff6b00] text-black font-bold shadow-[0_0_20px_rgba(255,107,0,0.5)]'
                      : 'bg-[#12151D] text-[#8A94A6] hover:text-[#F4F6FB] hover:bg-white/5 border border-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isActive ? 'text-black' : 'text-[#ff6b00]'}>{tab.icon}</span>
                    <span>{tab.label}</span>
                  </div>
                  <span className={`text-[11px] font-mono normal-case tracking-normal ${isActive ? 'text-black/80' : 'text-[#8A94A6]'}`}>
                    {tab.desc}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-2 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#8A94A6]">
            <span className="flex items-center gap-1.5 text-[#00F0FF]">
              <Sparkles className="w-3.5 h-3.5" />
              Sincronização Multiplataforma Ativa
            </span>
            <span className="text-[#10B981]">ONLINE</span>
          </div>
        </div>
      )}
    </header>
  );
};

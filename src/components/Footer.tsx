import React from 'react';
import { TabType } from '../types/tech';
import { Cpu, Terminal, Shield, Sparkles, Layers, Github, ExternalLink } from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: TabType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onTabChange }) => {
  return (
    <footer className="w-full bg-[#08090D] border-t border-[#ff6b00]/20 pt-16 pb-12 text-[#8A94A6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff8a00] to-[#ff5100] flex items-center justify-center text-black font-bold shadow-[0_0_15px_rgba(255,107,0,0.4)]">
                <Cpu className="w-5 h-5 text-black" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold text-[#F4F6FB] tracking-wider">
                  PROJETO TECH
                </span>
                <span className="text-xs font-mono text-[#ff6b00]">
                  Portal Educativo do Computador 3D
                </span>
              </div>
            </div>

            <p className="text-sm text-[#8A94A6] leading-relaxed max-w-md font-sans">
              Plataforma aberta e moderna dedicada à engenharia de computadores. Explorando o silício desde os primeiros relés da década de 1940 até os processadores de 3 nanômetros, a supremacia quântica e a montagem de PCs de alta performance.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs font-mono text-[#00F0FF]">
              <Sparkles className="w-3.5 h-3.5 text-[#ff6b00]" />
              <span>Multiplataforma: Web • Desktop • Mobile PWA</span>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-col gap-3">
            <span className="font-heading text-xs uppercase tracking-widest text-[#F4F6FB] font-bold">
              Módulos do Portal
            </span>
            <ul className="flex flex-col gap-2 text-sm font-sans">
              <li>
                <button 
                  onClick={() => onTabChange('historia')} 
                  className="hover:text-[#ff6b00] transition-colors flex items-center gap-1.5"
                >
                  <span>→</span> História dos Computadores (1940 - 2030+)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onTabChange('hardware')} 
                  className="hover:text-[#ff6b00] transition-colors flex items-center gap-1.5"
                >
                  <span>→</span> Hardware Vintage vs Moderno
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onTabChange('hardware')} 
                  className="hover:text-[#ff6b00] transition-colors flex items-center gap-1.5"
                >
                  <span>→</span> Como Montar um PC (8 Passos)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onTabChange('software')} 
                  className="hover:text-[#ff6b00] transition-colors flex items-center gap-1.5"
                >
                  <span>→</span> Sistemas: Windows, Linux & macOS
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onTabChange('sobre')} 
                  className="hover:text-[#ff6b00] transition-colors flex items-center gap-1.5"
                >
                  <span>→</span> Simulador de Portas Lógicas & Quiz
                </button>
              </li>
            </ul>
          </div>

          {/* Architecture / Specs */}
          <div className="flex flex-col gap-3">
            <span className="font-heading text-xs uppercase tracking-widest text-[#F4F6FB] font-bold">
              Telemetria & Status
            </span>
            <div className="flex flex-col gap-2 text-xs font-mono bg-[#12151D] p-3 rounded-xl border border-white/5">
              <div className="flex justify-between">
                <span>RENDER 3D:</span>
                <span className="text-[#10B981]">Three.js WebGL/WebGPU</span>
              </div>
              <div className="flex justify-between">
                <span>ESTILO:</span>
                <span className="text-[#ff6b00]">Dark Cybernetic Glass</span>
              </div>
              <div className="flex justify-between">
                <span>MASCOTE:</span>
                <span className="text-[#00F0FF]">Bicho-Preguiça Error Handler</span>
              </div>
              <div className="flex justify-between">
                <span>LATÊNCIA:</span>
                <span className="text-[#10B981]">0.8ms Local</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div>
            © {new Date().getFullYear()} Projeto Tech. Desenvolvido com animação, 3D e tecnologia aberta para educação.
          </div>
          <div className="flex items-center gap-4 text-[#8A94A6]">
            <span className="hover:text-[#ff6b00] cursor-pointer">Termos de Uso</span>
            <span>•</span>
            <span className="hover:text-[#ff6b00] cursor-pointer">Privacidade</span>
            <span>•</span>
            <span className="text-[#ff6b00]">v2.5.0 Release</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

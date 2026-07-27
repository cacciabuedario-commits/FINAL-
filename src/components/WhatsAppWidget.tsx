import React, { useState } from 'react';
import { MessageCircle, X, Sparkles, Send } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenWhatsApp = () => {
    window.open('https://w.app/xuqw40', '_blank');
  };

  return (
    <div className="fixed bottom-16 sm:bottom-6 right-4 sm:right-6 z-50 flex flex-col items-end pointer-events-none">
      
      {/* Floating Popup Card */}
      {isOpen && (
        <div className="pointer-events-auto mb-3 w-72 sm:w-80 bg-slate-900 border border-emerald-500/30 rounded-2xl p-4 shadow-2xl shadow-emerald-950/50 backdrop-blur-md animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900 animate-ping" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-900" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white flex items-center gap-1">
                  GC3D Impresiones 3D
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                </h4>
                <p className="text-[10px] text-emerald-400 font-medium">En línea para responderte</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="py-3 text-xs text-slate-300 leading-relaxed">
            <p className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-slate-200">
              ¡Hola! 👋 Cotizá tu proyecto en resina o PLA, consultá stock o hacé seguimiento de tu pedido en tiempo real.
            </p>
          </div>

          <button
            onClick={handleOpenWhatsApp}
            className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs rounded-xl transition-all shadow-lg shadow-emerald-500/20 flex items-center justify-center gap-2 group"
          >
            <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            <span>Iniciar Chat en WhatsApp</span>
          </button>
        </div>
      )}

      {/* Floating Trigger Button */}
      <div className="pointer-events-auto flex items-center gap-2">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 border border-emerald-500/30 text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-full shadow-xl backdrop-blur-md transition-all hover:scale-105"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>¿Dudas? Chat Directo</span>
          </button>
        )}

        <button
          onClick={handleOpenWhatsApp}
          onMouseEnter={() => setIsOpen(true)}
          className="relative group w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-tr from-emerald-600 to-emerald-400 rounded-full flex items-center justify-center text-slate-950 shadow-xl shadow-emerald-500/30 hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-emerald-200"
          title="Abrir WhatsApp GC3D (https://w.app/xuqw40)"
        >
          <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20 pointer-events-none" />
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 text-slate-950 fill-slate-950 group-hover:rotate-12 transition-transform" />
        </button>
      </div>

    </div>
  );
};

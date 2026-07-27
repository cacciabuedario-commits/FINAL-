import React from 'react';
import { Layers, MessageCircle, MapPin, Mail, ShieldCheck, Heart, Sparkles } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'catalog' | 'quote' | 'materials' | 'orders') => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <Layers className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-white">GC3D Studio</span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Emprendimiento de impresión 3D de alta definición, modelado CAD, prototipado rápido y regalos personalizados.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Atención activa en WhatsApp</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Navegación</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActiveTab('catalog')} className="hover:text-cyan-400 transition-colors">
                  Catálogo de Productos 3D
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('quote')} className="hover:text-cyan-400 transition-colors">
                  Cotizador de Archivos STL
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('materials')} className="hover:text-cyan-400 transition-colors">
                  Guía de Materiales & Filamentos
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('orders')} className="hover:text-cyan-400 transition-colors">
                  Seguimiento de Pedidos
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Workshop Location */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Contacto Directo</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Buenos Aires, Argentina (Envíos a todo el país)</span>
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>contacto@gc3d.com.ar</span>
              </li>
              <li>
                <a
                  href="https://w.app/xuqw40"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>+54 3471 671842 (WhatsApp Directo)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Quality Commitment */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
            <span className="text-xs font-bold text-cyan-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" /> Garantía de Calidad GC3D
            </span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Cada pieza impresa pasa por un riguroso control de calidad dimensional y acabado antes del embalaje.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} GC3D Studio. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1">
            Diseñado con <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> para creadores e innovadores.
          </p>
        </div>
      </div>
    </footer>
  );
};

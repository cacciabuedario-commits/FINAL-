import React from 'react';
import { Search, Sparkles, SlidersHorizontal, Upload, Cpu, ShieldCheck, Box, Flame } from 'lucide-react';
import { CategoryId } from '../types';

interface HeroBannerProps {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: CategoryId;
  setSelectedCategory: (cat: CategoryId) => void;
  onOpenQuote: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  onOpenQuote,
}) => {
  const categories: { id: CategoryId; label: string; icon: string }[] = [
    { id: 'all', label: 'Todos los Productos', icon: '✨' },
    { id: 'gaming', label: 'Gaming & Pop Culture', icon: '🎮' },
    { id: 'hogar', label: 'Hogar & Decoración', icon: '🛋️' },
    { id: 'ingenieria', label: 'Ingeniería & Repuestos', icon: '⚙️' },
    { id: 'regalos', label: 'Regalos Personalizados', icon: '🎁' },
  ];

  return (
    <div className="relative overflow-hidden bg-slate-950 pt-8 pb-10 border-b border-slate-800/60">
      {/* Background glow graphics */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-cyan-400">
            <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <span>GC3D Studio • Taller de Impresión 3D & Prototipado</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span className="text-slate-300">Envíos a todo el país</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Impresión 3D de Alta Precisión &{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              Diseños a Medida
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
            Explora nuestro catálogo con terminación profesional o sube tu propio archivo 3D (.STL) para cotizar y pedir directo desde la app.
          </p>

          {/* Search & Custom Quote Banner CTA */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-2xl mx-auto">
            
            {/* Search Input */}
            <div className="relative w-full flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar dragones, macetas, llaveros, soportes..."
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-10 pr-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all shadow-lg"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Custom STL Quote CTA button */}
            <button
              onClick={onOpenQuote}
              className="w-full sm:w-auto px-5 py-3 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white rounded-2xl text-xs sm:text-sm font-bold shadow-lg shadow-purple-950/50 hover:opacity-95 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Upload className="w-4 h-4" />
              <span>Cotizar mi Archivo STL</span>
            </button>
          </div>

          {/* Quick Feature Chips */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-cyan-400" />
              <span>Materiales Premium (PLA Silk, PETG, TPU)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Garantía de Calidad GC3D</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>10% OFF pagando con Transferencia</span>
            </div>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="mt-8 pt-6 border-t border-slate-900 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-cyan-400 border border-cyan-500/50 shadow-md shadow-cyan-950/20'
                  : 'bg-slate-950/50 text-slate-400 border border-slate-800 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

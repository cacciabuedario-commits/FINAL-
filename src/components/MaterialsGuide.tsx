import React, { useState } from 'react';
import { ShieldCheck, Flame, Zap, Sparkles, Check, Info, Layers, Palette } from 'lucide-react';
import { GC3D_COLORS, GC3D_MATERIALS } from '../data/materials';

export const MaterialsGuide: React.FC = () => {
  const [activeMaterial, setActiveMaterial] = useState(GC3D_MATERIALS[0]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>Guía de Materiales & Filamentos GC3D</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-white">
          Elige el Material Perfecto para Tu Proyecto
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          En GC3D utilizamos únicamente filamentos e insumos de calidad industrial. Conoce las características mecánicas, térmicas y estéticas de cada opción.
        </p>
      </div>

      {/* Materials Comparison Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Material Selector List (5 cols) */}
        <div className="md:col-span-5 space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
            Selecciona un material:
          </span>

          {GC3D_MATERIALS.map((mat) => (
            <button
              key={mat.id}
              onClick={() => setActiveMaterial(mat)}
              className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                activeMaterial.id === mat.id
                  ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-xl shadow-cyan-950/40'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <div>
                <span className="px-2 py-0.5 bg-slate-950 text-cyan-300 text-[10px] font-bold rounded-md border border-slate-800 uppercase tracking-wider block w-fit mb-1">
                  {mat.badge}
                </span>
                <h3 className="text-sm font-bold text-white">{mat.name}</h3>
              </div>

              <span className="text-xs font-bold text-cyan-400">
                x{mat.costMultiplier}
              </span>
            </button>
          ))}
        </div>

        {/* Detailed Material Specs Card (7 cols) */}
        <div className="md:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block">
                  {activeMaterial.badge}
                </span>
                <h3 className="text-2xl font-black text-white mt-1">{activeMaterial.name}</h3>
              </div>

              <span className="px-3 py-1 bg-slate-950 text-xs font-extrabold text-cyan-300 rounded-xl border border-slate-800">
                Resistencia Térmica: {activeMaterial.tempResistance}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {activeMaterial.description}
            </p>

            {/* Performance Ratings */}
            <div className="grid grid-cols-2 gap-4 bg-slate-950 p-4 rounded-2xl border border-slate-800">
              <div>
                <span className="text-[11px] text-slate-400 block mb-1">Resistencia Mecánica / Impacto:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`w-4 h-2 rounded-full ${
                        star <= activeMaterial.strengthRating ? 'bg-cyan-400' : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] text-slate-400 block mb-1">Flexibilidad & Elasticidad:</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className={`w-4 h-2 rounded-full ${
                        star <= activeMaterial.flexibilityRating ? 'bg-purple-400' : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Recommended Applications */}
            <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5 mb-1">
                <Info className="w-4 h-4 text-cyan-400" /> Usos Recomendados:
              </span>
              <p className="text-xs text-slate-400 leading-relaxed">{activeMaterial.recommendedFor}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Colors Catalog Gallery */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-black text-white flex items-center gap-2">
              <Palette className="w-5 h-5 text-cyan-400" /> Catálogo de Colores & Acabados
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Disponemos de una amplia paleta de tonos mates, seda metalizados, translúcidos y luminiscentes.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {GC3D_COLORS.map((col) => (
            <div
              key={col.name}
              className="bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center gap-3"
            >
              <span
                className="w-8 h-8 rounded-xl border border-white/20 shadow-md shrink-0"
                style={{ backgroundColor: col.hex }}
              />
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-white truncate">{col.name}</h4>
                <span className="text-[10px] text-slate-500 uppercase font-semibold block">
                  {col.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

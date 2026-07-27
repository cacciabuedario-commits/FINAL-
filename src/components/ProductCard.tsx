import React, { useState } from 'react';
import { Eye, ShoppingBag, Clock, Weight, Star, Sparkles, Check, ChevronRight, Sliders } from 'lucide-react';
import { ColorOption, MaterialType, Product } from '../types';
import { GC3D_COLORS, GC3D_MATERIALS } from '../data/materials';

interface ProductCardProps {
  product: Product;
  onOpen3DViewer: (product: Product, selectedColor: ColorOption) => void;
  onAddToCart: (
    product: Product,
    color: ColorOption,
    material: MaterialType,
    infillPct: number,
    quantity: number,
    customNote?: string
  ) => void;
  onDirectCheckout: (
    product: Product,
    color: ColorOption,
    material: MaterialType,
    infillPct: number,
    quantity: number,
    customNote?: string
  ) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpen3DViewer,
  onAddToCart,
  onDirectCheckout,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.availableColors[0] || GC3D_COLORS[0]);
  const [selectedMaterial, setSelectedMaterial] = useState<MaterialType>(product.availableMaterials[0] || 'PLA');
  const [infillPct, setInfillPct] = useState<number>(product.infillDefaultPct);
  const [customNote, setCustomNote] = useState<string>('');
  const [showCustomizer, setShowCustomizer] = useState<boolean>(false);
  const [addedAnimation, setAddedAnimation] = useState<boolean>(false);

  // Material price multiplier calculation
  const matchedMaterial = GC3D_MATERIALS.find((m) => m.id === selectedMaterial);
  const materialMultiplier = matchedMaterial?.costMultiplier || 1.0;
  const colorMultiplier = selectedColor.type === 'silk' ? 1.08 : selectedColor.type === 'glow' ? 1.15 : 1.0;
  const infillMultiplier = 1 + (infillPct - 15) * 0.005;

  const calculatedUnitPrice = Math.round(product.price * materialMultiplier * colorMultiplier * infillMultiplier);

  const handleAdd = () => {
    onAddToCart(product, selectedColor, selectedMaterial, infillPct, 1, customNote);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 1500);
  };

  const handleBuyNow = () => {
    onDirectCheckout(product, selectedColor, selectedMaterial, infillPct, 1, customNote);
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-4 flex flex-col group hover:border-cyan-500/50 transition-all shadow-xl justify-between">
      
      {/* Top Image Box */}
      <div className="bg-slate-800 rounded-xl mb-4 relative overflow-hidden aspect-[4/3] flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
          <div className="flex gap-1.5 flex-wrap">
            {product.isPopular && (
              <span className="px-2.5 py-1 bg-cyan-500/90 text-slate-950 text-[10px] font-extrabold rounded-md shadow-md uppercase tracking-wider">
                Popular
              </span>
            )}
            {product.isNew && (
              <span className="px-2.5 py-1 bg-purple-500/90 text-white text-[10px] font-extrabold rounded-md shadow-md uppercase tracking-wider">
                Nuevo
              </span>
            )}
          </div>

          <span className="px-2 py-1 bg-slate-950/80 backdrop-blur-md text-slate-300 text-[10px] font-bold rounded-md border border-slate-700/80 flex items-center gap-1">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
            <span>{product.rating}</span>
            <span className="text-slate-500">({product.reviewsCount})</span>
          </span>
        </div>

        {/* Model ID Tag in lower left */}
        <span className="absolute bottom-3 left-3 text-[10px] bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded text-cyan-400 font-mono border border-slate-800">
          STL-MOD-{product.id.slice(-3).toUpperCase()}
        </span>

        {/* Floating 3D Viewer trigger button */}
        <button
          onClick={() => onOpen3DViewer(product, selectedColor)}
          className="absolute bottom-3 right-3 z-10 px-2.5 py-1 bg-slate-950/90 hover:bg-cyan-500 text-cyan-300 hover:text-slate-950 border border-cyan-500/40 rounded-lg text-[11px] font-bold transition-all shadow-md backdrop-blur-md flex items-center gap-1"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Ver 3D</span>
        </button>
      </div>

      {/* Product Information */}
      <div className="flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-1">
            <span className="text-cyan-400 font-semibold">
              {product.category === 'gaming' && 'Gaming & Tech'}
              {product.category === 'hogar' && 'Decoración Hogar'}
              {product.category === 'ingenieria' && 'Prototipado Industrial'}
              {product.category === 'regalos' && 'Custom Gift'}
            </span>
            <span className="text-slate-400 font-normal normal-case flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-500" /> ~{product.estimatedPrintTimeHours}h
            </span>
          </div>

          <h4 className="font-bold text-white group-hover:text-cyan-300 transition-colors text-base">
            {product.name}
          </h4>

          <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Color Palette Selector */}
        <div>
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-400 mb-1.5">
            <span>Color filamento:</span>
            <span className="text-cyan-300 font-bold text-[10px]">
              {selectedColor.name}
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {product.availableColors.map((color) => (
              <button
                key={color.name}
                onClick={() => setSelectedColor(color)}
                title={color.name}
                className={`relative w-5 h-5 rounded-full border transition-all flex items-center justify-center ${
                  selectedColor.name === color.name
                    ? 'ring-2 ring-cyan-400 border-white scale-110 z-10'
                    : 'border-slate-700 hover:scale-105 opacity-80'
                }`}
                style={{ backgroundColor: color.hex }}
              >
                {selectedColor.name === color.name && (
                  <Check className={`w-2.5 h-2.5 ${color.hex === '#f8fafc' ? 'text-slate-950' : 'text-white'}`} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Advanced Options Toggle (Material / Infill) */}
        <div className="border-t border-slate-800/80 pt-2">
          <button
            onClick={() => setShowCustomizer(!showCustomizer)}
            className="w-full text-left text-xs text-slate-400 hover:text-cyan-300 flex items-center justify-between py-1 transition-colors"
          >
            <span className="flex items-center gap-1 font-medium text-[11px]">
              <Sliders className="w-3 h-3 text-cyan-400" />
              <span>Ajustes ({selectedMaterial} - {infillPct}% infill)</span>
            </span>
            <ChevronRight className={`w-3 h-3 transition-transform ${showCustomizer ? 'rotate-90' : ''}`} />
          </button>

          {showCustomizer && (
            <div className="mt-2 bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">
                  Material:
                </label>
                <div className="flex flex-wrap gap-1">
                  {product.availableMaterials.map((mat) => (
                    <button
                      key={mat}
                      onClick={() => setSelectedMaterial(mat)}
                      className={`px-2 py-0.5 rounded text-[10px] font-semibold border transition-all ${
                        selectedMaterial === mat
                          ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                          : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                  <span>Relleno (Infill):</span>
                  <span className="font-bold text-cyan-300">{infillPct}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={infillPct}
                  onChange={(e) => setInfillPct(Number(e.target.value))}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase font-bold mb-1">
                  Grabado personalizado:
                </label>
                <input
                  type="text"
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Ej: Marcos 2026"
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                />
              </div>
            </div>
          )}
        </div>

        {/* Pricing & Direct Order Actions */}
        <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
          <span className="text-cyan-400 font-bold text-lg">
            ${calculatedUnitPrice.toLocaleString('es-AR')}
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleAdd}
              className={`px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg border border-slate-700 text-white transition-all flex items-center gap-1.5 ${
                addedAnimation ? 'border-emerald-500 bg-emerald-950/40 text-emerald-300' : ''
              }`}
            >
              {addedAnimation ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Agregado</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Agregar</span>
                </>
              )}
            </button>

            <button
              onClick={handleBuyNow}
              className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs rounded-lg hover:brightness-110 active:scale-95 transition-all shadow-md shadow-cyan-900/20 uppercase tracking-wider"
            >
              Pedir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

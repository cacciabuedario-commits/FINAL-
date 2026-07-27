import React from 'react';
import { ShoppingBag, Box, Upload, ShieldCheck, MessageCircle, Clock, Layers, Sparkles } from 'lucide-react';
import { CartItem } from '../types';

interface HeaderProps {
  activeTab: 'catalog' | 'quote' | 'materials' | 'orders';
  setActiveTab: (tab: 'catalog' | 'quote' | 'materials' | 'orders') => void;
  cartItems: CartItem[];
  setIsCartOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  cartItems,
  setIsCartOpen,
}) => {
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent('Hola GC3D! Quisiera hacer una consulta sobre impresiones 3D personalizadas.');
    window.open(`https://wa.me/5491100000000?text=${text}`, '_blank');
  };

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-800 bg-slate-900/40 backdrop-blur-md flex items-center justify-between px-4 sm:px-8 transition-all">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
        
        {/* Logo & Brand Title */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setActiveTab('catalog')}>
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all">
            <span className="font-black text-white italic text-xl">G</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white leading-tight flex items-center gap-2">
              GC3D
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" title="Taller en línea activo" />
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-cyan-400 font-semibold">Manufacturing Hub</span>
          </div>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: 'catalog', label: 'Catálogo' },
            { id: 'quote', label: 'Cotizar STL' },
            { id: 'materials', label: 'Materiales' },
            { id: 'orders', label: 'Mis Pedidos' },
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`text-sm font-medium transition-all py-5 border-b-2 ${
                  isActive
                    ? 'text-cyan-400 border-cyan-400 font-semibold'
                    : 'text-slate-400 hover:text-white border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Right Action Bar */}
        <div className="flex items-center gap-4">
          <button
            onClick={handleWhatsAppDirect}
            className="hidden lg:flex items-center gap-2 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 rounded-lg text-xs font-medium transition-all"
            title="Consultar por WhatsApp"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Soporte WPP</span>
          </button>

          {/* User Profile Pill / Status */}
          <div className="hidden sm:flex items-center gap-3 border-l border-slate-800 pl-4">
            <div className="flex flex-col items-end">
              <span className="text-xs font-semibold text-white">Daniel Rivera</span>
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Cliente VIP</span>
            </div>
            <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-cyan-400">
              DR
            </div>
          </div>

          {/* Shopping Cart Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg border border-slate-700/80 transition-all shadow-md group"
          >
            <div className="relative">
              <ShoppingBag className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              {totalCartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 bg-cyan-500 text-slate-950 font-black text-[10px] px-1.5 py-0.2 rounded-full shadow-lg">
                  {totalCartCount}
                </span>
              )}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-bold text-white">
                ${cartSubtotal.toLocaleString('es-AR')}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="flex md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 px-4 py-2 items-center justify-around">
        {[
          { id: 'catalog', label: 'Catálogo', icon: Box },
          { id: 'quote', label: 'Cotizar', icon: Upload },
          { id: 'materials', label: 'Materiales', icon: ShieldCheck },
          { id: 'orders', label: 'Pedidos', icon: Clock },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex flex-col items-center gap-1 text-[10px] font-medium transition-all ${
                isActive ? 'text-cyan-400 font-bold' : 'text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};

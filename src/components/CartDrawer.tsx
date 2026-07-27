import React from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, ArrowRight, ShieldCheck, Sparkles, FileCode2 } from 'lucide-react';
import { CartItem, CustomPrintQuote } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  customQuotes: CustomPrintQuote[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onRemoveQuote: (quoteId: string) => void;
  onOpenCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  customQuotes,
  onUpdateQuantity,
  onRemoveItem,
  onRemoveQuote,
  onOpenCheckout,
}) => {
  if (!isOpen) return null;

  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const quotesSubtotal = customQuotes.reduce((acc, item) => acc + item.calculatedPrice, 0);
  const totalSubtotal = cartSubtotal + quotesSubtotal;
  const transferDiscount = Math.round(totalSubtotal * 0.10);

  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0) + customQuotes.length;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity" onClick={onClose} />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between text-slate-100">
          
          {/* Header */}
          <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-cyan-400" />
              <h3 className="text-base font-bold text-white">Mi Pedido GC3D</h3>
              <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-300 text-xs font-extrabold rounded-full border border-cyan-500/30">
                {totalItemCount}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Content Items */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {totalItemCount === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center justify-center text-slate-500">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <p className="text-sm font-semibold text-slate-300">Tu carrito está vacío</p>
                <p className="text-xs text-slate-500 max-w-xs mx-auto">
                  Agrega productos desde nuestro catálogo o sube tu archivo .STL para cotizar una impresión 3D a medida.
                </p>
              </div>
            ) : (
              <>
                {/* Standard Catalog Products */}
                {cartItems.map((item) => (
                  <div
                    key={item.cartItemId}
                    className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800/80 flex gap-3 items-center"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-800"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                        <button
                          onClick={() => onRemoveItem(item.cartItemId)}
                          className="text-slate-500 hover:text-red-400 p-1 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 text-[10px] text-slate-400 mt-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/20 inline-block"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        <span className="truncate">{item.selectedColor.name}</span>
                        <span>•</span>
                        <span>{item.selectedMaterial}</span>
                        <span>•</span>
                        <span>{item.infillPct}% Infill</span>
                      </div>

                      {item.customTextNote && (
                        <p className="text-[10px] text-cyan-300 italic mt-1 truncate">
                          Nota: "{item.customTextNote}"
                        </p>
                      )}

                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.cartItemId, item.quantity - 1)}
                            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-white px-1.5">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
                            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-white rounded"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-xs font-extrabold text-white">
                          ${item.totalPrice.toLocaleString('es-AR')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Custom STL Quotes */}
                {customQuotes.map((quote) => (
                  <div
                    key={quote.id}
                    className="bg-purple-950/20 p-3.5 rounded-2xl border border-purple-500/30 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <FileCode2 className="w-4 h-4 text-purple-400 shrink-0" />
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-purple-300 block">
                            Cotización STL Personalizada
                          </span>
                          <h4 className="text-xs font-bold text-white truncate max-w-[180px]">{quote.fileName}</h4>
                        </div>
                      </div>

                      <button
                        onClick={() => onRemoveQuote(quote.id)}
                        className="text-slate-500 hover:text-red-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[10px] text-slate-300 grid grid-cols-2 gap-1 bg-slate-950 p-2 rounded-xl border border-slate-800">
                      <div>Material: <strong className="text-white">{quote.material}</strong></div>
                      <div>Color: <strong className="text-cyan-300">{quote.color.name}</strong></div>
                      <div>Dim: <strong className="text-white">{quote.dimensionsMm.x}x{quote.dimensionsMm.y}x{quote.dimensionsMm.z}mm</strong></div>
                      <div>Peso Est.: <strong className="text-purple-300">{quote.estimatedWeightGrams}g</strong></div>
                    </div>

                    <div className="flex justify-between items-center pt-1">
                      <span className="text-[10px] text-slate-400">Presupuesto Pieza:</span>
                      <span className="text-xs font-extrabold text-purple-300">
                        ${quote.calculatedPrice.toLocaleString('es-AR')}
                      </span>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Footer Subtotal & Direct Checkout CTA */}
          {totalItemCount > 0 && (
            <div className="p-5 border-t border-slate-800 bg-slate-950 space-y-3">
              <div className="space-y-1.5 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-white font-medium">${totalSubtotal.toLocaleString('es-AR')}</span>
                </div>

                <div className="flex justify-between text-amber-400 font-medium">
                  <span>Ahorro con Transferencia (10% OFF):</span>
                  <span>-${transferDiscount.toLocaleString('es-AR')}</span>
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-2 border-t border-slate-800 text-sm font-black text-white">
                <span>Total Estimado:</span>
                <span className="text-xl font-extrabold text-cyan-400">
                  ${totalSubtotal.toLocaleString('es-AR')}
                </span>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onOpenCheckout();
                }}
                className="w-full py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black rounded-2xl text-xs transition-all shadow-lg shadow-cyan-950 flex items-center justify-center gap-2"
              >
                <span>Hacer Pedido Directo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

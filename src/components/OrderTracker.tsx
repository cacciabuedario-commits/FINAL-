import React, { useState } from 'react';
import { Search, Clock, CheckCircle2, Cpu, Flame, Box, Package, MessageCircle, Truck, Sparkles, AlertCircle } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackerProps {
  orders: Order[];
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({ orders }) => {
  const [searchCode, setSearchCode] = useState<string>('');

  const filteredOrders = searchCode
    ? orders.filter(
        (o) =>
          o.trackingCode.toLowerCase().includes(searchCode.toLowerCase()) ||
          o.customer.fullName.toLowerCase().includes(searchCode.toLowerCase())
      )
    : orders;

  const getStatusStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'pending':
        return 0;
      case 'reviewing_stl':
        return 1;
      case 'printing':
        return 2;
      case 'post_processing':
        return 3;
      case 'ready':
      case 'delivered':
        return 4;
      default:
        return 0;
    }
  };

  const steps = [
    { title: 'Pedido Recibido', desc: 'Confirmación de pago & datos' },
    { title: 'Revisión STL', desc: 'Optimización de soportes e infill' },
    { title: 'En Impresora 3D 🖨️', desc: 'Imprimiendo capa por capa' },
    { title: 'Post-Procesado', desc: 'Remoción de soportes & pulido' },
    { title: 'Listo / Despachado', desc: 'Disponible para entrega' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      
      {/* Search Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>Seguimiento de Producción</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Firebase Real-Time DB</span>
              </div>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Seguimiento de Pedidos GC3D</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Ingresa el código de tu pedido (Ej: <strong className="text-cyan-300">#GC3D-8492</strong>) para ver el estado de tu pedido sincronizado en la nube.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              placeholder="Buscar por código #GC3D..."
              className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-slate-900/50 border border-slate-800/80 rounded-3xl p-12 text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-slate-400">
            <Box className="w-8 h-8" />
          </div>
          <h3 className="text-base font-bold text-white">No se encontraron pedidos</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Aún no has realizado pedidos en esta sesión o no coinciden con el código ingresado.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredOrders.map((order) => {
            const currentStepIdx = getStatusStepIndex(order.status);

            return (
              <div
                key={order.id}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-6 space-y-6 shadow-xl"
              >
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <span className="text-xs text-slate-400">Código de Pedido:</span>
                    <h3 className="text-xl font-black text-cyan-400 tracking-wider mt-0.5">
                      {order.trackingCode}
                    </h3>
                    <span className="text-[11px] text-slate-500 block mt-0.5">
                      Fecha: {new Date(order.createdAt).toLocaleDateString('es-AR')} • Cliente:{' '}
                      <strong className="text-slate-300">{order.customer.fullName}</strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        const waText = encodeURIComponent(
                          `Hola GC3D! Quisiera consultar el estado de mi pedido con código *${order.trackingCode}*.`
                        );
                        window.open(`https://wa.me/5491100000000?text=${waText}`, '_blank');
                      }}
                      className="px-3.5 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Consulta WhatsApp</span>
                    </button>

                    <span className="px-3 py-1.5 bg-cyan-500/20 text-cyan-300 font-extrabold text-xs rounded-xl border border-cyan-500/30">
                      ${order.totalAmount.toLocaleString('es-AR')}
                    </span>
                  </div>
                </div>

                {/* Status Progress Bar */}
                <div className="space-y-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                    Progreso en Taller 3D:
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 relative">
                    {steps.map((step, idx) => {
                      const isDone = idx <= currentStepIdx;
                      const isCurrent = idx === currentStepIdx;

                      return (
                        <div
                          key={step.title}
                          className={`p-3 rounded-2xl border text-left transition-all ${
                            isCurrent
                              ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-lg shadow-cyan-950/50'
                              : isDone
                              ? 'bg-slate-950 border-slate-800 text-slate-300'
                              : 'bg-slate-950/40 border-slate-800/60 text-slate-600'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                              Paso 0{idx + 1}
                            </span>
                            {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />}
                          </div>
                          <div className="text-xs font-bold text-white leading-tight">{step.title}</div>
                          <div className="text-[10px] text-slate-400 mt-0.5 leading-tight">{step.desc}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Active Printer Telemetry Display (If printing) */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Impresora Asignada</span>
                    <span className="font-bold text-white flex items-center gap-1.5 mt-0.5">
                      <Cpu className="w-3.5 h-3.5 text-cyan-400" /> Voron 2.4 High-Speed
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Temp. Nozzle / Cama</span>
                    <span className="font-bold text-amber-400 flex items-center gap-1.5 mt-0.5">
                      <Flame className="w-3.5 h-3.5 text-amber-400" /> 215°C / 60°C
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Avance de Capa</span>
                    <span className="font-bold text-cyan-300 flex items-center gap-1.5 mt-0.5">
                      <Box className="w-3.5 h-3.5 text-cyan-400" /> {order.currentLayerPct || 65}% Completado
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase">Entrega Estimada</span>
                    <span className="font-bold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                      <Truck className="w-3.5 h-3.5 text-emerald-400" /> {order.estimatedCompletionDate}
                    </span>
                  </div>
                </div>

                {/* Items in this Order */}
                <div className="pt-2">
                  <span className="text-xs font-semibold text-slate-400 block mb-2">Piezas incluidas en el pedido:</span>
                  <div className="flex flex-wrap gap-2">
                    {order.cartItems.map((item) => (
                      <span
                        key={item.cartItemId}
                        className="px-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-300 flex items-center gap-2"
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-white/20"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        <span>{item.product.name} (x{item.quantity})</span>
                        <span className="text-cyan-400 font-bold">{item.selectedMaterial}</span>
                      </span>
                    ))}

                    {order.customQuotes.map((q) => (
                      <span
                        key={q.id}
                        className="px-3 py-1.5 bg-purple-950/30 border border-purple-500/40 rounded-xl text-xs text-purple-200 flex items-center gap-2"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                        <span>STL: {q.fileName} ({q.material})</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

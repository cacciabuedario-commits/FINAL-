import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { X, Send, ShieldCheck, MapPin, Truck, CreditCard, Sparkles, CheckCircle2, MessageSquare, Phone, User, Mail, DollarSign, Database } from 'lucide-react';
import { CartItem, CustomPrintQuote, Order, OrderCustomerInfo } from '../types';
import { createOrderInFirebase, createSTLQuoteInFirebase } from '../lib/firebase';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  customQuotes: CustomPrintQuote[];
  onOrderCompleted: (order: Order) => void;
  onClearCart: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  customQuotes,
  onOrderCompleted,
  onClearCart,
}) => {
  const [customer, setCustomer] = useState<OrderCustomerInfo>({
    fullName: '',
    phone: '',
    email: '',
    deliveryMethod: 'shipping',
    address: '',
    city: '',
    notes: '',
    paymentMethod: 'transfer',
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  if (!isOpen) return null;

  // Total Calculations
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const quotesSubtotal = customQuotes.reduce((acc, item) => acc + item.calculatedPrice, 0);
  const totalSubtotal = cartSubtotal + quotesSubtotal;

  const isTransfer = customer.paymentMethod === 'transfer';
  const discountAmount = isTransfer ? Math.round(totalSubtotal * 0.10) : 0;
  const shippingCost = customer.deliveryMethod === 'shipping' ? 3500 : 0;
  const finalTotal = totalSubtotal - discountAmount + shippingCost;

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!customer.fullName.trim()) errors.fullName = 'Por favor ingresa tu nombre completo';
    if (!customer.phone.trim() || customer.phone.length < 8) errors.phone = 'Ingresa un número de teléfono válido';
    if (!customer.email.trim() || !customer.email.includes('@')) errors.email = 'Email no válido';
    if (customer.deliveryMethod === 'shipping' && !customer.address?.trim()) {
      errors.address = 'Ingresa tu dirección de envío';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const generateWhatsAppMessage = (orderCode: string) => {
    let msg = `*🚀 NUEVO PEDIDO DIRECTO - GC3D STUDIO*\n`;
    msg += `*Código de Pedido:* \`${orderCode}\`\n\n`;
    msg += `*👤 DATOS DEL CLIENTE:*\n`;
    msg += `• *Nombre:* ${customer.fullName}\n`;
    msg += `• *Teléfono:* ${customer.phone}\n`;
    msg += `• *Email:* ${customer.email}\n`;
    msg += `• *Entrega:* ${
      customer.deliveryMethod === 'pickup'
        ? 'Retiro en Taller'
        : customer.deliveryMethod === 'shipping'
        ? `Envío a Domicilio (${customer.address}, ${customer.city || ''})`
        : 'Punto de Encuentro'
    }\n`;
    msg += `• *Pago:* ${
      customer.paymentMethod === 'transfer'
        ? 'Transferencia Bancaria (10% OFF)'
        : customer.paymentMethod === 'mercadopago'
        ? 'Mercado Pago'
        : 'Efectivo'
    }\n\n`;

    msg += `*📦 DETALLE DE PRODUCTOS:*\n`;
    cartItems.forEach((item, idx) => {
      msg += `${idx + 1}. *${item.product.name}* (x${item.quantity})\n`;
      msg += `   - Material: ${item.selectedMaterial} | Color: ${item.selectedColor.name}\n`;
      msg += `   - Infill: ${item.infillPct}% | Subtotal: $${item.totalPrice.toLocaleString('es-AR')}\n`;
      if (item.customTextNote) msg += `   - Nota: "${item.customTextNote}"\n`;
    });

    if (customQuotes.length > 0) {
      msg += `\n*📐 COTIZACIONES STL PERSONALIZADAS:*\n`;
      customQuotes.forEach((q, idx) => {
        msg += `${idx + 1}. *File:* ${q.fileName}\n`;
        msg += `   - Dim: ${q.dimensionsMm.x}x${q.dimensionsMm.y}x${q.dimensionsMm.z}mm | Material: ${q.material} (${q.color.name})\n`;
        msg += `   - Peso: ~${q.estimatedWeightGrams}g | Subtotal: $${q.calculatedPrice.toLocaleString('es-AR')}\n`;
      });
    }

    msg += `\n*💰 RESUMEN FINANCIERO:*\n`;
    msg += `• Subtotal: $${totalSubtotal.toLocaleString('es-AR')}\n`;
    if (discountAmount > 0) msg += `• Descuento 10% OFF: -$${discountAmount.toLocaleString('es-AR')}\n`;
    if (shippingCost > 0) msg += `• Costo Envío: $${shippingCost.toLocaleString('es-AR')}\n`;
    msg += `*TOTAL A PAGAR: $${finalTotal.toLocaleString('es-AR')}*\n`;

    if (customer.notes) msg += `\n*📝 NOTAS ADICIONALES:* ${customer.notes}`;

    return encodeURIComponent(msg);
  };

  const handleCompleteOrder = (sendToWhatsApp: boolean) => {
    if (!validateForm()) return;

    setIsSubmitting(true);
    const orderCode = `#GC3D-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      trackingCode: orderCode,
      createdAt: new Date().toISOString(),
      customer,
      cartItems,
      customQuotes,
      subtotal: totalSubtotal,
      discountAmount,
      totalAmount: finalTotal,
      status: 'pending',
      statusHistory: [
        {
          status: 'pending',
          timestamp: new Date().toISOString(),
          note: 'Pedido registrado en Firebase Firestore y taller GC3D',
        },
      ],
      estimatedCompletionDate: new Date(Date.now() + 86400000 * 2).toLocaleDateString('es-AR'),
      currentLayerPct: 0,
    };

    // Save order to Firebase Firestore
    const firestoreOrderItems = cartItems.map((ci) => ({
      id: ci.product.id,
      name: ci.product.name,
      price: ci.unitPrice,
      quantity: ci.quantity,
      colorName: ci.selectedColor.name,
      colorHex: ci.selectedColor.hex,
      material: ci.selectedMaterial,
      infillPct: ci.infillPct,
      customNote: ci.customTextNote || '',
    }));

    createOrderInFirebase({
      clientName: customer.fullName,
      clientEmail: customer.email,
      clientPhone: customer.phone,
      shippingAddress: customer.address || 'Retiro en taller',
      items: firestoreOrderItems,
      totalAmount: finalTotal,
      status: 'Pendiente',
    }).catch((err) => console.warn('Sync to Firebase failed:', err));

    if (customQuotes.length > 0) {
      customQuotes.forEach((q) => {
        createSTLQuoteInFirebase({
          fileName: q.fileName,
          volumeCm3: q.volumeCm3,
          material: q.material,
          infillPct: q.infillPct,
          estimatedTimeHours: q.estimatedTimeHours,
          estimatedCost: q.calculatedPrice,
        }).catch((err) => console.warn('Sync quote to Firebase failed:', err));
      });
    }

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // Ignore if confetti fails
    }

    setTimeout(() => {
      onOrderCompleted(newOrder);
      onClearCart();
      setIsSubmitting(false);
      onClose();

      if (sendToWhatsApp) {
        const waText = generateWhatsAppMessage(orderCode);
        window.open(`https://wa.me/5491100000000?text=${waText}`, '_blank');
      }
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl my-8">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white">Finalizar Pedido Directo</h3>
              <p className="text-xs text-slate-400">Completa tus datos para enviar la orden a nuestro taller 3D</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Customer Info Form */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <User className="w-4 h-4" /> 1. Datos de Contacto
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1">Nombre Completo *</label>
                <input
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Ej: Lucía Gómez"
                  className={`w-full bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none ${
                    formErrors.fullName ? 'border-red-500' : 'border-slate-800 focus:border-cyan-500'
                  }`}
                />
                {formErrors.fullName && <span className="text-[10px] text-red-400 mt-1 block">{formErrors.fullName}</span>}
              </div>

              <div>
                <label className="block text-xs text-slate-300 font-medium mb-1">Teléfono / WhatsApp *</label>
                <input
                  type="tel"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  placeholder="Ej: +54 9 11 1234 5678"
                  className={`w-full bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none ${
                    formErrors.phone ? 'border-red-500' : 'border-slate-800 focus:border-cyan-500'
                  }`}
                />
                {formErrors.phone && <span className="text-[10px] text-red-400 mt-1 block">{formErrors.phone}</span>}
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs text-slate-300 font-medium mb-1">Correo Electrónico *</label>
                <input
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  placeholder="Ej: lucia@gmail.com"
                  className={`w-full bg-slate-950 border rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none ${
                    formErrors.email ? 'border-red-500' : 'border-slate-800 focus:border-cyan-500'
                  }`}
                />
                {formErrors.email && <span className="text-[10px] text-red-400 mt-1 block">{formErrors.email}</span>}
              </div>
            </div>
          </div>

          {/* Delivery Options */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <Truck className="w-4 h-4" /> 2. Método de Entrega
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'pickup', title: 'Retiro en Taller', desc: 'Gratis • Zona Belgrano/Palermo' },
                { id: 'shipping', title: 'Envío a Domicilio', desc: '+$3.500 • Correo / Cadetería' },
                { id: 'meetpoint', title: 'Punto de Encuentro', desc: 'A convenir por WhatsApp' },
              ].map((method) => (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setCustomer({ ...customer, deliveryMethod: method.id as any })}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    customer.deliveryMethod === method.id
                      ? 'bg-cyan-500/20 border-cyan-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold">{method.title}</div>
                  <div className="text-[10px] text-slate-400 mt-1">{method.desc}</div>
                </button>
              ))}
            </div>

            {customer.deliveryMethod === 'shipping' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs text-slate-300 font-medium mb-1">Dirección de Entrega *</label>
                  <input
                    type="text"
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="Ej: Av. Santa Fe 3200, Piso 4 B"
                    className={`w-full bg-slate-950 border rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none ${
                      formErrors.address ? 'border-red-500' : 'border-slate-800 focus:border-cyan-500'
                    }`}
                  />
                  {formErrors.address && <span className="text-[10px] text-red-400 mt-1 block">{formErrors.address}</span>}
                </div>
                <div>
                  <label className="block text-xs text-slate-300 font-medium mb-1">Ciudad / Localidad</label>
                  <input
                    type="text"
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="Ej: CABA"
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Payment Method */}
          <div className="space-y-4 pt-4 border-t border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <CreditCard className="w-4 h-4" /> 3. Forma de Pago
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'transfer', title: 'Transferencia Bancaria', badge: '🔥 10% OFF', desc: 'Alias CBU al confirmar' },
                { id: 'mercadopago', title: 'Mercado Pago', badge: 'Tarjetas / Dinero en cuenta', desc: 'Link de pago directo' },
                { id: 'cash', title: 'Efectivo', desc: 'En punto de retiro' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: p.id as any })}
                  className={`p-3 rounded-2xl border text-left transition-all ${
                    customer.paymentMethod === p.id
                      ? 'bg-purple-500/20 border-purple-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold flex items-center justify-between">
                    <span>{p.title}</span>
                  </div>
                  {p.badge && (
                    <span className="inline-block mt-1 px-1.5 py-0.5 bg-amber-500/20 text-amber-300 text-[9px] font-bold rounded border border-amber-500/30">
                      {p.badge}
                    </span>
                  )}
                  <div className="text-[10px] text-slate-400 mt-1">{p.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Additional Notes */}
          <div className="pt-4 border-t border-slate-800">
            <label className="block text-xs text-slate-300 font-medium mb-1">Notas especiales para el taller (Opcional):</label>
            <textarea
              value={customer.notes}
              onChange={(e) => setCustomer({ ...customer, notes: e.target.value })}
              placeholder="Ej: 'Entregar envuelto para regalo', 'Llamar antes de enviar'"
              rows={2}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* Financial Summary */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal Productos ({cartItems.length + customQuotes.length}):</span>
              <span className="text-white">${totalSubtotal.toLocaleString('es-AR')}</span>
            </div>

            {discountAmount > 0 && (
              <div className="flex justify-between text-amber-400 font-semibold">
                <span>Descuento Transferencia (10% OFF):</span>
                <span>-${discountAmount.toLocaleString('es-AR')}</span>
              </div>
            )}

            {shippingCost > 0 && (
              <div className="flex justify-between text-slate-400">
                <span>Costo de Envío:</span>
                <span className="text-white">${shippingCost.toLocaleString('es-AR')}</span>
              </div>
            )}

            <div className="flex justify-between pt-2 border-t border-slate-800 text-sm font-black text-white">
              <span>Total a Confirmar:</span>
              <span className="text-cyan-400">${finalTotal.toLocaleString('es-AR')}</span>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="bg-slate-950 p-6 border-t border-slate-800 flex flex-col sm:flex-row items-center gap-3">
          
          {/* Button 1: Send via WhatsApp Direct */}
          <button
            disabled={isSubmitting}
            onClick={() => handleCompleteOrder(true)}
            className="w-full sm:flex-1 py-3.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl text-xs transition-all shadow-lg shadow-emerald-950 flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Enviar Pedido por WhatsApp Directo</span>
          </button>

          {/* Button 2: Confirm Order in App */}
          <button
            disabled={isSubmitting}
            onClick={() => handleCompleteOrder(false)}
            className="w-full sm:flex-1 py-3.5 px-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black rounded-2xl text-xs transition-all shadow-lg shadow-cyan-950 flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Confirmar Pedido en la App</span>
          </button>
        </div>
      </div>
    </div>
  );
};

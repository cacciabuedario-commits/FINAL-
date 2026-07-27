/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { ProductCard } from './components/ProductCard';
import { ThreeViewerModal } from './components/ThreeViewerModal';
import { StlQuoteCalculator } from './components/StlQuoteCalculator';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTracker } from './components/OrderTracker';
import { MaterialsGuide } from './components/MaterialsGuide';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';

import { CartItem, CategoryId, ColorOption, CustomPrintQuote, MaterialType, Order, Product } from './types';
import { GC3D_PRODUCTS } from './data/products';
import { subscribeOrdersFromFirebase, ensureAnonymousAuth } from './lib/firebase';

export default function App() {
  const [activeTab, setActiveTab] = useState<'catalog' | 'quote' | 'materials' | 'orders'>('catalog');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Cart Local Storage Persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('gc3d_cart_items');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [customQuotes, setCustomQuotes] = useState<CustomPrintQuote[]>(() => {
    try {
      const saved = localStorage.getItem('gc3d_custom_quotes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('gc3d_orders');
      if (saved) return JSON.parse(saved);
      
      // Default sample order so the tracking view is never empty on first launch
      return [
        {
          id: 'ord-sample-01',
          trackingCode: '#GC3D-8492',
          createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
          customer: {
            fullName: 'Carlos Rodriguez',
            phone: '+5491144556677',
            email: 'carlos.rod@gmail.com',
            deliveryMethod: 'shipping',
            address: 'Av. Corrientes 1450',
            city: 'CABA',
            paymentMethod: 'transfer',
          },
          cartItems: [
            {
              cartItemId: 'item-sample-1',
              product: GC3D_PRODUCTS[0],
              quantity: 1,
              selectedColor: GC3D_PRODUCTS[0].availableColors[0],
              selectedMaterial: 'PLA Silk',
              infillPct: 15,
              scaleFactor: 1,
              unitPrice: 8500,
              totalPrice: 8500,
            },
          ],
          customQuotes: [],
          subtotal: 8500,
          discountAmount: 850,
          totalAmount: 11150, // subtotal - discount + shipping
          status: 'printing',
          statusHistory: [
            {
              status: 'pending',
              timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
              note: 'Pedido registrado en taller',
            },
            {
              status: 'printing',
              timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
              note: 'Imprimiendo en Voron 2.4 High-Speed',
            },
          ],
          estimatedCompletionDate: new Date(Date.now() + 86400000).toLocaleDateString('es-AR'),
          currentLayerPct: 62,
        },
      ];
    } catch {
      return [];
    }
  });

  // Modal controls
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [threeModalProduct, setThreeModalProduct] = useState<Product | null>(null);
  const [threeModalColor, setThreeModalColor] = useState<ColorOption | undefined>(undefined);

  useEffect(() => {
    localStorage.setItem('gc3d_cart_items', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('gc3d_custom_quotes', JSON.stringify(customQuotes));
  }, [customQuotes]);

  useEffect(() => {
    localStorage.setItem('gc3d_orders', JSON.stringify(orders));
  }, [orders]);

  // Subscribe to Firebase Firestore orders in real-time
  useEffect(() => {
    ensureAnonymousAuth();
    const unsubscribe = subscribeOrdersFromFirebase((firebaseOrders) => {
      if (firebaseOrders && firebaseOrders.length > 0) {
        setOrders((prev) => {
          const map = new Map<string, Order>();
          // Preserve local orders
          prev.forEach((o) => map.set(o.id, o));

          firebaseOrders.forEach((fbOrder) => {
            if (fbOrder.id) {
              const code = `#GC3D-${fbOrder.id.slice(0, 5).toUpperCase()}`;
              map.set(fbOrder.id, {
                id: fbOrder.id,
                trackingCode: code,
                createdAt: new Date().toISOString(),
                customer: {
                  fullName: fbOrder.clientName || 'Cliente',
                  phone: fbOrder.clientPhone || '',
                  email: fbOrder.clientEmail || '',
                  deliveryMethod: 'shipping',
                  address: fbOrder.shippingAddress || 'Taller GC3D',
                  paymentMethod: 'transfer',
                },
                cartItems: (fbOrder.items || []).map((item, idx) => ({
                  cartItemId: item.id || `item-${idx}`,
                  product: {
                    id: item.id || 'prod-custom',
                    name: item.name || 'Impresión 3D Custom',
                    category: 'hogar',
                    price: item.price || 0,
                    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
                    description: `${item.material || 'PLA'} (${item.colorName || 'Negro'})`,
                    availableColors: [],
                    availableMaterials: [(item.material as MaterialType) || 'PLA'],
                    estimatedPrintTimeHours: 2,
                    infillDefaultPct: item.infillPct || 20,
                    modelShape3D: 'vase',
                    dimensionsMm: { x: 100, y: 100, z: 100 },
                    weightGrams: 150,
                    rating: 5,
                    reviewsCount: 1,
                  },
                  quantity: item.quantity || 1,
                  selectedColor: { name: item.colorName || 'Negro', hex: item.colorHex || '#0f172a', type: 'standard' },
                  selectedMaterial: (item.material as any) || 'PLA',
                  infillPct: item.infillPct || 20,
                  scaleFactor: 1,
                  customTextNote: item.customNote,
                  unitPrice: item.price || 0,
                  totalPrice: (item.price || 0) * (item.quantity || 1),
                })),
                customQuotes: [],
                subtotal: fbOrder.totalAmount || 0,
                discountAmount: 0,
                totalAmount: fbOrder.totalAmount || 0,
                status: fbOrder.status === 'En Impresión' ? 'printing' : fbOrder.status === 'Completado' ? 'ready' : 'pending',
                statusHistory: [
                  {
                    status: 'pending',
                    timestamp: new Date().toISOString(),
                    note: 'Registrado y sincronizado en Firebase Firestore',
                  },
                ],
                estimatedCompletionDate: new Date(Date.now() + 86400000).toLocaleDateString('es-AR'),
                currentLayerPct: fbOrder.status === 'En Impresión' ? 50 : fbOrder.status === 'Completado' ? 100 : 0,
              });
            }
          });

          return Array.from(map.values());
        });
      }
    });

    return () => unsubscribe();
  }, []);

  // Cart Management Functions
  const handleAddToCart = (
    product: Product,
    color: ColorOption,
    material: MaterialType,
    infillPct: number,
    quantity: number,
    customNote?: string
  ) => {
    const newItemId = `cart-${product.id}-${color.name}-${material}-${infillPct}-${Date.now()}`;
    const unitPrice = Math.round(
      product.price *
        (material === 'PLA Silk' ? 1.15 : material === 'PETG' ? 1.25 : material === 'TPU' ? 1.4 : 1.0)
    );

    const newItem: CartItem = {
      cartItemId: newItemId,
      product,
      quantity,
      selectedColor: color,
      selectedMaterial: material,
      infillPct,
      scaleFactor: 1,
      customTextNote: customNote,
      unitPrice,
      totalPrice: unitPrice * quantity,
    };

    setCartItems((prev) => [...prev, newItem]);
  };

  const handleDirectCheckout = (
    product: Product,
    color: ColorOption,
    material: MaterialType,
    infillPct: number,
    quantity: number,
    customNote?: string
  ) => {
    handleAddToCart(product, color, material, infillPct, quantity, customNote);
    setIsCheckoutOpen(true);
  };

  const handleAddCustomQuote = (quote: CustomPrintQuote) => {
    setCustomQuotes((prev) => [...prev, quote]);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: newQty, totalPrice: item.unitPrice * newQty }
          : item
      )
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleRemoveQuote = (quoteId: string) => {
    setCustomQuotes((prev) => prev.filter((q) => q.id !== quoteId));
  };

  const handleOrderCompleted = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setActiveTab('orders');
  };

  const handleClearCart = () => {
    setCartItems([]);
    setCustomQuotes([]);
  };

  // Filter Catalog Products
  const filteredProducts = GC3D_PRODUCTS.filter((prod) => {
    const matchesCategory = selectedCategory === 'all' || prod.category === selectedCategory;
    const matchesSearch =
      searchQuery === '' ||
      prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prod.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartItems={cartItems}
        setIsCartOpen={setIsCartOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'catalog' && (
          <div>
            <HeroBanner
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              onOpenQuote={() => setActiveTab('quote')}
            />

            {/* Catalog Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-white flex items-center gap-2">
                  <span>Catálogo de Piezas GC3D</span>
                  <span className="text-xs text-slate-400 font-normal">
                    ({filteredProducts.length} productos disponibles)
                  </span>
                </h2>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-3xl space-y-3">
                  <p className="text-base font-bold text-slate-300">
                    No se encontraron productos para "{searchQuery}"
                  </p>

                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="px-4 py-2 bg-cyan-500/20 text-cyan-300 rounded-xl text-xs font-bold border border-cyan-500/30"
                  >
                    Restablecer Filtros
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpen3DViewer={(prod, color) => {
                        setThreeModalProduct(prod);
                        setThreeModalColor(color);
                      }}
                      onAddToCart={handleAddToCart}
                      onDirectCheckout={handleDirectCheckout}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'quote' && (
          <StlQuoteCalculator onAddCustomQuoteToCart={handleAddCustomQuote} />
        )}

        {activeTab === 'materials' && <MaterialsGuide />}

        {activeTab === 'orders' && <OrderTracker orders={orders} />}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        customQuotes={customQuotes}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onRemoveQuote={handleRemoveQuote}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        customQuotes={customQuotes}
        onOrderCompleted={handleOrderCompleted}
        onClearCart={handleClearCart}
      />

      {/* Interactive 3D Model Viewer Modal */}
      {threeModalProduct && (
        <ThreeViewerModal
          product={threeModalProduct}
          selectedColor={threeModalColor}
          onClose={() => setThreeModalProduct(null)}
        />
      )}

      {/* Floating Interactive WhatsApp Button */}
      <WhatsAppWidget />
    </div>
  );
}

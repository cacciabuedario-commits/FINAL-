export type CategoryId = 'all' | 'gaming' | 'hogar' | 'ingenieria' | 'regalos' | 'personalizado';

export type MaterialType = 'PLA' | 'PLA Silk' | 'PETG' | 'TPU' | 'Resina UV';

export interface ColorOption {
  name: string;
  hex: string;
  type: 'standard' | 'silk' | 'translucent' | 'glow';
}

export interface MaterialOption {
  id: MaterialType;
  name: string;
  badge: string;
  description: string;
  densityGramsCm3: number;
  costMultiplier: number;
  strengthRating: number; // 1 to 5
  flexibilityRating: number; // 1 to 5
  tempResistance: string;
  recommendedFor: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  price: number;
  dimensionsMm: { x: number; y: number; z: number };
  estimatedPrintTimeHours: number;
  weightGrams: number;
  availableMaterials: MaterialType[];
  availableColors: ColorOption[];
  image: string;
  isPopular?: boolean;
  isNew?: boolean;
  infillDefaultPct: number;
  modelShape3D: 'dragon' | 'vase' | 'stand' | 'gear' | 'keychain' | 'lamp';
  rating: number;
  reviewsCount: number;
}

export interface CartItem {
  cartItemId: string;
  product: Product;
  quantity: number;
  selectedColor: ColorOption;
  selectedMaterial: MaterialType;
  infillPct: number;
  scaleFactor: number;
  customTextNote?: string;
  unitPrice: number;
  totalPrice: number;
}

export interface CustomPrintQuote {
  id: string;
  fileName: string;
  fileSizeMb: number;
  material: MaterialType;
  color: ColorOption;
  infillPct: number;
  layerHeightMm: number;
  scalePct: number;
  volumeCm3: number;
  dimensionsMm: { x: number; y: number; z: number };
  estimatedWeightGrams: number;
  estimatedTimeHours: number;
  calculatedPrice: number;
  customInstructions?: string;
  parsedGeometry?: any;
}

export interface OrderCustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  deliveryMethod: 'pickup' | 'shipping' | 'meetpoint';
  address?: string;
  city?: string;
  notes?: string;
  paymentMethod: 'transfer' | 'mercadopago' | 'cash';
}

export type OrderStatus = 'pending' | 'reviewing_stl' | 'printing' | 'post_processing' | 'ready' | 'delivered';

export interface Order {
  id: string;
  trackingCode: string;
  createdAt: string;
  customer: OrderCustomerInfo;
  cartItems: CartItem[];
  customQuotes: CustomPrintQuote[];
  subtotal: number;
  discountAmount: number;
  totalAmount: number;
  status: OrderStatus;
  statusHistory: { status: OrderStatus; timestamp: string; note: string }[];
  estimatedCompletionDate: string;
  currentLayerPct?: number;
}

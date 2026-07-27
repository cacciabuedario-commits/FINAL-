import { Product } from '../types';
import { GC3D_COLORS } from './materials';

// Import generated images
import dragonImg from '../assets/images/gc3d_dragon_3d_1785187183986.jpg';
import planterImg from '../assets/images/gc3d_planter_3d_1785187193345.jpg';
import standImg from '../assets/images/gc3d_stand_3d_1785187203017.jpg';
import gearsImg from '../assets/images/gc3d_gears_3d_1785187212498.jpg';

export const GC3D_PRODUCTS: Product[] = [
  {
    id: 'prod-dragon-01',
    name: 'Dragón de Cristal Articulado 3D',
    category: 'gaming',
    description: 'Impresionante dragón legendario articulado en una sola pieza sin ensamblaje. Movimiento ultra fluido en cada escama y vértebra. Un objeto antiestrés hipnotizante y pieza de colección.',
    price: 8500,
    dimensionsMm: { x: 450, y: 120, z: 65 },
    estimatedPrintTimeHours: 14.5,
    weightGrams: 185,
    availableMaterials: ['PLA Silk', 'PLA', 'PETG'],
    availableColors: [
      GC3D_COLORS[7], // Silk Oro Rainbow
      GC3D_COLORS[10], // Silk Bicolor
      GC3D_COLORS[0], // Negro
      GC3D_COLORS[12], // Glow Verde
    ],
    image: dragonImg,
    isPopular: true,
    isNew: true,
    infillDefaultPct: 15,
    modelShape3D: 'dragon',
    rating: 4.9,
    reviewsCount: 38,
  },
  {
    id: 'prod-planter-02',
    name: 'Maceta Espiral Escultural Autorregante',
    category: 'hogar',
    description: 'Diseño geométrico paramétrico en espiral con sistema interno de reserva de agua. Decora espacios con elegancia escandinava manteniendo tus plantas hidratadas de manera uniforme.',
    price: 6200,
    dimensionsMm: { x: 140, y: 140, z: 160 },
    estimatedPrintTimeHours: 9.0,
    weightGrams: 140,
    availableMaterials: ['PETG', 'PLA'],
    availableColors: [
      GC3D_COLORS[1], // Blanco
      GC3D_COLORS[2], // Gris
      GC3D_COLORS[8], // Silk Plata
      GC3D_COLORS[5], // Verde Lima
    ],
    image: planterImg,
    isPopular: true,
    infillDefaultPct: 20,
    modelShape3D: 'vase',
    rating: 4.8,
    reviewsCount: 24,
  },
  {
    id: 'prod-stand-03',
    name: 'Soporte Dual Auriculares & Joysticks Cyberpunk',
    category: 'gaming',
    description: 'Soporte organizador pro para tu setup gamer. Mantiene firmemente tus auriculares de vincha y 2 mandos (Xbox / PS5 / Switch) con canalización interna oculta para cables de carga.',
    price: 9800,
    dimensionsMm: { x: 180, y: 160, z: 270 },
    estimatedPrintTimeHours: 18.0,
    weightGrams: 260,
    availableMaterials: ['PLA', 'PETG'],
    availableColors: [
      GC3D_COLORS[0], // Negro Mate
      GC3D_COLORS[3], // Rojo
      GC3D_COLORS[4], // Azul
      GC3D_COLORS[8], // Silk Plata
    ],
    image: standImg,
    isPopular: true,
    isNew: true,
    infillDefaultPct: 25,
    modelShape3D: 'stand',
    rating: 5.0,
    reviewsCount: 42,
  },
  {
    id: 'prod-gears-04',
    name: 'Set de Engranajes Mecánicos & Repuestos Técnicos',
    category: 'ingenieria',
    description: 'Piezas mecánicas de alta tolerancia dimensional impresas en PETG / TPU industrial. Alta resistencia mecánica a cargas dinámicas, fricción y cambios de temperatura.',
    price: 4900,
    dimensionsMm: { x: 120, y: 120, z: 45 },
    estimatedPrintTimeHours: 5.5,
    weightGrams: 95,
    availableMaterials: ['PETG', 'TPU', 'PLA'],
    availableColors: [
      GC3D_COLORS[3], // Rojo
      GC3D_COLORS[6], // Naranja
      GC3D_COLORS[0], // Negro
      GC3D_COLORS[2], // Gris
    ],
    image: gearsImg,
    isPopular: false,
    infillDefaultPct: 40,
    modelShape3D: 'gear',
    rating: 4.9,
    reviewsCount: 19,
  },
  {
    id: 'prod-keychain-05',
    name: 'Llavero 3D Personalizado con Código Spotify / Nombre',
    category: 'regalos',
    description: 'Llavero impreso en doble capa con tu canción favorita escaneable mediante el código de barras de Spotify o con tu nombre grabado en relieve tridimensional.',
    price: 2200,
    dimensionsMm: { x: 75, y: 22, z: 6 },
    estimatedPrintTimeHours: 1.2,
    weightGrams: 20,
    availableMaterials: ['PLA', 'PLA Silk'],
    availableColors: [
      GC3D_COLORS[0], // Negro
      GC3D_COLORS[1], // Blanco
      GC3D_COLORS[7], // Silk Oro
      GC3D_COLORS[4], // Azul
    ],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    infillDefaultPct: 30,
    modelShape3D: 'keychain',
    rating: 4.9,
    reviewsCount: 87,
  },
  {
    id: 'prod-lamp-06',
    name: 'Lámpara Litofanía Fotográfica 3D (Luz Personalizada)',
    category: 'regalos',
    description: 'Transformamos tu foto favorita en un relieve tridimensional 3D que al encender la luz LED interna revela una imagen fotográfica realista en blanco y negro cálido.',
    price: 11500,
    dimensionsMm: { x: 130, y: 130, z: 150 },
    estimatedPrintTimeHours: 16.0,
    weightGrams: 210,
    availableMaterials: ['PLA'],
    availableColors: [
      GC3D_COLORS[1], // Blanco Nieve
    ],
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
    isPopular: true,
    isNew: true,
    infillDefaultPct: 100,
    modelShape3D: 'lamp',
    rating: 5.0,
    reviewsCount: 56,
  },
  {
    id: 'prod-laptop-stand-07',
    name: 'Soporte Elevador Ergonómico para Laptop Plegable',
    category: 'hogar',
    description: 'Estructura ultrarresistente diseñada para optimizar la postura al trabajar y favorecer la ventilación directa de notebooks de 13 a 17 pulgadas.',
    price: 7400,
    dimensionsMm: { x: 230, y: 60, z: 40 },
    estimatedPrintTimeHours: 8.5,
    weightGrams: 150,
    availableMaterials: ['PETG', 'PLA'],
    availableColors: [
      GC3D_COLORS[0], // Negro
      GC3D_COLORS[2], // Gris
      GC3D_COLORS[8], // Silk Plata
    ],
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    isPopular: false,
    infillDefaultPct: 35,
    modelShape3D: 'stand',
    rating: 4.7,
    reviewsCount: 15,
  },
  {
    id: 'prod-rpi-case-08',
    name: 'Carcasa de Alta Refrigeración Raspberry Pi / Arduino',
    category: 'ingenieria',
    description: 'Caja técnica con rejillas de flujo de aire aerodinámico, montura para fan cooler de 30mm y ranuras para todos los puertos GPIO y conectores.',
    price: 3800,
    dimensionsMm: { x: 95, y: 65, z: 35 },
    estimatedPrintTimeHours: 3.8,
    weightGrams: 60,
    availableMaterials: ['PLA', 'PETG', 'TPU'],
    availableColors: [
      GC3D_COLORS[0], // Negro
      GC3D_COLORS[4], // Azul
      GC3D_COLORS[11], // Transparente
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    isPopular: false,
    infillDefaultPct: 20,
    modelShape3D: 'gear',
    rating: 4.8,
    reviewsCount: 31,
  },
];

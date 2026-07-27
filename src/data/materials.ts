import { ColorOption, MaterialOption } from '../types';

export const GC3D_MATERIALS: MaterialOption[] = [
  {
    id: 'PLA',
    name: 'PLA Estándar / Mate',
    badge: 'Ecológico & Versátil',
    description: 'Biodegradable, gran acabado superficial y detalle fino. Ideal para figuras, objetos decorativos y prototipos.',
    densityGramsCm3: 1.24,
    costMultiplier: 1.0,
    strengthRating: 3,
    flexibilityRating: 1,
    tempResistance: 'Hasta 55°C',
    recommendedFor: 'Decoración, figuras, maquetas, organizadores y soportes livianos.',
  },
  {
    id: 'PLA Silk',
    name: 'PLA Silk (Seda / Metálico)',
    badge: 'Brillo Espectacular',
    description: 'Acabado satinado ultra brillante estilo seda o metal pulido. Disimula las líneas de capa y otorga un aspecto premium.',
    densityGramsCm3: 1.25,
    costMultiplier: 1.15,
    strengthRating: 3,
    flexibilityRating: 1,
    tempResistance: 'Hasta 55°C',
    recommendedFor: 'Dragones articulados, trofeos, jarrones, regalos y piezas de exhibición.',
  },
  {
    id: 'PETG',
    name: 'PETG (Alta Resistencia & Temperatura)',
    badge: 'Resistente & Impermeable',
    description: 'Combina la facilidad de impresión con la tenacidad técnica. Resistente a impactos, agua y rayos UV exterior.',
    densityGramsCm3: 1.27,
    costMultiplier: 1.25,
    strengthRating: 4,
    flexibilityRating: 2,
    tempResistance: 'Hasta 75°C',
    recommendedFor: 'Maceteros exterior, piezas mecánicas, repuestos y carcasas.',
  },
  {
    id: 'TPU',
    name: 'TPU Flexible (Goma)',
    badge: 'Ultra Flexible & Elástico',
    description: 'Material elastómero tipo goma o silicona dura. Absorbe impactos y vibraciones sin deformarse.',
    densityGramsCm3: 1.21,
    costMultiplier: 1.4,
    strengthRating: 5,
    flexibilityRating: 5,
    tempResistance: 'Hasta 80°C',
    recommendedFor: 'Fundas protectoras, juntas de sellado, amortiguadores y repuestos flexibles.',
  },
  {
    id: 'Resina UV',
    name: 'Resina Ultra Alta Definición',
    badge: 'Máximo Detalle Micron',
    description: 'Impresión SLA de curado UV. Cero líneas de capa visibles. Precisión microscópica.',
    densityGramsCm3: 1.18,
    costMultiplier: 1.6,
    strengthRating: 3,
    flexibilityRating: 1,
    tempResistance: 'Hasta 60°C',
    recommendedFor: 'Miniaturas de juegos de mesa, joyería, moldes y prótesis dentales.',
  },
];

export const GC3D_COLORS: ColorOption[] = [
  { name: 'Negro Azabache Mate', hex: '#1e2022', type: 'standard' },
  { name: 'Blanco Puro Nieve', hex: '#f8fafc', type: 'standard' },
  { name: 'Gris Cemento Industrial', hex: '#64748b', type: 'standard' },
  { name: 'Rojo Carmín Impulsivo', hex: '#dc2626', type: 'standard' },
  { name: 'Azul Eléctrico Neón', hex: '#2563eb', type: 'standard' },
  { name: 'Verde Lima Neón', hex: '#84cc16', type: 'standard' },
  { name: 'Naranja Fuego', hex: '#f97316', type: 'standard' },
  
  // Silk & Metallic colors
  { name: 'Seda Oro Arcoíris (Rainbow)', hex: '#f59e0b', type: 'silk' },
  { name: 'Seda Plata Espejo', hex: '#cbd5e1', type: 'silk' },
  { name: 'Seda Cobre Rosado', hex: '#fb923c', type: 'silk' },
  { name: 'Seda Caleidoscopio Bicolor', hex: '#a855f7', type: 'silk' },

  // Translucent & Special
  { name: 'Transparente Cristal', hex: '#e2e8f0', type: 'translucent' },
  { name: 'Verde Glow Fotoluminiscente', hex: '#4ade80', type: 'glow' },
];

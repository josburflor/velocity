import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'AERO-BOLT PRO-TOP',
    price: 125.0,
    originalPrice: 160.0,
    category: 'PRO SERIES',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
    description: 'Diseñado con tecnología Aero-Dry™ para una máxima regulación térmica durante el esfuerzo máximo. Las zonas de compresión mapeadas con precisión brindan soporte a grupos musculares clave.',
    specs: { breathability: 95, compression: 80 },
    isLimited: true
  },
  {
    id: '2',
    name: 'AERO-KNIT RUNNER',
    price: 185.0,
    category: 'CALZADO',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
    description: 'Calzado ligero con tracción de élite.',
    isNew: true
  },
  {
    id: '3',
    name: 'HYPER-VENT TEE',
    price: 65.0,
    category: 'APPAREL',
    image: 'https://images.unsplash.com/photo-1581622558663-b2e33377dfb2?q=80&w=2070&auto=format&fit=crop',
    description: 'Camiseta técnica de alta ventilación.'
  },
  {
    id: '4',
    name: 'PRO-GRIP DUMBBELLS',
    price: 120.0,
    category: 'HARDWARE',
    image: 'https://images.unsplash.com/photo-1517838276556-92212b54288c?q=80&w=2070&auto=format&fit=crop',
    description: 'Mancuernas de agarre profesional.'
  }
];

import { BASE_UNIT_PRICE } from './pricing.js';

/**
 * Decrant Product Variants Catalog
 * ------------------------------------------------------------------
 * Semua varian saat ini memakai harga satuan yang sama (BASE_UNIT_PRICE).
 * Kalau nanti harga per varian dibedakan, core/pricing.js juga harus
 * ikut menghitung subtotal dari product.basePrice (lihat catatan di README).
 */
export const PRODUCTS = [
  {
    id: 'brightening',
    name: 'Decrant Brightening Roll-On (30 ml)',
    shortName: 'Decrant Brightening',
    subtitle: 'Cerah & kering s.d 5 hari • Niacinamide + Alpha-Arbutin',
    basePrice: BASE_UNIT_PRICE,
    theme: {
      bg: '#eff6ff',
      border: '#bfdbfe',
      cap: '#1b365d',
      accent: '#2563eb',
      badge: 'BRIGHT',
    },
  },
  {
    id: 'original',
    name: 'Decrant Original (ORI) Roll-On (30 ml)',
    shortName: 'Decrant Original (ORI)',
    subtitle: 'Bebas bau & keringat s.d 5 hari • 0% Noda Kuning',
    basePrice: BASE_UNIT_PRICE,
    theme: {
      bg: '#f0fdfa',
      border: '#99f6e4',
      cap: '#115e59',
      accent: '#0d9488',
      badge: 'ORIGINAL',
    },
  },
  {
    id: 'sensitive',
    name: 'Decrant Sensitive Roll-On (30 ml)',
    shortName: 'Decrant Sensitive',
    subtitle: 'Formula lembut kulit sensitif • Tanpa alkohol & parfum',
    basePrice: BASE_UNIT_PRICE,
    theme: {
      bg: '#f0f9ff',
      border: '#bae6fd',
      cap: '#0369a1',
      accent: '#0284c7',
      badge: 'SENSITIVE',
    },
  },
];

/**
 * DECRANT — Konfigurasi harga & tier diskon progresif.
 * ------------------------------------------------------------------
 * Satu-satunya tempat untuk mengubah harga promo.
 * Semua perhitungan (core/pricing.js) membaca dari file ini.
 */

/** Harga satuan normal (Rupiah) untuk semua varian. */
export const BASE_UNIT_PRICE = 159000;

/** Ongkos kirim normal (Rupiah). */
export const SHIPPING_NORMAL = 15000;

/**
 * Progressive Discount Tiers (Easy to update or expand)
 * totalQty akan memakai tier dengan minQty terbesar yang terpenuhi.
 */
export const DISCOUNT_TIERS = [
  {
    level: 1,
    minQty: 1,
    discountRate: 0.0,
    freeShipping: false,
    priority: false,
    nodeTop: '1 Btl',
    nodeBottom: 'Promo',
    extraTag: '',
    headline: 'TAMBAH PRODUK, DISKON MAKIN BESAR!',
    nudge: 'Tambah 1 botol lagi untuk buka Diskon 12%',
    pillLabel: 'Harga Normal',
  },
  {
    level: 2,
    minQty: 2,
    discountRate: 0.12,
    freeShipping: false,
    priority: false,
    nodeTop: '12%',
    nodeBottom: 'OFF',
    extraTag: '',
    headline: 'SELAMAT! ANDA DAPAT DISKON 12%!',
    nudge: 'Tambah 1 botol lagi untuk Diskon 18% + Gratis Ongkir!',
    pillLabel: 'Diskon 12% Aktif',
  },
  {
    level: 3,
    minQty: 3,
    discountRate: 0.18,
    freeShipping: true,
    priority: false,
    nodeTop: '18%',
    nodeBottom: 'OFF',
    extraTag: 'Gratis Ongkir',
    headline: 'DISKON 18% + GRATIS ONGKIR AKTIF!',
    nudge: 'Tambah 1 botol lagi untuk naik ke Diskon 22%!',
    pillLabel: '18% + Gratis Ongkir',
  },
  {
    level: 4,
    minQty: 4,
    discountRate: 0.22,
    freeShipping: true,
    priority: false,
    nodeTop: '22%',
    nodeBottom: 'OFF',
    extraTag: '',
    headline: 'HEBAT! ANDA DAPAT DISKON 22%!',
    nudge: 'Tambah 1 botol lagi untuk Diskon 25% + Kirim Prioritas!',
    pillLabel: '22% + Gratis Ongkir',
  },
  {
    level: 5,
    minQty: 5,
    discountRate: 0.25,
    freeShipping: true,
    priority: true,
    nodeTop: '25%',
    nodeBottom: 'OFF',
    extraTag: 'Prioritas',
    headline: 'MAKSIMAL! DISKON 25% + KIRIM PRIORITAS!',
    nudge: 'Selamat! Anda mendapatkan penawaran terbaik hari ini.',
    pillLabel: '25% + Prioritas',
  },
];

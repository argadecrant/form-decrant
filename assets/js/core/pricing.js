import { BASE_UNIT_PRICE, DISCOUNT_TIERS, SHIPPING_NORMAL } from '../config/pricing.js';
import { state } from './state.js';

/**
 * Mengembalikan objek tier yang aktif untuk total qty botol tertentu.
 *
 * @param {number} totalQty
 * @returns {object}
 */
export function getTierForQty(totalQty) {
  if (totalQty <= 0) {
    return {
      level: 0,
      minQty: 0,
      discountRate: 0,
      freeShipping: false,
      priority: false,
      headline: 'PILIH PRODUK UNTUK AKTIFKAN PROMO!',
      nudge: 'Tambahkan minimal 1 botol ke keranjang Anda',
      pillLabel: 'Keranjang Kosong',
    };
  }
  let matched = DISCOUNT_TIERS[0];
  for (let i = 0; i < DISCOUNT_TIERS.length; i++) {
    if (totalQty >= DISCOUNT_TIERS[i].minQty) {
      matched = DISCOUNT_TIERS[i];
    }
  }
  return matched;
}

/**
 * Pure Cart Pricing Calculator
 * Semua angka rupiah dihitung di sini (dipakai oleh semua renderer).
 *
 * @returns {object}
 */
export function calculateSummary() {
  const totalQty = Object.values(state.cart).reduce((sum, q) => sum + q, 0);
  const tier = getTierForQty(totalQty);
  const normalSubtotal = totalQty * BASE_UNIT_PRICE;
  const discountAmount = Math.round(normalSubtotal * tier.discountRate);
  const shippingNormal = totalQty > 0 ? SHIPPING_NORMAL : 0;
  const shippingFinal = totalQty > 0 && !tier.freeShipping ? SHIPPING_NORMAL : 0;
  const totalSavings = discountAmount + (totalQty > 0 && tier.freeShipping ? shippingNormal : 0);
  const grandTotal = normalSubtotal - discountAmount + shippingFinal;
  const normalGrandTotal = normalSubtotal + shippingNormal;

  return {
    totalQty,
    tier,
    normalSubtotal,
    discountAmount,
    shippingNormal,
    shippingFinal,
    totalSavings,
    grandTotal,
    normalGrandTotal,
  };
}

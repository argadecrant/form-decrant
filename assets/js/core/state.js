/**
 * Application State
 * ------------------------------------------------------------------
 * Satu sumber kebenaran untuk keranjang, timer, dan flag UI.
 * Objek ini di-import bersama (shared reference) oleh banyak modul,
 * jadi jangan di-reassign — cukup ubah propertinya.
 */
export const state = {
  // Pre-loaded with 1x Decrant Brightening Roll-On
  cart: {
    brightening: 1,
    original: 0,
    sensitive: 0,
  },
  countdownSeconds: 2 * 60 + 51, // Starts at 02:51
  lastTierLevel: 1,
  toastTimeoutId: null,
  lastReceiptText: '',
};

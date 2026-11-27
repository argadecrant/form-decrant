/**
 * DECRANT — Application Entry Point
 * ------------------------------------------------------------------
 * Semua modul bersifat ES Module, jadi file ini harus di-serve lewat
 * HTTP (bukan dibuka langsung sebagai file://).
 *
 *   npx serve .
 *   # atau
 *   python -m http.server 5500
 */
import { DISCOUNT_TIERS } from './config/pricing.js';
import { PRODUCTS } from './config/products.js';
import { calculateSummary, getTierForQty } from './core/pricing.js';
import { renderAll } from './core/render.js';
import { state } from './core/state.js';
import { initCartListeners, updateQuantity } from './features/cartActions.js';
import { initCheckoutForm } from './features/checkoutForm.js';
import { startCountdown } from './features/countdown.js';
import { initPaymentMethodStyling } from './features/paymentMethod.js';
import { initOrderModal } from './ui/orderModal.js';

function init() {
  // 1. Pasang semua event listener
  initCartListeners();
  initPaymentMethodStyling();
  initCheckoutForm();
  initOrderModal();

  // 2. Render kondisi awal (1 botol Decrant Brightening)
  renderAll(false);

  // 3. Jalankan countdown promo
  startCountdown();

  // 4. Handle debug untuk eksplorasi dari DevTools console
  window.DECRANT = Object.freeze({
    state,
    calculateSummary,
    getTierForQty,
    updateQuantity,
    renderAll,
    PRODUCTS,
    DISCOUNT_TIERS,
  });
}

init();

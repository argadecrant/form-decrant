import { renderAll } from '../core/render.js';
import { state } from '../core/state.js';

/**
 * Mengubah jumlah botol satu varian (clamp 0–20), lalu render ulang.
 * Toast tier hanya dipicu saat qty bertambah.
 *
 * @param {string} productId
 * @param {number} delta
 */
export function updateQuantity(productId, delta) {
  if (!(productId in state.cart)) return;
  const nextVal = Math.max(0, Math.min(20, (state.cart[productId] || 0) + delta));
  state.cart[productId] = nextVal;
  renderAll(delta > 0);
}

/**
 * Delegated click listener untuk stepper keranjang & kartu cross-sell.
 */
export function initCartListeners() {
  document.getElementById('cart-section').addEventListener('click', (event) => {
    const btn = event.target.closest('button[data-action]');
    if (!btn) return;

    const action = btn.dataset.action;
    const id = btn.dataset.id;

    if (action === 'inc' && id) {
      updateQuantity(id, 1);
    } else if (action === 'dec' && id) {
      updateQuantity(id, -1);
    } else if (action === 'add-cross' && id) {
      updateQuantity(id, 1);
    } else if (action === 'quick-restore') {
      updateQuantity('brightening', 1);
    }
  });
}

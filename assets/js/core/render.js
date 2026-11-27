import { showToast } from '../ui/toast.js';
import { renderCartItems } from '../ui/cartList.js';
import { renderCrossSell } from '../ui/crossSell.js';
import { renderOrderSummary } from '../ui/orderSummary.js';
import { renderProgressBanner } from '../ui/progressBanner.js';
import { calculateSummary } from './pricing.js';
import { state } from './state.js';

/**
 * Master re-render cycle.
 * Dipanggil setiap kali keranjang berubah.
 *
 * @param {boolean} [triggerTierToast]
 */
export function renderAll(triggerTierToast = false) {
  const summary = calculateSummary();

  if (triggerTierToast && summary.tier.level > state.lastTierLevel && summary.tier.level >= 2) {
    const pct = Math.round(summary.tier.discountRate * 100);
    if (summary.tier.priority) {
      showToast(`Maksimal! Diskon ${pct}% + Pengiriman Prioritas aktif!`, '🚀');
    } else if (summary.tier.freeShipping && state.lastTierLevel < 3) {
      showToast(`Yeay! Diskon ${pct}% + Gratis Ongkir berhasil dibuka!`, '🎉');
    } else {
      showToast(`Diskon ${pct}% berhasil diterapkan ke seluruh keranjang!`, '✨');
    }
  }
  state.lastTierLevel = summary.tier.level;

  renderProgressBanner(summary);
  renderCartItems(summary);
  renderCrossSell(summary);
  renderOrderSummary(summary);
}

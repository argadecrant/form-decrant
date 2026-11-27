import { formatRupiah } from '../core/format.js';

/**
 * Render blok "Ringkasan Pesanan": subtotal, diskon, ongkir, grand total,
 * badge prioritas, dan pill hemat.
 *
 * @param {object} summary hasil calculateSummary()
 */
export function renderOrderSummary(summary) {
  const {
    totalQty,
    tier,
    normalSubtotal,
    discountAmount,
    shippingNormal,
    shippingFinal,
    totalSavings,
    grandTotal,
    normalGrandTotal,
  } = summary;

  const qtyLabelEl = document.getElementById('summary-qty-label');
  const normalSubtotalEl = document.getElementById('summary-normal-subtotal');
  const discountLabelEl = document.getElementById('summary-discount-label');
  const discountValEl = document.getElementById('summary-discount-val');
  const shippingValEl = document.getElementById('summary-shipping-val');
  const normalGrandEl = document.getElementById('summary-normal-grand');
  const grandTotalEl = document.getElementById('summary-grand-total');
  const savingsPillEl = document.getElementById('summary-savings-pill');
  const priorityBadgeEl = document.getElementById('summary-priority-badge');

  qtyLabelEl.textContent = `Subtotal Produk (${totalQty} Botol)`;
  normalSubtotalEl.textContent = formatRupiah(normalSubtotal);

  const pct = Math.round(tier.discountRate * 100);
  discountLabelEl.textContent = `Total Diskon (${pct}% OFF)`;

  if (discountAmount > 0) {
    discountValEl.textContent = `-${formatRupiah(discountAmount)}`;
    discountValEl.className = 'font-extrabold text-[#10b981] tabular-nums';
  } else {
    discountValEl.textContent = 'Rp 0';
    discountValEl.className = 'font-semibold text-slate-400 tabular-nums';
  }

  // Shipping row
  if (totalQty === 0) {
    shippingValEl.innerHTML = `<span class="text-slate-400">Rp 0</span>`;
  } else if (tier.freeShipping) {
    shippingValEl.innerHTML = `
      <span class="text-[11.5px] text-slate-400 line-through">${formatRupiah(shippingNormal)}</span>
      <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700">GRATIS</span>
    `;
  } else {
    shippingValEl.innerHTML = `<span>${formatRupiah(shippingFinal)}</span>`;
  }

  // Priority shipping badge
  if (tier.priority) {
    priorityBadgeEl.classList.remove('hidden');
  } else {
    priorityBadgeEl.classList.add('hidden');
  }

  // Grand total & savings pill
  grandTotalEl.textContent = formatRupiah(grandTotal);

  if (totalSavings > 0) {
    normalGrandEl.textContent = formatRupiah(normalGrandTotal);
    normalGrandEl.classList.remove('hidden');
    savingsPillEl.querySelector('span').textContent = `Anda Hemat ${formatRupiah(totalSavings)}`;
    savingsPillEl.classList.remove('hidden');
    savingsPillEl.classList.add('inline-flex');
  } else {
    normalGrandEl.classList.add('hidden');
    savingsPillEl.classList.add('hidden');
    savingsPillEl.classList.remove('inline-flex');
  }
}

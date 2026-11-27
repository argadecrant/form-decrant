import { PRODUCTS } from '../config/products.js';
import { formatRupiah } from '../core/format.js';
import { buildOrderCode, buildReceiptText, buildWhatsAppUrl } from '../core/receipt.js';
import { state } from '../core/state.js';
import { showToast } from './toast.js';

/**
 * Membuka modal konfirmasi pesanan dan mengisi seluruh isinya (struk).
 *
 * @param {object} order
 * @param {string} order.nama
 * @param {string} order.wa
 * @param {string} order.kota
 * @param {string} order.alamat
 * @param {string} order.paymentMethod
 * @param {object} order.summary
 */
export function openOrderModal({ nama, wa, kota, alamat, paymentMethod, summary }) {
  const modal = document.getElementById('order-modal');
  const orderCode = buildOrderCode();
  const pct = Math.round(summary.tier.discountRate * 100);

  document.getElementById('modal-order-id').textContent = `#${orderCode}`;
  document.getElementById('modal-customer-name').textContent = nama;
  document.getElementById('modal-customer-wa').textContent = wa;
  document.getElementById('modal-customer-addr').textContent = `${alamat}, ${kota}`;
  document.getElementById('modal-payment').textContent = paymentMethod;

  // Tier & Savings banner
  let tierSummaryText = 'Harga Promo Reguler';
  if (summary.tier.priority) {
    tierSummaryText = `Diskon ${pct}% + Gratis Ongkir & Prioritas`;
  } else if (summary.tier.freeShipping) {
    tierSummaryText = `Diskon ${pct}% + Gratis Ongkir`;
  } else if (pct > 0) {
    tierSummaryText = `Diskon ${pct}% OFF`;
  }
  document.getElementById('modal-tier-text').textContent = tierSummaryText;

  const savingsBadge = document.getElementById('modal-savings-badge');
  if (summary.totalSavings > 0) {
    savingsBadge.textContent = `Hemat ${formatRupiah(summary.totalSavings)}`;
    savingsBadge.classList.remove('hidden');
  } else {
    savingsBadge.classList.add('hidden');
  }

  // Shipping text
  const shippingText = summary.tier.freeShipping
    ? (summary.tier.priority ? 'GRATIS (Prioritas)' : 'GRATIS')
    : formatRupiah(summary.shippingFinal);
  document.getElementById('modal-shipping').textContent = shippingText;
  document.getElementById('modal-grand-total').textContent = formatRupiah(summary.grandTotal);

  // Render ordered items list
  const orderedItems = PRODUCTS.filter((p) => (state.cart[p.id] || 0) > 0);
  const itemsContainer = document.getElementById('modal-items-list');
  itemsContainer.innerHTML = orderedItems.map((p) => {
    const qty = state.cart[p.id];
    const netPrice = Math.round(qty * p.basePrice * (1 - summary.tier.discountRate));
    return `
      <div class="flex items-start justify-between gap-2">
        <span><strong>${qty}x</strong> ${p.shortName}</span>
        <span class="font-semibold text-slate-900 tabular-nums shrink-0">${formatRupiah(netPrice)}</span>
      </div>
    `;
  }).join('');

  // Build plain-text receipt for clipboard & WhatsApp
  const receiptText = buildReceiptText({
    orderCode,
    orderedItems,
    cart: state.cart,
    summary,
    tierSummaryText,
    shippingText,
    paymentMethod,
    nama,
    wa,
    kota,
    alamat,
  });

  state.lastReceiptText = receiptText;

  // WhatsApp deep link
  document.getElementById('modal-wa-link').setAttribute('href', buildWhatsAppUrl(receiptText));

  // Show modal
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

/**
 * Menutup modal konfirmasi pesanan.
 */
export function closeOrderModal() {
  const modalEl = document.getElementById('order-modal');
  modalEl.classList.add('hidden');
  modalEl.classList.remove('flex');
}

/**
 * Memasang listener tombol tutup, klik backdrop, dan tombol "Salin Ringkasan".
 */
export function initOrderModal() {
  const modalEl = document.getElementById('order-modal');

  document.getElementById('close-modal-btn').addEventListener('click', closeOrderModal);
  modalEl.addEventListener('click', (event) => {
    if (event.target === modalEl) closeOrderModal();
  });

  // Copy receipt using execCommand('copy') for reliable iFrame compatibility
  document.getElementById('copy-summary-btn').addEventListener('click', () => {
    try {
      const tempTextarea = document.createElement('textarea');
      tempTextarea.value = state.lastReceiptText;
      tempTextarea.setAttribute('readonly', '');
      tempTextarea.style.position = 'fixed';
      tempTextarea.style.left = '-9999px';
      document.body.appendChild(tempTextarea);
      tempTextarea.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(tempTextarea);

      if (copied) {
        showToast('Ringkasan pesanan berhasil disalin!', '📋');
      } else {
        showToast('Gagal menyalin otomatis, silakan lanjut ke WhatsApp.', 'ℹ️');
      }
    } catch (err) {
      showToast('Silakan klik tombol Lanjut ke WhatsApp.', 'ℹ️');
    }
  });
}

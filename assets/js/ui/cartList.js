import { BASE_UNIT_PRICE } from '../config/pricing.js';
import { PRODUCTS } from '../config/products.js';
import { formatRupiah } from '../core/format.js';
import { state } from '../core/state.js';
import { buildBottleSvg } from './bottleSvg.js';

/**
 * Render daftar item di keranjang + heading qty + pill tier aktif.
 *
 * @param {object} summary hasil calculateSummary()
 */
export function renderCartItems(summary) {
  const { totalQty, tier } = summary;
  const headingEl = document.getElementById('cart-heading');
  const pillEl = document.getElementById('active-tier-pill');
  const listEl = document.getElementById('cart-items-list');
  const errEl = document.getElementById('cart-error-msg');

  headingEl.querySelector('span').textContent = `Keranjang Anda — ${totalQty} Botol`;

  // Update active tier badge styling
  pillEl.textContent = tier.pillLabel;
  if (tier.discountRate > 0) {
    pillEl.className = 'text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors';
  } else {
    pillEl.className = 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 transition-colors';
  }

  if (totalQty > 0) {
    errEl.classList.add('hidden');
  }

  const activeProducts = PRODUCTS.filter((p) => (state.cart[p.id] || 0) > 0);

  if (activeProducts.length === 0) {
    listEl.innerHTML = `
      <div class="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center animate-fadeSlideUp">
        <p class="text-[13.5px] font-bold text-slate-700">Keranjang Anda masih kosong</p>
        <p class="text-[12px] text-slate-500 mt-1">Tambahkan Decrant untuk mulai mengaktifkan diskon hingga 25%.</p>
        <button
          type="button"
          data-action="quick-restore"
          class="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563eb] hover:bg-blue-700 text-white text-[12.5px] font-bold shadow-xs transition cursor-pointer"
        >
          + Tambah Decrant Brightening
        </button>
      </div>
    `;
    return;
  }

  const effectiveUnitPrice = Math.round(BASE_UNIT_PRICE * (1 - tier.discountRate));

  listEl.innerHTML = activeProducts.map((product) => {
    const qty = state.cart[product.id];
    const lineNormal = qty * product.basePrice;
    const lineDiscounted = Math.round(lineNormal * (1 - tier.discountRate));
    const hasDiscount = tier.discountRate > 0;

    return `
      <div class="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-xs transition hover:border-blue-200 animate-fadeSlideUp">
        <div class="flex items-start gap-3">
          <!-- SVG Bottle Thumbnail -->
          ${buildBottleSvg(product.theme)}

          <!-- Product Info & Controls -->
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h4 class="text-[13.5px] font-extrabold text-[#1b365d] leading-snug">
                  ${product.name}
                </h4>
                <p class="text-[11px] text-slate-500 leading-snug mt-0.5">
                  ${product.subtitle}
                </p>
              </div>
            </div>

            <!-- Stock Status -->
            <div class="mt-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700">
              <span class="w-2 h-2 rounded-full bg-[#10b981] ring-2 ring-emerald-100"></span>
              <span>Stok Tersedia</span>
            </div>

            <!-- Bottom Row: Quantity Stepper + Live Line Pricing -->
            <div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
              <!-- Quantity Stepper -->
              <div class="inline-flex items-center gap-1 bg-slate-100 rounded-full p-1 border border-slate-200/80">
                <button
                  type="button"
                  data-action="dec"
                  data-id="${product.id}"
                  aria-label="Kurangi jumlah ${product.shortName}"
                  class="w-7 h-7 rounded-full bg-white hover:bg-red-50 hover:text-red-600 text-slate-700 font-extrabold text-[15px] flex items-center justify-center shadow-xs transition cursor-pointer"
                >
                  ${qty === 1 ? '×' : '−'}
                </button>
                <span class="min-w-[26px] text-center text-[13.5px] font-extrabold text-slate-900 tabular-nums">
                  ${qty}
                </span>
                <button
                  type="button"
                  data-action="inc"
                  data-id="${product.id}"
                  aria-label="Tambah jumlah ${product.shortName}"
                  class="w-7 h-7 rounded-full bg-[#2563eb] hover:bg-blue-700 text-white font-extrabold text-[15px] flex items-center justify-center shadow-xs transition cursor-pointer"
                >
                  +
                </button>
              </div>

              <!-- Dynamic Line-Item Price -->
              <div class="text-right">
                <div class="flex items-baseline justify-end gap-1.5 flex-wrap">
                  ${hasDiscount ? `<span class="text-[11.5px] text-slate-400 line-through tabular-nums">${formatRupiah(lineNormal)}</span>` : ''}
                  <span class="text-[14.5px] font-extrabold text-slate-900 tabular-nums">${formatRupiah(lineDiscounted)}</span>
                </div>
                <p class="text-[10.5px] font-medium ${hasDiscount ? 'text-emerald-700' : 'text-slate-400'} tabular-nums">
                  ${formatRupiah(effectiveUnitPrice)} / botol
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

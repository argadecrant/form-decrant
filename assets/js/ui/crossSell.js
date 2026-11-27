import { BASE_UNIT_PRICE } from '../config/pricing.js';
import { PRODUCTS } from '../config/products.js';
import { formatRupiah } from '../core/format.js';
import { getTierForQty } from '../core/pricing.js';
import { state } from '../core/state.js';
import { buildBottleSvg } from './bottleSvg.js';

/**
 * Render kartu cross-sell "tambah varian lain" untuk menaikkan tier diskon.
 *
 * @param {object} summary hasil calculateSummary()
 */
export function renderCrossSell(summary) {
  const { totalQty } = summary;
  const container = document.getElementById('cross-sell-list');

  // Calculate the tier that will be unlocked if user adds +1 bottle
  const nextQty = totalQty + 1;
  const nextTier = getTierForQty(nextQty);
  const projectedUnitPrice = Math.round(BASE_UNIT_PRICE * (1 - nextTier.discountRate));

  // Build dynamic incentive badge text for cross-sell cards
  let incentiveText = 'Harga Promo';
  if (nextQty === 2) {
    incentiveText = 'Buka Diskon 12%!';
  } else if (nextQty === 3) {
    incentiveText = 'Buka 18% + Gratis Ongkir!';
  } else if (nextQty === 4) {
    incentiveText = 'Buka Diskon 22%!';
  } else if (nextQty === 5) {
    incentiveText = 'Buka 25% + Prioritas!';
  } else if (nextQty > 5) {
    incentiveText = 'Hemat Maksimal 25%!';
  }

  // Prioritize showing variants not yet in cart; if all 3 are in cart, allow 1-tap mix booster for other variants
  const notInCart = PRODUCTS.filter((p) => (state.cart[p.id] || 0) === 0);
  const listToRender = notInCart.length > 0 ? notInCart : PRODUCTS.filter((p) => p.id !== 'brightening');

  const headerNotice = notInCart.length === 0
    ? `<p class="text-[11.5px] text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200/80 rounded-xl px-3 py-2 mb-2">
        Semua varian sudah ada di keranjang! Tambah 1 botol lagi untuk hemat lebih besar:
      </p>`
    : '';

  container.innerHTML = headerNotice + listToRender.map((product) => {
    const showStrikethrough = nextTier.discountRate > 0;
    return `
      <div class="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-3 flex items-center gap-3 transition hover:bg-white hover:border-blue-200">
        ${buildBottleSvg(product.theme)}
        <div class="flex-1 min-w-0">
          <span class="inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200/70">
            ${incentiveText}
          </span>
          <h4 class="text-[12.5px] font-extrabold text-[#1b365d] leading-snug mt-1">
            ${product.name}
          </h4>
          <p class="text-[10.5px] text-slate-500 leading-snug mt-0.5 line-clamp-2">
            ${product.subtitle}
          </p>
          <div class="mt-1.5 flex items-baseline gap-1.5">
            ${showStrikethrough ? `<span class="text-[11px] text-slate-400 line-through tabular-nums">${formatRupiah(product.basePrice)}</span>` : ''}
            <span class="text-[13px] font-extrabold text-slate-900 tabular-nums">${formatRupiah(projectedUnitPrice)}</span>
          </div>
        </div>
        <button
          type="button"
          data-action="add-cross"
          data-id="${product.id}"
          class="shrink-0 px-3 py-2 rounded-xl bg-[#2563eb] hover:bg-blue-700 active:scale-95 text-white text-[11.5px] font-extrabold tracking-wide shadow-xs transition cursor-pointer"
        >
          TAMBAH +
        </button>
      </div>
    `;
  }).join('');
}

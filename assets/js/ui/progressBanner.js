import { DISCOUNT_TIERS } from '../config/pricing.js';

/**
 * Render banner hijau: headline, nudge, progress bar, dan 5 node milestone.
 *
 * @param {object} summary hasil calculateSummary()
 */
export function renderProgressBanner(summary) {
  const { totalQty, tier } = summary;
  const headlineEl = document.getElementById('progress-headline');
  const nudgeEl = document.getElementById('progress-nudge');
  const fillEl = document.getElementById('progress-fill');
  const nodesEl = document.getElementById('progress-nodes');

  headlineEl.textContent = tier.headline;
  nudgeEl.textContent = tier.nudge;

  // Calculate fill percentage across 5 nodes (0%, 0% at qty 1, 25% at qty 2, 50% at qty 3, 75% at qty 4, 100% at qty 5+)
  const clampedQty = Math.min(Math.max(totalQty, 0), 5);
  const fillPct = clampedQty <= 1 ? 0 : ((clampedQty - 1) / 4) * 100;
  fillEl.style.width = `${fillPct}%`;

  // Render the 5 milestone circular badges
  nodesEl.innerHTML = DISCOUNT_TIERS.map((node) => {
    const isReached = totalQty >= node.minQty;
    const isCurrent = tier.level === node.level;
    const circleClasses = isReached
      ? `bg-[#f97316] text-white border-2 border-orange-200 shadow-[0_0_0_3px_rgba(249,115,22,0.28)] ${isCurrent ? 'animate-tierPop' : ''}`
      : 'bg-white text-slate-600 border-2 border-emerald-900/15';

    const extraBadgeHtml = node.extraTag
      ? `<span class="mt-1 inline-block text-[8.5px] leading-tight font-extrabold px-1.5 py-0.5 rounded-full ${
          isReached ? 'bg-orange-500/30 text-orange-100 border border-orange-300/40' : 'bg-white/15 text-emerald-100'
        }">${node.extraTag}</span>`
      : `<span class="mt-1 inline-block text-[8.5px] leading-tight font-semibold text-emerald-100/80">${node.minQty}${node.minQty === 5 ? '+' : ''} Btl</span>`;

    return `
      <div class="flex flex-col items-center">
        <div class="w-[46px] h-[46px] rounded-full flex flex-col items-center justify-center leading-none transition-all duration-300 ${circleClasses}">
          <span class="text-[11px] font-extrabold tracking-tight">${node.nodeTop}</span>
          <span class="text-[8.5px] font-bold uppercase opacity-95 mt-0.5">${node.nodeBottom}</span>
        </div>
        ${extraBadgeHtml}
      </div>
    `;
  }).join('');
}

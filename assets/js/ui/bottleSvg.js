/**
 * Membuat thumbnail SVG botol Decrant (inline) sesuai tema tiap varian.
 *
 * @param {{bg: string, border: string, cap: string, accent: string, badge: string}} theme
 * @returns {string}
 */
export function buildBottleSvg(theme) {
  return `
    <svg viewBox="0 0 64 76" class="w-12 h-14 shrink-0" aria-hidden="true">
      <rect x="2" y="2" width="60" height="72" rx="12" fill="${theme.bg}" stroke="${theme.border}" stroke-width="1.2" />
      <!-- Cap -->
      <rect x="21" y="10" width="22" height="15" rx="4" fill="${theme.cap}" />
      <rect x="24" y="12.5" width="3" height="10" rx="1.5" fill="#ffffff" opacity="0.22" />
      <!-- Neck -->
      <rect x="20" y="24" width="24" height="3" rx="1" fill="#94a3b8" />
      <!-- Bottle Body -->
      <rect x="18" y="27" width="28" height="39" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1" />
      <!-- Accent Label -->
      <rect x="19.5" y="34" width="25" height="6" rx="1.5" fill="${theme.cap}" />
      <rect x="19.5" y="42" width="25" height="15" rx="1.5" fill="${theme.bg}" />
      <text x="32" y="48.5" text-anchor="middle" font-size="4.4" font-weight="800" fill="${theme.cap}" font-family="Plus Jakarta Sans, sans-serif">DECRANT</text>
      <rect x="23" y="51.5" width="18" height="3.2" rx="1.5" fill="${theme.accent}" />
    </svg>
  `;
}

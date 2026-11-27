/**
 * Helper format mata uang Rupiah.
 * Contoh: formatRupiah(174000) -> "Rp 174.000"
 *
 * @param {number} amount
 * @returns {string}
 */
export function formatRupiah(amount) {
  const rounded = Math.round(amount);
  return 'Rp ' + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

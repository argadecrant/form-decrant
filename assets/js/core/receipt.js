import { STORE } from '../config/store.js';
import { formatRupiah } from './format.js';

/**
 * Membuat kode pesanan acak, contoh: "DEC-482913".
 *
 * @returns {string}
 */
export function buildOrderCode() {
  return STORE.orderPrefix + '-' + Math.floor(100000 + Math.random() * 900000);
}

/**
 * Menyusun teks struk pesanan (plain text) untuk clipboard & WhatsApp.
 *
 * @param {object} data
 * @returns {string}
 */
export function buildReceiptText({
  orderCode,
  orderedItems,
  cart,
  summary,
  tierSummaryText,
  shippingText,
  paymentMethod,
  nama,
  wa,
  kota,
  alamat,
}) {
  const itemsPlain = orderedItems.map((p) => `- ${cart[p.id]}x ${p.name}`).join('\n');

  return [
    `Halo Admin ${STORE.brandName}, saya ingin konfirmasi pesanan *#${orderCode}*:`,
    '',
    '*Rincian Produk:*',
    itemsPlain,
    `Total Botol: ${summary.totalQty} Botol`,
    `Promo Aktif: ${tierSummaryText}`,
    summary.totalSavings > 0 ? `Total Hemat: ${formatRupiah(summary.totalSavings)}` : null,
    `Ongkos Kirim: ${shippingText}`,
    `*Total Pembayaran: ${formatRupiah(summary.grandTotal)}*`,
    `Metode Pembayaran: ${paymentMethod}`,
    '',
    '*Data Pengiriman:*',
    `Nama: ${nama}`,
    `WhatsApp: ${wa}`,
    `Kota/Kecamatan: ${kota}`,
    `Alamat: ${alamat}`,
  ]
    .filter((line) => line !== null)
    .join('\n');
}

/**
 * Membuat deep link WhatsApp berisi teks pesanan yang sudah di-encode.
 *
 * @param {string} text
 * @returns {string}
 */
export function buildWhatsAppUrl(text) {
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

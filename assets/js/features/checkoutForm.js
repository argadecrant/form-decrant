import { calculateSummary } from '../core/pricing.js';
import { clearFieldError, setFieldError } from '../ui/formFeedback.js';
import { openOrderModal } from '../ui/orderModal.js';
import { showToast } from '../ui/toast.js';

/**
 * Validasi form checkout + submit → buka modal konfirmasi pesanan.
 * Aturan validasi identik dengan versi inline sebelumnya:
 * nama ≥ 2 char, WhatsApp ≥ 9 digit, kota ≥ 3 char, alamat ≥ 8 char.
 */
export function initCheckoutForm() {
  const formEl = document.getElementById('checkout-form');
  const namaInput = document.getElementById('input-nama');
  const waInput = document.getElementById('input-wa');
  const kotaInput = document.getElementById('input-kota');
  const alamatInput = document.getElementById('input-alamat');
  const waWrapper = document.getElementById('wa-wrapper');

  // Sanitize WhatsApp input to digits only and strip leading 0 or 62 convenience
  waInput.addEventListener('input', () => {
    let digits = waInput.value.replace(/\D/g, '');
    if (digits.startsWith('0')) digits = digits.slice(1);
    waInput.value = digits.slice(0, 14);
    clearFieldError(waInput, 'err-wa', waWrapper);
  });

  [
    { el: namaInput, errId: 'err-nama' },
    { el: kotaInput, errId: 'err-kota' },
    { el: alamatInput, errId: 'err-alamat' },
  ].forEach(({ el, errId }) => {
    el.addEventListener('input', () => clearFieldError(el, errId));
  });

  formEl.addEventListener('submit', (event) => {
    event.preventDefault();

    const summary = calculateSummary();
    let firstInvalidEl = null;

    // Validate cart
    const cartErr = document.getElementById('cart-error-msg');
    if (summary.totalQty <= 0) {
      cartErr.classList.remove('hidden');
      firstInvalidEl = document.getElementById('cart-section');
    } else {
      cartErr.classList.add('hidden');
    }

    // Validate Nama
    const nama = namaInput.value.trim();
    if (nama.length < 2) {
      setFieldError(namaInput, 'err-nama');
      if (!firstInvalidEl) firstInvalidEl = namaInput;
    } else {
      clearFieldError(namaInput, 'err-nama');
    }

    // Validate WhatsApp
    const waDigits = waInput.value.replace(/\D/g, '');
    if (waDigits.length < 9) {
      setFieldError(waInput, 'err-wa', waWrapper);
      if (!firstInvalidEl) firstInvalidEl = waInput;
    } else {
      clearFieldError(waInput, 'err-wa', waWrapper);
    }

    // Validate Kota
    const kota = kotaInput.value.trim();
    if (kota.length < 3) {
      setFieldError(kotaInput, 'err-kota');
      if (!firstInvalidEl) firstInvalidEl = kotaInput;
    } else {
      clearFieldError(kotaInput, 'err-kota');
    }

    // Validate Alamat
    const alamat = alamatInput.value.trim();
    if (alamat.length < 8) {
      setFieldError(alamatInput, 'err-alamat');
      if (!firstInvalidEl) firstInvalidEl = alamatInput;
    } else {
      clearFieldError(alamatInput, 'err-alamat');
    }

    if (firstInvalidEl) {
      firstInvalidEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (typeof firstInvalidEl.focus === 'function') {
        setTimeout(() => firstInvalidEl.focus(), 300);
      }
      showToast('Mohon lengkapi data yang masih kosong.', '⚠️');
      return;
    }

    // Gather payment method & open confirmation modal
    const selectedPaymentEl = formEl.querySelector('input[name="payment"]:checked');
    const paymentMethod = selectedPaymentEl ? selectedPaymentEl.value : 'QRIS';

    openOrderModal({
      nama,
      wa: '+62 ' + waDigits,
      kota,
      alamat,
      paymentMethod,
      summary,
    });
  });
}

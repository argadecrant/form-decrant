/**
 * Styling kartu metode pembayaran (border biru + background lembut)
 * mengikuti radio yang sedang terpilih.
 */
export function initPaymentMethodStyling() {
  const paymentGroup = document.getElementById('payment-options');
  paymentGroup.addEventListener('change', (event) => {
    if (event.target.name !== 'payment') return;
    const cards = paymentGroup.querySelectorAll('.payment-card');
    cards.forEach((card) => {
      const radio = card.querySelector('input[type="radio"]');
      if (radio && radio.checked) {
        card.className = 'payment-card flex items-center justify-between gap-2 p-3.5 rounded-2xl border-2 border-[#2563eb] bg-blue-50/60 cursor-pointer transition hover:border-blue-400';
      } else {
        card.className = 'payment-card flex items-center justify-between gap-2 p-3.5 rounded-2xl border border-slate-200 bg-white cursor-pointer transition hover:border-blue-300';
      }
    });
  });
}

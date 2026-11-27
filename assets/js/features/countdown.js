import { state } from '../core/state.js';

/**
 * Countdown urgensi promo, mulai dari 02:51.
 * Saat habis, timer berhenti dan teks status diganti peringatan.
 */
export function startCountdown() {
  const minEl = document.getElementById('timer-min');
  const secEl = document.getElementById('timer-sec');
  const statusEl = document.getElementById('timer-status');

  function paintTimer() {
    const mins = Math.floor(state.countdownSeconds / 60);
    const secs = state.countdownSeconds % 60;
    minEl.textContent = String(mins).padStart(2, '0');
    secEl.textContent = String(secs).padStart(2, '0');
  }

  paintTimer();

  const intervalId = setInterval(() => {
    if (state.countdownSeconds > 0) {
      state.countdownSeconds -= 1;
      paintTimer();
    } else {
      clearInterval(intervalId);
      statusEl.textContent = 'Waktu promo hampir berakhir — segera selesaikan pesanan Anda!';
      statusEl.classList.add('text-red-600', 'font-bold');
    }
  }, 1000);
}

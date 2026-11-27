import { state } from '../core/state.js';

/**
 * Toast non-blocking (auto-hide 2.8 detik).
 *
 * @param {string} message
 * @param {string} [icon]
 */
export function showToast(message, icon = '🎉') {
  const container = document.getElementById('toast-container');
  const msgEl = document.getElementById('toast-message');
  const iconEl = document.getElementById('toast-icon');
  if (!container || !msgEl || !iconEl) return;

  msgEl.textContent = message;
  iconEl.textContent = icon;
  container.classList.remove('hidden');

  if (state.toastTimeoutId) clearTimeout(state.toastTimeoutId);
  state.toastTimeoutId = setTimeout(() => {
    container.classList.add('hidden');
  }, 2800);
}

/**
 * Feedback error inline untuk field form.
 */

/**
 * Tandai field (atau wrapper-nya) sebagai error dan tampilkan pesan.
 *
 * @param {HTMLElement} inputEl
 * @param {string} errId
 * @param {HTMLElement|null} [wrapperEl]
 */
export function setFieldError(inputEl, errId, wrapperEl = null) {
  const target = wrapperEl || inputEl;
  target.classList.remove('border-slate-300');
  target.classList.add('border-red-500', 'ring-2', 'ring-red-100');
  const errEl = document.getElementById(errId);
  if (errEl) errEl.classList.remove('hidden');
}

/**
 * Bersihkan state error pada field dan sembunyikan pesannya.
 *
 * @param {HTMLElement} inputEl
 * @param {string} errId
 * @param {HTMLElement|null} [wrapperEl]
 */
export function clearFieldError(inputEl, errId, wrapperEl = null) {
  const target = wrapperEl || inputEl;
  target.classList.remove('border-red-500', 'ring-2', 'ring-red-100');
  target.classList.add('border-slate-300');
  const errEl = document.getElementById(errId);
  if (errEl) errEl.classList.add('hidden');
}

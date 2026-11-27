# DECRANT Checkout Page

Halaman pemesanan satu-layar (landing → keranjang → checkout → konfirmasi WhatsApp)
dengan **diskon otomatis** berdasarkan total botol di keranjang.

Proyek ini hasil refactor dari satu file `index.html` monolitik menjadi struktur
multi-file tanpa mengubah tampilan, teks, maupun perilakunya.

---

## 1. Cara Menjalankan

Karena memakai **ES Modules**, halaman **tidak bisa** dibuka langsung dengan
double-click (`file://`) — browser akan memblokir `import` karena CORS.

Jalankan local server dari folder proyek:

```bash
# Opsi 1 — Node (tanpa install apa pun)
npx serve .

# Opsi 2 — Python
python -m http.server 5500
```

Lalu buka `http://localhost:3000` (serve) atau `http://localhost:5500` (python).

> Kalau tetap dibuka via `file://`, halaman akan menampilkan banner peringatan
> kuning di bagian atas sebagai pengingat.

---

## 2. Struktur Proyek

```
.
├─ index.html                    # Markup saja: struktur + kelas Tailwind
├─ README.md
├─ backup/
│  └─ index.monolith.html        # File asli sebelum dipecah (referensi/diff)
└─ assets/
   ├─ css/
   │  └─ app.css                 # Style global di luar utility Tailwind
   └─ js/
      ├─ tailwind.config.js      # Design token + keyframes (CLASSIC script)
      ├─ main.js                 # Entry point: init listener + render awal
      ├─ config/
      │  ├─ pricing.js           # Harga satuan, ongkir, 5 tier diskon
      │  ├─ products.js          # Katalog 3 varian + tema SVG botol
      │  └─ store.js             # Nama brand, nomor WhatsApp admin, prefix kode
      ├─ core/
      │  ├─ state.js             # State global (cart, timer, flag UI)
      │  ├─ format.js            # formatRupiah()
      │  ├─ pricing.js           # getTierForQty() + calculateSummary()
      │  ├─ receipt.js           # Kode pesanan, teks struk, deep link wa.me
      │  └─ render.js            # renderAll() — orkestrator re-render
      ├─ ui/
      │  ├─ bottleSvg.js         # Thumbnail SVG botol per varian
      │  ├─ toast.js             # showToast()
      │  ├─ progressBanner.js    # Banner hijau + 5 node milestone
      │  ├─ cartList.js          # Daftar item keranjang
      │  ├─ crossSell.js         # Kartu "tambah varian lain"
      │  ├─ orderSummary.js      # Blok ringkasan pesanan
      │  ├─ orderModal.js        # Modal konfirmasi + salin struk
      │  └─ formFeedback.js      # setFieldError() / clearFieldError()
      └─ features/
         ├─ cartActions.js       # Stepper qty + cross-sell (event delegation)
         ├─ paymentMethod.js     # Styling kartu metode pembayaran
         ├─ countdown.js         # Timer urgensi 02:51
         └─ checkoutForm.js      # Validasi form + submit
```

### Alur data

```
config/pricing.js  ──► core/pricing.js (calculateSummary) ──► core/render.js
config/products.js ──►        ▲                                  │
core/state.js      ───────────┘                                  ▼
                        ui/progressBanner · cartList · crossSell · orderSummary
```

`calculateSummary()` adalah **satu-satunya sumber kebenaran** nominal rupiah.
Setiap perubahan keranjang memanggil `renderAll()`, yang me-render ulang
4 bagian tersebut sekaligus.

---

## 3. Yang Paling Sering Diubah

| Ingin mengubah | File |
| --- | --- |
| Harga satuan / ongkir normal | `assets/js/config/pricing.js` |
| Besaran diskon & milestone tier | `assets/js/config/pricing.js` (`DISCOUNT_TIERS`) |
| Nama varian, subjudul, warna tema | `assets/js/config/products.js` |
| **Nomor WhatsApp admin** | `assets/js/config/store.js` |
| Jumlah stok maks per varian | `assets/js/features/cartActions.js` (batas 20) |
| Durasi countdown | `assets/js/core/state.js` (`countdownSeconds`) |
| Teks / layout / kelas Tailwind | `index.html` |
| Animasi & warna brand Tailwind | `assets/js/tailwind.config.js` |


---

## 4. Catatan Teknis Penting

1. **`tailwind.config.js` wajib classic script**, bukan module, dan dimuat
   *setelah* `cdn.tailwindcss.com`. Kalau dijadikan module (`type="module"`),
   eksekusinya tertunda sehingga `animate-tierPop` / `animate-toastSlide`
   tidak terdaftar saat halaman pertama kali dirender.
2. **Tidak ada `@apply` di `app.css`.** Play CDN tidak meng-compile CSS
   eksternal. Semua utility tetap ditulis langsung di markup/JS.
3. **SVG botol hero tetap inline di `index.html`** karena memakai font
   "Plus Jakarta Sans" di dalam `<text>`; kalau dipindah ke file JS, font bisa
   belum siap saat SVG disuntikkan.
4. **State harus tetap satu objek.** `state.js` di-import sebagai shared
   reference (bukan di-copy), supaya `lastTierLevel` dan `toastTimeoutId`
   konsisten antar modul.
5. Kelas Tailwind yang dibuat dari string JS (misalnya `bg-[#f97316]` di
   `progressBanner.js`) tetap ter-generate karena Play CDN memantau DOM.

---

## 5. Perilaku yang Tidak Berubah (Baseline)

| Total botol | Tier | Diskon | Ongkir | Total |
| --- | --- | --- | --- | --- |
| 1 | 1 | 0% | Rp 15.000 | **Rp 174.000** |
| 2 | 2 | 12% | Rp 15.000 | **Rp 294.840** |
| 3 | 3 | 18% | GRATIS | **Rp 391.140** |
| 4 | 4 | 22% | GRATIS | **Rp 496.080** |
| 5+ | 5 | 25% | GRATIS + Prioritas | **Rp 596.250** |

- Toast hanya muncul saat tier **naik** (tidak saat turun).
- Kode pesanan format `DEC-xxxxxx`.
- Validasi form: nama ≥ 2 char, WhatsApp ≥ 9 digit, kota ≥ 3 char, alamat ≥ 8 char.
- Input WhatsApp otomatis membuang non-digit dan `0` di depan, maks 14 digit.

---

## 6. Known Issues (belum diperbaiki — di luar scope refactor)

- `shadow-xs` dan `backdrop-blur-xs` bukan kelas Tailwind v3 → tidak berefek.
- Banner diskon mengklaim harga promo hangus saat timer habis, tetapi harga
  tidak benar-benar berubah setelah countdown selesai.
- `normalSubtotal` memakai `BASE_UNIT_PRICE`, sedangkan line item memakai
  `product.basePrice` → berpotensi beda kalau harga per varian dibedakan.
- Modal belum punya focus-trap / handler tombol `Esc`.
- `aria-live="polite"` pada timer membuat screen reader "berbicara" tiap detik.

---

## 7. Dev Helper

Di console browser tersedia handle debug:

```js
DECRANT.state;           // state saat ini
DECRANT.calculateSummary();
DECRANT.updateQuantity('brightening', 1);
DECRANT.getTierForQty(5);
DECRANT.renderAll();
```

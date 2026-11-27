/**
 * Tailwind Design Tokens & Custom Animations
 * ------------------------------------------------------------------
 * Dimuat sebagai CLASSIC script (bukan module) SETELAH cdn.tailwindcss.com,
 * karena butuh global `tailwind` yang disediakan Play CDN.
 * Kalau dimuat sebagai module (deferred), animasi tierPop/toastSlide
 * bisa telat terdaftar dan efeknya hilang.
 */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        decrant: {
          navy: '#1b365d',
          blue: '#2563eb',
          emerald: '#1e6b52',
          trust: '#10b981',
          cta: '#15803d',
          orange: '#ea580c',
          backdrop: '#eef2f6',
        },
      },
      keyframes: {
        tierPop: {
          '0%': { transform: 'scale(0.85)' },
          '55%': { transform: 'scale(1.14)' },
          '100%': { transform: 'scale(1)' },
        },
        fadeSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        toastSlide: {
          '0%': { opacity: '0', transform: 'translate(-50%, 16px)' },
          '100%': { opacity: '1', transform: 'translate(-50%, 0)' },
        },
      },
      animation: {
        tierPop: 'tierPop 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        fadeSlideUp: 'fadeSlideUp 0.25s ease-out',
        toastSlide: 'toastSlide 0.25s ease-out',
      },
    },
  },
};

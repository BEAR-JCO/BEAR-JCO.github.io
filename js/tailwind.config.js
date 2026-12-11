// Configuración de Tailwind (CDN): fuentes y paleta del portafolio
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        canvas: '#0B0F17',
        surface: '#111827',
        surfaceHover: '#161F33',
        borderSubtle: '#1F2937',
      }
    }
  }
}

# CV web — Gerardo Aguilar Barrera

Sitio personal de CV. React 19 + Vite + Tailwind CSS 4 + Framer Motion.

## Desarrollo

```bash
npm install
npm run dev      # servidor local en http://localhost:5173
npm run lint
npm run build
```

## Diseño

- **Centro de mando oscuro** sobre `#05070d` con acento cian y esmeralda / morado de apoyo; verde, ámbar y rojo se reservan para estados.
- **Liquid glass** solo en lo que flota: barra de navegación, menú móvil, ventanas y el botón flotante.
  Las tarjetas son sólidas. La refracción (`src/lib/liquidGlass.js`) funciona en navegadores Chromium;
  en el resto, y con `prefers-reduced-transparency`, queda un cristal esmerilado solo con CSS.
- **Fuentes alojadas en el sitio** (Space Grotesk, Inter y JetBrains Mono vía `@fontsource`): no se pide nada a Google.
- Respeta `prefers-reduced-motion` y `prefers-reduced-transparency`; foco visible y navegación por teclado.

## Seguridad del repositorio

Este repositorio es público. No subas `.env`, llaves, códigos de recuperación, PDFs del CV (llevan teléfono)
ni documentos internos de trabajo; el `.gitignore` ya cubre los casos comunes. El teléfono se deja fuera del sitio a propósito.

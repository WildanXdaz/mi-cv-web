// La curva principal del diseño: empieza rápido y frena con suavidad (--ease-go en el CSS).
export const EASE_GO = [0.16, 1, 0.3, 1]

// Las tarjetas de una rejilla entran con 45 ms entre una y otra, hasta 180 ms.
export function staggerDelay(index) {
  return Math.min(index * 0.045, 0.18)
}

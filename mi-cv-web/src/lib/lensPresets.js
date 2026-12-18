// Valores del cristal para cada pieza que flota. Son constantes de módulo para que
// los hooks que dependen de ellas no vuelvan a crear la lente en cada render.

// Barra superior
export const LENS_BAR = Object.freeze({
  bezel: 28, thickness: 0.65, scale: 90, blur: 2, saturation: 9, brightness: 0.75, light: -60,
})

// Menú móvil y botones flotantes pequeños
export const LENS_SHEET = Object.freeze({
  bezel: 15, thickness: 0.65, scale: 70, blur: 2, saturation: 9, brightness: 0.75, light: -60,
})

// Ventanas (el bisel es más ancho porque la superficie es grande)
export const LENS_WINDOW = Object.freeze({
  bezel: 42, thickness: 0.65, scale: 110, blur: 2, saturation: 9, brightness: 0.75, light: -60,
})

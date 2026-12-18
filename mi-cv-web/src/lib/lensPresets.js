// Valores del cristal para cada pieza que flota. Son constantes de módulo para que
// los hooks que dependen de ellas no vuelvan a crear la lente en cada render.

// Barra superior (el bisel llega a la mitad de su alto)
export const LENS_BAR = Object.freeze({
  bezel: 28, thickness: 0.9, scale: 170, blur: 1, saturation: 12, brightness: 0.95, light: -60,
})

// Menú móvil
export const LENS_SHEET = Object.freeze({
  bezel: 15, thickness: 0.9, scale: 120, blur: 1, saturation: 12, brightness: 0.95, light: -60,
})

// Botón flotante circular de 48 px
export const LENS_FAB = Object.freeze({
  bezel: 24, thickness: 0.9, scale: 130, blur: 1, saturation: 12, brightness: 0.95, light: -60,
})

// Ventanas (el borde de cristal visible mide --vv-canto)
export const LENS_WINDOW = Object.freeze({
  bezel: 50, thickness: 0.9, scale: 190, blur: 1, saturation: 12, brightness: 0.95, light: -60,
})

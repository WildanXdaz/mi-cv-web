// Liquid glass: vidrio que dobla lo que tiene detrás (no solo lo desenfoca).
//
// Técnica: backdrop-filter con un filtro SVG que combina un mapa de desplazamiento
// (el borde curvo actúa como lente, índice de refracción 1.5, ley de Snell) y un mapa
// de luz (filo blanco a 1-2 px del borde). Solo los navegadores Chromium aceptan
// url(#filtro) dentro de backdrop-filter; en el resto queda el esmerilado de CSS,
// que siempre está definido en .glass. La lente solo mejora; si falla, nada se rompe.

const SVG_NS = 'http://www.w3.org/2000/svg'
const MAX_PIXELS = 1_200_000
const PROFILE_STEPS = 256
const REFRACTION_INDEX = 1.5

let host = null
let counter = 0

function getHost() {
  if (host && host.isConnected) return host
  host = document.createElementNS(SVG_NS, 'svg')
  host.setAttribute('width', '0')
  host.setAttribute('height', '0')
  host.setAttribute('aria-hidden', 'true')
  host.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none'
  document.body.appendChild(host)
  return host
}

export function supportsRefraction() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false
  if (window.matchMedia?.('(prefers-reduced-transparency: reduce)').matches) return false
  if (!globalThis.CSS?.supports?.('backdrop-filter', 'blur(1px)')) return false
  const ua = navigator.userAgent
  // Chrome, Edge, Brave y Opera; todos los navegadores de iPhone/iPad usan WebKit.
  return /\bChrome\/\d+/.test(ua) && !/iPhone|iPad|iPod/.test(ua)
}

// Cuánto se desplaza cada punto del borde, de 0 a 1, según su profundidad dentro del bisel.
// Curva del borde: y = (1 - (1 - x)^4)^(1/4) (squircle convexo).
function buildProfile(thickness) {
  const height = (t) => Math.pow(1 - Math.pow(1 - t, 4), 0.25)
  const profile = new Float32Array(PROFILE_STEPS + 1)
  const eps = 1 / (PROFILE_STEPS * 4)
  const base = 0.25 // grosor mínimo de vidrio bajo el borde, en unidades de bisel
  let max = 0
  for (let i = 0; i <= PROFILE_STEPS; i++) {
    const t = i / PROFILE_STEPS
    const t0 = Math.max(0, t - eps)
    const t1 = Math.min(1, t + eps)
    const slope = thickness * ((height(t1) - height(t0)) / (t1 - t0))
    const incident = Math.atan(slope)
    const refracted = Math.asin(Math.sin(incident) / REFRACTION_INDEX)
    const path = thickness * height(t) + base
    const value = path * Math.tan(incident - refracted)
    profile[i] = value
    if (value > max) max = value
  }
  if (max > 0) for (let i = 0; i <= PROFILE_STEPS; i++) profile[i] /= max
  return profile
}

function buildMaps(width, height, radius, o, pixelScale) {
  const W = Math.max(1, Math.round(width * pixelScale))
  const H = Math.max(1, Math.round(height * pixelScale))
  const r = Math.min(radius, width / 2, height / 2) * pixelScale
  const bezel = Math.max(1, Math.min(o.bezel, Math.min(width, height) / 2) * pixelScale)
  const rim = 1.6 * pixelScale
  const profile = buildProfile(o.thickness)

  const lightRad = (o.light * Math.PI) / 180
  const lx = Math.cos(lightRad)
  const ly = Math.sin(lightRad)

  const disp = new ImageData(W, H)
  const spec = new ImageData(W, H)
  const dd = disp.data
  const sd = spec.data
  const cx = W / 2
  const cy = H / 2
  const hx = W / 2 - r
  const hy = H / 2 - r

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4
      const px = x + 0.5
      const py = y + 0.5
      const qx = Math.abs(px - cx) - hx
      const qy = Math.abs(py - cy) - hy
      const ox = Math.max(qx, 0)
      const oy = Math.max(qy, 0)
      const outside = Math.hypot(ox, oy)
      // Distancia al borde, hacia dentro: -(sdf de un rectángulo redondeado).
      const d = Math.max(0, -(outside + Math.min(Math.max(qx, qy), 0) - r))

      dd[i] = 128
      dd[i + 1] = 128
      dd[i + 2] = 128
      dd[i + 3] = 255
      if (d >= bezel && d >= rim) continue

      const sx = px < cx ? -1 : 1
      const sy = py < cy ? -1 : 1
      let nx
      let ny
      if (outside > 0) {
        nx = (sx * ox) / outside
        ny = (sy * oy) / outside
      } else if (qx > qy) {
        nx = sx
        ny = 0
      } else {
        nx = 0
        ny = sy
      }

      if (d < bezel) {
        // El punto muestra lo que hay más hacia dentro: desplazamiento a lo largo de la normal interior.
        const m = profile[Math.min(PROFILE_STEPS, Math.floor((d / bezel) * PROFILE_STEPS))]
        dd[i] = 128 - 127 * m * nx
        dd[i + 1] = 128 - 127 * m * ny
      }

      if (d < rim) {
        const facing = Math.abs(nx * lx + ny * ly) // ilumina el borde hacia la luz y el opuesto
        const fall = 1 - d / rim
        const a = o.brightness * Math.pow(facing, 1.4) * fall * fall
        sd[i] = 255
        sd[i + 1] = 255
        sd[i + 2] = 255
        sd[i + 3] = Math.round(255 * Math.min(1, a))
      }
    }
  }
  return { W, H, disp, spec }
}

function imageToDataUrl(imageData) {
  const canvas = document.createElement('canvas')
  canvas.width = imageData.width
  canvas.height = imageData.height
  canvas.getContext('2d').putImageData(imageData, 0, 0)
  return canvas.toDataURL('image/png')
}

/**
 * Aplica la lente a un elemento (una capa vacía con border-radius) y la mantiene al día
 * cuando cambia de tamaño. Devuelve { active, destroy }.
 */
export function applyLens(el, options) {
  const o = {
    bezel: 24,
    thickness: 0.5,
    scale: 70,
    blur: 1,
    saturation: 6,
    brightness: 0.4,
    light: -60,
    ...options,
  }

  if (!supportsRefraction()) return { active: false, destroy() {} }

  const id = `glass-lens-${++counter}`
  const filter = document.createElementNS(SVG_NS, 'filter')
  filter.setAttribute('id', id)
  filter.setAttribute('filterUnits', 'userSpaceOnUse')
  filter.setAttribute('primitiveUnits', 'userSpaceOnUse')
  filter.setAttribute('color-interpolation-filters', 'sRGB')

  const blur = document.createElementNS(SVG_NS, 'feGaussianBlur')
  blur.setAttribute('in', 'SourceGraphic')
  blur.setAttribute('stdDeviation', String(o.blur))
  blur.setAttribute('result', 'blur')

  const dispImg = document.createElementNS(SVG_NS, 'feImage')
  dispImg.setAttribute('preserveAspectRatio', 'none')
  dispImg.setAttribute('result', 'disp')

  const displace = document.createElementNS(SVG_NS, 'feDisplacementMap')
  displace.setAttribute('in', 'blur')
  displace.setAttribute('in2', 'disp')
  displace.setAttribute('scale', String(o.scale))
  displace.setAttribute('xChannelSelector', 'R')
  displace.setAttribute('yChannelSelector', 'G')
  displace.setAttribute('result', 'refracted')

  const sat = document.createElementNS(SVG_NS, 'feColorMatrix')
  sat.setAttribute('in', 'refracted')
  sat.setAttribute('type', 'saturate')
  sat.setAttribute('values', String(1 + o.saturation * 0.08))
  sat.setAttribute('result', 'sat')

  const specImg = document.createElementNS(SVG_NS, 'feImage')
  specImg.setAttribute('preserveAspectRatio', 'none')
  specImg.setAttribute('result', 'spec')

  const blend = document.createElementNS(SVG_NS, 'feBlend')
  blend.setAttribute('in', 'spec')
  blend.setAttribute('in2', 'sat')
  blend.setAttribute('mode', 'screen')

  filter.append(blur, dispImg, displace, sat, specImg, blend)
  getHost().appendChild(filter)

  let key = ''
  let applied = false
  let frame = 0
  let destroyed = false

  const render = () => {
    frame = 0
    if (destroyed) return
    const w = el.offsetWidth
    const h = el.offsetHeight
    if (w < 4 || h < 4) return

    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const pixelScale = Math.min(dpr, Math.sqrt(MAX_PIXELS / (w * h)))
    const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
    const nextKey = [w, h, radius, pixelScale.toFixed(2)].join('|')
    if (nextKey === key) return // no reasignar el mismo href: parpadea
    key = nextKey

    const maps = buildMaps(w, h, radius, o, pixelScale)
    const dispUrl = imageToDataUrl(maps.disp)
    const specUrl = imageToDataUrl(maps.spec)

    filter.setAttribute('x', '0')
    filter.setAttribute('y', '0')
    filter.setAttribute('width', String(w))
    filter.setAttribute('height', String(h))
    for (const img of [dispImg, specImg]) {
      img.setAttribute('x', '0')
      img.setAttribute('y', '0')
      img.setAttribute('width', String(w))
      img.setAttribute('height', String(h))
    }
    dispImg.setAttribute('href', dispUrl)
    specImg.setAttribute('href', specUrl)

    if (!applied) {
      el.style.setProperty('backdrop-filter', `url(#${id})`)
      el.style.setProperty('-webkit-backdrop-filter', `url(#${id})`)
      el.dataset.lens = 'active'
      applied = true
    }
  }

  const schedule = () => {
    if (frame || destroyed) return
    frame = requestAnimationFrame(render)
  }

  const observer = new ResizeObserver(schedule)
  observer.observe(el)
  schedule()

  return {
    get active() {
      return applied
    },
    destroy() {
      destroyed = true
      if (frame) cancelAnimationFrame(frame)
      observer.disconnect()
      el.style.removeProperty('backdrop-filter')
      el.style.removeProperty('-webkit-backdrop-filter')
      delete el.dataset.lens
      filter.remove()
    },
  }
}

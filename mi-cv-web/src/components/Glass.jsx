import { useRef } from 'react'
import { useLiquidGlass } from '../hooks/useLiquidGlass'

// Capa de cristal vacía. Va como primer hijo de un contenedor que tenga su propio
// orden de capas (position + z-index o isolation: isolate) y su border-radius.
// Ningún ancestro del cristal debe llevar opacity, filter, mask ni backdrop-filter.
function Glass({ variant, lens }) {
  const ref = useRef(null)
  useLiquidGlass(ref, lens)
  return <div ref={ref} aria-hidden="true" className={`glass glass-layer ${variant}`} />
}

export default Glass

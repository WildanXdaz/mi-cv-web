import { useLayoutEffect } from 'react'
import { applyLens } from '../lib/liquidGlass'

// useLayoutEffect para que la pieza aparezca desde el principio con su lente.
// El cristal es decorativo: cualquier error se ignora y queda el esmerilado de CSS.
export function useLiquidGlass(ref, options) {
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !options) return undefined
    let lens = null
    try {
      lens = applyLens(el, options)
    } catch {
      lens = null
    }
    return () => lens?.destroy()
  }, [ref, options])
}

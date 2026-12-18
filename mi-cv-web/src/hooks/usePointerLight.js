import { useCallback, useRef } from 'react'

// Escribe la posición del cursor en --lx / --ly del elemento, una vez por cuadro,
// para que un brillo siga al cursor. Solo en dispositivos que pueden apuntar sin tocar.
export function usePointerLight() {
  const frame = useRef(0)

  return useCallback((event) => {
    if (event.pointerType && event.pointerType !== 'mouse') return
    const el = event.currentTarget
    const { clientX, clientY } = event
    if (frame.current) return
    frame.current = requestAnimationFrame(() => {
      frame.current = 0
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--lx', `${clientX - rect.left}px`)
      el.style.setProperty('--ly', `${clientY - rect.top}px`)
    })
  }, [])
}

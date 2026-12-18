import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import Glass from './Glass'
import { LENS_WINDOW } from '../lib/lensPresets'

const EXIT_MS = 200
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

/**
 * Ventana de cristal. Se cierra con la X, con Escape o con un clic fuera (al presionar,
 * para que seleccionar texto y soltar fuera no la cierre). Mantiene el foco dentro y lo
 * devuelve a quien la abrió. Se mantiene montada mientras dura la animación de salida.
 */
function Modal({ open, onClose, title, children }) {
  const titleId = useId()
  const cardRef = useRef(null)
  const closeRef = useRef(onClose)
  const [mounted, setMounted] = useState(open)

  useEffect(() => {
    closeRef.current = onClose
  })

  if (open && !mounted) setMounted(true)

  useEffect(() => {
    if (open || !mounted) return undefined
    const timer = setTimeout(() => setMounted(false), prefersReducedMotion() ? 0 : EXIT_MS)
    return () => clearTimeout(timer)
  }, [open, mounted])

  useEffect(() => {
    if (!open) return undefined
    const card = cardRef.current
    const previous = document.activeElement
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    card?.focus()

    const onKey = (event) => {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        event.preventDefault()
        closeRef.current()
        return
      }
      if (event.key !== 'Tab' || !card) return
      const items = [...card.querySelectorAll(FOCUSABLE)]
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      root.style.overflow = overflow
      previous?.focus?.()
    }
  }, [open])

  if (!mounted) return null

  return createPortal(
    <div
      className="modal"
      data-state={open ? 'open' : 'closed'}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        ref={cardRef}
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
      >
        <Glass variant="glass-window" lens={LENS_WINDOW} />
        <div className="modal-head">
          <h3 id={titleId} className="font-display text-[17px] font-bold leading-snug tracking-[-0.01em] text-t1">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            title="Cerrar"
            className="-mr-1 -mt-1 grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-lg text-t3d transition-colors hover:bg-white/5 hover:text-t1"
          >
            <X size={18} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>,
    document.body,
  )
}

export default Modal

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Glass from './Glass'
import { LENS_SHEET } from '../lib/lensPresets'

// Botón flotante de cristal. Aparece y desaparece solo con transform + visibility:
// animar la opacidad del contenedor apagaría el cristal.
function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      className="fab"
      data-visible={visible}
      tabIndex={visible ? 0 : -1}
      aria-label="Volver arriba"
      title="Volver arriba"
      onClick={() => window.scrollTo({ top: 0 })}
    >
      <Glass variant="glass-sheet" lens={LENS_SHEET} />
      <ArrowUp size={18} strokeWidth={1.8} aria-hidden="true" className="relative drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]" />
    </button>
  )
}

export default BackToTop

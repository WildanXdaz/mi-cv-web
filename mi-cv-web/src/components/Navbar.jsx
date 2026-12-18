import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Glass from './Glass'
import { LENS_BAR, LENS_SHEET } from '../lib/lensPresets'
import { useActiveSection } from '../hooks/useActiveSection'
import { usePointerLight } from '../hooks/usePointerLight'

const LINKS = [
  { id: 'top', label: 'Perfil' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'seguridad', label: 'Seguridad' },
  { id: 'educacion', label: 'Educación' },
  { id: 'certificaciones', label: 'Certificaciones' },
  { id: 'habilidades', label: 'Stack' },
  { id: 'contacto', label: 'Contacto' },
]
const IDS = LINKS.map((l) => l.id)

function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(IDS)
  const onPointerMove = usePointerLight()

  // Escape cierra el menú móvil
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  // Al pasar a escritorio el menú móvil debe quedar cerrado
  useEffect(() => {
    const query = window.matchMedia('(min-width: 900px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return (
    <>
      <header className="bar" onPointerMove={onPointerMove}>
        <Glass variant="glass-bar" lens={LENS_BAR} />
        <nav
          aria-label="Principal"
          className="flex min-h-[var(--bar-h)] items-center justify-between gap-3 px-3 nav:px-4"
        >
          <a href="#top" className="flex items-center gap-3 rounded-lg" aria-label="Gerardo Aguilar, inicio">
            <span className="grid h-[34px] w-[34px] place-items-center rounded-[10px] border border-a/30 bg-bg/70 font-display text-[13px] font-bold tracking-tight text-a2">
              GA
            </span>
            <span className="inline font-display text-[15px] font-bold tracking-[-0.01em] text-t1 nav:hidden min-[1180px]:inline">
              Gerardo<span className="text-cyan-400">.</span>Aguilar
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 nav:flex">
            {LINKS.map((link) => {
              const isActive = active === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative block rounded-[10px] px-3 py-2 text-[13px] font-medium transition-colors duration-200 ${
                      isActive ? 'text-a2' : 'bg-bg/30 text-t2 hover:text-t1'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 rounded-[10px] bg-a/12 ring-1 ring-a/30"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </a>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="grid h-[38px] w-[38px] cursor-pointer place-items-center rounded-[10px] border border-bd2 bg-s2/70 text-t1 nav:hidden"
          >
            {open ? <X size={17} strokeWidth={1.8} aria-hidden="true" /> : <Menu size={17} strokeWidth={1.8} aria-hidden="true" />}
          </button>
        </nav>
        <span className="bar-light" aria-hidden="true" />
      </header>

      {open && <button type="button" tabIndex={-1} aria-hidden="true" className="sheet-backdrop nav:hidden" onClick={() => setOpen(false)} />}
      <div id="menu-movil" className="sheet nav:hidden" data-open={open}>
        <Glass variant="glass-sheet" lens={LENS_SHEET} />
        <ul className="relative flex flex-col gap-1 p-2">
          {LINKS.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  aria-current={isActive ? 'true' : undefined}
                  className={`block rounded-[10px] px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'bg-a/12 text-a2 ring-1 ring-a/30' : 'text-t2 hover:bg-white/5 hover:text-t1'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </>
  )
}

export default Navbar

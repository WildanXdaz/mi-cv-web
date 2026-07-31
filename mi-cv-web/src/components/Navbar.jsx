import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#top', label: 'Sobre mí' },
  { href: '#educacion', label: 'Educación' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#certificaciones', label: 'IA & Claude' },
  { href: '#habilidades', label: 'Stack' },
  { href: '#contacto', label: 'Contacto' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6">
        <nav
          className={`flex items-center justify-between rounded-2xl border transition-all duration-500 px-5 py-3 ${
            scrolled
              ? 'bg-slate-950/70 border-slate-700/60 backdrop-blur-xl shadow-lg shadow-black/30'
              : 'bg-transparent border-transparent'
          }`}
        >
          <a href="#top" className="font-display text-lg font-bold text-slate-100 tracking-tight">
            Gerardo<span className="text-cyan-400">.</span>Aguilar
          </a>

          <div className="hidden md:flex items-center gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-cyan-300 rounded-lg hover:bg-white/5 transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
            className="md:hidden text-slate-300 p-2 rounded-lg hover:bg-white/5"
          >
            <span className="block w-5 h-0.5 bg-current mb-1.5" />
            <span className="block w-5 h-0.5 bg-current mb-1.5" />
            <span className="block w-5 h-0.5 bg-current" />
          </button>
        </nav>

        {open && (
          <div className="md:hidden mt-3 rounded-2xl border border-slate-700/60 bg-slate-950/90 backdrop-blur-xl p-3 flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-cyan-300 rounded-lg hover:bg-white/5 transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar

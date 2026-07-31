import { motion } from 'framer-motion'

const STACK_PILLS = ['Hardening', 'Redes LAN/WAN', 'AWS', 'VMware', 'Fortinet', 'Python', 'n8n', 'React']

function Hero() {
  return (
    <section id="top" className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-32 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="max-w-3xl text-center"
      >
        <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold tracking-widest uppercase mb-8 border border-emerald-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          Disponible para proyectos
        </span>

        <h1 className="font-display text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 mb-4 tracking-tight leading-[1.05]">
          Gerardo Aguilar
        </h1>

        <p className="text-slate-400 text-sm md:text-base font-mono tracking-wide mb-6">
          Ingeniero en Sistemas Computacionales · Instituto Tecnológico de Morelia
        </p>

        <p className="text-xl md:text-2xl font-display text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 font-semibold mb-8">
          Seguridad de Infraestructura · Automatización · Desarrollo con IA
        </p>

        <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Próximo a egresar, con especialización en <strong className="text-slate-200 font-semibold">Seguridad en
          Infraestructura y Servicios</strong>: hardening de servidores, administración de redes y protección de
          sistemas. Complemento este perfil con experiencia práctica en entornos <strong className="text-slate-200 font-semibold">AWS</strong> y
          virtualización con <strong className="text-slate-200 font-semibold">VMware</strong>, automatización con
          <strong className="text-slate-200 font-semibold"> Python, Bash y n8n</strong>, y desarrollo web con
          <strong className="text-slate-200 font-semibold"> React, Vite y Tailwind</strong>.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {STACK_PILLS.map((item) => (
            <span
              key={item}
              className="px-3 py-1.5 rounded-full text-xs font-mono font-medium text-slate-300 bg-white/5 border border-white/10 backdrop-blur-sm"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#experiencia"
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-slate-950 font-bold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/40 hover:-translate-y-0.5"
          >
            Ver mi experiencia
          </a>
          <a
            href="#contacto"
            className="px-8 py-3 bg-white/5 hover:bg-white/10 text-slate-200 font-bold rounded-xl border border-white/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
          >
            Contactarme
          </a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1, duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 text-slate-500 text-xs font-mono tracking-widest uppercase"
      >
        Scroll ↓
      </motion.div>
    </section>
  )
}

export default Hero

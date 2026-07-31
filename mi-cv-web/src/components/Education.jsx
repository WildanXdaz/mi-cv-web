import { motion } from 'framer-motion'
import { GraduationCap, ShieldCheck, Network } from 'lucide-react'

const FORMACION = [
  {
    range: '2022 — 2024',
    title: 'Ingeniería en Sistemas Computacionales',
    place: 'Instituto Tecnológico de Morelia',
  },
  {
    range: '2024 — 2025',
    title: 'Especialidad en Seguridad en Infraestructura y Servicios',
    place: 'Instituto Tecnológico de Morelia',
  },
]

const PROYECTOS = [
  {
    icon: ShieldCheck,
    color: 'emerald',
    range: '2024 — Presente',
    title: 'Implementación de Seguridad y Hardening',
    subtitle: 'Hardening de Servidores / Seguridad en Servicios',
    points: [
      'Configuración y aseguramiento de servidores para minimizar vulnerabilidades (hardening).',
      'Implementación de políticas de seguridad en servicios de red y auditoría de sistemas.',
    ],
  },
  {
    icon: Network,
    color: 'cyan',
    range: '2023 — 2024',
    title: 'Gestión y Administración de Redes',
    subtitle: 'Conmutación y Enrutamiento / Administración de Redes',
    points: [
      'Diseño y configuración de topologías de red LAN/WAN con protocolos de enrutamiento.',
      'Seguridad básica en switches y routers, monitoreo de tráfico y optimización de recursos.',
    ],
  },
]

const COLOR_MAP = {
  cyan: { text: 'text-cyan-400', chip: 'bg-cyan-500/10 border-cyan-500/20' },
  emerald: { text: 'text-emerald-400', chip: 'bg-emerald-500/10 border-emerald-500/20' },
}

function Education() {
  return (
    <section id="educacion" className="relative max-w-6xl mx-auto px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-emerald-400 font-mono text-sm tracking-widest uppercase">Formación</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold mt-3 text-slate-100">Educación</h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-slate-200 font-bold mb-6 flex items-center gap-2 text-sm uppercase tracking-wide">
            <GraduationCap size={18} className="text-emerald-400" /> Formación académica
          </h3>

          <div className="relative pl-6 border-l border-slate-700/50 space-y-8">
            {FORMACION.map((item) => (
              <div key={item.title} className="relative">
                <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-emerald-400 ring-4 ring-[#05070d]" />
                <span className="text-xs font-mono text-slate-500">{item.range}</span>
                <h4 className="text-slate-100 font-semibold mt-1">{item.title}</h4>
                <p className="text-slate-400 text-sm mt-1">{item.place}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="space-y-6">
          {PROYECTOS.map((project, i) => {
            const c = COLOR_MAP[project.color]
            const Icon = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white/[0.03] backdrop-blur-xl p-6 rounded-2xl border border-white/10"
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className={`flex items-center justify-center h-9 w-9 rounded-lg border shrink-0 ${c.chip} ${c.text}`}>
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <div>
                    <span className="text-xs font-mono text-slate-500">{project.range}</span>
                    <h4 className="text-slate-100 font-semibold leading-snug">{project.title}</h4>
                    <p className={`text-xs mt-0.5 ${c.text}`}>{project.subtitle}</p>
                  </div>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-400 leading-relaxed pl-12">
                  {project.points.map((point) => (
                    <li key={point} className="list-disc marker:text-slate-600">
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Education

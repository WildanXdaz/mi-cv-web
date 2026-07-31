import { motion } from 'framer-motion'
import { Truck, Factory, Bot, ClipboardList } from 'lucide-react'

const PROJECTS = [
  {
    icon: Truck,
    color: 'cyan',
    title: 'Sistema de Gestión de Flota',
    role: 'Desarrollador · Project Owner',
    stack: ['FastAPI', 'PostgreSQL', 'React'],
    points: [
      'Sustituyó el control manual en Excel de más de 100 unidades y operadores.',
      'Esquema de roles y permisos, auditorías de seguridad y trazabilidad de operaciones.',
      'Sincronización con el ERP NetSuite mediante una arquitectura cache-first.',
      'A partir de auditorías financieras, identifiqué y ayudé a corregir discrepancias en la clasificación de ingresos y datos operativos no capturados.',
    ],
  },
  {
    icon: Factory,
    color: 'emerald',
    title: 'Gestión de Órdenes de Producción',
    role: 'Colaborador de desarrollo',
    stack: ['Modelado de datos', 'Estimación de tiempos'],
    points: [
      'Sistema de órdenes de producción para una planta industrial.',
      'Modelo de estimación de tiempos de entrega calibrado con datos operativos reales.',
    ],
  },
  {
    icon: Bot,
    color: 'purple',
    title: 'Agente de IA para Redes Sociales',
    role: 'Desarrollador de IA aplicada',
    stack: ['LLMs', 'API de Meta', 'Human-in-the-loop'],
    points: [
      'Genera respuestas alineadas a la voz de cada marca mediante modelos de lenguaje (LLMs).',
      'Flujo de aprobación humana antes de publicar, integrado con la API de Meta.',
    ],
  },
]

const COLOR_MAP = {
  cyan: {
    ring: 'border-cyan-500/40',
    text: 'text-cyan-400',
    glow: 'shadow-cyan-500/20',
    dot: 'bg-cyan-400',
    chip: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  },
  emerald: {
    ring: 'border-emerald-500/40',
    text: 'text-emerald-400',
    glow: 'shadow-emerald-500/20',
    dot: 'bg-emerald-400',
    chip: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  },
  purple: {
    ring: 'border-purple-500/40',
    text: 'text-purple-400',
    glow: 'shadow-purple-500/20',
    dot: 'bg-purple-400',
    chip: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  },
}

function ProjectCard({ project, index }) {
  const c = COLOR_MAP[project.color]
  const fromLeft = index % 2 === 0
  const Icon = project.icon

  return (
    <div className="relative md:grid md:grid-cols-2 md:gap-10 items-center">
      <span
        className={`hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 h-4 w-4 rounded-full ${c.dot} ring-4 ring-[#05070d] z-10`}
      />

      <motion.div
        initial={{ opacity: 0, x: fromLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`${fromLeft ? 'md:col-start-1' : 'md:col-start-2 md:row-start-1'}`}
      >
        <div
          className={`bg-white/[0.03] backdrop-blur-xl p-7 rounded-2xl border ${c.ring} shadow-xl ${c.glow} hover:bg-white/[0.06] transition-colors duration-300 ${
            fromLeft ? 'md:mr-6' : 'md:ml-6'
          }`}
        >
          <div className="flex items-center gap-3 mb-1">
            <span className={`flex items-center justify-center h-9 w-9 rounded-lg bg-white/5 border border-white/10 ${c.text}`}>
              <Icon size={18} strokeWidth={2} />
            </span>
            <h3 className="text-lg font-bold text-slate-100">{project.title}</h3>
          </div>
          <p className={`text-xs font-mono tracking-wide mb-4 ${c.text}`}>{project.role}</p>

          <ul className="space-y-2.5 text-sm text-slate-400 leading-relaxed mb-5">
            {project.points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <span className={`mt-1.5 h-1 w-1 rounded-full ${c.dot} shrink-0`} />
                {point}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className={`text-xs font-mono px-2.5 py-1 rounded-md border ${c.chip}`}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function Experience() {
  return (
    <section id="experiencia" className="relative max-w-6xl mx-auto px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-6"
      >
        <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">Grupo Ortiz — Rol Actual</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold mt-3 mb-6 text-slate-100">
          Propiedad técnica de sistemas internos
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Diseño, desarrollo y mantengo sistemas de automatización de misión crítica, trabajando bajo un framework propio
          que exige documentación rigurosa, trazabilidad de errores y verificación constante.
        </p>
      </motion.div>

      <div className="relative mt-20">
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/40 via-slate-700/40 to-purple-500/40" />

        <div className="space-y-14 md:space-y-20">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20 rounded-2xl border border-slate-700/50 bg-white/[0.02] p-8 backdrop-blur-xl"
      >
        <h3 className="text-slate-200 font-bold mb-4 flex items-center gap-2">
          <ClipboardList size={18} className="text-slate-300" /> Forma de trabajo
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          Colaboro activamente en auditorías de infraestructura, documentación de arquitecturas en la nube y proyectos
          freelance de desarrollo web en equipo, con control de versiones colaborativo y verificación constante en cada
          entrega.
        </p>
      </motion.div>
    </section>
  )
}

export default Experience

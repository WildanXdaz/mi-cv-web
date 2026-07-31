import { motion } from 'framer-motion'
import { TerminalSquare, Cpu, Workflow, Sparkles } from 'lucide-react'

const COURSES = [
  {
    icon: TerminalSquare,
    title: 'Claude Code in Action',
    desc: 'Uso avanzado de Claude Code en línea de comandos: arquitectura del agente, gestión de contexto (CLAUDE.md), integración con servidores MCP y GitHub, y extensión mediante hooks.',
    tags: ['CLAUDE.md', 'MCP', 'Hooks', 'GitHub'],
  },
  {
    icon: Cpu,
    title: 'Claude Platform 101',
    desc: 'Desarrollo con la Claude API: estructura de solicitudes, selección de modelo (Opus, Sonnet, Haiku), tool use, servidores MCP y gestión de contexto para agentes.',
    tags: ['Claude API', 'Tool Use', 'Opus/Sonnet/Haiku'],
  },
  {
    icon: Workflow,
    title: 'Claude Code 101',
    desc: 'Agentes de IA para programación: flujo Explore-Plan-Code-Commit, gestión de permisos, subagentes y control determinista del flujo de trabajo.',
    tags: ['Explore-Plan-Code-Commit', 'Subagentes', 'Permisos'],
  },
  {
    icon: Sparkles,
    title: 'Claude 101',
    desc: 'Uso de Claude en el trabajo diario: redacción de instrucciones claras (prompting) y casos de uso comunes para productividad asistida por IA.',
    tags: ['Prompting', 'Productividad'],
  },
]

function CourseCard({ course, index }) {
  const Icon = course.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="group relative rounded-2xl p-px overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/40 via-transparent to-purple-500/40 opacity-40 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative h-full rounded-2xl bg-slate-950/90 backdrop-blur-xl p-7 border border-white/5">
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-orange-500/10 blur-2xl group-hover:bg-orange-500/20 transition-colors duration-500" />

        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400/20 to-purple-400/20 border border-orange-400/20 text-orange-300 mb-5">
          <Icon size={22} strokeWidth={1.8} />
        </div>

        <h3 className="text-slate-100 font-bold text-lg mb-3 leading-snug">{course.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-5">{course.desc}</p>

        <div className="flex flex-wrap gap-2">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 text-slate-400 border border-white/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function Certifications() {
  return (
    <section id="certificaciones" className="relative max-w-6xl mx-auto px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-orange-400 font-mono text-sm tracking-widest uppercase">Anthropic · Claude</span>
        <h2 className="font-display text-3xl md:text-5xl font-bold mt-3 text-slate-100">
          Certificaciones en Inteligencia Artificial
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto leading-relaxed mt-6">
          Formación especializada en el ecosistema Claude, desde el uso diario hasta la construcción de agentes de
          desarrollo con control determinista del flujo de trabajo.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {COURSES.map((course, i) => (
          <CourseCard key={course.title} course={course} index={i} />
        ))}
      </div>
    </section>
  )
}

export default Certifications

import { Cpu, ExternalLink, Sparkles, Tag, TerminalSquare, Users, Workflow } from 'lucide-react'
import { Reveal, SectionHeader } from './ui'
import { staggerDelay } from '../lib/motion'

// Cada nombre enlaza a su credencial verificable.
const COURSES = [
  {
    icon: Users,
    title: 'Introduction to Claude Cowork',
    date: 'Dic 2026',
    href: 'https://academy.claude.com/verify/437c8e6c340ea4208aa1677fd896aa4b',
  },
  {
    icon: Tag,
    title: 'Introduction to Claude Tag',
    date: 'Dic 2026',
    href: 'https://academy.claude.com/verify/255bcc61a412406e23e52737556ce4ed',
  },
  {
    icon: Workflow,
    title: 'Claude Code 101',
    date: 'Dic 2026',
    href: 'https://academy.claude.com/verify/8030b92e076d3f77045799733c62d7f6',
    desc: 'Agentes de IA para programación: flujo Explore-Plan-Code-Commit, gestión de permisos, subagentes y control determinista del flujo de trabajo.',
    tags: ['Subagentes', 'Permisos'],
  },
  {
    icon: TerminalSquare,
    title: 'Claude Code in Action',
    date: 'Jun 2026',
    href: 'https://verify.skilljar.com/c/p6kvhd2eixqj',
    desc: 'Uso avanzado de Claude Code en línea de comandos: arquitectura del agente, gestión de contexto (CLAUDE.md), integración con servidores MCP y GitHub, y extensión mediante hooks.',
    tags: ['CLAUDE.md', 'MCP', 'Hooks', 'GitHub'],
  },
  {
    icon: Cpu,
    title: 'Claude Platform 101',
    date: 'Jun 2026',
    href: 'https://verify.skilljar.com/c/nasdhhme5xdq',
    desc: 'Desarrollo con la Claude API: estructura de solicitudes, selección de modelo (Opus, Sonnet, Haiku), tool use, servidores MCP y gestión de contexto para agentes.',
    tags: ['Claude API', 'Tool Use'],
  },
  {
    icon: Sparkles,
    title: 'Claude 101',
    date: 'Jun 2026',
    href: 'https://verify.skilljar.com/c/za64pw8uptfy',
    desc: 'Uso de Claude en el trabajo diario: redacción de instrucciones claras (prompting) y casos de uso comunes para productividad asistida por IA.',
    tags: ['Prompting', 'Productividad'],
  },
]

function Certifications() {
  return (
    <section id="certificaciones" aria-labelledby="certificaciones-titulo" className="relative px-5 py-10 sm:px-7 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          index="04"
          eyebrow="Anthropic · Claude"
          title="Certificaciones en inteligencia artificial"
          headingId="certificaciones-titulo"
          tone="orange"
        >
          Formación especializada en el ecosistema Claude, desde el uso diario hasta la construcción de agentes de
          desarrollo. Cada certificación enlaza a su credencial verificable.
        </SectionHeader>

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course, i) => {
            const Icon = course.icon
            return (
              <Reveal key={course.title} delay={staggerDelay(i % 3)} className="h-full">
                <article className="pcard pcard-warm h-full">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-orange-400/20 bg-gradient-to-br from-orange-400/20 to-purple-400/20 text-orange-300">
                      <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs text-t3d">Anthropic · {course.date}</span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-t1">
                    {course.title}
                  </h3>

                  {course.desc && <p className="mt-3 text-sm leading-relaxed text-t2">{course.desc}</p>}

                  {course.tags && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {course.tags.map((tag) => (
                        <li key={tag} className="chip">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}

                  <a
                    href={course.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pcard-open mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-[13px] font-semibold text-t1 transition-colors hover:text-orange-300"
                  >
                    Ver credencial
                    <span className="sr-only"> de {course.title} (se abre en una pestaña nueva)</span>
                    <ExternalLink size={14} strokeWidth={1.8} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Certifications

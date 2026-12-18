import { useState } from 'react'
import { ArrowUpRight, ClipboardList, FolderGit2 } from 'lucide-react'
import Modal from './Modal'
import { Badge, Dot, Reveal, SectionHeader } from './ui'
import { staggerDelay } from '../lib/motion'
import { usePointerLight } from '../hooks/usePointerLight'

// Los colores de proyecto solo sirven para distinguir uno de otro; no indican estado.
const PROJECTS = [
  {
    id: 'bruckner',
    name: 'Bruckner OS',
    subtitle: 'Gestión de flota',
    color: '#22D3EE',
    status: { label: 'Piloto en producción', tone: 'green' },
    role: 'Desarrollador · Project Owner',
    featured: true,
    tags: ['FastAPI', 'PostgreSQL', 'React', 'NetSuite', 'LLMs'],
    points: [
      'Sustituyó el control manual en Excel de más de 100 unidades y operadores de una empresa de autotransporte.',
      'Esquema de roles y permisos, auditorías de seguridad y trazabilidad de operaciones; cerca de 300 migraciones de base de datos y una suite de más de 4,000 pruebas automatizadas.',
      'Sincronización con el ERP NetSuite mediante una arquitectura cache-first; cotizador de rutas con casetas y mapa, y gestión de fleteras externas con rentabilidad y KPIs.',
      'Asistente de IA que registra datos conversando, con confirmación de la persona, modo anónimo para datos sensibles y conversaciones cifradas.',
      'A partir de auditorías financieras, identifiqué y ayudé a corregir discrepancias en la clasificación de ingresos y datos operativos no capturados.',
      'Integré el trabajo de otros desarrolladores, desplegué a producción y preparé guías y demos para los usuarios.',
    ],
  },
  {
    id: 'requisiciones',
    name: 'GO Requisiciones',
    subtitle: 'Compras',
    color: '#34D399',
    status: { label: 'En producción', tone: 'green' },
    role: 'Desarrollador · Project Owner',
    tags: ['Hardening', 'Roles y accesos', 'Google Calendar'],
    points: [
      'Plataforma de requisiciones de compra: MVP entregado al 100 % en septiembre de 2026 y en mejora continua.',
      'Hardening de cuentas, sesiones y archivos, con panel de administración de sistemas y niveles de acceso.',
      'Integración de correo y Google Calendar configurable desde el panel.',
    ],
  },
  {
    id: 'observatorio',
    name: 'Observatorio IO',
    subtitle: 'Seguimiento de proyectos',
    color: '#A78BFA',
    status: { label: 'En producción', tone: 'green' },
    role: 'Desarrollador · Project Owner',
    tags: ['MCP', 'API con llaves', 'Claude', 'Reportes'],
    points: [
      'Plataforma interna para dar seguimiento a los proyectos del grupo: tableros, entregables con modelo de avance comprometido, métricas y commits por persona.',
      'Servidor MCP y API con llaves para que agentes de IA (Claude) operen el tablero con los mismos permisos que su usuario.',
      'Reportes ejecutivos para dirección y exportación a CSV, PDF y HTML.',
    ],
  },
  {
    id: 'vocero',
    name: 'Vocero',
    subtitle: 'Agente de IA para redes sociales',
    color: '#60A5FA',
    role: 'Desarrollador de IA aplicada · Project Owner',
    tags: ['LLMs', 'API de Meta', 'Human-in-the-loop'],
    points: [
      'Genera respuestas alineadas a la voz de cinco marcas mediante LLMs, con panel de aprobación humana antes de publicar y módulo de métricas.',
      'Integración con la API de Meta: lectura y publicación de comentarios en Facebook de punta a punta.',
    ],
  },
  {
    id: 'sacos',
    name: 'SACOS 4.0',
    subtitle: 'Órdenes de producción',
    color: '#2DD4BF',
    status: { label: 'Piloto en planta', tone: 'gray' },
    role: 'Colaborador de desarrollo',
    tags: ['NetSuite', 'Planeación', 'Estimación de tiempos'],
    points: [
      'Sistema de órdenes de producción para una planta industrial: planeación semanal, conciliación con NetSuite, almacén, calidad y ventas.',
      'Modelo de estimación de tiempos de entrega calibrado con datos operativos reales.',
    ],
  },
]

const OTROS = [
  { name: 'Cotizador de envíos', text: 'Comparador de fleteras integrado como sección de Bruckner OS.' },
  { name: 'GO Desempeño', text: 'Colaboración en una plataforma de indicadores de desempeño en piloto en planta.' },
  {
    name: 'Estudio web con acceso por roles',
    text: 'Login, roles y bitácora, desplegado en un servidor macOS propio con túnel de Cloudflare.',
  },
]

function ProjectCard({ project, index, onOpen }) {
  const onPointerMove = usePointerLight()
  return (
    <Reveal delay={staggerDelay(index)} className={project.featured ? 'md:col-span-2' : ''}>
      <article className="pcard h-full" onPointerMove={onPointerMove}>
        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
          <div className="flex min-w-0 items-center gap-3">
            <Dot color={project.color} />
            <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.01em] text-t1">
              {project.name}
            </h3>
          </div>
          {project.status && <Badge tone={project.status.tone}>{project.status.label}</Badge>}
        </div>
        <p className="mt-1.5 pl-[22px] text-[13px] text-t3d">{project.subtitle}</p>
        <p className="mt-4 font-mono text-xs tracking-wide text-a2">{project.role}</p>

        <p className="mt-4 text-sm leading-relaxed text-t2">{project.points[0]}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-haspopup="dialog"
          className="pcard-open mt-6 inline-flex cursor-pointer items-center gap-1.5 self-start text-[13px] font-semibold text-t1 transition-colors hover:text-a2"
        >
          Ver detalle
          <span className="sr-only"> de {project.name}</span>
          <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </button>
      </article>
    </Reveal>
  )
}

function ProjectDetail({ project }) {
  if (!project) return null
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="font-mono text-xs tracking-wide text-a2">{project.role}</p>
        {project.status && <Badge tone={project.status.tone}>{project.status.label}</Badge>}
      </div>

      <ul className="mt-5 space-y-3 text-sm leading-relaxed text-t2">
        {project.points.map((point) => (
          <li key={point} className="flex gap-3">
            <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full" style={{ background: project.color }} aria-hidden="true" />
            {point}
          </li>
        ))}
      </ul>

      <ul className="mt-6 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li key={tag} className="chip">
            {tag}
          </li>
        ))}
      </ul>
    </>
  )
}

function Experience() {
  const [selected, setSelected] = useState(null)
  const [open, setOpen] = useState(false)

  const openProject = (project) => {
    setSelected(project)
    setOpen(true)
  }

  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo" className="relative px-5 py-20 sm:px-7 md:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="01" eyebrow="Grupo Ortiz · 2026 — Presente" title="Experiencia profesional" headingId="experiencia-titulo" tone="cyan" />

        <Reveal className="card card-acc mb-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-display text-lg font-semibold tracking-[-0.01em] text-t1">Grupo Ortiz</p>
              <p className="mt-1 text-sm text-t2">Ingeniero de Sistemas · Automatización e IA</p>
            </div>
            <span className="font-mono text-xs text-t3d">2026 — Presente</span>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-t2">
            Owner de cuatro sistemas internos y colaborador en dos más, bajo un framework propio que exige documentación,
            trazabilidad de errores y verificación constante en cada entrega.
          </p>
        </Reveal>

        <div className="grid gap-3.5 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} onOpen={openProject} />
          ))}
        </div>

        <div className="mt-3.5 grid gap-3.5 md:grid-cols-[1.4fr_1fr]">
          <Reveal className="card">
            <h3 className="flex items-center gap-2 font-display text-[15px] font-bold text-t1">
              <FolderGit2 size={17} strokeWidth={1.8} aria-hidden="true" className="text-a2" /> Otros proyectos
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-t2">
              {OTROS.map((item) => (
                <li key={item.name}>
                  <strong className="font-semibold text-t1">{item.name}.</strong> {item.text}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.045} className="card">
            <h3 className="flex items-center gap-2 font-display text-[15px] font-bold text-t1">
              <ClipboardList size={17} strokeWidth={1.8} aria-hidden="true" className="text-a2" /> Forma de trabajo
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-t2">
              Colaboro en auditorías de infraestructura, documentación de arquitecturas en la nube y proyectos de
              desarrollo web en equipo, con control de versiones colaborativo, documentación y verificación constante en
              cada entrega.
            </p>
          </Reveal>
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={selected ? `${selected.name} · ${selected.subtitle}` : ''}>
        <ProjectDetail project={selected} />
      </Modal>
    </section>
  )
}

export default Experience

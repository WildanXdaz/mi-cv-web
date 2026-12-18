import { GraduationCap, Network, ShieldCheck } from 'lucide-react'
import { Reveal, SectionHeader } from './ui'
import { staggerDelay } from '../lib/motion'

const FORMACION = [
  { range: '2024 — 2025', title: 'Especialidad en Seguridad en Infraestructura y Servicios' },
  { range: '2022 — 2024', title: 'Ingeniería en Sistemas Computacionales' },
]

const PROYECTOS = [
  {
    icon: ShieldCheck,
    range: '2025',
    title: 'Implementación de Seguridad y Hardening',
    text: 'Aseguramiento de servidores, políticas de seguridad en servicios de red y auditoría de sistemas.',
  },
  {
    icon: Network,
    range: '2023 — 2024',
    title: 'Gestión y Administración de Redes',
    text: 'Topologías LAN/WAN, enrutamiento, seguridad en switches y routers, y monitoreo de tráfico.',
  },
]

function Education() {
  return (
    <section id="educacion" aria-labelledby="educacion-titulo" className="relative px-5 py-10 sm:px-7 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="03" eyebrow="Formación" title="Educación" headingId="educacion-titulo" tone="emerald" />

        <div className="grid gap-3.5 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="card card-acc">
            <h3 className="flex items-center gap-2 font-display text-[15px] font-bold text-t1">
              <GraduationCap size={17} strokeWidth={1.8} aria-hidden="true" className="text-a2" />
              Instituto Tecnológico de Morelia
            </h3>

            <ol className="relative mt-6 space-y-7 border-l border-bd2 pl-6">
              {FORMACION.map((item) => (
                <li key={item.title} className="relative">
                  <span
                    className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-a2 ring-4 ring-s1"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-xs text-t3d">{item.range}</span>
                  <p className="mt-1 font-semibold leading-snug text-t1">{item.title}</p>
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="grid gap-3.5">
            {PROYECTOS.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal key={p.title} delay={staggerDelay(i + 1)} className="card">
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-a/25 bg-a/10 text-a2">
                      <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-mono text-xs text-t3d">{p.range}</span>
                      <h3 className="mt-0.5 font-display text-base font-semibold leading-snug text-t1">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-t2">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education

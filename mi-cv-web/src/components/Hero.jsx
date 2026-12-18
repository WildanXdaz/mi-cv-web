import { ArrowDown, Languages, MapPin, ShieldCheck, Briefcase } from 'lucide-react'
import { CONTACT } from '../data/contact'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { KPI, Reveal } from './ui'
import { staggerDelay } from '../lib/motion'

const COMPETENCIAS = [
  'Hardening', 'Pentesting web', 'Redes LAN/WAN', 'Fortinet', 'AWS', 'VMware', 'Docker', 'Python',
  'FastAPI', 'PostgreSQL', 'React', 'n8n', 'NetSuite', 'Claude Code', 'MCP', 'LLMs',
]

const KPIS = [
  { label: 'Sistemas como Project Owner', value: 4, sub: 'y colaborador en 2 más' },
  { label: 'Unidades y operadores', value: 100, suffix: '+', sub: 'migrados del control manual en Excel' },
  { label: 'Pruebas automatizadas', value: 4000, suffix: '+', sub: 'en Bruckner OS' },
  { label: 'Certificaciones Anthropic', value: 6, sub: 'con credencial verificable' },
]

function FichaRow({ icon, label, children }) {
  const Icon = icon
  return (
    <div className="flex gap-3 py-3 first:pt-0 last:pb-0">
      <Icon size={16} strokeWidth={1.8} aria-hidden="true" className="mt-0.5 shrink-0 text-a2" />
      <div className="min-w-0">
        <dt className="kpi-label">{label}</dt>
        <dd className="mt-1.5 text-sm leading-snug text-t1">{children}</dd>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section
      id="top"
      className="relative px-5 pb-6 pt-[calc(var(--bar-floor)+2.5rem)] sm:px-7 lg:pt-[calc(var(--bar-floor)+3rem)]"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-bd2 bg-s1/80 py-1.5 pl-3 pr-4 font-mono text-[11px] font-medium tracking-wide text-t2">
              <span className="dot" style={{ '--c': 'var(--color-ve2)' }} aria-hidden="true" />
              Grupo Ortiz · Ingeniero de Sistemas
            </span>
          </Reveal>

          <Reveal delay={0.045}>
            <h1 className="mt-5 font-display text-[length:clamp(2.5rem,5.6vw,4.25rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-t1">
              Gerardo
              <br />
              <span className="bg-gradient-to-r from-a2 to-ve2 bg-clip-text text-transparent">Aguilar Barrera</span>
            </h1>
          </Reveal>

          <Reveal delay={0.09}>
            <p className="mt-4 font-mono text-[13px] tracking-wide text-t2 md:text-sm">
              Ingeniero en Sistemas Computacionales
            </p>
            <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-display text-base font-medium text-t1 md:text-lg">
              <span>Seguridad de Infraestructura</span>
              <span className="text-a" aria-hidden="true">·</span>
              <span>Automatización</span>
              <span className="text-a" aria-hidden="true">·</span>
              <span>Desarrollo con IA</span>
            </p>
          </Reveal>

          <Reveal delay={0.135}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-t2 md:text-[17px]">
              Ingeniero en Sistemas Computacionales con especialidad en{' '}
              <strong className="font-semibold text-t1">Seguridad en Infraestructura y Servicios</strong>. En Grupo Ortiz
              diseño, desarrollo y despliego <strong className="font-semibold text-t1">sistemas internos de automatización que hoy operan en producción</strong>, integrados
              con el ERP <strong className="font-semibold text-t1">NetSuite</strong> y con asistentes de inteligencia
              artificial. Combino hardening, redes y seguridad ofensiva con desarrollo full-stack (FastAPI, PostgreSQL,
              React) y desarrollo con agentes de IA (Claude Code). Trabajo con documentación, trazabilidad y verificación
              constante en cada entrega.
            </p>
          </Reveal>

          <Reveal delay={0.18} className="mt-7 flex flex-wrap gap-3">
            <a href="#experiencia" className="btn btn-prim">
              Ver mi experiencia
              <ArrowDown size={15} strokeWidth={1.8} aria-hidden="true" />
            </a>
            <a href="#contacto" className="btn">
              Contactarme
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-icon"
              aria-label="LinkedIn (se abre en una pestaña nueva)"
              title="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-icon"
              aria-label="GitHub (se abre en una pestaña nueva)"
              title="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.135}>
          <aside className="card card-acc" aria-label="Ficha de perfil">
            <p className="ey mb-5">Ficha</p>
            <dl className="divide-y divide-bd">
              <FichaRow icon={Briefcase} label="Posición actual">
                Ingeniero de Sistemas · Automatización e IA
                <span className="mt-1 block font-mono text-xs text-t3d">Grupo Ortiz · 2026 — Presente</span>
              </FichaRow>
              <FichaRow icon={ShieldCheck} label="Especialidad">
                Seguridad en Infraestructura y Servicios
              </FichaRow>
              <FichaRow icon={MapPin} label="Ubicación">
                {CONTACT.location}
              </FichaRow>
              <FichaRow icon={Languages} label="Idiomas">
                Español <span className="text-t3d">· Nativo</span>
                <br />
                Inglés <span className="text-t3d">· Básico</span>
              </FichaRow>
            </dl>
            <div className="mt-5 border-t border-bd pt-5">
              <p className="kpi-label mb-3">Competencias</p>
              <ul className="flex flex-wrap gap-1.5">
                {COMPETENCIAS.map((c) => (
                  <li key={c} className="chip">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Reveal>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl grid-cols-2 gap-3.5 lg:grid-cols-4">
        {KPIS.map((kpi, i) => (
          <Reveal key={kpi.label} delay={staggerDelay(i)}>
            <KPI {...kpi} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Hero

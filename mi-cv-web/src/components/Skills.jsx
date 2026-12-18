import { BrainCircuit, Cloud, Code2, Languages, ShieldCheck, Workflow } from 'lucide-react'
import { Reveal, SectionHeader } from './ui'
import { staggerDelay } from '../lib/motion'

const GROUPS = [
  {
    icon: Cloud,
    title: 'Cloud e infraestructura',
    items: [
      'AWS (S3, CloudFront, Aurora RDS, Landing Zones)',
      'VMware',
      'Docker',
      'Ubuntu Server',
      'CasaOS',
      'Servidores macOS con túneles de Cloudflare',
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Redes y ciberseguridad',
    items: [
      'Fortinet',
      'Sophos',
      'VPN',
      'DMZ',
      'Redes virtuales (VMnet)',
      'Kali Linux',
      'Tails y Tor',
      'Análisis de rendimiento con Pingdom y GTmetrix',
    ],
  },
  {
    icon: Code2,
    title: 'Desarrollo',
    items: ['Python', 'Bash', 'FastAPI', 'PostgreSQL y SQL', 'React', 'Vite', 'Tailwind CSS', 'Postman', 'Git y GitHub'],
  },
  {
    icon: Workflow,
    title: 'Automatización e integración',
    items: ['n8n (lógica condicional y webhooks)', 'NetSuite', 'API de Meta', 'Google Calendar'],
  },
  {
    icon: BrainCircuit,
    title: 'Inteligencia artificial',
    items: ['Claude Code', 'Claude API', 'Servidores MCP', 'Agentes con LLMs', 'Aprobación humana (human-in-the-loop)'],
  },
]

function Skills() {
  return (
    <section id="habilidades" aria-labelledby="habilidades-titulo" className="relative px-5 py-10 sm:px-7 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="05" eyebrow="Competencias" title="Stack técnico" headingId="habilidades-titulo" />

        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {GROUPS.map((group, i) => {
            const Icon = group.icon
            return (
              <Reveal key={group.title} delay={staggerDelay(i % 3)} className="card">
                <h3 className="flex items-center gap-2.5 font-display text-base font-semibold text-t1">
                  <Icon size={18} strokeWidth={1.8} aria-hidden="true" className="text-a2" />
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )
          })}

          <Reveal delay={staggerDelay(5)} className="card">
            <h3 className="flex items-center gap-2.5 font-display text-base font-semibold text-t1">
              <Languages size={18} strokeWidth={1.8} aria-hidden="true" className="text-a2" />
              Idiomas
            </h3>
            <dl className="mt-4 divide-y divide-bd text-sm">
              <div className="flex items-center justify-between py-2.5 first:pt-0">
                <dt className="text-t1">Español</dt>
                <dd className="font-mono text-xs text-t3d">Nativo</dd>
              </div>
              <div className="flex items-center justify-between py-2.5 last:pb-0">
                <dt className="text-t1">Inglés</dt>
                <dd className="font-mono text-xs text-t3d">Básico</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export default Skills

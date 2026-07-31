import { motion } from 'framer-motion'
import { Cloud, ShieldCheck, Settings2, Code2, Link2, BrainCircuit } from 'lucide-react'

const SKILLS = [
  {
    icon: Cloud,
    color: 'cyan',
    title: 'Cloud & Infraestructura',
    points: [
      'Administración de entornos AWS: S3, CloudFront, Aurora RDS y Landing Zones.',
      'Virtualización de servidores y estaciones con VMware.',
      'Despliegue de servidores propios con Ubuntu Server y CasaOS.',
    ],
  },
  {
    icon: ShieldCheck,
    color: 'emerald',
    title: 'Redes y Ciberseguridad',
    points: [
      'Hardening de servidores y aplicación de políticas de seguridad en servicios de red.',
      'Diseño de topologías LAN/WAN, enrutamiento y seguridad con equipos Fortinet y VPNs.',
      'Redes virtuales (VMnet), zonas desmilitarizadas (DMZ) y firewalls (Sophos).',
      'Auditoría con Tails, Tor y Kali Linux; análisis de rendimiento con Pingdom y GTmetrix.',
    ],
  },
  {
    icon: Settings2,
    color: 'purple',
    title: 'Automatización & Scripting',
    points: [
      'Flujos de trabajo con n8n: lógica condicional, webhooks e integraciones.',
      'Scripts en Python y Bash para procesamiento y validación de datos, desde VS Code.',
      'Despliegue de servicios mediante contenedores Docker.',
    ],
  },
  {
    icon: Code2,
    color: 'cyan',
    title: 'Desarrollo Full-Stack',
    points: [
      'APIs y backends con FastAPI y bases de datos PostgreSQL y SQL.',
      'Interfaces modernas con React, Vite y Tailwind CSS.',
      'Pruebas e integración de APIs con Postman.',
    ],
  },
  {
    icon: Link2,
    color: 'emerald',
    title: 'Integración de Sistemas',
    points: [
      'Sincronización con ERP (NetSuite) mediante arquitectura cache-first.',
      'Esquemas de roles, permisos y auditorías de seguridad en sistemas internos.',
      'Framework propio de desarrollo: documentación, trazabilidad y verificación constante.',
    ],
  },
  {
    icon: BrainCircuit,
    color: 'purple',
    title: 'Inteligencia Artificial Aplicada',
    points: [
      'Agentes de IA basados en LLMs con flujos de aprobación humana.',
      'Integración con la API de Meta para publicación asistida por IA.',
      'Desarrollo agentic con Claude Code y gestión de contexto (CLAUDE.md).',
    ],
  },
]

const COLOR_MAP = {
  cyan: { text: 'text-cyan-400', border: 'hover:border-cyan-500/50', dot: 'bg-cyan-400' },
  emerald: { text: 'text-emerald-400', border: 'hover:border-emerald-500/50', dot: 'bg-emerald-400' },
  purple: { text: 'text-purple-400', border: 'hover:border-purple-500/50', dot: 'bg-purple-400' },
}

function Skills() {
  return (
    <section id="habilidades" className="relative max-w-6xl mx-auto px-6 py-28">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display text-3xl md:text-5xl font-bold text-center mb-16 text-slate-100"
      >
        Stack Técnico
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILLS.map((skill, i) => {
          const c = COLOR_MAP[skill.color]
          const Icon = skill.icon
          return (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`bg-white/[0.03] backdrop-blur-xl p-7 rounded-2xl border border-white/10 ${c.border} transition-colors duration-300 shadow-lg shadow-black/20`}
            >
              <h3 className={`text-lg font-bold mb-4 flex items-center gap-3 ${c.text}`}>
                <Icon size={22} strokeWidth={1.8} /> {skill.title}
              </h3>
              <ul className="space-y-2.5 text-slate-400 text-sm leading-relaxed">
                {skill.points.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className={`mt-1.5 h-1 w-1 rounded-full ${c.dot} shrink-0`} />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default Skills

import { Crosshair, FlaskConical, ScanSearch } from 'lucide-react'
import { KPI, Reveal, SectionHeader } from './ui'
import { staggerDelay } from '../lib/motion'

const MODULOS = [
  'Autenticación', 'Inyección', 'Control de acceso', 'Validación de entradas', 'Sesión', 'Configuración', 'Encadenamiento',
]

const PRACTICAS = [
  {
    icon: ScanSearch,
    title: 'Auditorías y pruebas de penetración',
    text: 'Pruebas de penetración autorizadas a aplicaciones web: reconocimiento pasivo, control de acceso, manejo de sesiones y exposición de configuración, con reporte y evidencia por hallazgo.',
  },
  {
    icon: FlaskConical,
    title: 'Explotación en réplicas de laboratorio',
    text: 'La explotación de hallazgos se demuestra en réplicas de laboratorio, sin afectar los sistemas reales.',
  },
]

const KPIS = [
  { label: 'Módulos de prueba', value: 7, sub: 'del framework propio' },
  { label: 'Pruebas automatizadas', value: 99, sub: 'del propio framework' },
  { label: 'Formatos de reporte', value: 3, sub: 'JSON, SARIF y HTML' },
]

function Security() {
  return (
    <section id="seguridad" aria-labelledby="seguridad-titulo" className="relative px-5 py-10 sm:px-7 md:py-14">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="02" eyebrow="Auditorías · 2026" title="Seguridad ofensiva" headingId="seguridad-titulo" tone="purple" />

        <div className="grid gap-3.5 lg:grid-cols-2">
          <div className="grid gap-3.5">
            {PRACTICAS.map((p, i) => {
              const Icon = p.icon
              return (
                <Reveal key={p.title} delay={staggerDelay(i)} className="card">
                  <div className="flex items-start gap-3.5">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-a/25 bg-a/10 text-a2">
                      <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold leading-snug text-t1">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-t2">{p.text}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={0.09} className="card card-acc">
            <div className="flex items-start gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-a/25 bg-a/10 text-a2">
                <Crosshair size={19} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-semibold leading-snug text-t1">Framework propio en Python</h3>
                <p className="mt-2 text-sm leading-relaxed text-t2">
                  Orquesta pruebas de seguridad con siete módulos, reportes JSON, SARIF y HTML, y 99 pruebas
                  automatizadas.
                </p>
              </div>
            </div>
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {MODULOS.map((m) => (
                <li key={m} className="chip">
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          {KPIS.map((kpi, i) => (
            <Reveal key={kpi.label} delay={staggerDelay(i)}>
              <KPI {...kpi} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Security

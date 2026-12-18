import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { EASE_GO } from '../lib/motion'

export function Reveal({ children, delay = 0, y = 12, className, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: EASE_GO }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

const EYEBROW_TONES = {
  cyan: '#22d3ee',
  emerald: '#34d399',
  purple: '#a78bfa',
  orange: '#fb923c',
}

export function SectionHeader({ index, eyebrow, title, children, headingId, tone = 'cyan' }) {
  return (
    <Reveal className="mb-10 max-w-3xl">
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-[11px] font-medium tracking-widest text-t3d">{index}</span>
        <span className="h-px w-10 bg-bd3" aria-hidden="true" />
        <span className="ey" style={{ '--ey': EYEBROW_TONES[tone] }}>
          {eyebrow}
        </span>
      </div>
      <h2
        id={headingId}
        className="font-display text-[length:clamp(28px,4vw,44px)] font-semibold leading-[1.1] tracking-[-0.02em] text-t1"
      >
        {title}
      </h2>
      {children && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-t2">{children}</p>}
    </Reveal>
  )
}

export function Badge({ tone = 'gray', children }) {
  return <span className={`badge badge-${tone}`}>{children}</span>
}

export function Dot({ color }) {
  return <span className="dot" style={{ '--c': color }} aria-hidden="true" />
}

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return undefined
    const controls = animate(0, to, {
      duration: 0.85,
      ease: EASE_GO,
      onUpdate: (v) => setValue(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, reduce, to])

  const shown = reduce ? to : value
  return (
    <span ref={ref}>
      {shown.toLocaleString('es-MX')}
      {suffix}
    </span>
  )
}

// Cifra con su título. Si el dato no existe, no se inventa un cero.
export function KPI({ label, value, suffix, sub }) {
  return (
    <div className="card !p-5">
      <p className="kpi-label">{label}</p>
      <p className="kpi-val mt-3">
        <CountUp to={value} suffix={suffix} />
      </p>
      {sub && <p className="kpi-sub mt-2">{sub}</p>}
    </div>
  )
}

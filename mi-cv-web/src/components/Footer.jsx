import { Mail, MapPin } from 'lucide-react'
import { CONTACT } from '../data/contact'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import { Reveal, SectionHeader } from './ui'

function Footer() {
  return (
    <footer id="contacto" aria-labelledby="contacto-titulo" className="relative px-5 pb-10 pt-20 sm:px-7 md:pt-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeader index="06" eyebrow="Contacto" title="¿Hablamos?" headingId="contacto-titulo" tone="emerald">
          Si tienes un proyecto de infraestructura, automatización o desarrollo con IA, escríbeme.
        </SectionHeader>

        <Reveal className="card card-acc">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={`mailto:${CONTACT.email}`} className="btn btn-prim">
                <Mail size={16} strokeWidth={1.8} aria-hidden="true" />
                {CONTACT.email}
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
                <LinkedInIcon size={16} />
                LinkedIn
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
              <a href={CONTACT.github} target="_blank" rel="noopener noreferrer" className="btn">
                <GitHubIcon size={16} />
                GitHub
                <span className="sr-only"> (se abre en una pestaña nueva)</span>
              </a>
            </div>
            <p className="flex items-center gap-2 text-sm text-t2">
              <MapPin size={16} strokeWidth={1.8} aria-hidden="true" className="text-a2" />
              {CONTACT.location}
            </p>
          </div>
        </Reveal>

        <p className="mt-10 text-center text-xs text-t3d">
          © {new Date().getFullYear()} {CONTACT.name}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}

export default Footer

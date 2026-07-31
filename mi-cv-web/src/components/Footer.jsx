import { Mail } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

function Footer() {
  return (
    <footer id="contacto" className="relative border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Gerardo Aguilar. Todos los derechos reservados.
        </div>

        <div className="flex items-center gap-6 text-sm font-medium">
          <a
            href="https://github.com/WildanXdaz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors duration-300"
          >
            <GitHubIcon size={18} /> GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/gerardo-aguilar-barrera-"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors duration-300"
          >
            <LinkedInIcon size={18} /> LinkedIn
          </a>

          <a
            href="mailto:laloperzo23@gmail.com"
            className="flex items-center gap-2 text-slate-400 hover:text-emerald-400 transition-colors duration-300"
          >
            <Mail size={18} strokeWidth={1.8} /> laloperzo23@gmail.com
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

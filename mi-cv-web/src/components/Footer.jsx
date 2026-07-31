function Footer() {
  return (
    <footer id="contacto" className="relative border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Gerardo Aguilar. Todos los derechos reservados.
        </div>

        <div className="flex items-center gap-6 text-sm font-medium">
          <a
            href="https://github.com/tu-usuario"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-400 transition-colors duration-300"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/tu-perfil"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-cyan-400 transition-colors duration-300"
          >
            LinkedIn
          </a>

          <a
            href="mailto:laloperzo23@gmail.com"
            className="text-slate-400 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2"
          >
            <span>✉️</span> laloperzo23@gmail.com
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

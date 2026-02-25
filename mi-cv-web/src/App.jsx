function App() {
  return (
    <div className="bg-slate-950 text-slate-300 font-sans selection:bg-cyan-500/30">
      
      {/* 1. SECCIÓN HERO (Tu presentación) */}
      <section className="min-h-screen flex flex-col items-center justify-center p-5">
        <div className="max-w-2xl text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-semibold tracking-wider mb-6 border border-emerald-500/20">
            DISPONIBLE PARA PROYECTOS
          </span>

          <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400 mb-6 tracking-tight">
            Hola, soy Gerardo.
          </h1>

          <p className="text-xl text-slate-400 mb-10 leading-relaxed">
            Estudiante de Ingeniería en Sistemas y Desarrollador Web Freelance. 
            Me especializo en crear landing pages de alto rendimiento, seguras y optimizadas para destacar.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-bold rounded-lg transition-colors duration-300 shadow-lg shadow-cyan-500/30">
              Ver mis proyectos
            </button>
            <button className="px-8 py-3 bg-slate-800 hover:bg-slate-700 text-cyan-400 font-bold rounded-lg border border-slate-700 transition-colors duration-300">
              Contactarme
            </button>
          </div>
          
        </div>
      </section>

      {/* 2. SECCIÓN DE HABILIDADES Y AUDITORÍAS */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
          Experiencia Técnica y Auditorías
        </h2>

        {/* Grid de tarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Tarjeta 1: Auditoría y Rendimiento */}
          <div className="bg-slate-800/40 p-8 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-colors duration-300 shadow-lg shadow-black/20">
            <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-3">
              <span className="text-2xl">⚡</span> Rendimiento y Auditoría Web
            </h3>
            <ul className="space-y-3 text-slate-400 leading-relaxed">
              <li>• Análisis exhaustivo de rendimiento web utilizando herramientas como <strong>Pingdom</strong> y <strong>GTmetrix</strong>.</li>
              <li>• Auditorías de seguridad, evaluaciones de vulnerabilidad y generación de reportes técnicos.</li>
              <li>• Diseño de planes de remediación para optimizar tiempos de carga y proteger la integridad del sitio.</li>
            </ul>
          </div>

          {/* Tarjeta 2: Redes y Ciberseguridad */}
          <div className="bg-slate-800/40 p-8 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-colors duration-300 shadow-lg shadow-black/20">
            <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-3">
              <span className="text-2xl">🛡️</span> Redes y Ciberseguridad
            </h3>
            <ul className="space-y-3 text-slate-400 leading-relaxed">
              <li>• Configuración avanzada de redes virtuales (VMnet) y zonas desmilitarizadas (DMZ).</li>
              <li>• Implementación y administración de firewalls (ej. <strong>Sophos</strong>) y configuración de VPNs.</li>
              <li>• Entornos de navegación segura y auditoría utilizando <strong>Tails</strong>, <strong>Tor</strong> y <strong>Kali Linux</strong>.</li>
            </ul>
          </div>

          {/* Tarjeta 3: Automatización e Integración */}
          <div className="bg-slate-800/40 p-8 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-colors duration-300 shadow-lg shadow-black/20">
            <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-3">
              <span className="text-2xl">⚙️</span> Automatización y APIs
            </h3>
            <ul className="space-y-3 text-slate-400 leading-relaxed">
              <li>• Creación de flujos de trabajo automatizados con <strong>n8n</strong>, implementando lógica condicional y webhooks.</li>
              <li>• Despliegue de servicios y aplicaciones mediante contenedores <strong>Docker</strong>.</li>
              <li>• Integración y pruebas de APIs utilizando <strong>Postman</strong>, además de conexión con bases de datos SQL.</li>
            </ul>
          </div>

          {/* Tarjeta 4: Desarrollo y Servidores */}
          <div className="bg-slate-800/40 p-8 rounded-2xl border border-slate-700/50 hover:border-emerald-500/50 transition-colors duration-300 shadow-lg shadow-black/20">
            <h3 className="text-xl font-bold text-emerald-400 mb-4 flex items-center gap-3">
              <span className="text-2xl">💻</span> Desarrollo y Virtualización
            </h3>
            <ul className="space-y-3 text-slate-400 leading-relaxed">
              <li>• Desarrollo de scripts en <strong>Python</strong> para el procesamiento, validación y comparación de grandes volúmenes de datos JSON.</li>
              <li>• Implementación de servidores personales o en la nube utilizando <strong>Ubuntu Server</strong> y plataformas como <strong>CasaOS</strong>.</li>
              <li>• Dominio en la gestión de máquinas virtuales mediante <strong>VMware</strong> y <strong>VirtualBox</strong>.</li>
            </ul>
          </div>
        </div>
      </section>
      {/* 3. SECCIÓN DE SERVICIOS FREELANCE Y EQUIPO */}
      <section className="bg-slate-800/30 border-y border-slate-800/50 py-20 mt-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            
            {/* Columna Izquierda: Info del equipo */}
            <div className="lg:w-1/2">
              <span className="text-emerald-400 font-semibold tracking-wider text-sm mb-4 block">
                AGENCIA FREELANCE
              </span>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-slate-200">
                Soluciones web para pequeños negocios
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                Trabajo en conjunto con un equipo de <strong className="text-slate-200">3 especialistas</strong> para ofrecer servicios integrales. Nos encargamos de todo el ecosistema digital para que los emprendedores puedan enfocarse en lo más importante: hacer crecer su negocio.
              </p>
              
              {/* Representación visual del equipo */}
              <div className="flex items-center gap-4">
                <div className="flex">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 border-2 border-slate-900 text-xl z-30">🧑‍💻</div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 border-2 border-slate-900 text-xl -ml-4 z-20">👨‍💻</div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-700 border-2 border-slate-900 text-xl -ml-4 z-10">👩‍💻</div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-cyan-500/20 border-2 border-slate-900 text-cyan-400 font-bold -ml-4 z-0">+1</div>
                </div>
                <span className="text-sm text-slate-400 font-medium">Equipo multidisciplinario</span>
              </div>
            </div>

            {/* Columna Derecha: Lista de servicios */}
            <div className="lg:w-1/2 w-full grid gap-5">
              
              <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 transition-colors duration-300">
                <h4 className="text-lg font-bold text-cyan-400 mb-2 flex items-center gap-2">
                  <span>🚀</span> Landing Pages a Medida
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Diseño y desarrollo de páginas de aterrizaje modernas, responsivas y altamente optimizadas para convertir visitantes en clientes reales.
                </p>
              </div>

              <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-700/50 hover:border-emerald-500/50 transition-colors duration-300">
                <h4 className="text-lg font-bold text-emerald-400 mb-2 flex items-center gap-2">
                  <span>📱</span> Integración y Contacto
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Implementación de embudos de contacto efectivos, incluyendo material promocional, enlaces dinámicos y generación de códigos QR para WhatsApp.
                </p>
              </div>

              <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 transition-colors duration-300">
                <h4 className="text-lg font-bold text-cyan-400 mb-2 flex items-center gap-2">
                  <span>📈</span> Estrategia Comercial
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Asesoría en estrategias de precios para servicios digitales y garantía de tiempos de carga ultrarrápidos para asegurar la mejor experiencia de usuario.
                </p>
              </div>

            </div>
          </div>
        </div>
      </section>
      {/* 4. FOOTER (Pie de página y Contacto) */}
      <footer className="border-t border-slate-800/50 py-10 mt-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Copyright y marca personal */}
          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Gerardo. Todos los derechos reservados.
          </div>

          {/* Enlaces de Redes y Contacto */}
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
    </div>
  )
}

export default App
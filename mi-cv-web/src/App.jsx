import { MotionConfig } from 'framer-motion'
import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Security from './components/Security'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Skills from './components/Skills'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'

function App() {
  return (
    // reducedMotion="user": quien pide menos movimiento no ve animaciones de transform ni de layout
    <MotionConfig reducedMotion="user">
      <div className="relative">
        <Background />
        <a
          href="#contenido"
          className="fixed left-4 top-4 z-[200] -translate-y-24 rounded-lg bg-s2 px-4 py-2 text-sm font-semibold text-t1 focus:translate-y-0"
        >
          Saltar al contenido
        </a>
        <Navbar />
        <main id="contenido" tabIndex={-1}>
          <Hero />
          <Experience />
          <Security />
          <Education />
          <Certifications />
          <Skills />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}

export default App

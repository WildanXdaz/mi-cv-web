import Background from './components/Background'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Education from './components/Education'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Skills from './components/Skills'
import Footer from './components/Footer'

function App() {
  return (
    <div className="relative text-slate-300 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      <Background />
      <Navbar />
      <Hero />
      <Education />
      <Experience />
      <Certifications />
      <Skills />
      <Footer />
    </div>
  )
}

export default App

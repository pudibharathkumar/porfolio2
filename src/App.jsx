import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
      root.classList.remove('light')
      document.body.style.backgroundColor = '#030712'
      document.body.style.color = '#f8fafc'
    } else {
      root.classList.remove('dark')
      root.classList.add('light')
      document.body.style.backgroundColor = '#f1f5f9'
      document.body.style.color = '#0f172a'
    }
  }, [isDark])

  const toggleTheme = () => setIsDark((prev) => !prev)

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDark ? 'bg-gray-950 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <Hero isDark={isDark} />
        <About isDark={isDark} />
        <Experience isDark={isDark} />
        <Skills isDark={isDark} />
        <Projects isDark={isDark} />
        <Contact isDark={isDark} />
      </main>
      <Footer />
    </div>
  )
}

export default App

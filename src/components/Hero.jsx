import { ArrowDown, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { motion } from 'framer-motion'

export default function Hero() {

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-3xl animate-blob animation-delay-4000" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(99,102,241,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center z-10 max-w-4xl mx-auto"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-sm font-medium mb-8 animate-pulse-glow">
          <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
          Available for opportunities
        </div>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black text-white mb-6 leading-tight tracking-tight relative">
          <span className="absolute -inset-1 blur-2xl opacity-30 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 -z-10 animate-pulse-glow rounded-full"></span>
          Hi, I'm{' '}
          <span className="shimmer-text">Bharath Kumar</span>{' '}
          <span className="animate-float inline-block origin-bottom-right">👋</span>
        </h1>

        {/* Role */}
        <div className="text-2xl sm:text-3xl font-bold text-slate-300 mb-6">
          <span className="text-indigo-400">Aspiring AI Engineer</span>
        </div>

        {/* Intro */}
        <p className="text-slate-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          I craft modern, high-performance web experiences that blend beautiful
          design with clean, maintainable code. Passionate about turning ideas
          into reality through technology.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-14 relative z-20">
          <button
            onClick={scrollToProjects}
            className="group relative px-8 py-4 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-violet-600 transition-all duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 animate-pulse-glow" />
            <span className="relative text-white flex items-center gap-2">
              View My Projects
            </span>
          </button>
          <button
            onClick={scrollToContact}
            className="px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold text-sm border border-white/10 hover:border-indigo-500/50 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 shadow-lg shadow-black/20"
          >
            Get In Touch
          </button>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4">
          {[
            { icon: <FaGithub size={20} />, href: 'https://github.com/pudibharathkumar', label: 'GitHub' },
            { icon: <FaLinkedin size={20} />, href: 'https://linkedin.com/', label: 'LinkedIn' },
            { icon: <Mail size={20} />, href: 'mailto:bharathkumarp1001@gmail.com', label: 'Email' },
          ].map(({ icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="p-3 rounded-xl bg-white/5 hover:bg-indigo-500/20 text-slate-400 hover:text-indigo-400 border border-white/10 hover:border-indigo-500/30 transition-all duration-300 hover:-translate-y-1"
            >
              {icon}
            </a>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 animate-bounce">
        <ArrowDown size={20} />
      </div>
    </section>
  )
}

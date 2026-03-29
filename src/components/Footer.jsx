import { Mail, Heart } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/5 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div
            className="text-xl font-bold cursor-pointer gradient-text"
            onClick={() => scrollTo('home')}
          >
            &lt;Bharath /&gt;
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {['home', 'about', 'skills', 'projects', 'contact'].map((id) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                className="text-slate-500 hover:text-indigo-400 transition-colors text-sm capitalize"
              >
                {id}
              </button>
            ))}
          </div>

          {/* Social icons */}
          <div className="flex gap-3">
            {[
              { icon: <FaGithub size={18} />, href: 'https://github.com/pudibharathkumar', label: 'GitHub' },
              { icon: <FaLinkedin size={18} />, href: 'https://linkedin.com/', label: 'LinkedIn' },
              { icon: <Mail size={18} />, href: 'mailto:bharathkumarp1001@gmail.com', label: 'Email' },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-2 rounded-lg text-slate-500 hover:text-indigo-400 hover:bg-white/5 transition-all duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-slate-600 text-sm flex items-center justify-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> by{' '}
            <span className="text-indigo-400 font-medium">Bharath Kumar</span> • {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}

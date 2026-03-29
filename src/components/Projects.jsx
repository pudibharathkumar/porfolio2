import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    name: 'RideAhead',
    description:
      'Engineered a scalable ride-booking platform featuring real-time GPS tracking, dynamic fare calculation algorithms, and sub-second socket-driven driver-passenger synchronization.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    gradient: 'from-indigo-500 to-purple-600',
    emoji: '🚗',
    github: 'https://github.com/pudibharathkumar',
    demo: '#',
  },
  {
    name: 'SerenityStudy',
    description:
      'Developed an adaptive AI-powered study ecosystem. Built custom data pipelines to analyze learning patterns and dynamically generate personalized resource curation.',
    tech: ['React', 'Python', 'FastAPI', 'PostgreSQL'],
    gradient: 'from-cyan-500 to-blue-600',
    emoji: '📚',
    github: 'https://github.com/pudibharathkumar',
    demo: '#',
  },
  {
    name: 'VisionLab',
    description:
      'Designed a browser-based computer vision laboratory. Integrated TensorFlow models for real-time edge detection, object recognition, and high-performance image processing.',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'Flask'],
    gradient: 'from-violet-500 to-pink-600',
    emoji: '👁️',
    github: 'https://github.com/pudibharathkumar',
    demo: '#',
  },
  {
    name: 'AdhikarAI',
    description:
      'Architected a specialized legal NLP application. Utilized LangChain to parse complex legal jargon, providing localized, jurisdiction-aware guidance to citizens via a conversational UI.',
    tech: ['Python', 'LangChain', 'React', 'FastAPI'],
    gradient: 'from-amber-500 to-orange-600',
    emoji: '⚖️',
    github: 'https://github.com/pudibharathkumar',
    demo: '#',
  },
  {
    name: 'SmartCab',
    description:
      'Built a high-availability cab aggregator service. Implemented intelligent routing algorithms and predictive pricing models, culminating in a responsive and unified multi-provider dashboard.',
    tech: ['React', 'Node.js', 'Express', 'MySQL'],
    gradient: 'from-green-500 to-emerald-600',
    emoji: '🚕',
    github: 'https://github.com/pudibharathkumar',
    demo: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-3">
            What I've Built
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full" />
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(({ name, description, tech, gradient, emoji, github, demo }, idx) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl overflow-hidden group flex flex-col"
            >
              {/* Card header with animated gradient */}
              <div className={`bg-gradient-to-br ${gradient} p-8 relative overflow-hidden transition-all duration-500 bg-[length:200%_200%] animate-pulse-glow`}>
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay group-hover:opacity-0 transition-opacity duration-500" />
                <div className="text-5xl animate-float">{emoji}</div>
                <div
                  className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10
                    rounded-full group-hover:scale-150 transition-transform duration-500"
                />
              </div>

              {/* Card content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {name}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
                  {description}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 text-xs rounded-md bg-indigo-500/10 text-indigo-300
                        border border-indigo-500/20 font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4
                      rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white
                      text-sm font-medium border border-white/10 hover:border-white/20
                      transition-all duration-200"
                  >
                    <FaGithub size={15} />
                    GitHub
                  </a>
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4
                      rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white
                      text-sm font-medium transition-all duration-200"
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

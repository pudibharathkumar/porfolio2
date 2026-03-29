import { Code2, Lightbulb, Rocket } from 'lucide-react'
import { motion } from 'framer-motion'

const highlights = [
  {
    icon: <Code2 size={22} className="text-indigo-400" />,
    title: 'Clean Code',
    desc: 'Writing readable, maintainable, and scalable code is my core principle.',
  },
  {
    icon: <Lightbulb size={22} className="text-violet-400" />,
    title: 'Creative Thinking',
    desc: 'Turning complex problems into elegant, user-friendly solutions.',
  },
  {
    icon: <Rocket size={22} className="text-cyan-400" />,
    title: 'Fast Delivery',
    desc: 'Committed to delivering high-quality projects on time with precision.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-4">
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
            Who I Am
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Text */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-4">
                Passionate AI Engineering Student
              </h3>
              <p className="text-slate-400 leading-relaxed mb-4">
                I'm <span className="text-indigo-400 font-semibold">Bharath Kumar</span>, a dedicated 3rd-year Computer Science student specializing in <strong>AI and Machine Learning</strong> at <strong>CMR Institute of Technology</strong> (2023-2027). 
              </p>
              <p className="text-slate-400 leading-relaxed mb-4">
                My journey began with a curiosity for how algorithms shape our world. Today, I am deeply passionate about <strong>AI Engineering</strong> and Prompt Engineering, alongside building sleek, accessible web applications using modern tools like React.js and Tailwind CSS.
              </p>
              <p className="text-slate-400 leading-relaxed">
                As a beginner hungry for knowledge, I constantly push myself to learn new technologies, build challenging projects, and explore how Artificial Intelligence can be seamlessly integrated into everyday software to build a smarter future.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '3rd', label: 'Year CSE AI/ML' },
                { value: '5+', label: 'Projects Built' },
                { value: '100%', label: 'Driven to Learn' },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="glass-card rounded-xl p-4 text-center border border-indigo-500/20"
                >
                  <div className="text-2xl font-black gradient-text">{value}</div>
                  <div className="text-slate-500 text-xs mt-1">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right - Highlights */}
          <div className="space-y-4">
            {highlights.map(({ icon, title, desc }, idx) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
              >
                <div className="glass-card glass-card-hover rounded-xl p-6 flex gap-4 items-start group">
                  <div className="p-3 rounded-lg bg-white/5 group-hover:bg-indigo-500/20 transition-all duration-300 flex-shrink-0 group-hover:animate-pulse-glow">
                    {icon}
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">{title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'

const skills = [
  { name: 'HTML', category: 'Frontend', color: 'from-orange-500 to-red-500', icon: '🌐' },
  { name: 'CSS', category: 'Frontend', color: 'from-blue-500 to-cyan-500', icon: '🎨' },
  { name: 'JavaScript', category: 'Frontend', color: 'from-yellow-500 to-amber-500', icon: '⚡' },
  { name: 'Python', category: 'Backend', color: 'from-blue-600 to-indigo-600', icon: '🐍' },
  { name: 'SQL', category: 'Database', color: 'from-green-500 to-emerald-500', icon: '🗃️' },
  { name: 'Node.js', category: 'Backend', color: 'from-green-600 to-lime-500', icon: '🟢' },
  { name: 'Java', category: 'Backend', color: 'from-red-600 to-orange-600', icon: '☕' },
  { name: 'C', category: 'Systems', color: 'from-slate-500 to-gray-600', icon: '⚙️' },
  { name: 'Prompt Engineering', category: 'AI/ML', color: 'from-purple-500 to-violet-600', icon: '🤖' },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet-600/10 rounded-full blur-3xl" />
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
            What I Know
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full" />
        </motion.div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {skills.map(({ name, category, color, icon }, idx) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card glass-card-hover rounded-2xl p-6 text-center group cursor-default"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} 
                  flex items-center justify-center text-2xl mx-auto mb-3
                  group-hover:scale-110 transition-transform duration-300 shadow-lg`}
              >
                {icon}
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">{name}</h3>
              <span className="text-xs text-slate-500 bg-white/5 px-2 py-0.5 rounded-full">
                {category}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Bottom tagline */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-slate-500 text-sm">
            Always learning and expanding my skillset 🚀
          </p>
        </motion.div>
      </div>
    </section>
  )
}

import React from 'react'
import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Calendar } from 'lucide-react'

const experiences = [
  {
    type: 'education',
    title: 'B.Tech in CSE (AI & Machine Learning)',
    organization: 'CMR Institute of Technology',
    date: '2023 - 2027',
    description: 'Currently in my 3rd year exploring advanced algorithms, neural networks, and prompt engineering. Active participant in technical clubs and hackathons.',
    icon: <GraduationCap size={20} className="text-cyan-400" />
  },
  {
    type: 'work',
    title: 'Aspiring AI Engineer & Developer',
    organization: 'Self-Taught Journey',
    date: 'Present',
    description: 'Building modern web applications using React and Tailwind CSS while continuously integrating the latest AI tools and LLMs to solve real-world problems.',
    icon: <Briefcase size={20} className="text-indigo-400" />
  }
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-indigo-400 font-semibold tracking-wider uppercase text-sm">
            My Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-2 mb-4">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-indigo-500 mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2 rounded-full" />
          
          <div className="space-y-12">
            {experiences.map((exp, idx) => {
              const isEven = idx % 2 === 0
              
              return (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="relative flex flex-col md:flex-row items-center justify-between group"
                >
                  {/* Left Side */}
                  <div className={`md:w-5/12 ${isEven ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'} mb-6 md:mb-0 w-full`}>
                    <div className="glass-card glass-card-hover rounded-2xl p-6 relative">
                      <div className={`absolute top-6 ${isEven ? '-right-4 md:-right-6' : '-left-4 md:-left-6'} hidden md:block w-0 h-0 border-y-8 border-y-transparent ${isEven ? 'border-l-8 border-l-white/10' : 'border-r-8 border-r-white/10'}`} />
                      
                      <div className={`flex items-center gap-3 mb-2 ${isEven ? 'md:justify-end' : ''}`}>
                        <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                          {exp.icon}
                        </div>
                        <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                      </div>
                      
                      <h4 className="text-indigo-400 font-semibold mb-3">{exp.organization}</h4>
                      
                      <div className={`flex items-center gap-2 text-slate-400 text-sm mb-4 ${isEven ? 'md:justify-end' : ''}`}>
                        <Calendar size={14} />
                        <span>{exp.date}</span>
                      </div>
                      
                      <p className="text-slate-400 leading-relaxed text-sm">
                        {exp.description}
                      </p>
                    </div>
                  </div>

                  {/* Center Dot */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0f172a] border-4 border-indigo-500 items-center justify-center z-10 transition-transform duration-300 group-hover:scale-125 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                    <div className="w-2.5 h-2.5 bg-white rounded-full" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}

import { useState } from 'react'
import { Mail, Send, MapPin, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const socials = [
  {
    icon: <FaGithub size={22} />,
    label: 'GitHub',
    href: 'https://github.com/pudibharathkumar',
    handle: '@pudibharathkumar',
    color: 'hover:border-white/30 hover:text-white',
  },
  {
    icon: <FaLinkedin size={22} />,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/bharathkumarpudi',
    handle: '@bharathkumarpudi',
    color: 'hover:border-blue-500/40 hover:text-blue-400',
  },
  {
    icon: <Mail size={22} />,
    label: 'Email',
    href: 'mailto:bharathkumarp1001@gmail.com',
    handle: 'bharathkumarp1001@gmail.com',
    color: 'hover:border-indigo-500/40 hover:text-indigo-400',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ submitting: false, success: false, error: false })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ submitting: true, success: false, error: false })
    
    // Web3Forms endpoint (Easiest, no signup required)
    // The user just needs to request an access key from https://web3forms.com/
    const WEB3FORMS_ACCESS_KEY = "YOUR_ACCESS_KEY_HERE"

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })

      const result = await response.json()
      if (result.success) {
        setStatus({ submitting: false, success: true, error: false })
        setForm({ name: '', email: '', message: '' })
        setTimeout(() => setStatus(s => ({ ...s, success: false })), 5000)
      } else {
        setStatus({ submitting: false, success: false, error: true })
      }
    } catch (error) {
      setStatus({ submitting: false, success: false, error: true })
    }
  }

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-indigo-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto">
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
            Let's Connect
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-violet-500 mx-auto rounded-full mb-6" />
          <p className="text-slate-400 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? I'd love to hear from you.
            Drop me a message and I'll get back to you shortly!
          </p>
        </motion.div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Left - Contact form */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6">Send a Message</h3>

              {status.success ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle size={48} className="text-green-400 mb-4" />
                  <p className="text-white font-semibold text-lg">Message Sent Successfully!</p>
                  <p className="text-slate-400 text-sm mt-1">I will reply to {form.email} shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {status.error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-xs text-center">
                      Something went wrong. Have you added your Web3Forms Access Key?
                    </div>
                  )}
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10
                        text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500
                        focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10
                        text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500
                        focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-300 text-sm font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell me about your project..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10
                        text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500
                        focus:ring-2 focus:ring-indigo-500/20 transition-all duration-200 resize-none text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status.submitting}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl
                      bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm
                      transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/30
                      hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {status.submitting ? (
                      <span className="animate-pulse">Sending...</span>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Right - Social links & Info */}
            <div className="space-y-6">
              {/* Location */}
              <div className="glass-card rounded-2xl p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={22} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-xs mb-0.5 uppercase tracking-wide">Location</p>
                  <p className="text-white font-medium">India 🇮🇳</p>
                </div>
              </div>

              {/* Social Cards */}
              {socials.map(({ icon, label, href, handle, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass-card glass-card-hover rounded-2xl p-6 flex items-center gap-4 ${color} group block`}
                >
                  <div className="w-12 h-12 rounded-xl bg-white/5 group-hover:bg-white/10 flex items-center justify-center flex-shrink-0 transition-colors group-hover:animate-pulse-glow">
                    <span className="text-slate-400 group-hover:scale-110 transition-transform duration-300 block">
                      {icon}
                    </span>
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-wide mb-0.5">{label}</p>
                    <p className="text-white font-medium text-sm">{handle}</p>
                  </div>
                </a>
              ))}

              {/* Availability badge */}
              <div className="glass-card rounded-2xl p-6 border border-green-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                  <div>
                    <p className="text-white font-medium text-sm">Available for Work</p>
                    <p className="text-slate-500 text-xs mt-0.5">
                      Open to full-time and freelance opportunities
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

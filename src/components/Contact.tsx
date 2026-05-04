import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiSend, FiMessageCircle } from 'react-icons/fi'
import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:tahmid7282@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`
    window.location.href = mailtoLink
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    { icon: FiMail, title: 'Email', value: 'tahmid7282@gmail.com', link: 'mailto:tahmid7282@gmail.com', gradient: 'from-blue-400 to-cyan-400', glow: 'rgba(59,130,246,0.3)' },
    { icon: FiPhone, title: 'Phone', value: '+880 1937-508287', link: 'tel:+8801937508287', gradient: 'from-emerald-400 to-teal-400', glow: 'rgba(16,185,129,0.3)' },
    { icon: FiMessageCircle, title: 'WhatsApp', value: '+880 1937-508287', link: 'https://wa.me/8801937508287', gradient: 'from-green-400 to-emerald-500', glow: 'rgba(34,197,94,0.3)' },
    { icon: FiMapPin, title: 'Location', value: 'Sylhet, Bangladesh', link: '#', gradient: 'from-violet-400 to-purple-500', glow: 'rgba(139,92,246,0.3)' },
  ]

  const glassInput = {
    background: 'rgba(255,255,255,0.55)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    border: '1px solid rgba(255,255,255,0.75)',
    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.9), 0 2px 8px rgba(0,0,0,0.04)',
  }

  return (
    <section
      id="contact"
      className="py-24 section-padding relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #eff6ff 0%, #faf5ff 50%, #f0fdf4 100%)'
      }}
    >
      {/* Background blobs */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-blue-200/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-violet-200/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-100/30 rounded-full blur-3xl -z-10"></div>

      <div className="container-max">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Reach Out</p>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Glass intro card */}
            <motion.div
              className="rounded-3xl p-6 mb-8"
              style={{
                background: 'rgba(255,255,255,0.45)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.7)',
                boxShadow: '0 8px 32px rgba(59,130,246,0.1), inset 0 1px 0 rgba(255,255,255,0.9)',
              }}
            >
              <h3 className="text-xl font-bold text-slate-800 mb-3">Let's work together</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                I'm always open to new opportunities, exciting projects, and meaningful collaborations.
                Whether you have a question or just want to say hi — my inbox is always open!
              </p>
            </motion.div>

            {/* Contact info cards */}
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  className="flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 group"
                  style={{
                    background: 'rgba(255,255,255,0.45)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255,255,255,0.7)',
                    boxShadow: `0 4px 16px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.9)`,
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -3,
                    boxShadow: `0 12px 32px ${info.glow}, inset 0 1px 0 rgba(255,255,255,0.95)`,
                    background: 'rgba(255,255,255,0.65)',
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${
                        info.gradient.includes('blue') ? '#3b82f6, #22d3ee' :
                        info.gradient.includes('emerald') ? '#10b981, #14b8a6' :
                        info.gradient.includes('green') ? '#22c55e, #10b981' :
                        '#8b5cf6, #a855f7'
                      })`,
                    }}
                  >
                    <info.icon className="text-white" size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{info.title}</p>
                    <p className="text-slate-700 font-medium text-sm mt-0.5">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl p-6 sm:p-8"
              style={{
                background: 'rgba(255,255,255,0.45)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.7)',
                boxShadow: '0 8px 40px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,0.9)',
              }}
            >
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-1.5">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl text-slate-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all text-sm"
                    style={glassInput}
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl text-slate-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all text-sm"
                    style={glassInput}
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="subject" className="block text-sm font-semibold text-slate-700 mb-1.5">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl text-slate-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all text-sm"
                  style={glassInput}
                  placeholder="What's this about?"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-1.5">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl text-slate-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all resize-none text-sm"
                  style={glassInput}
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                className="w-full text-white px-8 py-3 rounded-2xl font-semibold flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
                }}
                whileHover={{
                  scale: 1.02,
                  boxShadow: '0 8px 30px rgba(99,102,241,0.55)',
                }}
                whileTap={{ scale: 0.98 }}
              >
                {submitted ? (
                  <span className="flex items-center gap-2">✓ Message Sent!</span>
                ) : (
                  <span className="flex items-center gap-2"><FiSend /> Send Message</span>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact

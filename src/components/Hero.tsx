import { FiGithub, FiLinkedin, FiTwitter, FiDownload, FiArrowRight } from 'react-icons/fi'
import { motion } from 'framer-motion'
import ARVRBackground from './ARVRBackground'

const Hero = () => {
  const socialLinks = [
    { icon: FiGithub, href: 'https://github.com/tahmidman20', label: 'GitHub' },
    { icon: FiLinkedin, href: 'https://www.linkedin.com/in/tahmid-ahmed-syl', label: 'LinkedIn' },
    { icon: FiTwitter, href: 'https://x.com/tahmidahmed94', label: 'Twitter' },
  ]

  return (
    <section
      id="home"
      className="min-h-screen flex items-center section-padding pt-16 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #eef2ff 0%, #faf5ff 50%, #eff6ff 100%)' }}
    >
      {/* Background blobs */}
      <div className="absolute top-10 left-0 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-violet-200/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-cyan-100/30 rounded-full blur-3xl -z-10"></div>

      {/* AR/VR Motion Graphics */}
      <ARVRBackground />

      <div className="container-max w-full">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-16">

          {/* Text Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* iOS 26 Glass card wrapping all text */}
            <div
              className="rounded-3xl p-7 sm:p-8 mb-6"
              style={{
                background: 'rgba(255,255,255,0.45)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                border: '1px solid rgba(255,255,255,0.75)',
                boxShadow: '0 8px 40px rgba(99,102,241,0.12), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 0 rgba(0,0,0,0.02)',
              }}
            >
              {/* Available badge */}
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-5"
                style={{
                  background: 'rgba(255,255,255,0.6)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.85)',
                  boxShadow: '0 2px 12px rgba(59,130,246,0.12), inset 0 1px 0 rgba(255,255,255,1)',
                  color: '#2563eb',
                }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]"></span>
                Available for work
              </motion.div>

              {/* Hi, I'm Tahmid Ahmed */}
              <motion.h1
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-3 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <span
                  className="inline-block px-4 py-1 rounded-2xl text-2xl sm:text-3xl font-semibold mb-2 mr-2"
                  style={{
                    background: 'rgba(255,255,255,0.55)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.85)',
                    boxShadow: '0 2px 12px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,1)',
                    color: '#64748b',
                  }}
                >
                  Hi, I'm
                </span>
                <br />
                <span
                  className="relative inline-block px-3 py-1 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(139,92,246,0.12))',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(139,92,246,0.2)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.8), 0 4px 20px rgba(99,102,241,0.15)',
                  }}
                >
                  <span style={{
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6, #06b6d4)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}>
                    Tahmid Ahmed
                  </span>
                </span>
              </motion.h1>

              {/* MERN Stack Developer pill */}
              <motion.div
                className="inline-flex mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
              >
                <span
                  className="text-lg sm:text-xl font-semibold px-5 py-2 rounded-2xl"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.65), rgba(238,242,255,0.65))',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.8)',
                    boxShadow: '0 4px 16px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,0.95)',
                    color: '#4f46e5',
                  }}
                >
                  MERN Stack Developer
                </span>
              </motion.div>

              {/* Description */}
              <motion.p
                className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto lg:mx-0"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                Passionate about creating modern, scalable web applications using React, Node.js,
                MongoDB, and Express.js. I love turning ideas into reality through clean, efficient code.
              </motion.p>
            </div>

            {/* Buttons */}
            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
            >
              <a
                href="#projects"
                className="relative px-7 py-3 rounded-2xl font-semibold text-sm text-white flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                  boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
                }}
              >
                View Projects <FiArrowRight />
              </a>
              <a
                href="https://drive.google.com/file/d/1ywaFYW_VhcDrLla-AeulkLu9Ksll1GZz/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="relative px-7 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:-translate-y-0.5"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.6), rgba(238,242,255,0.6))',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.8)',
                  boxShadow: '0 4px 16px rgba(59,130,246,0.12)',
                  color: '#4f46e5',
                }}
              >
                <FiDownload /> Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex justify-center lg:justify-start gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-500 hover:text-blue-600 transition-all duration-200 hover:scale-110"
                  style={{
                    background: 'rgba(255,255,255,0.55)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,0.8)',
                    boxShadow: '0 2px 12px rgba(0,0,0,0.06), inset 0 1px 0 rgba(255,255,255,0.9)',
                  }}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            className="flex-1 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative">
              <div
                className="absolute -inset-4 rounded-3xl -z-10"
                style={{
                  background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.5)',
                }}
              ></div>
              <div className="w-64 h-80 sm:w-72 sm:h-96 lg:w-80 lg:h-[420px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80 transition-all duration-300 hover:scale-105">
                <img
                  src="https://i.ibb.co.com/SXyMD977/1777893837542.jpg"
                  alt="Tahmid Ahmed"
                  className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-110"
                />
              </div>
              {/* Floating badge - Experience */}
              <div
                className="absolute -bottom-4 -left-4 rounded-2xl px-4 py-2 flex items-center gap-2"
                style={{
                  background: 'rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.9)',
                  boxShadow: '0 8px 24px rgba(59,130,246,0.15)',
                }}
              >
                <span className="text-2xl">💻</span>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Experience</p>
                  <p className="text-sm font-bold text-slate-700">1+ Years</p>
                </div>
              </div>
              {/* Floating badge - Projects */}
              <div
                className="absolute -top-4 -right-4 rounded-2xl px-4 py-2 flex items-center gap-2"
                style={{
                  background: 'rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.9)',
                  boxShadow: '0 8px 24px rgba(139,92,246,0.15)',
                }}
              >
                <span className="text-2xl">🚀</span>
                <div>
                  <p className="text-xs text-gray-400 font-medium">Projects</p>
                  <p className="text-sm font-bold text-slate-700">6+ Done</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Hero

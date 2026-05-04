import { motion } from 'framer-motion'
import { FiCode, FiHeart, FiTarget } from 'react-icons/fi'

const About = () => {
  const highlights = [
    { icon: FiCode, title: 'Clean Code', desc: 'Writing readable, maintainable, and efficient code is my priority.', gradient: 'from-blue-400 to-cyan-400', glow: 'rgba(59,130,246,0.2)' },
    { icon: FiTarget, title: 'Problem Solver', desc: 'I enjoy tackling complex challenges and finding elegant solutions.', gradient: 'from-violet-400 to-purple-500', glow: 'rgba(139,92,246,0.2)' },
    { icon: FiHeart, title: 'Passionate', desc: 'Deeply passionate about web development and learning new technologies.', gradient: 'from-pink-400 to-rose-400', glow: 'rgba(244,114,182,0.2)' },
  ]

  const glass = {
    background: 'rgba(255,255,255,0.45)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: '1px solid rgba(255,255,255,0.7)',
    boxShadow: '0 8px 32px rgba(99,102,241,0.08), inset 0 1px 0 rgba(255,255,255,0.9)',
  }

  return (
    <section
      id="about"
      className="py-24 section-padding relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #faf5ff 0%, #eff6ff 50%, #f0fdf4 100%)'
      }}
    >
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-violet-200/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-200/30 rounded-full blur-3xl -z-10"></div>

      <div className="container-max">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">Who I Am</p>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            A passionate MERN Stack Developer from Sylhet, Bangladesh, dedicated to building impactful web experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Image */}
          <motion.div
            className="relative flex justify-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              {/* Glass frame around image */}
              <div
                className="absolute -inset-3 rounded-3xl -z-10"
                style={{
                  background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255,255,255,0.6)',
                }}
              ></div>
              <div className="w-72 h-80 sm:w-80 sm:h-96 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/80">
                <img
                  src="https://i.ibb.co.com/SXyMD977/1777893837542.jpg"
                  alt="Tahmid Ahmed"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Glass badge */}
              <div
                className="absolute -bottom-5 -right-5 rounded-2xl p-4 shadow-lg"
                style={{
                  background: 'rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',
                  border: '1px solid rgba(255,255,255,0.9)',
                  boxShadow: '0 8px 24px rgba(59,130,246,0.2)',
                }}
              >
                <p className="text-2xl font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >1+</p>
                <p className="text-xs font-medium text-slate-500">Years of<br/>Experience</p>
              </div>
              <div className="absolute -top-5 -left-5 w-20 h-20 rounded-2xl -z-10"
                style={{ background: 'rgba(139,92,246,0.15)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.5)' }}
              ></div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Glass content card */}
            <div className="rounded-3xl p-6 mb-6" style={glass}>
              <h3 className="text-xl font-bold text-slate-800 mb-3">
                MERN Stack Developer based in Sylhet, Bangladesh
              </h3>
              <p className="text-slate-500 mb-3 leading-relaxed text-sm">
                My journey into programming began during my university years when I discovered the power
                of creating digital solutions. What started as curiosity quickly evolved into a passion
                for building web applications that solve real-world problems.
              </p>
              <p className="text-slate-500 leading-relaxed text-sm">
                I specialize in the MERN stack — MongoDB, Express.js, React, and Node.js. When I'm not
                coding, I love exploring new technologies, contributing to open-source projects,
                photography, and traveling.
              </p>
            </div>

            {/* Info Grid - glass */}
            <div
              className="grid grid-cols-2 gap-3 mb-6 rounded-3xl p-5"
              style={glass}
            >
              {[
                { label: 'Name', value: 'Tahmid Ahmed' },
                { label: 'Location', value: 'Sylhet, Bangladesh' },
                { label: 'Email', value: 'tahmid7282@gmail.com' },
                { label: 'Phone', value: '+880 1937-508287' },
              ].map((item, i) => (
                <div key={i}>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide">{item.label}</p>
                  <p className="text-slate-700 font-medium text-sm mt-1">{item.value}</p>
                </div>
              ))}
            </div>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                boxShadow: '0 4px 20px rgba(99,102,241,0.35)',
              }}
              whileHover={{ scale: 1.04, boxShadow: '0 8px 30px rgba(99,102,241,0.5)' }}
              whileTap={{ scale: 0.97 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </div>

        {/* Highlight cards */}
        <div className="grid sm:grid-cols-3 gap-6 mt-16">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              className="rounded-3xl p-6 transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.45)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.7)',
                boxShadow: `0 8px 24px ${item.glow}, inset 0 1px 0 rgba(255,255,255,0.9)`,
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{
                y: -6,
                boxShadow: `0 20px 40px ${item.glow}, inset 0 1px 0 rgba(255,255,255,0.95)`,
              }}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 shadow-md"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${
                    item.gradient.includes('blue') ? '#3b82f6, #22d3ee' :
                    item.gradient.includes('violet') ? '#8b5cf6, #a855f7' :
                    '#f472b6, #fb7185'
                  })`,
                }}
              >
                <item.icon className="text-white" size={22} />
              </div>
              <h4 className="text-slate-800 font-bold mb-2">{item.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

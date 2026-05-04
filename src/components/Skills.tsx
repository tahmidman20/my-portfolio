import { motion } from 'framer-motion'
import { FiCode, FiServer, FiTool } from 'react-icons/fi'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: FiCode,
      gradient: 'from-blue-400/20 via-blue-300/10 to-cyan-400/20',
      iconGradient: 'from-blue-500 to-cyan-400',
      barGradient: 'from-blue-500 to-cyan-400',
      glow: 'rgba(59,130,246,0.25)',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript (ES6+)', level: 92 },
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'Tailwind CSS', level: 88 },
        { name: 'Redux', level: 82 },
        { name: 'Framer Motion', level: 75 },
      ]
    },
    {
      title: 'Backend',
      icon: FiServer,
      gradient: 'from-violet-400/20 via-purple-300/10 to-pink-400/20',
      iconGradient: 'from-violet-500 to-pink-400',
      barGradient: 'from-violet-500 to-pink-400',
      glow: 'rgba(139,92,246,0.25)',
      skills: [
        { name: 'Node.js', level: 88 },
        { name: 'Express.js', level: 90 },
        { name: 'MongoDB', level: 85 },
        { name: 'RESTful APIs', level: 92 },
        { name: 'GraphQL', level: 75 },
        { name: 'JWT Authentication', level: 85 },
      ]
    },
    {
      title: 'Tools & Others',
      icon: FiTool,
      gradient: 'from-emerald-400/20 via-teal-300/10 to-green-400/20',
      iconGradient: 'from-emerald-500 to-teal-400',
      barGradient: 'from-emerald-500 to-teal-400',
      glow: 'rgba(16,185,129,0.25)',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 88 },
        { name: 'Figma', level: 75 },
        { name: 'Netlify/Vercel', level: 85 },
        { name: 'Linux', level: 72 },
      ]
    }
  ]

  return (
    <section id="skills" className="py-24 section-padding relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #f0f4ff 0%, #faf5ff 50%, #f0fdf4 100%)'
      }}
    >
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-violet-200/40 rounded-full blur-3xl -z-10"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl -z-10"></div>

      <div className="container-max">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">What I Know</p>
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">Technologies and tools I use to bring ideas to life.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              className={`relative rounded-3xl p-6 overflow-hidden`}
              style={{
                background: 'rgba(255,255,255,0.45)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.7)',
                boxShadow: `0 8px 32px ${category.glow}, inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -1px 0 rgba(0,0,0,0.03)`,
              }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.15 }}
              viewport={{ once: true }}
              whileHover={{
                y: -6,
                boxShadow: `0 20px 48px ${category.glow}, inset 0 1px 0 rgba(255,255,255,0.95)`,
                transition: { duration: 0.3 }
              }}
            >
              {/* Glass gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} rounded-3xl -z-10`}></div>

              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                    backgroundImage: `linear-gradient(135deg, ${category.iconGradient.includes('blue') ? '#3b82f6' : category.iconGradient.includes('violet') ? '#8b5cf6' : '#10b981'}, ${category.iconGradient.includes('cyan') ? '#22d3ee' : category.iconGradient.includes('pink') ? '#ec4899' : '#14b8a6'})`,
                  }}
                >
                  <category.icon className="text-white" size={20} />
                </div>
                <h3 className="text-lg font-bold text-slate-800">{category.title}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-slate-700 text-sm font-medium">{skill.name}</span>
                      <span className="text-slate-500 text-xs font-semibold">{skill.level}%</span>
                    </div>
                    <div
                      className="w-full rounded-full h-2"
                      style={{
                        background: 'rgba(0,0,0,0.08)',
                        backdropFilter: 'blur(4px)',
                      }}
                    >
                      <motion.div
                        className="h-2 rounded-full"
                        style={{
                          backgroundImage: `linear-gradient(90deg, ${
                            category.barGradient.includes('blue') ? '#3b82f6, #22d3ee' :
                            category.barGradient.includes('violet') ? '#8b5cf6, #ec4899' :
                            '#10b981, #14b8a6'
                          })`,
                          boxShadow: `0 0 8px ${category.glow}`,
                        }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.2, delay: skillIndex * 0.08, ease: 'easeOut' }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech stack pills - glass style */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="text-slate-400 text-sm font-medium mb-6 uppercase tracking-widest">Tech Stack</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['React', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript', 'Tailwind CSS', 'Git', 'REST API', 'Firebase', 'JWT'].map((tech, i) => (
              <motion.span
                key={i}
                className="px-4 py-2 rounded-full text-sm font-medium text-slate-600 cursor-default transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.6)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255,255,255,0.8)',
                  boxShadow: '0 2px 12px rgba(59,130,246,0.08)',
                }}
                whileHover={{
                  scale: 1.05,
                  background: 'rgba(255,255,255,0.85)',
                  boxShadow: '0 4px 20px rgba(99,102,241,0.2)',
                  color: '#4f46e5',
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

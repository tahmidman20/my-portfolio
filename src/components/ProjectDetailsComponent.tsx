import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiExternalLink, FiGithub, FiCheck, FiTarget, FiTrendingUp, FiLayers } from 'react-icons/fi'
import { Project } from '../data/projects'

interface ProjectDetailsProps {
  project: Project
}

const glass = {
  background: 'rgba(255,255,255,0.5)',
  backdropFilter: 'blur(24px)',
  WebkitBackdropFilter: 'blur(24px)',
  border: '1.5px solid rgba(255,255,255,0.85)',
  boxShadow: '0 8px 40px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,1)',
}

const glassCard = {
  background: 'rgba(255,255,255,0.45)',
  backdropFilter: 'blur(20px)',
  WebkitBackdropFilter: 'blur(20px)',
  border: '1.5px solid rgba(255,255,255,0.8)',
  boxShadow: '0 8px 32px rgba(99,102,241,0.08), inset 0 1px 0 rgba(255,255,255,0.95)',
}

const ProjectDetailsComponent = ({ project }: ProjectDetailsProps) => {
  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #eef2ff 0%, #faf5ff 50%, #eff6ff 100%)' }}
    >
      {/* Background blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-violet-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/3 w-72 h-72 bg-cyan-100/25 rounded-full blur-3xl pointer-events-none"></div>

      {/* Navbar */}
      <nav
        className="fixed w-full z-50 transition-all duration-300"
        style={{
          background: 'rgba(255,255,255,0.6)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255,255,255,0.7)',
          boxShadow: '0 4px 24px rgba(99,102,241,0.08)',
        }}
      >
        <div className="container-max section-padding">
          <div className="flex justify-between items-center h-16">
            <Link
              to="/"
              className="flex items-center gap-2 font-semibold text-sm transition-all duration-200 hover:scale-105 px-4 py-2 rounded-xl"
              style={{
                background: 'rgba(255,255,255,0.55)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.8)',
                boxShadow: '0 2px 12px rgba(99,102,241,0.1)',
                color: '#4f46e5',
              }}
            >
              <FiArrowLeft size={15} /> Back to Portfolio
            </Link>
            <span
              className="text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.2)',
                color: '#4f46e5',
              }}
            >
              Project Details
            </span>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="section-padding py-14">
          <div className="container-max">
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              {/* Left - Info */}
              <div>
                {project.featured && (
                  <motion.span
                    className="inline-block text-xs font-semibold px-3 py-1.5 rounded-full mb-4"
                    style={{
                      background: 'rgba(99,102,241,0.1)',
                      border: '1px solid rgba(99,102,241,0.25)',
                      color: '#4f46e5',
                      backdropFilter: 'blur(8px)',
                    }}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    ✦ Featured Project
                  </motion.span>
                )}

                <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4 leading-tight">
                  {project.title}
                </h1>

                {/* Glass description card */}
                <div className="rounded-2xl p-5 mb-6" style={glassCard}>
                  <p className="text-slate-500 leading-relaxed text-sm">{project.description}</p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap gap-3 mb-6">
                  <motion.a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-white transition-all duration-200"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                      boxShadow: '0 4px 20px rgba(99,102,241,0.4)',
                    }}
                    whileHover={{ scale: 1.04, boxShadow: '0 8px 28px rgba(99,102,241,0.55)' }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <FiExternalLink size={15} /> Live Demo
                  </motion.a>
                  <motion.a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200"
                    style={{
                      background: 'rgba(255,255,255,0.55)',
                      backdropFilter: 'blur(12px)',
                      border: '1.5px solid rgba(255,255,255,0.85)',
                      boxShadow: '0 4px 16px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,1)',
                      color: '#4f46e5',
                    }}
                    whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.75)' }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <FiGithub size={15} /> Client Repo
                  </motion.a>
                  {project.serverGithubLink && (
                    <motion.a
                      href={project.serverGithubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200"
                      style={{
                        background: 'rgba(255,255,255,0.55)',
                        backdropFilter: 'blur(12px)',
                        border: '1.5px solid rgba(255,255,255,0.85)',
                        boxShadow: '0 4px 16px rgba(99,102,241,0.1), inset 0 1px 0 rgba(255,255,255,1)',
                        color: '#4f46e5',
                      }}
                      whileHover={{ scale: 1.04, background: 'rgba(255,255,255,0.75)' }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <FiGithub size={15} /> Server Repo
                    </motion.a>
                  )}
                </div>

                {/* Tech stack pills */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        background: 'rgba(99,102,241,0.08)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(99,102,241,0.18)',
                        color: '#4f46e5',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.7)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right - Image */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative"
              >
                <div
                  className="absolute -inset-3 rounded-3xl -z-10"
                  style={{
                    background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(139,92,246,0.12))',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255,255,255,0.5)',
                  }}
                ></div>
                <div
                  className="rounded-2xl overflow-hidden"
                  style={{
                    ...glass,
                    padding: '6px',
                  }}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-72 object-cover rounded-xl"
                  />
                </div>
                {/* Gradient top border */}
                <div
                  className="absolute top-1.5 left-6 right-6 h-0.5 rounded-full"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent)' }}
                ></div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Overview */}
        <section className="section-padding py-12">
          <div className="container-max">
            <motion.div
              className="rounded-3xl p-8"
              style={glass}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', boxShadow: '0 4px 12px rgba(99,102,241,0.3)' }}
                >
                  <FiLayers className="text-white" size={18} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Project Overview</h2>
              </div>
              {/* Gradient divider */}
              <div className="h-px mb-5" style={{ background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)' }}></div>
              <p className="text-slate-500 leading-relaxed whitespace-pre-line text-base">{project.longDescription}</p>
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section className="section-padding py-12">
          <div className="container-max">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-8">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)', boxShadow: '0 4px 12px rgba(16,185,129,0.3)' }}
                >
                  <FiCheck className="text-white" size={18} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800">Key Features</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3 p-4 rounded-2xl transition-all duration-300"
                    style={glassCard}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.06 }}
                    viewport={{ once: true }}
                    whileHover={{
                      y: -3,
                      boxShadow: '0 12px 32px rgba(99,102,241,0.15)',
                      background: 'rgba(255,255,255,0.65)',
                    }}
                  >
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: 'linear-gradient(135deg, #10b981, #06b6d4)', boxShadow: '0 2px 8px rgba(16,185,129,0.3)' }}
                    >
                      <FiCheck className="text-white" size={12} />
                    </div>
                    <span className="text-slate-600 text-sm font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Challenges & Improvements */}
        <section className="section-padding py-12">
          <div className="container-max">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Challenges */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', boxShadow: '0 4px 12px rgba(245,158,11,0.3)' }}
                  >
                    <FiTarget className="text-white" size={18} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">Challenges Faced</h2>
                </div>
                <div className="space-y-3">
                  {project.challenges.map((c, i) => (
                    <motion.div
                      key={i}
                      className="flex gap-3 p-4 rounded-2xl"
                      style={glassCard}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -2, boxShadow: '0 12px 28px rgba(245,158,11,0.12)' }}
                    >
                      <span
                        className="text-xs font-bold mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, #f59e0b, #ef4444)', color: 'white' }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-slate-500 text-sm leading-relaxed">{c}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Future Improvements */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', boxShadow: '0 4px 12px rgba(139,92,246,0.3)' }}
                  >
                    <FiTrendingUp className="text-white" size={18} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">Future Improvements</h2>
                </div>
                <div className="space-y-3">
                  {project.futureImprovements.map((item, i) => (
                    <motion.div
                      key={i}
                      className="flex gap-3 p-4 rounded-2xl"
                      style={glassCard}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      viewport={{ once: true }}
                      whileHover={{ y: -2, boxShadow: '0 12px 28px rgba(139,92,246,0.12)' }}
                    >
                      <span
                        className="text-xs font-bold mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', color: 'white' }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-slate-500 text-sm leading-relaxed">{item}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding py-14">
          <div className="container-max">
            <motion.div
              className="rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(59,130,246,0.85), rgba(139,92,246,0.85))',
                backdropFilter: 'blur(20px)',
                border: '1.5px solid rgba(255,255,255,0.3)',
                boxShadow: '0 20px 60px rgba(99,102,241,0.35), inset 0 1px 0 rgba(255,255,255,0.4)',
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              {/* Inner glass shine */}
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)' }}
              ></div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Interested in working together?
              </h2>
              <p className="text-blue-100 mb-8 max-w-xl mx-auto text-sm leading-relaxed">
                I'm always excited to work on challenging projects. Let's bring your ideas to life.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/#contact"
                  className="px-7 py-3 rounded-2xl font-semibold text-sm transition-all duration-200 hover:scale-105"
                  style={{
                    background: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255,255,255,1)',
                    boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
                    color: '#4f46e5',
                  }}
                >
                  Get In Touch
                </Link>
                <Link
                  to="/"
                  className="px-7 py-3 rounded-2xl font-semibold text-sm text-white transition-all duration-200 hover:scale-105"
                  style={{
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(12px)',
                    border: '1.5px solid rgba(255,255,255,0.4)',
                    boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.3)',
                  }}
                >
                  View More Projects
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default ProjectDetailsComponent
